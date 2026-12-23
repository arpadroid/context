import type { ServicesInterface } from './services/contextService.types.js';

export type ServiceInstanceType<Key extends ServicesKeyType = ServicesKeyType> = ServicesInterface[Key];

export type ServicesKeyType = keyof ServicesInterface;

export type SettableType<T = unknown> = T & {
    [key: string]: unknown;
};

declare global {
    interface Window {
        arpadroidContext: Map<ServicesKeyType, SettableType | unknown>;
    }
}
