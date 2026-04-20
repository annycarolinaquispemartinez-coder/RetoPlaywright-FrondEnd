
# Reto de Automatización QA – FrontEnd: Sauce Demo

## Objetivo
Crear una suite de pruebas automatizadas para la aplicación web Sauce Demo ([https://www.saucedemo.com/](https://www.saucedemo.com/)) utilizando Playwright con Cucumber, implementando el patrón de diseño Page Object Model.

## Estructura del Proyecto
- `playwright.config.js`: Configuración de Playwright.
- `features/`: Archivos feature en Gherkin con los escenarios de prueba.
- `steps/`: Step definitions para Cucumber.
- `Test/CredencialesPOM.js`: Page Object Model para la página de login.
- `tests/OrangeHRM/`: Pruebas automatizadas de ejemplo.

## Instalación y Configuración
1. Clona el repositorio:
       ```bash
       git clone <URL_DEL_REPOSITORIO>
       cd RetoPlaywright
       ```
2. Instala las dependencias:
       ```bash
       npm install
       ```
3. Instala los navegadores de Playwright:
       ```bash
       npx playwright install
       ```

## Ejecución de Pruebas
### Ejecutar todos los escenarios con Cucumber:
```bash
npm run test
```


### Ejecutar pruebas Playwright (modo headed):
```bash
npm run test-visual
```

### Ejecutar solo el flujo de compras (LoginSauceDemo.spec.js en modo headed): 
```bash
npx playwright test tests/OrangeHRM/LoginSauceDemo.spec.js --headed
```
> **¿Quieres ver el flujo de pruebas más lento (paso a paso)?**
> 
> Abre el archivo `playwright.config.js` y descomenta la línea:
> ```js
> // slowMo: 10000, // Descomenta esta línea para ver los tests paso a paso (delay de 10 segundos entre acciones)
> ```
> (Está cerca de la línea 24). Así cada acción tendrá un delay de 10 segundos.


### Ejecutar LoginSauceDemo.spec.js desde el editor
Puedes abrir el archivo `tests/OrangeHRM/LoginSauceDemo.spec.js` en Visual Studio Code y hacer clic en el botón "Run Test" que aparece sobre cada test o sobre el archivo para ejecutarlo directamente desde el editor.

### Ver el reporte HTML:
```bash
npx playwright show-report
```

## Credenciales de Prueba
- Usuario estándar: `standard_user` / `secret_sauce`
- Usuario bloqueado: `locked_out_user` / `secret_sauce`

## Criterios de Aceptación Cubiertos
- El usuario puede iniciar sesión con credenciales válidas.
- El usuario no puede iniciar sesión con credenciales inválidas.
- El usuario bloqueado no puede iniciar sesión.
- El usuario puede agregar un producto al carrito desde la página de productos.
- El usuario puede ver los productos agregados en el carrito de compras.
- El usuario puede completar el proceso de compra hasta la confirmación.

## Estrategia de Automatización y Patrones Utilizados
- Se utiliza el patrón Page Object Model para mantener el código reutilizable y fácil de mantener.
- Los escenarios están escritos en Gherkin para claridad y legibilidad.
- Los steps de Cucumber están implementados en JavaScript y reutilizan los Page Objects.
















