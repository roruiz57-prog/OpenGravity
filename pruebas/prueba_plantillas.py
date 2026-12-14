"""Plantillas: crear un diagrama nuevo desde el menú y desde Mis diagramas."""
import sys

from playwright.sync_api import sync_playwright

from comun import CELULAR, abrir, comprobar, guardado, indice, resumen

PLANTILLAS = {'Arnés del agente': 8, 'Organigrama': 7, 'Diagrama de flujo': 6, 'Ciclo': 5, 'Mapa mental': 5}


def prueba_menu(nav, nombre, **opciones):
    pagina, errores = abrir(nav, **opciones)
    for titulo, cantidad in PLANTILLAS.items():
        pagina.click('#b-menu')
        boton = pagina.locator('#menu-plantillas button', has_text=titulo)
        comprobar(boton.count() == 1, f'{nombre}: el menú ofrece "{titulo}"')
        boton.click()
        d = guardado(pagina)
        comprobar(d['name'].startswith(titulo) and len(d['nodes']) == cantidad, f'{nombre}: "{titulo}" crea un diagrama con {cantidad} elementos')
        clave = titulo.lower().replace(' ', '-')
        pagina.screenshot(path=f'pruebas/capturas/plantilla-{nombre}-{clave}.png')
    comprobar(len(indice(pagina)) >= len(PLANTILLAS), f'{nombre}: cada plantilla quedó en Mis diagramas')
    comprobar(not errores, f'{nombre} sin errores {errores}')
    pagina.close()


def prueba_biblioteca(nav):
    pagina, errores = abrir(nav)
    antes = len(indice(pagina))
    pagina.click('#nombre-doc')
    pagina.select_option('#bib-plantilla', label='Ciclo')
    comprobar(pagina.locator('#biblioteca').is_hidden(), 'Mis diagramas: elegir una plantilla cierra la lista')
    comprobar(guardado(pagina)['name'].startswith('Ciclo') and len(indice(pagina)) == antes + 1, 'Mis diagramas: crea el diagrama desde la plantilla')
    pagina.click('#nombre-doc')
    comprobar(pagina.locator('#bib-plantilla').input_value() == '', 'Mis diagramas: la lista vuelve a "+ Desde plantilla…"')
    comprobar(not errores, f'Mis diagramas sin errores {errores}')
    pagina.close()


with sync_playwright() as p:
    nav = p.chromium.launch()
    prueba_menu(nav, 'escritorio')
    prueba_menu(nav, 'celular', viewport=CELULAR, has_touch=True, is_mobile=True)
    prueba_biblioteca(nav)
    nav.close()
sys.exit(resumen())
