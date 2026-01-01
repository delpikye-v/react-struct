export type PluginCapability = "intent" | "effect" | "store" | "ui" | "devtools";
export interface PluginManifest {
    id: string;
    name: string;
    version: string;
    description?: string;
    author?: string;
    homepage?: string;
    license?: string;
    capabilities: PluginCapability[];
    runtime: {
        minVersion: string;
    };
    pricing?: {
        type: "free" | "paid" | "trial";
    };
}
