import { AppRuntime } from "@/app/AppRuntime";
export interface RuntimePlugin {
    setup(app: AppRuntime): void;
    teardown?(): void;
}
