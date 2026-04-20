Feature: Criterios de aceptación para Sauce Demo
  Como cliente de Sauce Demo,
  Quiero poder iniciar sesión, agregar productos al carrito y completar una compra
  Para poder adquirir los productos que necesito

  Scenario: El usuario puede iniciar sesión con credenciales válidas
    Given el usuario está en la página de login
    When el usuario ingresa el nombre de usuario "standard_user" y la contraseña "secret_sauce"
    Then el usuario debería ver la página de productos
  @this
  Scenario: El usuario no puede iniciar sesión con credenciales inválidas
    Given el usuario está en la página de login
    When el usuario ingresa el nombre de usuario "invalid_user" y la contraseña "invalid_pass"
    Then el usuario debería ver un mensaje de error de login

  Scenario: El usuario bloqueado no puede iniciar sesión
    Given el usuario está en la página de login
    When el usuario ingresa el nombre de usuario "locked_out_user" y la contraseña "secret_sauce"
    Then el usuario debería ver un mensaje de error de login

  Scenario: El usuario puede agregar un producto al carrito desde la página de productos
    Given el usuario ha iniciado sesión como "standard_user" con contraseña "secret_sauce"
    When el usuario agrega el producto "Sauce Labs Backpack" al carrito
    Then el producto "Sauce Labs Backpack" debería aparecer en el carrito

  Scenario: El usuario puede ver los productos agregados en el carrito de compras
    Given el usuario ha agregado productos al carrito
    When el usuario navega al carrito de compras
    Then el usuario debería ver los productos agregados en el carrito

  Scenario: El usuario puede completar el proceso de compra hasta la confirmación
    Given el usuario tiene productos en el carrito
    When el usuario completa el proceso de compra
    Then el usuario debería ver un mensaje de confirmación de compra exitosa
