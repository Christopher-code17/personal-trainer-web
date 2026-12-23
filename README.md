# Personal Trainer · versión web

**Página:** https://christopher-code17.github.io/personal-trainer-web/

Versión web de Personal Trainer para iPhone (que no deja instalar APK) y computadoras. En iPhone se abre en Safari y, desde **Compartir → «Agregar a pantalla de inicio»**, queda como una app más.

Este repositorio solo publica la app ya compilada, que es el mismo paquete que se instala solo en Android. El código fuente es privado. Cada 15 minutos revisa si hay una versión nueva, comprueba su huella (sha256), la deja en la rama `gh-pages` y GitHub Pages la publica ([`.github/workflows/publicar.yml`](.github/workflows/publicar.yml)).

La carpeta [`voz`](voz) tiene los audios del entrenador: frases cortas en español con seis voces para elegir (México, latino neutro y España), grabadas con modelos libres; los créditos están en [`voz/LEEME.txt`](voz/LEEME.txt). Los usan esta página y la app de Android.

No guarda secretos ni datos de usuarios. Los datos viven en Supabase, protegidos con cuenta y contraseña, y cada persona solo ve los suyos.
