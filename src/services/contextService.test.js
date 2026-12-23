import { afterEach, describe, expect, it, jest } from '@jest/globals';
import { clearServices, getService, setService } from './contextService.js';

afterEach(() => {
    clearServices();
});

describe('Context service registry', () => {
    it('stores and retrieves a service by key', () => {
        const apiService = {
            fetch: jest.fn(async () => new Response())
        };

        setService('apiService', apiService);

        expect(getService('apiService')).toBe(apiService);
        expect(window.arpadroidContext.get('apiService')).toBe(apiService);
    });

    it('does not replace an existing service', () => {
        const firstService = { fetch: jest.fn(async () => new Response()) };
        const secondService = { fetch: jest.fn(async () => new Response()) };

        setService('apiService', firstService);
        setService('apiService', secondService);

        expect(getService('apiService')).toBe(firstService);
    });

    it('returns the default API and router services when unregistered', () => {
        expect(typeof getService('apiService').fetch).toBe('function');
        expect(typeof getService('router').go).toBe('function');
        expect(typeof getService('router').isPopState).toBe('function');
    });

    it('clears registered services', () => {
        setService('apiService', { fetch: jest.fn(async () => new Response()) });

        clearServices();

        expect(window.arpadroidContext.size).toBe(0);
        expect(getService('apiService')).not.toBeUndefined();
    });
});
