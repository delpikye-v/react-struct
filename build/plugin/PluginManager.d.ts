import { RuntimePlugin } from "./RuntimePlugin";
export declare class PluginManager {
    private plugins;
    register(plugin: RuntimePlugin): void;
    list(): import("./PluginManifest").PluginManifest[];
}
