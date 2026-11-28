import { TextDecoder, TextEncoder } from "node:util";
import { CssImporter } from "@jaisocx/css-importer";
import { WorkspaceBuilderInterface } from "./workspace_builder_interfaces/WorkspaceBuilderInterface.ts";
export declare class WorkspaceBuilderCls implements WorkspaceBuilderInterface {
    isLocalDevelopment: number;
    textEncoder: TextEncoder;
    textDecoder: TextDecoder;
    cssImporters: CssImporter[];
    absolutePathToProjectRoot: any;
    relativePathFromRootTsConfigCatalogPath: any;
    absolutePathFromRootTsConfigCatalogPath: any;
    relativePathFromRootLintCatalog: any;
    absolutePathFromRootLintCatalog: any;
    relativePathFromRootWww: any;
    absolutePathFromRootWww: any;
    buildCjsCatalogName: any;
    buildEsmCatalogName: any;
    buildSimpleCatalogName: any;
    _typeToConsole: boolean;
    _hasException: boolean;
    _poc_log_infos: any[];
    constructor();
    getIsLocalDevelopment(): number;
    setIsLocalDevelopment(isLocalDevelopment: number): WorkspaceBuilderInterface;
    setAbsolutePathToProjectRoot(projectRoot: any): WorkspaceBuilderInterface;
    setAbsolutePath(propertyName: any, relativePath: any): WorkspaceBuilderInterface;
    setRelativePathFromRootTsConfigCatalogPath(relativePath: any): WorkspaceBuilderInterface;
    setRelativePathFromRootLintCatalog(relativePath: any): WorkspaceBuilderInterface;
    setRelativePathFromRootWww(relativePath: any): WorkspaceBuilderInterface;
    setBuildCjsCatalogName(catalogName: any): WorkspaceBuilderInterface;
    setBuildEsmCatalogName(catalogName: any): WorkspaceBuilderInterface;
    setBuildSimpleCatalogName(catalogName: any): WorkspaceBuilderInterface;
    build(dataJson: any): any;
    buildPackage(packageJson: any, dataJson: any): number;
    installPackageJsonDeps(packageJson: any, packagePath: any): number;
    buildSimple(packageJson: any, packagePath: any): Promise<number>;
    tokenLookupOffset(in_token: number[], in_bbuf: Uint8Array, in_offset_token: number, in_offset_bbuf: number, in_bytes_number: number): {
        numberOfBytes: number;
        tokenFound: boolean;
    };
    cssImporterRun(confNodeCss: any, packagePath: any): number;
    transpileTypeScriptSources(tsconfigCatalogPath: any, tsconfigFileName: any): any;
    transpileTypescriptSourcesWithPath(packagePath: any, tsconfigPath: any, locale: any): any;
    command(configCatalogPath: any, consoleCommand: any): any;
    getSpawnSyncPayload(contextRoot: any): any;
}
//# sourceMappingURL=WorkspaceBuilderCls.d.ts.map