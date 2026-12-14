# Guarda la contrasena de la llave de firma cifrada con el usuario de Windows (DPAPI), para que
# armar-apk.ps1 arme el APK sin pedirla. Solo se puede descifrar desde este usuario en esta PC.
# Para volver a pedirla en cada armado, borrar el archivo $archivo.
# Uso: doble clic en "Guardar clave de firma.cmd" (carpeta Diagramas multiplataforma).

$ErrorActionPreference = 'Stop'
$llave = 'D:\VibeCoding\Llaves\OpenGravity\opengravity.jks'
$archivo = 'D:\VibeCoding\Llaves\OpenGravity\clave-firma.dpapi'

if (-not (Test-Path $llave)) {
    Write-Host "No esta la llave en $llave." -ForegroundColor Red
    exit 1
}

if (-not $env:JAVA_HOME) { $env:JAVA_HOME = 'C:\Program Files\Eclipse Adoptium\jdk-21.0.12.101-hotspot' }
$keytool = Join-Path $env:JAVA_HOME 'bin\keytool.exe'

# Cuadro de Windows: tapada con puntos, pero admite pegar (Ctrl+V o clic derecho).
function Pedir-Clave {
    Add-Type -AssemblyName System.Windows.Forms
    $form = New-Object Windows.Forms.Form
    $form.Text = 'Guardar contrasena de firma - OpenGravity'
    $form.ClientSize = New-Object Drawing.Size(360, 110)
    $form.FormBorderStyle = 'FixedDialog'
    $form.StartPosition = 'CenterScreen'
    $form.MaximizeBox = $false; $form.MinimizeBox = $false; $form.TopMost = $true
    $texto = New-Object Windows.Forms.Label
    $texto.Text = 'Contrasena de la llave de firma (se puede pegar):'
    $texto.SetBounds(12, 12, 336, 20)
    $campo = New-Object Windows.Forms.TextBox
    $campo.UseSystemPasswordChar = $true
    $campo.SetBounds(12, 36, 336, 24)
    $aceptar = New-Object Windows.Forms.Button
    $aceptar.Text = 'Guardar'; $aceptar.DialogResult = 'OK'; $aceptar.SetBounds(192, 72, 75, 26)
    $cancelar = New-Object Windows.Forms.Button
    $cancelar.Text = 'Cancelar'; $cancelar.DialogResult = 'Cancel'; $cancelar.SetBounds(273, 72, 75, 26)
    $form.Controls.AddRange(@($texto, $campo, $aceptar, $cancelar))
    $form.AcceptButton = $aceptar; $form.CancelButton = $cancelar
    $form.Add_Shown({ $form.Activate(); $campo.Focus() })
    $respuesta = $form.ShowDialog()
    $valor = $campo.Text
    $form.Dispose()
    if ($respuesta -ne 'OK' -or -not $valor) { return $null }
    try {
        if ([Windows.Forms.Clipboard]::ContainsText() -and [Windows.Forms.Clipboard]::GetText() -eq $valor) {
            [Windows.Forms.Clipboard]::Clear()
        }
    } catch { }
    return $valor
}

for ($intento = 1; $intento -le 3; $intento++) {
    Write-Host 'Escribi o pega la contrasena en el cuadro que se abrio.' -ForegroundColor Cyan
    $clave = Pedir-Clave
    if (-not $clave) { Write-Host 'Cancelado: no se guardo nada.' -ForegroundColor Yellow; exit 1 }
    Write-Host "Escribiste $($clave.Length) caracteres."
    $env:CLAVE_A_PROBAR = $clave
    $ErrorActionPreference = 'Continue'
    & $keytool -certreq -alias opengravity -keystore $llave -storepass:env CLAVE_A_PROBAR -keypass:env CLAVE_A_PROBAR 2>&1 | Out-Null
    $correcta = $LASTEXITCODE -eq 0
    $ErrorActionPreference = 'Stop'
    Remove-Item Env:CLAVE_A_PROBAR -ErrorAction SilentlyContinue
    if ($correcta) {
        ConvertTo-SecureString $clave -AsPlainText -Force | ConvertFrom-SecureString | Set-Content -Path $archivo -Encoding ascii
        $clave = $null
        Write-Host 'Listo: contrasena guardada cifrada. Ya se puede armar el APK sin escribirla.' -ForegroundColor Green
        exit 0
    }
    $clave = $null
    Write-Host 'Contrasena incorrecta.' -ForegroundColor Red
}
exit 1
