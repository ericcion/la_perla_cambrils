# La Perla Cambrils

Web del apartamento La Perla en Cambrils. Astro genera una página estática con Tailwind CSS y GSAP.

## Editar la web

- En [src/pages/index.astro](src/pages/index.astro) están el contenido, la galería y el calendario. Los textos de los cuatro idiomas están en `T`, `formLabels`, `bookingCopy` y `A`. Revisa también el HTML en español que aparece durante la carga.
- La tabla de precios usa `rateRows`. El presupuesto se calcula con `monthRate` y los importes de limpieza, mascotas e impuestos. Al cambiar tarifas, revisa ambas partes.
- [src/styles/global.css](src/styles/global.css) contiene los estilos. La carpeta [images](images) incluye las imágenes locales. Las fotos de la galería se cargan desde el anuncio externo.

## Publicar

Al guardar un cambio en la rama `main` o fusionar una solicitud de cambios en ella, [GitHub Actions](https://github.com/ericcion/la_perla_cambrils/actions/workflows/deploy.yml) instala las dependencias, compila Astro y publica únicamente `dist/` en GitHub Pages. Si el proceso falla, revisa el registro de la ejecución. Puedes volver a lanzarlo con **Run workflow** en `main`.

GitHub Pages proporciona la dirección y la ruta base al compilar. Si cambias el dominio en **Settings → Pages**, vuelve a lanzar el flujo para actualizar los enlaces y el retorno del formulario. No hace falta subir archivos compilados. Los cambios hechos en el proyecto independiente de ChatGPT Sites no se sincronizan con GitHub.

## Desarrollo local

Usa Node.js 24 y ejecuta estos comandos desde la raíz del proyecto.

```sh
npm ci
npm run dev
```

Para comprobar la versión de producción, ejecuta `npm run build` y luego `npm run preview`. La disponibilidad se confirma por correo mediante FormSubmit. El calendario muestra un presupuesto orientativo.
