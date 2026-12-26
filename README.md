# Sorteos Roblox Argentina

## Publicarlo (GitHub + Netlify)

1. En github.com creá un repositorio nuevo (por ejemplo `sorteos-roblox-argentina`).
2. Elegí **uploading an existing file** y arrastrá **el contenido** de esta carpeta
   (`public`, `netlify`, `netlify.toml`, `package.json`, `README.md`). `netlify.toml` tiene que quedar en la raíz.
3. En app.netlify.com: **Add new project → Import an existing project → GitHub** y elegí el repositorio.
   Dejá la configuración como aparece (la toma de `netlify.toml`) y publicá.
4. En el proyecto de Netlify: **Project configuration → Environment variables → Add a variable**.
   Nombre `CLAVE_ADMIN`, valor: una clave larga que solo sepas vos.
5. En **Deploys**, tocá **Trigger deploy → Deploy project** para que tome la clave.

No sirve arrastrar la carpeta a Netlify Drop: las funciones se instalan al importar desde GitHub.

## Usarlo

- **Organizar:** escribí tu clave, pegá la lista y tocá *Sortear ganador*.
- **Compartir:** *Copiar enlace para compartir*, o pasá el código de 6 letras.
- **Ver:** cualquiera entra, pone el código y ve el sorteo. No necesita cuenta.

Quien tenga el código ve el título, el ganador y la lista de participantes: usá nombres de usuario,
no nombres reales ni datos personales.

Comunidad de fans, sin vínculo oficial con Roblox Corporation.
