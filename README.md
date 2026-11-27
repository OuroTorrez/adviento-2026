# Diciembre, contigo

Calendario de adviento personal del 1 al 25 de diciembre de 2026. Las tarjetas se desbloquean según la fecha de Ciudad de México. El contenido de un día futuro no se envía al navegador.

## Añadir una carta o una foto

Edita la entrada del día en `src/data/advent-days.ts`:

```ts
{ day: 1, title: "Un título corto", letter: "Escribe aquí tu carta." }
```

Para añadir una foto, colócala en `content/advent/photos/` con el número del día en el nombre, por ejemplo `01.jpg`, y agrega `photo: "01.jpg"` a esa entrada. Se aceptan imágenes AVIF, GIF, JPEG, PNG y WebP. Puedes añadir `photoAlt` para describir la imagen con texto accesible.

Las fotos quedan fuera de `public/` y la ruta del servidor sólo las entrega una vez desbloqueado su día. Tras editar cartas o fotos, vuelve a desplegar el proyecto en Vercel.

## Desarrollo local

Requiere Node.js 20.9 o posterior.

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.
