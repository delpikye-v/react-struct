export interface ModuleOptions {
    imports?: any[];
    providers?: any[];
}
export declare function Module(options: ModuleOptions): (constructor: any) => void;
