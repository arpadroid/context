/**
 * @typedef {import('./contextService.types.js').RouterInterface} RouterInterface
 * @typedef {import('./contextService.types.js').ServicesInterface} ServicesInterface
 * @typedef {import('../types.js').ServiceInstanceType} ServiceInstanceType
 * @typedef {import('../types.js').ServicesKeyType} ServicesKeyType
 */

// !window && (window = {});
/** @type {Map<ServicesKeyType, any>} */
const services = window.arpadroidContext || new Map();
window.arpadroidContext = services;

// Default services logic
/** @type {ServicesInterface} */
const defaultServices = {
    apiService: {
        fetch: (url, options) => {
            console.warn(`Default API service: fetching ${url}`);
            return fetch(url, options);
        }
    },
    router: {
        go: path => {
            console.warn(`Default router: navigating to ${path}`);
            window.location.assign(path);
            return Promise.resolve(path);
        },
        getRoute: () => window.location.href,
        isPopState: () => false,
        off: event => console.warn(`Default router: 'off' method called for event '${event}'`),
        on: event => {
            console.warn(`Default router: 'on' method called for event '${event}'`);
        }
    }
};

/**
 * Registers a service in the context.
 * @template {ServicesKeyType} Key
 * @param {Key} key - Selects the service contract to register.
 * @param {ServicesInterface[Key]} instance - Implementation stored for the selected contract.
 */
export function setService(key, instance) {
    if (services.has(key)) {
        return;
    }
    services.set(key, instance);
}

/** @type {Record<string, any>} */
const defaultNotifiedServices = {};

/**
 * Retrieves a service from the context. If not registered, falls back to the default service.
 * @template {ServicesKeyType} Key
 * @param {Key} key - Selects the service contract to retrieve.
 * @returns {ServicesInterface[Key]} - The registered implementation or the matching fallback.
 */
export function getService(key) {
    if (!services.has(key)) {
        if (!defaultNotifiedServices[key]) {
            defaultNotifiedServices[key] = true;
        }
        return defaultServices[key] || null;
    }
    return services.get(key);
}

/**
 * Clears all registered services (useful for testing or resets).
 */
export function clearServices() {
    services.clear();
}
