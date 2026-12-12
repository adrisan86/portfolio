# Adrián Sanchis · API design & integrations

[Portfolio en español](https://adrisan86.github.io/portfolio/) · [English version](https://adrisan86.github.io/portfolio/#en-start)

Bilingual portfolio covering API contracts in banking, partner certification in SaaS and automation with n8n. Built with HTML, CSS and JavaScript. No build step or external analytics.

## Recorridos

- [Certificación de integraciones](https://adrisan86.github.io/portfolio/#es-certification) explica cómo elegir las pruebas según la complejidad del partner.
- [Proyectos](https://adrisan86.github.io/portfolio/#es-projects) enlaza el código, el contrato de Integration Desk y una demostración interactiva de la cesta.
- [Experiencia](https://adrisan86.github.io/portfolio/#es-experience) incluye una vista de impresión A4 en el idioma seleccionado.

## Desarrollo y comprobaciones

Abre `index.html` o usa `python3 -m http.server 8080 --bind 127.0.0.1` desde la raíz. El sitio incluye la tipografía DM Sans y [su licencia](fonts/OFL.txt).

```sh
python3 tests/check_site.py
node --check app.js
```

Las pruebas comprueban las referencias internas, los recursos, la correspondencia entre idiomas, los filtros y los enlaces a los seis proyectos públicos. Antes de publicar, comprueba el menú con teclado, la impresión y el cambio de idioma desde un caso abierto. GitHub Pages publica la raíz de `main`.

Mantén fuera del repositorio los CV originales, datos de contacto personales, credenciales y enlaces a servicios internos.
