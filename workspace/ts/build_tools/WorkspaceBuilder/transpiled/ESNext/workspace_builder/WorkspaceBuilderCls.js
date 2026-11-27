// src/workspace_builder/WorkspaceBuilderCls.ts
import { execSync } from "child_process";
import path from "node:path";
import fs from "node:fs";
import * as fs_promises from "node:fs/promises";
import { TextDecoder, TextEncoder } from "node:util";
import { CssImporter } from "@jaisocx/css-importer";
import { WBPackageJsonDep } from "./workspace_builder_types/WBPackageJsonDep.js";
export class WorkspaceBuilderCls {
    isLocalDevelopment;
    textEncoder;
    textDecoder;
    cssImporters;
    absolutePathToProjectRoot;
    relativePathFromRootTsConfigCatalogPath;
    absolutePathFromRootTsConfigCatalogPath;
    relativePathFromRootLintCatalog;
    absolutePathFromRootLintCatalog;
    relativePathFromRootWww;
    absolutePathFromRootWww;
    buildCjsCatalogName;
    buildEsmCatalogName;
    buildSimpleCatalogName;
    constructor() {
        this.isLocalDevelopment = 1;
        this.textEncoder = (new TextEncoder());
        this.textDecoder = (new TextDecoder());
        this.cssImporters = (new Array());
        this.absolutePathToProjectRoot = "";
        this.relativePathFromRootTsConfigCatalogPath = "";
        this.absolutePathFromRootTsConfigCatalogPath = "";
        this.relativePathFromRootLintCatalog = "";
        this.absolutePathFromRootLintCatalog = "";
        this.relativePathFromRootWww = "";
        this.absolutePathFromRootWww = "";
        this.buildCjsCatalogName = "";
        this.buildEsmCatalogName = "";
        this.buildSimpleCatalogName = "";
    }
    getIsLocalDevelopment() {
        return this.isLocalDevelopment;
    }
    setIsLocalDevelopment(isLocalDevelopment) {
        this.isLocalDevelopment = isLocalDevelopment;
        return this;
    }
    setAbsolutePathToProjectRoot(projectRoot) {
        this.absolutePathToProjectRoot = projectRoot;
        return this;
    }
    setAbsolutePath(propertyName, relativePath) {
        if (!this.absolutePathToProjectRoot) {
            throw new Error("The Absolute Path to Project root is not specified!!!");
        }
        // @ts-ignore
        this[propertyName] = path.resolve(this.absolutePathToProjectRoot + "/" + relativePath);
        return this;
    }
    setRelativePathFromRootTsConfigCatalogPath(relativePath) {
        this.relativePathFromRootTsConfigCatalogPath = relativePath;
        this.setAbsolutePath("absolutePathFromRootTsConfigCatalogPath", relativePath);
        return this;
    }
    setRelativePathFromRootLintCatalog(relativePath) {
        this.relativePathFromRootLintCatalog = relativePath;
        this.setAbsolutePath("absolutePathFromRootLintCatalog", relativePath);
        return this;
    }
    setRelativePathFromRootWww(relativePath) {
        this.relativePathFromRootWww = relativePath;
        this.setAbsolutePath("absolutePathFromRootWww", relativePath);
        return this;
    }
    setBuildCjsCatalogName(catalogName) {
        this.buildCjsCatalogName = catalogName;
        return this;
    }
    setBuildEsmCatalogName(catalogName) {
        this.buildEsmCatalogName = catalogName;
        return this;
    }
    setBuildSimpleCatalogName(catalogName) {
        this.buildSimpleCatalogName = catalogName;
        return this;
    }
    build(dataJson) {
        if (!dataJson.packages || 0 === dataJson.packages.length) {
            throw new Error("no packages array set in BuildData.json");
        }
        const packages = [
            ...dataJson.packages.filter((packageJson) => {
                let cssImporterConf = packageJson["css-importer"];
                let filterBy = (packageJson.build === true) ||
                    ((cssImporterConf !== undefined) &&
                        (cssImporterConf.build === true));
                return filterBy;
            })
        ];
        if (!packages || 0 === packages.length) {
            throw new Error("no packages marked to build in the BuildData.json");
        }
        for (let packageJson of packages) {
            this.buildPackage(packageJson, dataJson);
        }
    }
    buildPackage(packageJson, dataJson) {
        let timeStamp = (new Date()).toISOString();
        console.log("\n\n\n===============================");
        console.log(`Jaisocx Project Builder [${timeStamp}] [Package (${dataJson["npm-registry-name"]}/${packageJson.name})]`);
        console.log("===============================\n");
        let packagePath = path.resolve(this.absolutePathFromRootWww, packageJson.path);
        // install or link npm dependencies
        timeStamp = (new Date()).toISOString();
        console.log(`Jaisocx Project Builder [${timeStamp}] [Package (${dataJson["npm-registry-name"]}/${packageJson.name})] [Action (Calling npm dependencies install)]`);
        this.installPackageJsonDeps(packageJson, packagePath);
        let cssImporterConf = packageJson["css-importer"];
        let withCssImporter = ((cssImporterConf !== undefined) && (cssImporterConf.build === true));
        let justWithCssImporter = ((packageJson.build === false) && (withCssImporter === true));
        if (withCssImporter === true) {
            timeStamp = (new Date()).toISOString();
            console.log(`Jaisocx Project Builder [${timeStamp}] [Package (${dataJson["npm-registry-name"]}/${packageJson.name})] [Action (packing css)]`);
            this.cssImporterRun(cssImporterConf, packagePath);
        }
        if (justWithCssImporter === true) {
            return 3;
        }
        // console output list of files in the package src catalog
        this.command(packagePath, "ls -lahrts src");
        /* if ( dataJson["prettify-typescript"] === true ) {
          timeStamp = (new Date()).toISOString();
    
          console.log(`Jaisocx Project Builder [${timeStamp}] [Package (${dataJson["npm-registry-name"]}/${packageJson.name})] [Action (Prettifying TypeScript code)] [Path (${packagePath})]`);
    
          this.prettifyWithEslint (
           packagePath,
           `\\${packagePath}/src/\*\*\/\*\.ts`
          );
    
        } */
        timeStamp = (new Date()).toISOString();
        console.log(`Jaisocx Project Builder [${timeStamp}] [Package (${dataJson["npm-registry-name"]}/${packageJson.name})] [Action (ESNext Transpiling TypeScript code)] [Path (${packagePath})]`);
        // transpile modern node version compatible
        const tsconfigESNextName = "tsconfig.ESNext.json";
        const tsconfigESNextPath = `${this.absolutePathToProjectRoot}/${tsconfigESNextName}`;
        this.transpileTypescriptSourcesWithPath(packagePath, tsconfigESNextPath, dataJson["locale"]);
        /*  timeStamp = (new Date()).toISOString();
         console.log(`Jaisocx Project Builder [${timeStamp}] [Package (${dataJson["npm-registry-name"]}/${packageJson.name})] [Action (CommonjS Transpiling TypeScript code)] [Path (${packagePath})]`);
     
         // transpile legacy node versions compatible
         const tsconfigCommonJSName: any = "tsconfig.CommonJS.json";
         const tsconfigCommonJSPath: any = `${this.absolutePathToProjectRoot}/${tsconfigCommonJSName}`;
         this.transpileTypescriptSourcesWithPath(
           packagePath,
           tsconfigCommonJSPath,
           dataJson["locale"]
         ); */
        // link this package for usage in local development in other .ts files
        if (this.getIsLocalDevelopment()) {
            timeStamp = (new Date()).toISOString();
            console.log(`Jaisocx Project Builder [${timeStamp}] [Package (${dataJson["npm-registry-name"]}/${packageJson.name})] [Action (npm link package ${packageJson.name} for local usage with other)]`);
            this.command(packagePath, "npm link");
        }
        // building simple .js files to use in example.hml via <script src="...js"
        if (packageJson["build-simple-enable"] === true) {
            timeStamp = (new Date()).toISOString();
            console.log(`Jaisocx Project Builder [${timeStamp}] [Package (${dataJson["npm-registry-name"]}/${packageJson.name})] [Action (building simple .js for usage in .html in script tag as src)]`);
            this.buildSimple(packageJson, packagePath).then((n) => {
                console.log(`Jaisocx Project Builder [${timeStamp}] [Package (${dataJson["npm-registry-name"]}/${packageJson.name})] [Action (Simple .js finish)]`);
                return n;
            });
        }
        return 2;
    }
    installPackageJsonDeps(packageJson, packagePath) {
        let dependencyCatalogPath = "";
        let localDependency = (new WBPackageJsonDep());
        let timeStamp = "";
        const dependencies = (packageJson["dependencies"] || (new Array()));
        if (dependencies.length !== 0) {
            timeStamp = (new Date()).toISOString();
            console.log(`Jaisocx Project Builder [${timeStamp}] [Package (${packageJson.name})] [Action (Installing npm dependencies)] [Path (${packagePath}...)]`);
            if (this.getIsLocalDevelopment()) {
                timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Package (${packageJson.name})] [Action (Local dev mode npm link method chosen)]`);
                const localDependenciesNames = [];
                for (localDependency of dependencies) {
                    dependencyCatalogPath = path.resolve(this.absolutePathFromRootWww, localDependency.path);
                    timeStamp = (new Date()).toISOString();
                    console.log(`Jaisocx Project Builder [${timeStamp}] [Package (${packageJson.name})] [Action (cd; npm link in catalog)] [Path (${dependencyCatalogPath})]`);
                    this.command(dependencyCatalogPath, `cd "${dependencyCatalogPath}"; npm link`);
                    localDependenciesNames.push(localDependency.name);
                }
                const packagesToLinkJoined = localDependenciesNames.join(" ");
                const npmLinkCommand = `cd "${packagePath}"; npm link ${packagesToLinkJoined}`;
                console.log(`${npmLinkCommand}`);
                this.command(packagePath, npmLinkCommand);
            }
            else {
                timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Package (${packageJson.name})] [No Action (npm install from npm registry)]`);
                //for (dependencyName of dependencies) {
                //dependencyCatalogPath = rootPath + dependencyCatalogPath;
                //execSync('npm run build', { cwd: packagePath, stdio: 'inherit', , shell: '/usr/bin/env bash' }); // Run the build command
                //}
            }
        }
        else {
            timeStamp = (new Date()).toISOString();
            console.log(`Jaisocx Project Builder [${timeStamp}] [Package (${packageJson.name})] [Info (No dependencies were set in BuildData.json)]`);
        }
        return 1;
    }
    async buildSimple(packageJson, packagePath) {
        // let buildFileName: any = '';
        let buildCatalogPath = "";
        //let buildFilePath: any = '';
        let buildSimpleCatalogPath = "";
        //let buildSimpleFilePath: any = '';
        const buildFiles = packageJson["build-files"];
        let timeStamp = "";
        if (!buildFiles || (0 === buildFiles.length)) {
            timeStamp = (new Date()).toISOString();
            throw new Error(`Jaisocx Project Builder [${timeStamp}] [Package (${packageJson.name})] [Errpr (no "build-files" array found for building Simple)]`);
        }
        buildCatalogPath = packagePath + "/" + this.buildEsmCatalogName;
        if (false === fs.existsSync(buildCatalogPath)) {
            timeStamp = (new Date()).toISOString();
            throw new Error(`Jaisocx Project Builder [${timeStamp}] [Package (${packageJson.name})] [Errpr (no build catalog found: ${buildCatalogPath})]`);
        }
        buildSimpleCatalogPath = packagePath + "/" + this.buildSimpleCatalogName;
        if (false === fs.existsSync(buildSimpleCatalogPath)) {
            this.command(packagePath, `mkdir -p "${buildSimpleCatalogPath}"`);
        }
        for (const buildFileName of buildFiles) {
            const buildFilePath = buildCatalogPath + "/" + buildFileName;
            const buildSimpleFilePath = buildSimpleCatalogPath + "/" + buildFileName;
            if (true === fs.existsSync(buildSimpleFilePath)) {
                this.command(packagePath, `rm "${buildSimpleFilePath}"`);
            }
            const fileSimplePathDir = path.parse(buildSimpleFilePath).dir;
            if (false === fs.existsSync(fileSimplePathDir)) {
                this.command(packagePath, `mkdir -p "${fileSimplePathDir}"`);
            }
            let fileTranspiledBitsBuf = fs.readFileSync(buildFilePath);
            let findIndexOpts = {
                "tokens": [
                    "\n",
                    "export class "
                ],
                "bbTokens": [],
                "firstByte": 13,
                "lookupBbuf": fileTranspiledBitsBuf
            };
            findIndexOpts.bbTokens = findIndexOpts.tokens.map((ci_token) => {
                let locci_bbToken = this.textEncoder.encode(ci_token);
                return locci_bbToken;
            });
            findIndexOpts.firstByte = findIndexOpts.bbTokens[0][0];
            let classExportIndexOf = fileTranspiledBitsBuf.findIndex((inci_tokenByte, inci_index, 
            // @ts-ignore
            inci_payload) => {
                // @ts-ignore
                let locci_tokenFirstByte = this.firstByte;
                // @ts-ignore
                let locci_firstTokenEquals = (inci_tokenByte === locci_tokenFirstByte);
                if (locci_firstTokenEquals === false) {
                    return false;
                }
                // @ts-ignore
                let locci_tokenBuf = this.bbTokens[1];
                let locci_tokenLen = locci_tokenBuf.length;
                // @ts-ignore
                let locci_lookupBuf = this.lookupBbuf;
                let locci_lookupSubarray = locci_lookupBuf.subarray((inci_index + 1), (inci_index + locci_tokenLen));
                let locci_tokenFound = locci_tokenBuf.every((inciB_Byte, inciB_index) => {
                    let locci_byteEquals = (inciB_Byte === locci_lookupSubarray[inciB_index]);
                    return locci_byteEquals;
                });
                return locci_tokenFound;
            }, findIndexOpts);
            let isFilewriteError = false;
            try {
                fs.writeFileSync(buildSimpleFilePath, "");
            }
            catch (errFileWrite) {
                isFilewriteError = true;
                console.log(errFileWrite);
            }
            if (isFilewriteError === true) {
                throw new Error("Couldn't write file");
            }
            let loc_fileHandle = null;
            const fileAddOpenMode = "a";
            // const fileAddNReadOpenMode: string = "a+";
            let isFileHandleOpenError = false;
            try {
                loc_fileHandle = await fs_promises.open(buildSimpleFilePath, fileAddOpenMode);
            }
            catch (errFileOpen) {
                isFileHandleOpenError = true;
                console.log(errFileOpen);
            }
            if (isFileHandleOpenError === true) {
                try {
                    // @ts-ignore
                    await loc_fileHandle.close();
                }
                catch (errFileHanldeClose) {
                    console.log(errFileHanldeClose);
                }
                throw new Error("Couldn't open file handle");
            }
            isFilewriteError = false;
            try {
                // @ts-ignore
                let loc_fwrite = await loc_fileHandle.write(fileTranspiledBitsBuf, 0, (fileTranspiledBitsBuf.byteLength - classExportIndexOf - 1), classExportIndexOf);
                console.log(loc_fwrite);
            }
            catch (errWrite) {
                isFilewriteError = true;
                console.log(errWrite);
            }
            try {
                // @ts-ignore
                await loc_fileHandle.close();
            }
            catch (errFileHanldeClose) {
                console.log(errFileHanldeClose);
            }
            if (isFilewriteError === true) {
                throw new Error("Simple build file couldn't be written.");
            }
        }
        return 1;
    }
    /**
     *
     * @param confNodeCss: any|undefined = packageJson["css-importer"];
     * @param packagePath
     */
    cssImporterRun(confNodeCss, packagePath) {
        // console.info(
        //   confNodeCss,
        //   packagePath
        // );
        let cssImporter = new CssImporter();
        cssImporter
            .setDebug(false)
            .setPackagePath(packagePath)
            .setCssFilePath(path.resolve(packagePath, confNodeCss.cssFilePath))
            .setCssTargetFilePath(path.resolve(packagePath, confNodeCss.cssTargetFilePath))
            .build().then((result) => {
            console.log(`css importer built ${packagePath}: ${result}`);
        });
        this.cssImporters.push(cssImporter);
        return 1;
    }
    transpileTypeScriptSources(tsconfigCatalogPath, tsconfigFileName) {
        const consoleCommand = `cd "${tsconfigCatalogPath}" && tsc -p "${tsconfigFileName}"`;
        return this.command(tsconfigCatalogPath, consoleCommand);
    }
    transpileTypescriptSourcesWithPath(packagePath, tsconfigPath, locale) {
        const tsconfigJson = fs.readFileSync(tsconfigPath);
        const tsconfig = JSON.parse(tsconfigJson);
        const compilerOptions = tsconfig["compilerOptions"];
        if (!compilerOptions) {
            throw new Error(`Typescript config file has no compilerOptions, or was not found at: ${tsconfigPath}`);
        }
        const transpileOptions = [
            `--locale ${locale}`
        ];
        for (let compilerOptionName in compilerOptions) {
            let tsConfigOptionValue = compilerOptions[compilerOptionName];
            let compilerOptionValue = "";
            if (Array.isArray(tsConfigOptionValue) === true) {
                tsConfigOptionValue = compilerOptions[compilerOptionName].join(", ");
            }
            else {
                tsConfigOptionValue = compilerOptions[compilerOptionName];
            }
            compilerOptionValue = ['"', tsConfigOptionValue, '"'].join("");
            transpileOptions.push(`--${compilerOptionName} ${compilerOptionValue} \\\n  `);
        }
        const filesAndCatalogsList = fs.readdirSync(`${packagePath}/src`, { recursive: true });
        if (!filesAndCatalogsList || filesAndCatalogsList.length === 0) {
            return null;
        }
        const filesList = filesAndCatalogsList.filter((filePath) => {
            let extensionStart = filePath.lastIndexOf(".") + 1;
            let extension = filePath.substring(extensionStart);
            let isTypescript = ((extension === "ts") || (extension === "tsx") || (extension === "js") || (extension === "mjs") || (extension === "cjs"));
            if (isTypescript === false) {
                return isTypescript;
            }
            const absPath = `${packagePath}/src/${filePath}`;
            let isFiltered = fs.lstatSync(absPath).isFile();
            return isFiltered;
        });
        // const packagePathRelative = packagePath.replace(
        //   `${this.absolutePathToProjectRoot}/`,
        //   "");
        //const filesListJoinedString: any = `${packagePathRelative}/src/` + filesList.join(` ${packagePathRelative}/src/`);
        const filesListJoinedString = "\" \\\n  ./src/" + filesList.join("\" \\\n  \"./src/") + "\"";
        const transpileOptionsString = transpileOptions.join(" ");
        // cd packagePath ensures usage of package.json installed deps for this exact subpackage.
        const transpileCommand = `cd "${packagePath}"; npx tsc  ${transpileOptionsString}  ${filesListJoinedString}`;
        console.log({ transpileCommand });
        return this.command(`${packagePath}`, transpileCommand);
    }
    command(configCatalogPath, consoleCommand) {
        let result = null;
        try {
            result = execSync(consoleCommand, this.getSpawnSyncPayload(configCatalogPath));
        }
        catch (e) {
            result = e;
        }
        return result;
    }
    getSpawnSyncPayload(contextRoot) {
        return {
            cwd: contextRoot,
            stdio: "inherit",
            shell: "bash"
            // shell: '/bin/bash',
            // env: { ...process.env, PATH: (process.env.PATH + ':/usr/local/bin:/usr/bin:/bin') }
        };
    }
}
//# sourceMappingURL=WorkspaceBuilderCls.js.map