# Portafolio — Elías Valenzuela

Portafolio personal de desarrollador full-stack, construido con React + Vite.
Estética inspirada en Final Fantasy IX. Bilingüe (ES/EN).

## Desarrollo local

```bash
npm install
npm run dev
```

Abre la URL que muestra la terminal (normalmente http://localhost:5173).

## Build de producción

```bash
npm run build      # genera la carpeta dist/
npm run preview    # previsualiza el build
```

## Despliegue en Vercel

1. Sube este proyecto a un repositorio en GitHub.
2. En vercel.com → "Add New Project" → importa el repositorio.
3. Vercel detecta Vite automáticamente (Framework Preset: Vite).
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy. En ~1-2 minutos tendrás tu URL.

## Editar contenido

Casi todo el contenido editable está al inicio de `src/App.jsx`:
- `CONTACT`: tus datos de contacto.
- `T`: todos los textos en español e inglés.
- `PROJECTS`: tus proyectos.
- `SKILLS`: tu stack.
- `T.es.timeline` / `T.en.timeline`: tu trayectoria.
