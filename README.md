# slon-ui-shared-components

Бібліотека компонентів проект SLON

Перед початком роботи потрібно створити файл .env та додати адресу VITE_RESOURCE_URL та VITE_STORYBOOK_RESOURCE_URL
Важливо! Непотрібно додавати URL_SCHEME (http чи https) до адреси

Для роботи компоненту ExchangeRates необхідно задати адресу VITE_EXCHAGE_RATES_URL

```.env
VITE_RESOURCE_URL=localhost:5100/shared/components
VITE_STORYBOOK_RESOURCE_URL=localhost:6006
VITE_EXCHAGE_RATES_URL=http://dev.taxi-beton.ua/api/utils/exchange-rates
```

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur) + [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin).

## Customize configuration

See [Vite Configuration Reference](https://vitejs.dev/config/).

## Project Setup

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

### Compile and Minify for Production

```sh
pnpm build
```

### Unit test

```sh
pnpm test:unit
```

### Code format

```sh
pnpm format
```
