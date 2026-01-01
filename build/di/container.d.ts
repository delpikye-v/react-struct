import { Constructor } from "@/core/types";
export declare class Container {
    private instances;
    resolve<T>(token: Constructor<T>): T;
}
