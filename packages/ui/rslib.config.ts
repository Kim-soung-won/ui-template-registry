import { pluginReact } from '@rsbuild/plugin-react';
import { defineConfig } from '@rslib/core';
import path from "path";
import { fileURLToPath } from "url";
import pkg from "./package.json" with { type: "json" };

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const safeVersion = pkg.version.replace(/\./g, '_');

export default defineConfig({
  source: {
    entry: {
      index: "./src/index.tsx",
    },
  },
  lib: [
    {
      format: 'esm',
      output: {
        distPath: {
          root: './dist/esm',
        },
      },
      dts: true, 
    },
    {
      format: 'cjs',
      output: {
        distPath: {
          root: './dist/cjs',
        },
      },
      dts: true, 
    },
  ],
  output: {
    target: 'web',
    injectStyles: true,
    dataUriLimit: 0,
    filename: {
      js: `[name].js`,
      image: `[name].v${safeVersion}.[contenthash:8].[ext]`,
      font: `[name].v${safeVersion}.[contenthash:8].[ext]`,
      css: `[name].v${safeVersion}.[contenthash:8].css`,
    }
  },
  // 버전별 css 모듈 네이밍 설정
  tools: {
    rspack: (config, { addRules }) => {
      if (config.module?.rules) {
        config.module.rules.forEach(rule => {
          if (rule && typeof rule === 'object' && 'test' in rule && rule.test?.toString().includes('css')) {
            if (Array.isArray(rule.use)) {
              rule.use.forEach(use => {
                if (typeof use === 'object' && use.loader?.includes('css-loader')) {
                  use.options = {
                    ...(use.options as Record<string, any> || {}),
                    url: false, // URL 처리 비활성화
                  };
                }
              });
            }
          }
        });
      }

      return config;
    },
  },
  plugins: [pluginReact()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
      "@/app": path.resolve(__dirname, "src/app"),
      "@/components": path.resolve(__dirname, "src/components"),
      "@/assets": path.resolve(__dirname, "src/assets"),
      "@/entities": path.resolve(__dirname, "src/entities"),
      "@/features": path.resolve(__dirname, "src/features"),
      "@/pages": path.resolve(__dirname, "src/pages"),
      "@/shared": path.resolve(__dirname, "src/shared"),
      "@/widgets": path.resolve(__dirname, "src/widgets"),
      "@/fonts": path.resolve(__dirname, "src/assets/fonts"),
    },
  },
});
