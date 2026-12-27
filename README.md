# Portafolio — Aaron Ortiz

Portafolio personal de Aaron Ortiz, Ingeniero en Software. Reúne experiencia, formación, proyectos, habilidades y datos de contacto en un sitio estático bilingüe (ES/EN), con tema claro y oscuro.

## Contenido

- `index.html`: inicio, sobre mí, experiencia, formación, proyectos destacados, habilidades y contacto.
- `mas_proyectos.html`: catálogo completo con buscador por nombre, tecnología o descripción.
- `css/`: composición, paleta clara y tema oscuro.
- `js/app.js`: navegación, animaciones, contadores e indicador de desplazamiento.
- `js/lang.js`: traducciones ES/EN y preferencia guardada en `localStorage`.
- `js/temas.js`: selector de tema claro/oscuro.
- `js/chatbot.js`: asistente FAQ guiado, sin APIs externas.
- `js/email.js`: envío del formulario con EmailJS y mensajes de estado accesibles.
- `docs/CURRICULUM VITAE INGENIERO EN SOFTWARE.pdf`: currículum descargable.
- `img/`: capturas de los sistemas en WebP y los originales como respaldo.
- `herramientas/`: vistas internas para comparar paletas y tema.

## Ejecutar en local

No requiere compilación. Abre `index.html` o levanta un servidor estático:

```bash
python -m http.server 8000
```

Luego visita `http://localhost:8000`.

## Accesibilidad y rendimiento

- Enlace para saltar al contenido, landmarks (`main`, `nav`, `footer`) y jerarquía de encabezados.
- Objetivos táctiles de 44 px y etiquetas mono de 11 px como mínimo.
- Contraste validado en ambos temas; `prefers-reduced-motion` desactiva el movimiento.
- Imágenes en WebP con dimensiones explícitas y carga diferida fuera de la primera pantalla.
- Metadatos Open Graph/Twitter absolutos y `robots.txt`.

## Contacto

- Email: aronortiz90@yahoo.com
- Teléfono: +593 96 212 9090
- Quito, Ecuador
- GitHub: [@Aaron776](https://github.com/Aaron776)
