import { AppRuntime } from "@/app/AppRuntime";
import { PluginManifest } from "./PluginManifest";
export interface RuntimePlugin {
    manifest: PluginManifest;
    setup(app: AppRuntime): void;
    teardown?(): void;
}
