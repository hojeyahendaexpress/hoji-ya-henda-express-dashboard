import { defineConfig } from 'orval';

export default defineConfig({
  apiClient: {
    input: 'https://hoji-ya-henda-express-backend.onrender.com/docs-json',
    output: {
      target: './src/services/generated/api.ts',
      schemas: './src/services/generated/model',
      client: 'react-query',
      mode: 'split',
      httpClient: 'axios',
    },
  },
  apiSchemas: {
    input: 'https://hoji-ya-henda-express-backend.onrender.com/docs-json',
    output: {
      client: 'zod',
      mode: 'split',
      target: './src/services/generated/schemas.ts',
    },
  },
});
