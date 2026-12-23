export type ServicesInterface = {
    router: RouterInterface;
    apiService: ApiInterface;
};

export type ApiInterface = {
    fetch: (url: string, options?: RequestInit) => Promise<Response>;
};

export type RouterInterface = {
    go: (path: string) => Promise<string | Record<string, any>>;
    getRoute: () => string;
    isPopState: () => boolean;
    off: (event: string, callback?: (...args: any[]) => void) => void;
    on: (event: string, callback?: (...args: any[]) => void) => (() => void) | undefined;
};
