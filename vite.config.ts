import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      {
        name: 'copy-static-samb-site',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          const assetsSrc = path.resolve(__dirname, 'assets');
          const assetsDist = path.resolve(distDir, 'assets');
          if (fs.existsSync(assetsSrc)) {
            fs.cpSync(assetsSrc, assetsDist, {recursive: true, force: true});
          }
          const htmlFiles = [
            'latar-belakang.html',
            'profil-korporat.html',
            'perkhidmatan.html',
            'pelanggan.html',
            'berita-pengumuman.html',
            'integriti.html',
            'aduan-awam.html',
            'hubungi-kami.html',
          ];
          for (const file of htmlFiles) {
            const srcFile = path.resolve(__dirname, file);
            if (fs.existsSync(srcFile)) {
              fs.copyFileSync(srcFile, path.resolve(distDir, file));
            }
          }
        },
      },
    ],
    server: {
      port: 3000,
      host: '0.0.0.0',
      allowedHosts: true as const,
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
