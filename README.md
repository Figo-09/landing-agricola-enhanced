# Landing Agrícola (Enhanced)

Proyecto React + Vite + TailwindCSS listo para desarrollar y desplegar.

## Qué incluye
- Diseño mejorado (hero, productos, modelo de mercado, testimonios, CTA, footer)
- Animaciones con Framer Motion
- Iconos con Lucide
- TailwindCSS configurado
- `vercel.json` configurado para servir `dist` como static site

## Uso local
1. Descomprime y entra al proyecto:
   ```
   cd landing-agricola-enhanced
   ```
2. Instala dependencias:
   ```
   npm install
   ```
3. Ejecuta en desarrollo:
   ```
   npm run dev
   ```
   Abre: http://localhost:5173

4. Genera la versión de producción:
   ```
   npm run build
   ```
   La carpeta `dist/` quedará lista.

## Nota sobre deploy (Vercel)
Hemos incluido `vercel.json` con `"outputDirectory": "dist"` para que Vercel sirva la carpeta `dist`.  
Si tu proyecto sigue mostrando errores de permisos al ejecutar `vite build` en Vercel, sigue esta recomendación:
- Ejecuta `npm run build` localmente y luego despliega la carpeta `dist/` manualmente (Netlify drag & drop o subir `dist` a un branch con GitHub Pages).
- Alternativa: usa Netlify (arrastrar `dist/` en Deploy) o configurar Vercel para "Other" framework y Output Directory `dist`.

Si quieres, te guío paso a paso para desplegar en Vercel o Netlify.

