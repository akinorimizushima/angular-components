import { defineConfig } from 'vite';
import angular from '@analogjs/vite-plugin-angular';
import { playwright } from '@vitest/browser-playwright';

export default defineConfig(({ mode }) => ({
    plugins: [angular()],
    optimizeDeps: {
        include: [
            '@angular/compiler',
            '@angular/core/testing',
            '@angular/platform-browser-dynamic/testing',
            '@analogjs/vitest-angular/setup-snapshots',
            '@analogjs/vitest-angular/setup-testbed'
        ]
    },
    test: {
        globals: true,
        include: ['src/**/*.browser.spec.ts'],
        reporters: ['default'],
        browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }],
        },
    },
}));
