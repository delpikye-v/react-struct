import { Container } from "@/di/container";
import { IntentBus } from "@/intent/IntentBus";
import { EffectManager } from "@/effect/EffectManager";
import { RuntimePlugin } from "@/plugin/Plugin";
import { Module } from "@/module/types";
export declare class AppRuntime {
    container: Container;
    intent: IntentBus;
    effect: EffectManager;
    private modules;
    use(plugin: RuntimePlugin): void;
    $on: (type: string, handler: Function) => void;
    $emit: (intent: import("..").Intent) => Promise<void>;
    $onIntent: (scope: string, type: string, handler: Function) => void;
    $emitIntent: (scope: string, type: string, payload?: any) => Promise<void>;
    useModule(module: Module): void;
    initModules(): Promise<void>;
    destroyModules(): void;
    getModule<T extends Module = Module>(name: string): T | undefined;
}
