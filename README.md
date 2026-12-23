# README - **_`@arpadroid/context`_**

![version](https://img.shields.io/badge/version-0.0.2-lightblue)
![node version](https://img.shields.io/badge/node-%3E%3D22.22.0-lightyellow)
![npm version](https://img.shields.io/badge/npm-%3E%3D10.9.3-pink)

> **_Links:_** 🌐 [Repository](https://github.com/arpadroid/context) | 📝 [Changelog](CHANGELOG.md) | 🐛 [Issues](https://github.com/arpadroid/context/issues) | 🤝 [Contributing](#contributing)

> Browser-global service registry for Arpadroid packages. Register typed router and API services once, then retrieve them from any package sharing the page context.

## ✨ Features

🌐 **Shared Context** - Stores services on `window.arpadroidContext` so separately bundled packages share one registry<br>
🔀 **Service Routing** - Provides stable `router` and `apiService` service keys<br>
🛟 **Fallbacks** - Supplies browser defaults until an application registers implementations<br>
🎯 **Type Inference** - Preserves the service interface selected by the literal key<br>
🧹 **Test Isolation** - `clearServices()` resets the shared registry

## 📦 Installation

```bash
npm install @arpadroid/context
```

Node.js 22.22 or newer and npm 10.9.3 or newer are supported for installation and development. Runtime use targets browsers with `window` and the Fetch API available.

## 🚀 Quick Start

```javascript
import { clearServices, getService, setService } from '@arpadroid/context';

clearServices();

const apiService = {
    async fetch(url, options) {
        return fetch(url, options);
    }
};

setService('apiService', apiService);
console.log(getService('apiService') === apiService); // true
```

Registration is first-write-wins. Call `clearServices()` before replacing an existing service.

If a service is not registered, `getService('apiService')` returns a default wrapper around `fetch`, and `getService('router')` returns a default browser router with `go`, `getRoute`, `isPopState`, `on`, and `off` methods.

## 📦 Subpath Exports

The Arpadroid build configuration subpath is available to development tooling:

```javascript
import config from '@arpadroid/context/arpadroid.config';
```

This configuration subpath returns `{ deps: [], buildType: 'library', buildTypes: true }` and is not needed by browser runtime consumers.

## 📖 API Reference

### `setService(key, instance)`

Registers a supported service if no service is already stored for that key.

### `getService(key)`

Returns the registered service or its default implementation. The TypeScript return type is inferred from the key:

```typescript
const router = getService('router');
router.go('/account');

const apiService = getService('apiService');
apiService.fetch('/api/account');
```

### `clearServices()`

Clears every registered service from the shared browser registry.

## 🎯 Module Format and Types

The package is ESM-only (`"type": "module"`) and uses `exports.types` for generated declarations. The root exports `setService`, `getService`, and `clearServices` plus `ServicesKeyType`, `ServiceInstanceType`, `ApiInterface`, and `RouterInterface` types.

Importing the package initializes `window.arpadroidContext` when it is absent, so `sideEffects: true` is intentional. The package has no CSS, assets, or CLI commands.

The `@arpadroid/module` peer is development/build tooling used for the Arpadroid configuration and lifecycle scripts. It is not referenced by the public root declaration barrel.

## 🧑‍💻 Development

```bash
npm ci
npm run clean
npm install
npm run build
npm run check:types
npm run lint
npm test
```

`clean` uses the standard `arpadroid-clean` lifecycle and removes installed dependencies, so reinstall immediately before invoking any `arpadroid-*` command. `prepublishOnly` runs build, type, lint, and test gates against the installed release environment.

<div id="contributing"></div>

## 🤝 Contributing

This project has specific architectural goals. If you would like to contribute:

1. **[Open an issue](https://github.com/arpadroid/context/issues/new)** describing your proposal.
2. Wait for maintainer feedback before coding.
3. PRs without prior discussion may be closed.

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.
