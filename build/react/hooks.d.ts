export declare function useModule(moduleClass: any): unknown;
export declare function useEffectIntent(intentType: string, payload?: any): () => Promise<void>;
export declare function useComputed<T>(store: {
    getComputed: (key: string) => T;
    subscribe: any;
}, key: string): T;
