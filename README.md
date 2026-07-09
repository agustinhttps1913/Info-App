# Bitácora de Proyecto — Trabajo de Estadística

App simple y minimalista para hacer seguimiento de las 4 fases del trabajo (Excel + video + defensa). No necesita servidor ni build: es HTML/CSS/JS puro.

## Qué hace

- Lista las tareas divididas en las 4 fases, cada una con su color.
- Checkboxes para ir marcando lo que ya está hecho (se guardan en el navegador).
- Barra de **avance de trabajo**: % de tareas completadas sobre el total.
- Barra de **tiempo transcurrido**: % del plazo consumido entre la fecha de inicio y la fecha de entrega, configurables desde el ⚙ del encabezado.
- Cada fase se puede colapsar y muestra su propio mini-progreso.
- Botón para reiniciar el checklist si querés empezar de nuevo.

## Cómo subirlo a GitHub y publicarlo

1. Creá un repositorio nuevo en GitHub (puede ser público o privado, pero para usar GitHub Pages gratis conviene público).
2. Subí estos tres archivos a la raíz del repositorio: `index.html`, `style.css`, `script.js`.
   - Por interfaz web: botón "Add file" → "Upload files" → arrastrás los tres archivos → "Commit changes".
   - Por consola:
     ```bash
     git init
     git add index.html style.css script.js README.md
     git commit -m "Bitácora de proyecto"
     git branch -M main
     git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
     git push -u origin main
     ```
3. Andá a **Settings → Pages** del repositorio.
4. En "Source" elegí la rama `main` y la carpeta `/root`, guardá.
5. GitHub te va a dar una URL tipo `https://TU_USUARIO.github.io/TU_REPO/`. En unos minutos la app queda online.

## Notas

- Los datos (tareas marcadas, fechas, nombre de grupo) se guardan en `localStorage`, es decir, en el navegador de cada persona que abre la página. Si varios integrantes del grupo entran desde sus propias computadoras, cada uno va a ver su propia copia del progreso — no se sincroniza automáticamente entre personas.
- Si necesitás editar las tareas o las fases, todo el contenido está en el bloque `PHASES` al principio de `script.js`, es un array fácil de modificar.
- La fecha límite de entrega ya viene precargada como 03/08/2026, pero se puede cambiar en cualquier momento desde el panel de configuración (⚙).
