# La Perla Cambrils

Web del apartamento La Perla en Cambrils. Astro genera una página estática con Tailwind CSS y GSAP.

## Editar la web

- En [src/pages/index.astro](src/pages/index.astro) están el contenido, la galería y el calendario. Los textos de los cuatro idiomas están en `T`, `bookingCopy` y `A`. Revisa también el HTML en español que aparece durante la carga.
- En `nightlyCents` se configura el precio por noche de cada mes en céntimos, con limpieza e IVA incluidos. El calendario y el presupuesto usan los mismos importes. La fecha de salida no se cobra.
- `priceStay` suma las noches por fecha. A partir de cinco noches en total se descuenta un 10 % solo a las noches de abril, mayo, septiembre y octubre. El descuento se redondea una vez y excluye la tasa y las mascotas.
- La variable `whatsappUrl` contiene el teléfono de contacto en formato internacional. Los enlaces preparan un mensaje con las fechas, los huéspedes, el presupuesto y el comentario opcional. El visitante lo revisa y envía desde WhatsApp.
- [src/styles/global.css](src/styles/global.css) contiene los estilos. La carpeta [images](images) incluye las imágenes locales. Las fotos de la galería se cargan desde el anuncio externo.

## Publicar

Al guardar un cambio en la rama `main` o fusionar una solicitud de cambios en ella, [GitHub Actions](https://github.com/ericcion/la_perla_cambrils/actions/workflows/deploy.yml) instala las dependencias, compila Astro y publica únicamente `dist/` en GitHub Pages. Si el proceso falla, revisa el registro de la ejecución. Puedes volver a lanzarlo con **Run workflow** en `main`.

GitHub Pages proporciona la dirección y la ruta base al compilar. Si cambias el dominio en **Settings → Pages**, vuelve a lanzar el flujo para actualizar las rutas de los recursos. No hace falta subir archivos compilados. Los cambios hechos en el proyecto independiente de ChatGPT Sites no se sincronizan con GitHub.

## Desarrollo local

Usa Node.js 24 y ejecuta estos comandos desde la raíz del proyecto.

```sh
npm ci
npm run dev
```

Para comprobar la versión de producción, ejecuta `npm run build` y luego `npm run preview`. La disponibilidad se confirma por WhatsApp. El calendario muestra un presupuesto orientativo.
