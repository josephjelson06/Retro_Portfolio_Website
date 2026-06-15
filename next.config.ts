import type {NextConfig} from 'next';
import fs from 'fs';
import path from 'path';

// Let's recursively find any PNG or JPG files in the entire hierarchy
console.log("=== RECURSIVE FILE SEARCH ===");
function findFiles(dir: string, depth = 0) {
  if (depth > 4) return;
  try {
    const list = fs.readdirSync(dir);
    for (const item of list) {
      if (item === 'node_modules' || item === '.next' || item === '.git') continue;
      const fullPath = path.join(dir, item);
      let isDir = false;
      try {
        isDir = fs.statSync(fullPath).isDirectory();
      } catch (e) {}
      if (isDir) {
        findFiles(fullPath, depth + 1);
      } else {
        if (item.endsWith('.png') || item.endsWith('.jpg') || item.endsWith('.jpeg')) {
          console.log(`FOUND IMAGE: ${fullPath} (${fs.statSync(fullPath).size} bytes)`);
        }
      }
    }
  } catch (e: any) {
    console.log(`Error reading dir ${dir}: ${e.message}`);
  }
}

findFiles('./');
findFiles('/workspace');
try {
  const contents = fs.readdirSync('/');
  console.log("Root files: " + contents.join(', '));
  contents.forEach(val => {
    if (val.includes('input_file')) {
      console.log(`FOUND ROOT INPUT FILE: /${val}`);
    }
  });
} catch (e: any) {
  console.log(`Root read error: ${e.message}`);
}

// Ensure public folder exists
const publicDir = path.join(process.cwd(), 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

// Automatically copy input files from / if found
try {
  const rootFiles = fs.readdirSync('/');
  rootFiles.forEach(f => {
    if (f.startsWith('input_file') && (f.endsWith('.png') || f.endsWith('.jpg') || f.endsWith('.jpeg'))) {
      const src = `/${f}`;
      const dest = path.join(publicDir, f);
      fs.copyFileSync(src, dest);
      console.log(`COPIED COMPLETED: ${src} -> ${dest}`);
    }
  });
} catch (e: any) {
  console.log("Copy error: " + e.message);
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Allow access to remote image placeholder.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**', // This allows any path under the hostname
      },
    ],
  },
  output: 'standalone',
  transpilePackages: ['motion'],
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
