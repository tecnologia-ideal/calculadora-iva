// Pruebas de aceptación: abren la pantalla en un navegador real, como lo haría una persona.
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: 'aceptacion',
  outputDir: 'resultados-aceptacion',
  reporter: [['list']],
  use: { screenshot: 'on' },
  projects: [
    { name: 'computadora', use: { ...devices['Desktop Chrome'] } },
    { name: 'celular', use: { ...devices['Pixel 7'] } },
  ],
});
