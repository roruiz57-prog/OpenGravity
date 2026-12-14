"""Botones Guardar y Cancelar del panel de propiedades."""
import sys

from playwright.sync_api import sync_playwright

from comun import CELULAR, abrir, caja, caja_pantalla, comprobar, diagrama, flecha, guardado, nodos, resumen


def dos_cajas():
    return diagrama([caja('a', 0, 0, title='Original'), caja('b', 400, 0)], [flecha('e', 'a', 'b')])


def tocar_centro(pagina, caja_):
    pagina.mouse.click(caja_['x'] + caja_['width'] / 2, caja_['y'] + caja_['height'] / 2)


def tocar_flecha(pagina):
    # El centro del recuadro de una curva no cae sobre la línea: se toca el punto de la mitad del trazo.
    x, y = pagina.evaluate("""() => {
        const c = document.querySelector('[data-edge="e"]');
        const p = c.getPointAtLength(c.getTotalLength() / 2).matrixTransform(c.getScreenCTM());
        return [p.x, p.y];
    }""")
    pagina.mouse.click(x, y)


def ruta(pagina):
    return guardado(pagina)['edges'][0].get('route')


def prueba(nav, nombre, **opciones):
    pagina, errores = abrir(nav, dos_cajas(), **opciones)

    # Cancelar: descarta todo lo cambiado desde que se abrió el panel.
    tocar_centro(pagina, caja_pantalla(pagina, 'a'))
    pagina.fill('#p-titulo', 'Cambiado')
    pagina.select_option('#p-forma', 'ellipse')
    comprobar(nodos(pagina)['a']['shape'] == 'ellipse', f'{nombre}: el cambio se ve mientras se edita')
    pagina.click('#p-cancelar')
    n = nodos(pagina)['a']
    comprobar(n['title'] == 'Original' and n['shape'] == 'rect', f'{nombre}: Cancelar vuelve a como estaba')
    comprobar(pagina.locator('#panel').is_hidden(), f'{nombre}: Cancelar cierra el panel')
    comprobar(pagina.locator('#lienzo text', has_text='Cambiado').count() == 0, f'{nombre}: el dibujo también vuelve')

    # Guardar: conserva los cambios y cierra.
    tocar_flecha(pagina)
    boton = pagina.locator('#p-guardar').bounding_box()
    alto = (opciones.get('viewport') or {'height': 860})['height']
    comprobar(boton and boton['y'] + boton['height'] <= alto, f'{nombre}: Guardar está a la vista')
    pagina.select_option('#p-trazo', 'curve')
    pagina.click('#p-guardar')
    comprobar(ruta(pagina) == 'curve', f'{nombre}: Guardar conserva el cambio')
    comprobar(pagina.locator('#panel').is_hidden(), f'{nombre}: Guardar cierra el panel')

    # Cancelar sin cambios no toca nada; y lo cancelado se puede recuperar con Deshacer.
    tocar_flecha(pagina)
    pagina.click('#p-cancelar')
    comprobar(ruta(pagina) == 'curve', f'{nombre}: Cancelar sin cambios deja lo guardado')
    tocar_flecha(pagina)
    pagina.select_option('#p-trazo', 'elbow')
    pagina.click('#p-cancelar')
    comprobar(ruta(pagina) == 'curve', f'{nombre}: Cancelar descarta el trazo nuevo')
    pagina.click('#b-deshacer')
    comprobar(ruta(pagina) == 'elbow', f'{nombre}: Deshacer recupera lo cancelado')

    comprobar(not errores, f'{nombre} sin errores {errores}')
    pagina.close()


with sync_playwright() as p:
    nav = p.chromium.launch()
    prueba(nav, 'escritorio')
    prueba(nav, 'celular', viewport=CELULAR, has_touch=True, is_mobile=True)
    nav.close()
sys.exit(resumen())
