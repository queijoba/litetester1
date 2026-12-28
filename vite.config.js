import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import {startupBudget} from './scripts/startup-budget.mjs';

export default defineConfig({
  plugins: [react(), startupBudget()],
});
