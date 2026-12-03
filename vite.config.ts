import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'image-mime-fix',
        configureServer(server) {
          server.middlewares.use(async (req, res, next) => {
            if (!req.url) return next();
            const cleanUrl = decodeURIComponent(req.url.split('?')[0]);
            
            // Handle images in /images/ or root
            if (
              cleanUrl.startsWith('/images/') ||
              cleanUrl === '/images/m' ||
              cleanUrl === '/images/0' ||
              cleanUrl.endsWith('.png') ||
              cleanUrl.endsWith('.jpg') ||
              cleanUrl.endsWith('.jpeg') ||
              cleanUrl.endsWith('.svg')
            ) {
              try {
                const fs = await import('fs');
                let filePath = path.join(process.cwd(), 'public', cleanUrl.replace(/^\//, ''));
                if (!fs.existsSync(filePath)) {
                  filePath = path.join(process.cwd(), cleanUrl.replace(/^\//, ''));
                }
                if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
                  const buffer = fs.readFileSync(filePath);
                  // Check JPEG (0xFF, 0xD8)
                  if (buffer.length >= 2 && buffer[0] === 0xff && buffer[1] === 0xd8) {
                    res.setHeader('Content-Type', 'image/jpeg');
                    res.end(buffer);
                    return;
                  }
                  // Check PNG (\x89PNG\r\n\x1a\n)
                  if (buffer.length >= 8 && buffer.slice(0, 8).toString('hex') === '89504e470d0a1a0a') {
                    res.setHeader('Content-Type', 'image/png');
                    res.end(buffer);
                    return;
                  }
                  // Check SVG
                  const str = buffer.slice(0, 200).toString('utf8').trim();
                  if (str.startsWith('<svg') || str.startsWith('<?xml')) {
                    res.setHeader('Content-Type', 'image/svg+xml');
                    res.end(buffer);
                    return;
                  }
                }
              } catch {
                // fallback to next()
              }
            }
            next();
          });
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
