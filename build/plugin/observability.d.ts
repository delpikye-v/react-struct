import { AppRuntime } from "@/app/AppRuntime";
import { RuntimePlugin } from "@/plugin/Plugin";
export declare class ObservabilityPlugin implements RuntimePlugin {
    setup(app: AppRuntime): void;
}
