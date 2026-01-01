import { Intent } from "@/intent/types";
export interface PluginContext {
    intent: {
        tap(fn: (intent: Intent) => void): void;
    };
    effect: {
        track(fn: (name: string, duration: number) => void): void;
    };
    store: {
        observe(fn: (storeId: string, nextState: any) => void): void;
    };
}
