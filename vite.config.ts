import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Connect, type Plugin } from 'vite'
import { localBusinessJsonLd } from './src/localBusiness.js'

const root = fileURLToPath(new URL('.', import.meta.url))

function extensionlessProjects(): Plugin {
  const rewrite: Connect.NextHandleFunction = (req, _res, next) => {
    const [path, query] = (req.url ?? '').split('?')
    if (path === '/projects' || path === '/projects/') {
      req.url = query ? `/projects.html?${query}` : '/projects.html'
    }
    next()
  }
  return {
    name: 'extensionless-projects',
    configureServer(server) {
      server.middlewares.use(rewrite)
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite)
    },
  }
}

function localBusinessSchema(): Plugin {
  return {
    name: 'local-business-schema',
    transformIndexHtml(html) {
      const tag = `<script type="application/ld+json">${localBusinessJsonLd()}</script>`
      return html.replace('</head>', `  ${tag}\n  </head>`)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), extensionlessProjects(), localBusinessSchema()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        projects: resolve(root, 'projects.html'),
      },
    },
  },
})
