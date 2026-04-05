# Site EGO

This is a React + TypeScript + Vite project, styled with Tailwind CSS and set up for Netlify deployment with Netlify Forms support.

## Features
- Modern React SPA (Single Page Application)
- TypeScript, Vite, Tailwind CSS
- Pre-built UI components (Radix UI, Lucide, etc.)
- Netlify Forms enabled (see below)
- Linting with ESLint

## Netlify Forms Setup
- A static form skeleton is provided in `__forms.html` at the project root. This is required for Netlify's build bot to detect the contact form, since the actual form is rendered by React at runtime.
- The form includes all required fields: name, email, phone, service, message, and honeypot spam protection.
- The React app submits the form via AJAX with the correct `form-name` and encoding. No changes to the app code are needed for Netlify Forms to work.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Lint

```bash
npm run lint
```

## Deploy
- Deploy to Netlify. Make sure the `__forms.html` file is present at the site root.
- Netlify Forms must be enabled in the Netlify dashboard.

## Git Setup
- Add a `.gitignore` file to exclude `node_modules`, build outputs, and environment files.

---

For more details, see the comments in the code and configuration files.
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
>>>>>>> f323142 (Initial commit: project setup, Netlify Forms, README, .gitignore)
