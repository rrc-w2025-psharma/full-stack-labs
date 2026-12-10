# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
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

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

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

---

## Lab 5.2 – TanStack Query

### 1. What change did I want to make?

I wanted to change the way my application gets data from the backend. Before this lab, I was using useEffect and useState to fetch and store the employees and organization roles. I wanted to make this process simpler and avoid fetching the same data again when it was not really needed.

### 2. What tools did I use?

For this lab, I used TanStack Query. I installed the package in my frontend and set up a QueryClientProvider in my main file. I then used useQuery to get the data from the backend. I also used cache invalidation so that the lists update whenever a new employee or role is added.

### 3. How does this change affect the user experience?

The application can now reuse data that has already been loaded instead of making unnecessary requests to the backend. I also added loading messages so users know when the data is being fetched. When a user adds a new employee or role, the list updates automatically without them having to refresh the page themselves.

### 4. How does this change affect my understanding of the app?

Before doing this lab, I mostly thought that useEffect and useState were enough to manage data in React. After using TanStack Query, I learned that there are other ways to handle data coming from a backend. It also helped me understand how caching works and how using an external library can make the code simpler.
