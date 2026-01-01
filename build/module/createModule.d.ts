import { AppRuntime } from "@/app/AppRuntime";
import { Module } from "./types";
export declare function createModule(module: Module): Module;
export declare function initModule(app: AppRuntime, module: Module): void;
