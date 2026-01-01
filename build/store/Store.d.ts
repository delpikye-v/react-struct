type Listener<T> = (state: T) => void;
type ComputedFn<T> = (state: T) => any;
type AsyncComputedFn<T> = (state: T) => Promise<any>;
export declare class Store<T> {
    private state;
    private listeners;
    private computedMap;
    private asyncComputedMap;
    private asyncComputedCache;
    constructor(state: T);
    get(): T;
    set(partial: Partial<T>): void;
    subscribe(fn: Listener<T>): () => boolean;
    computed(key: string, fn: ComputedFn<T>): void;
    computedAsync(key: string, fn: AsyncComputedFn<T>): void;
    getComputed(key: string): any;
    private updateComputed;
    private updateAsyncComputed;
}
export {};
