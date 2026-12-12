# Adrián Sanchis · API design & integrations

[Portfolio en español](https://adrisan86.github.io/portfolio/) · [English version](https://adrisan86.github.io/portfolio/#en-start)

Bilingual portfolio covering API contracts in banking, partner certification in SaaS and automation with n8n. Built with HTML, CSS and JavaScript. No build step or external analytics.

## Recorridos

- [Certificación de integraciones](https://adrisan86.github.io/portfolio/#es-certification) explica cómo elegir las pruebas según la complejidad del partner.
- [Proyectos](https://adrisan86.github.io/portfolio/#es-projects) enlaza el código, el contrato de Integration Desk y una demostración interactiva de la cesta.
- [Experiencia](https://adrisan86.github.io/portfolio/#es-experience) muestra una cronología desplegable. El CV en PDF se descarga desde la portada y el bloque de contacto intermedio.

## Desarrollo y comprobaciones

Abre `index.html` o usa `python3 -m http.server 8080 --bind 127.0.0.1` desde la raíz. El sitio incluye la tipografía DM Sans y [su licencia](fonts/OFL.txt).

```sh
python3 tests/check_site.py
for file in app.js ux.js sections.js; do node --check "$file"; done
```

Las pruebas comprueban las referencias internas, los recursos, la correspondencia entre idiomas, los filtros y los enlaces a los seis proyectos públicos. Antes de publicar, comprueba el menú con teclado, ambas descargas y el cambio de idioma desde un caso abierto. GitHub Pages publica la raíz de `main`.

Mantén fuera del repositorio los CV originales, datos personales adicionales, credenciales y enlaces a servicios internos.

## Revisión móvil

Abre la rama `review/portfolio-mobile` para probar la página completa. Las ramas de trabajo aportan módulos y comparten la misma base. Para iterar, crea una rama desde la revisión y limita el cambio al módulo que quieras ajustar.

- `ux/navigation-contact` aporta ux.js y ux.css para el menú, el contacto y los filtros. La revisión sitúa el enlace fijo de inicio dentro del pie de página por accesibilidad.
- `ui/steps-timeline` aporta sections.js y sections.css para los recorridos, la cronología y las herramientas.
- `design/identity-motion` aporta icon.svg y api.svg. El fragmento #still desactiva el movimiento.
- `content/public-cvs` aporta las dos versiones públicas del CV en cv/.

El texto bilingüe y los enlaces de correo están en index.html. Los estilos comunes están en editorial.css. Pulsa de nuevo el filtro activo para recuperar todos los proyectos.
