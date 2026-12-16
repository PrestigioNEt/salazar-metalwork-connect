# Aluminios Salazar

Landing comercial para cerrajería y carpintería metálica, construida con React, TypeScript, TanStack Start, Vite y Tailwind CSS.

## Desarrollo local

```sh
npm install
cp .env.example .env
npm run dev
```

Comprobaciones disponibles:

```sh
npm run test
npm run lint
npm run build
```

## Datos comerciales

La configuración está centralizada en `src/config/site.ts` y el catálogo en `src/config/content.ts`.

Antes de la publicación comercial hay que facilitar:

- Teléfono y WhatsApp en formato internacional.
- NIF y domicilio profesional del titular para el aviso legal y la política de privacidad.
- Fotografías reales si se desea sustituir las referencias visuales provisionales.

No se muestran números, direcciones, horarios, certificaciones ni cifras comerciales inventadas. El botón flotante de WhatsApp permanece oculto hasta configurar su número.

## Variables de entorno

Copia `.env.example` y configura solo los valores disponibles:

- `VITE_PHONE_NUMBER`: teléfono público.
- `VITE_WHATSAPP_NUMBER`: WhatsApp con prefijo internacional.
- `VITE_INQUIRY_ENDPOINT`: URL HTTPS opcional para recibir formularios.

Las variables `VITE_*` quedan incorporadas al código del navegador: no deben contener secretos.

## Formularios

Sin `VITE_INQUIRY_ENDPOINT`, ambos formularios están en modo demostración. Validan los campos y preparan un borrador `mailto:`; no almacenan datos ni muestran una confirmación de envío. Las fotografías no se adjuntan automáticamente al correo y se informa de ello a la persona usuaria.

Con un endpoint configurado, se envía `POST multipart/form-data`. Los campos incluyen `formType`, los datos del formulario y, en presupuestos, archivos repetidos bajo la clave `photos`. Cualquier respuesta 2xx se considera recepción confirmada; los errores muestran un aviso y conservan los datos.

El servicio receptor debe implementar validación de servidor, límites de tamaño, protección contra abuso, almacenamiento seguro y una política de privacidad actualizada.

## Netlify

El repositorio incluye `netlify.toml` con:

- Compilación: `npm run build`.
- Publicación: `dist`.

El sistema de compilación detecta Netlify y activa su adaptador de despliegue. Las páginas legales se renderizan mediante la aplicación, por lo que no se añade una redirección SPA que pudiera interceptar recursos o rutas.

Pasos:

1. Sincroniza el proyecto con GitHub desde Lovable.
2. En Netlify, elige **Add new site → Import an existing project** y selecciona el repositorio.
3. Conserva la configuración de `netlify.toml`.
4. Añade las variables de entorno en **Site configuration → Environment variables**.
5. Publica y prueba `/`, `/privacidad`, `/aviso-legal` y `/cookies`, recargando cada ruta directamente.

No se ha conectado ni publicado en una cuenta externa desde este proyecto.

## SEO y dominio

Cada ruta tiene título, descripción, Open Graph y canonical propios. La portada incorpora datos estructurados `LocalBusiness` únicamente con información confirmada.

El sitemap debe generarse cuando exista un dominio público definitivo; no se utiliza una URL provisional. Después, añade su directiva a `public/robots.txt`.

## Contenido legal

Los textos de `/privacidad`, `/aviso-legal` y `/cookies` son editables y describen el funcionamiento actual. Deben revisarse y completarse con los datos fiscales reales antes de la publicación comercial y siempre que cambie un proveedor o una integración.
