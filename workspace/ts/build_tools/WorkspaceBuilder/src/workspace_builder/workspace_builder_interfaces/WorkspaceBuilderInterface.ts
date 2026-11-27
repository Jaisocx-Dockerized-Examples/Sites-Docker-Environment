// src/workspace_builder/workspace_builder_interfaces/WorkspaceBuilderInterface.ts


export interface WorkspaceBuilderInterface {

  getIsLocalDevelopment (): number ;

  setIsLocalDevelopment (isLocalDevelopment: number): WorkspaceBuilderInterface;

  setAbsolutePathToProjectRoot (projectRoot: any): WorkspaceBuilderInterface;

  setAbsolutePath (
    propertyName: any,
    relativePath: any
  ): WorkspaceBuilderInterface;

  setRelativePathFromRootTsConfigCatalogPath (relativePath: any): WorkspaceBuilderInterface;

  setRelativePathFromRootLintCatalog (relativePath: any): WorkspaceBuilderInterface;

  setRelativePathFromRootWww (relativePath: any): WorkspaceBuilderInterface;

  setBuildCjsCatalogName (catalogName: any): WorkspaceBuilderInterface;

  setBuildEsmCatalogName (catalogName: any): WorkspaceBuilderInterface;

  setBuildSimpleCatalogName (catalogName: any): WorkspaceBuilderInterface;

  build ( dataJson: any ): any;

  buildPackage (
    packageJson: any,
    dataJson: any
  ): number;

  installPackageJsonDeps (
    packageJson: any,
    packagePath: any
  ): number;

  buildSimple (
    packageJson: any,
    packagePath: any
  ): Promise<number>;

  cssImporterRun (
    confNodeCss: any,
    packagePath: any
  ): number;

  transpileTypeScriptSources (
    tsconfigCatalogPath: any,
    tsconfigFileName: any
  ): any;

  transpileTypescriptSourcesWithPath (
    packagePath: any,
    tsconfigPath: any,
    locale: any
  ): any;

  command (
    configCatalogPath: any,
    consoleCommand: any
  ): any;

  getSpawnSyncPayload (contextRoot: any): any;

}


