# Aplicación de Microfrontends con Module Federation

Esta aplicación demuestra el uso de microfrontends utilizando Module Federation de Rspack y Styled Components.

## Estructura del Proyecto

- **main**: Aplicación host que integra los microfrontends
- **moduleProducts**: Microfrontend que expone un componente de productos
- **moduleUser**: Microfrontend que expone un componente de usuarios

## Puertos

- main: http://localhost:3000
- moduleUser: http://localhost:3001
- moduleProducts: http://localhost:3002

## Instalación

Instalar dependencias en todos los módulos:

```bash
# Instalar dependencias en moduleUser
cd moduleUser
pnpm install

# Instalar dependencias en moduleProducts
cd ../moduleProducts
pnpm install

# Instalar dependencias en main
cd ../main
pnpm install
```

## Ejecución

**IMPORTANTE**: Los microfrontends deben estar corriendo ANTES de iniciar la aplicación principal.

### Terminal 1 - moduleUser
```bash
cd moduleUser
pnpm start
```

### Terminal 2 - moduleProducts
```bash
cd moduleProducts
pnpm start
```

### Terminal 3 - main
```bash
cd main
pnpm start
```

Luego abre http://localhost:3000 en tu navegador.

## Tecnologías Utilizadas

- **React 19**: Framework de UI
- **Rspack**: Bundler de alto rendimiento
- **Module Federation**: Para compartir código entre aplicaciones
- **Styled Components**: Para estilos con CSS-in-JS
- **TypeScript**: Para tipado estático

## Características

### moduleProducts
- Muestra un catálogo de productos con información detallada
- Diseño con gradiente morado
- Cards responsivos con efectos hover
- Indicador de stock

### moduleUser
- Muestra un equipo de trabajo
- Diseño con gradiente rosa
- Avatares personalizados
- Indicadores de estado (activo/inactivo)

### main
- Integra ambos microfrontends
- Manejo de errores con ErrorBoundary
- Loading states con Suspense
- Diseño cohesivo con Styled Components

## Module Federation

La configuración de Module Federation permite:

1. **moduleProducts** expone: `./Products`
2. **moduleUser** expone: `./User`
3. **main** consume ambos módulos remotos

Todas las dependencias compartidas (React, ReactDOM, Styled Components) se comparten entre los módulos para evitar duplicación.
