import { AppRuntime } from "@/app/AppRuntime";
export interface Module {
    name: string;
    dependencies?: string[];
    setup(app: AppRuntime): void;
    onInit?(app: AppRuntime): void;
    onDestroy?(): void;
    onModuleLoaded?(depModule: any): void;
}
