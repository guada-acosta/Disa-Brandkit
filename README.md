# Manual de marca DISA

Manual de identidad visual de DISA, red de 5 estaciones de servicio. Es un sitio estático (HTML, CSS y JavaScript sin dependencias) que se abre directo en el navegador o se publica con GitHub Pages.

## Contenido

**Fundamentos**
01 Esencia de marca · 02 Logotipo y versiones · 03 Paleta cromática · 04 Sistema tipográfico · 05 Recurso gráfico: el colibrí · 06 Trazo gráfico · 07 Estilo fotográfico · 08 Tono de comunicación

**Aplicaciones**
09 Papelería institucional · 10 Cartelería y afiches · 11 Señalética: orientadores · 12 Redes sociales (12 posteos, 7 historias, perfil) · 13 Tienda y merchandising

## Estructura

```
manual-de-marca-disa/
├── index.html              Manual completo
├── css/manual.css          Estilos
├── js/manual.js            Fichas de color, tipografía, escalado de piezas y carruseles
└── assets/
    ├── logos/              Logotipo DISA y colibrí en SVG
    ├── fotos/              Fotografías de referencia
    └── fonts/              Plus Jakarta Sans Variable (woff2)
```

## Ver el manual

- **Local:** abrir `index.html` en el navegador. Si alguna imagen no carga, levantar un servidor local desde la carpeta: `python3 -m http.server` y entrar a `http://localhost:8000`.
- **GitHub Pages:** en el repositorio, ir a *Settings → Pages*, elegir la rama `main` y la carpeta `/ (root)`.

## Colores

| Nombre | HEX | RGB | CMYK (aprox.) |
|---|---|---|---|
| Celeste DISA | `#0064A4` | 0 · 100 · 164 | 100 · 39 · 0 · 36 |
| Azul profundo | `#0A2547` | 10 · 37 · 71 | 86 · 48 · 0 · 72 |
| Azul web | `#194988` | 25 · 73 · 136 | 82 · 46 · 0 · 47 |
| Verde colibrí | `#4BA84E` | 75 · 168 · 78 | 55 · 0 · 54 · 34 |
| Amarillo ruta | `#F9CF00` | 249 · 207 · 0 | 0 · 17 · 100 · 2 |
| Tinta | `#0E1B2E` | 14 · 27 · 46 | 70 · 41 · 0 · 82 |
| Gris suave | `#F3F6FA` | 243 · 246 · 250 | 3 · 2 · 0 · 2 |

Los azules y celestes son el color dominante; el amarillo se usa solo como acento.

## Tipografía

[Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans), variable de 200 a 800, redonda e itálica. Licencia SIL Open Font License 1.1.

## Notas

- Los logos SVG son vectorizaciones del logotipo. Para gran formato, usar el vectorial oficial de la marca.
- Las fotos son de referencia y en baja resolución. Para impresión, reemplazar por producción propia.
- Nombres, teléfonos, precios y promociones de las piezas son de ejemplo.
