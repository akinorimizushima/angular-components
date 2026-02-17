/// <reference types="vitest" />
import { defineConfig } from 'vite';
import angular from '@analogjs/vite-plugin-angular';
import { playwright } from '@vitest/browser-playwright';

export default defineConfig(({ mode }) => ({
    plugins: [angular()],
    test: {
        globals: true,
        setupFiles: ['src/test-setup-browser.ts'],
        include: ['src/**/*.browser.spec.ts'],
        reporters: ['default'],
        browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }],
        },
        pool: 'forks',
    },
}));
