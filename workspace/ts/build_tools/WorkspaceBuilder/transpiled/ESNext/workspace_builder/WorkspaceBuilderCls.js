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
    _typeToConsole;
    _hasException;
    _poc_log_infos;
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
        this._typeToConsole = true;
        this._hasException = false;
        this._poc_log_infos = (new Array());
    }
    getIsLocalDevelopment() {
        return this.isLocalDevelopment;
    }
    setIsLocalDevelopment(isLocalDevelopment) {
        if (this._hasException === true) {
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Exit on exception before...]`);
            }
            return this;
        }
        this.isLocalDevelopment = isLocalDevelopment;
        return this;
    }
    setAbsolutePathToProjectRoot(projectRoot) {
        if (this._hasException === true) {
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Exit on exception before...]`);
            }
            return this;
        }
        this.absolutePathToProjectRoot = projectRoot;
        return this;
    }
    // @throws exception
    setAbsolutePath(propertyName, relativePath) {
        if (this._hasException === true) {
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Exit on exception before...]`);
            }
            return this;
        }
        if (!this.absolutePathToProjectRoot) {
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Error ( The Absolute Path to Project root wasn't set )]`);
                this._hasException = true;
            }
            return this;
        }
        // @ts-ignore
        this[propertyName] = path.resolve(this.absolutePathToProjectRoot + "/" + relativePath);
        return this;
    }
    setRelativePathFromRootTsConfigCatalogPath(relativePath) {
        if (this._hasException === true) {
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Exit on exception before...]`);
            }
            return this;
        }
        this.relativePathFromRootTsConfigCatalogPath = relativePath;
        this.setAbsolutePath("absolutePathFromRootTsConfigCatalogPath", relativePath);
        return this;
    }
    setRelativePathFromRootLintCatalog(relativePath) {
        if (this._hasException === true) {
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Exit on exception before...]`);
            }
            return this;
        }
        this.relativePathFromRootLintCatalog = relativePath;
        this.setAbsolutePath("absolutePathFromRootLintCatalog", relativePath);
        return this;
    }
    setRelativePathFromRootWww(relativePath) {
        if (this._hasException === true) {
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Exit on exception before...]`);
            }
            return this;
        }
        this.relativePathFromRootWww = relativePath;
        this.setAbsolutePath("absolutePathFromRootWww", relativePath);
        return this;
    }
    setBuildCjsCatalogName(catalogName) {
        if (this._hasException === true) {
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Exit on exception before...]`);
            }
            return this;
        }
        this.buildCjsCatalogName = catalogName;
        return this;
    }
    setBuildEsmCatalogName(catalogName) {
        if (this._hasException === true) {
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Exit on exception before...]`);
            }
            return this;
        }
        this.buildEsmCatalogName = catalogName;
        return this;
    }
    setBuildSimpleCatalogName(catalogName) {
        if (this._hasException === true) {
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Exit on exception before...]`);
            }
            return this;
        }
        this.buildSimpleCatalogName = catalogName;
        return this;
    }
    // @throws exception
    build(dataJson) {
        if (this._hasException === true) {
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Exit on exception before...]`);
            }
            return 1;
        }
        if (!dataJson.packages || 0 === dataJson.packages.length) {
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Error ( No packages in BuildData.json )] [Path ( workspace/ts/BuildData.json\$packages )]`);
            }
            return 1;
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
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Error ( No packages marked for building in BuildData.json )] [Path ( workspace/ts/BuildData.json\$packages[]build: false )]`);
            }
            return 1;
        }
        for (let packageJson of packages) {
            this.buildPackage(packageJson, dataJson);
        }
    }
    buildPackage(packageJson, dataJson) {
        if (this._hasException === true) {
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Exit on exception before...]`);
            }
            return 1;
        }
        let timeStamp = (new Date()).toISOString();
        console.log("\n\n\n===============================");
        console.log(`Jaisocx Project Builder [${timeStamp}] [Package ( ${dataJson["npm-registry-name"]}/${packageJson.name} )]`);
        console.log("===============================\n");
        let packagePath = path.resolve(this.absolutePathFromRootWww, packageJson.path);
        //  Install package.json deps in node_modules
        if (this._typeToConsole === true) {
            timeStamp = (new Date()).toISOString();
            console.log(`Jaisocx Project Builder [${timeStamp}] [Package ( ${dataJson["npm-registry-name"]}/${packageJson.name} )] [Action start ( Install package.json deps in node_modules... )]`);
        }
        this.installPackageJsonDeps(packageJson, packagePath);
        let cssImporterConf = packageJson["css-importer"];
        let withCssImporter = ((cssImporterConf !== undefined) && (cssImporterConf.build === true));
        let justWithCssImporter = ((packageJson.build === false) && (withCssImporter === true));
        if (withCssImporter === true) {
            if (this._typeToConsole === true) {
                timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Package ( ${dataJson["npm-registry-name"]}/${packageJson.name} )] [Action start ( packing css... )]`);
            }
            this.cssImporterRun(cssImporterConf, packagePath);
        }
        if (justWithCssImporter === true) {
            return 3;
        }
        // console output list of files in the package src catalog
        if (this._typeToConsole === true) {
            this.command(packagePath, "ls -lahrts src");
        }
        /* if ( dataJson["prettify-typescript"] === true ) {
          timeStamp = (new Date()).toISOString();
    
          console.log(`Jaisocx Project Builder [${timeStamp}] [Package (${dataJson["npm-registry-name"]}/${packageJson.name})] [Action (Prettifying TypeScript code)] [Path (${packagePath})]`);
    
          this.prettifyWithEslint (
           packagePath,
           `\\${packagePath}/src/\*\*\/\*\.ts`
          );
    
        } */
        if (this._typeToConsole === true) {
            timeStamp = (new Date()).toISOString();
            console.log(`Jaisocx Project Builder [${timeStamp}] [Package ( ${dataJson["npm-registry-name"]}/${packageJson.name} )] [Action start ( ESNext Transpiling TypeScript code... )] [Path ( ${packagePath} )]`);
        }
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
            if (this._typeToConsole === true) {
                timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Package ( ${dataJson["npm-registry-name"]}/${packageJson.name} )] [Actions start ( npm link package ${packageJson.name} for local imports... )]`);
            }
            this.command(packagePath, "npm link");
        }
        // building simple .js files to use in example.hml via <script src="...js"
        if (packageJson["build-simple-enable"] === true) {
            if (this._typeToConsole === true) {
                timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Package ( ${dataJson["npm-registry-name"]}/${packageJson.name} )] [Action start ( building simple .js for html tag <script> ...)]`);
            }
            this.buildSimple(packageJson, packagePath).then((n) => {
                if (this._typeToConsole === true) {
                    console.log(`Jaisocx Project Builder [${timeStamp}] [Package ( ${dataJson["npm-registry-name"]}/${packageJson.name} )] [Action finish ( Simple .js for html tag <script> )]`);
                }
                return n;
            });
        }
        return 2;
    }
    installPackageJsonDeps(packageJson, packagePath) {
        if (this._hasException === true) {
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Exit on exception before...]`);
            }
            return 1;
        }
        let dependencyCatalogPath = "";
        let localDependency = (new WBPackageJsonDep());
        let timeStamp = "";
        const dependencies = (packageJson["dependencies"] || (new Array()));
        if (dependencies.length !== 0) {
            if (this._typeToConsole === true) {
                timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Package ( ${packageJson.name} )] [Action start ( Install npm deps... )] [Path (${packagePath}...)]`);
            }
            if (this.getIsLocalDevelopment()) {
                if (this._typeToConsole === true) {
                    timeStamp = (new Date()).toISOString();
                    console.log(`Jaisocx Project Builder [${timeStamp}] [Package ( ${packageJson.name} )] [Action ( Local dev mode npm link method chosen )]`);
                }
                const localDependenciesNames = [];
                for (localDependency of dependencies) {
                    dependencyCatalogPath = path.resolve(this.absolutePathFromRootWww, localDependency.path);
                    if (this._typeToConsole === true) {
                        timeStamp = (new Date()).toISOString();
                        console.log(`Jaisocx Project Builder [${timeStamp}] [Package ( ${packageJson.name} )] [Action start ( cd; npm link... )] [Path (${dependencyCatalogPath})]`);
                    }
                    this.command(dependencyCatalogPath, `cd "${dependencyCatalogPath}"; npm link`);
                    localDependenciesNames.push(localDependency.name);
                }
                const packagesToLinkJoined = localDependenciesNames.join(" ");
                const npmLinkCommand = `cd "${packagePath}"; npm link ${packagesToLinkJoined}`;
                if (this._typeToConsole === true) {
                    console.log(`${npmLinkCommand}`);
                }
                this.command(packagePath, npmLinkCommand);
            }
            else {
                if (this._typeToConsole === true) {
                    timeStamp = (new Date()).toISOString();
                    console.log(`Jaisocx Project Builder [${timeStamp}] [Package ( ${packageJson.name} )] [No Action ( npm i from npm registry )]`);
                }
                //for (dependencyName of dependencies) {
                //dependencyCatalogPath = rootPath + dependencyCatalogPath;
                //execSync('npm run build', { cwd: packagePath, stdio: 'inherit', , shell: '/usr/bin/env bash' }); // Run the build command
                //}
            }
        }
        else {
            if (this._typeToConsole === true) {
                timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Package ( ${packageJson.name} )] [Info ( No package.json deps were set in BuildData.json )] [Path ( workspace/ts/BuildData.json\$packages.name:${packageJson.name} )]`);
            }
        }
        return 1;
    }
    // @throws exception
    async buildSimple(packageJson, packagePath) {
        if (this._hasException === true) {
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Exit on exception before...]`);
            }
            return 1;
        }
        let buildCatalogPath = "";
        let loc_logging_infos = (new Array(1));
        if (this._typeToConsole === true) {
            loc_logging_infos = (new Array(50));
        }
        //let buildFilePath: any = '';
        let buildSimpleCatalogPath = "";
        //let buildSimpleFilePath: any = '';
        const buildFiles = packageJson["build-files"];
        let timeStamp = "";
        if (!buildFiles || (0 === buildFiles.length)) {
            if (this._typeToConsole === true) {
                timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Package ( ${packageJson.name} )] [Errpr ( no "build-files" array found for building Simple )]`);
            }
            this._hasException = true;
            return 1;
        }
        buildCatalogPath = packagePath + "/" + this.buildEsmCatalogName;
        if (false === fs.existsSync(buildCatalogPath)) {
            if (this._typeToConsole === true) {
                timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Package ( ${packageJson.name})] [Errpr ( no build catalog found: ${buildCatalogPath} )]`);
            }
            this._hasException = true;
            return 1;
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
                    "export ",
                    "class "
                ],
                "bbTokens": [],
                "firstByte": (new String("e")).charAt(0),
                "lookupBbuf": fileTranspiledBitsBuf
            };
            if (this._typeToConsole === true) {
                console.log("debug: Jaisocx Workspace Builder buildSimple. Line 677.", {
                    findIndexOpts
                });
            }
            findIndexOpts.bbTokens = findIndexOpts.tokens.map((ci_token) => {
                let locci_bbToken = this.textEncoder.encode(ci_token);
                return locci_bbToken;
            });
            findIndexOpts.firstByte = findIndexOpts.bbTokens[0][0];
            if (this._typeToConsole === true) {
                console.log("debug: Jaisocx Workspace Builder buildSimple. Line 694.", {
                    findIndexOpts
                });
            }
            let tbOfEntries = (new Array());
            let loc_tokensFound = (new Array());
            let lookupSymbol = findIndexOpts.firstByte;
            let fileBytesNumber = findIndexOpts.lookupBbuf.length;
            let fileBytesLastIx = (fileBytesNumber - 1);
            let counter = 1;
            let ix = 1;
            let decr = 2;
            let MAX_COUNTER = 100;
            let maxCounter = (fileBytesNumber + decr);
            if (maxCounter > MAX_COUNTER) {
                maxCounter = MAX_COUNTER;
            }
            let b = 1;
            let equals = true;
            ci_a_marker: while (counter < maxCounter) {
                counter++;
                if (counter >= maxCounter) {
                    break ci_a_marker;
                }
                ix = (counter - decr);
                if (ix > fileBytesLastIx) {
                    break ci_a_marker;
                }
                b = fileTranspiledBitsBuf[ix];
                equals = (b === lookupSymbol);
                if (equals === true) {
                    tbOfEntries.push(ix);
                }
                continue ci_a_marker;
            }
            if (this._typeToConsole === true) {
                console.table(tbOfEntries);
                console.log({
                    "log": "Jaisocx Workspace Builder buildSimple. Line 749."
                });
            }
            let bbufLastFoundIx = ix;
            let tbLength = (tbOfEntries.length);
            let tbLastIx = (tbLength - 1);
            let tbIx = 1;
            maxCounter = (tbLastIx + 1 + decr);
            if (maxCounter > MAX_COUNTER) {
                maxCounter = MAX_COUNTER;
            }
            counter = 1;
            ix = 1;
            b = 1;
            lookupSymbol = 1;
            let ci_b_tokenFound = {
                numberOfBytes: 0,
                tokenFound: false
            };
            let token = findIndexOpts.bbTokens[0];
            let strToken = "";
            if (this._typeToConsole === true) {
                strToken = findIndexOpts.tokens[0];
            }
            let ci_b_offsetOfToken = 1;
            /* let ci_b_tokenCounter: number = 1;
            let ci_b_tokenIx: number = 1;
            let ci_b_tokenLastIx: number = ( token.length - 1 ); */
            let ci_b_bbufIx = 1;
            let ci_b_bbufOffsetOfToken = 1;
            let ci_b_bytesNumberForLookup = (token.length - 1);
            if (this._typeToConsole === true) {
                console.log({
                    "name": "Jaisocx Workspace Builder buildSimple. Line 783",
                    "strtoken": strToken,
                    token,
                    ci_b_tokenFound,
                    tbOfEntries,
                    tbLength,
                    tbLastIx,
                    tbIx,
                    MAX_COUNTER,
                    maxCounter,
                    decr,
                    counter,
                    ix,
                    b,
                    lookupSymbol,
                    ci_b_bbufIx,
                    ci_b_offsetOfToken,
                    ci_b_bbufOffsetOfToken,
                    ci_b_bytesNumberForLookup,
                });
            }
            ci_b_marker: while (counter < maxCounter) {
                counter++;
                if (counter >= maxCounter) {
                    break ci_b_marker;
                }
                tbIx = (counter - decr);
                if (tbIx > tbLastIx) {
                    break ci_b_marker;
                }
                ci_b_bbufIx = tbOfEntries[tbIx] || 0;
                let ci_c_MaxCounter = 10;
                ci_b_offsetOfToken = 1;
                ci_b_bbufOffsetOfToken = (ci_b_bbufIx + 1);
                if (ci_b_bytesNumberForLookup > ci_c_MaxCounter) {
                    ci_b_bytesNumberForLookup = ci_c_MaxCounter;
                }
                ci_b_tokenFound = this.tokenLookupOffset(token, fileTranspiledBitsBuf, ci_b_offsetOfToken, ci_b_bbufOffsetOfToken, ci_b_bytesNumberForLookup);
                if (this._typeToConsole === true) {
                    loc_logging_infos.push({
                        "name": "Jaisocx Workspace Builder buildSimple. Line 844",
                        "strtoken": strToken,
                        ci_b_tokenFound,
                        tbLastIx,
                        tbIx,
                        maxCounter,
                        counter,
                        ix,
                        b,
                        lookupSymbol,
                        ci_b_bbufIx,
                        ci_b_offsetOfToken,
                        ci_b_bbufOffsetOfToken,
                        ci_b_bytesNumberForLookup,
                    });
                }
                if ((ci_b_tokenFound.tokenFound === true)
                    && (ci_b_tokenFound.numberOfBytes === (token.length - 1))) {
                    loc_tokensFound.push(ci_b_tokenFound);
                    continue ci_b_marker;
                }
                ci_b_tokenFound.tokenFound = false;
                continue ci_b_marker;
            }
            if (bbufLastFoundIx < tbIx) {
                console.log("fewer lookup by entries of the first byte of a token, than have found the entries.");
            }
            if (this._typeToConsole === true) {
                loc_logging_infos.push({
                    "name": "Jaisocx Workspace Builder buildSimple. Line 888",
                    "strtoken": strToken,
                    ci_b_tokenFound,
                    tbLastIx,
                    tbIx,
                    maxCounter,
                    counter,
                    ix,
                    b,
                    lookupSymbol,
                    ci_b_bbufIx,
                    ci_b_offsetOfToken,
                    ci_b_bbufOffsetOfToken,
                    ci_b_bytesNumberForLookup,
                });
            }
            let classExportIndexOf = 1;
            if ((ci_b_tokenFound.tokenFound === true)
                && (ci_b_tokenFound.numberOfBytes === (token.length - 1))) {
                classExportIndexOf = ci_b_bbufIx || 0;
            }
            else {
                classExportIndexOf = 0;
            }
            if (this._typeToConsole === true) {
                console.table(loc_logging_infos);
            }
            if (this._typeToConsole === true) {
                console.table(loc_tokensFound);
            }
            if (this._typeToConsole === true) {
                console.table(this._poc_log_infos);
            }
            let isFilewriteError = false;
            try {
                fs.writeFileSync(buildSimpleFilePath, "");
            }
            catch (errFileWrite) {
                isFilewriteError = true;
                console.log(errFileWrite);
            }
            if (isFilewriteError === true) {
                if (this._typeToConsole === true) {
                    timeStamp = (new Date()).toISOString();
                    console.log(`Jaisocx Project Builder [${timeStamp}] [Package ( ${packageJson.name} )] [Errpr ( Couldn't write file )] [Path ( ${buildSimpleFilePath} )]`);
                }
                this._hasException = true;
                return 1;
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
                if (this._typeToConsole === true) {
                    timeStamp = (new Date()).toISOString();
                    console.log(`Jaisocx Project Builder [${timeStamp}] [Package ( ${packageJson.name} )] [Errpr ( Couldn't open file for writing )] [Path ( ${buildSimpleFilePath} )]`);
                }
                this._hasException = true;
                return 1;
            }
            isFilewriteError = false;
            try {
                // @ts-ignore
                let loc_fwrite = await loc_fileHandle.write(fileTranspiledBitsBuf, 0, (fileTranspiledBitsBuf.byteLength - classExportIndexOf - 1), classExportIndexOf);
                if (this._typeToConsole === true) {
                    console.log({ loc_fwrite });
                }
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
                if (this._typeToConsole === true) {
                    timeStamp = (new Date()).toISOString();
                    console.log(`Jaisocx Project Builder [${timeStamp}] [Package ( ${packageJson.name} )] [Errpr ( couldn't write simple .js file )] [Path ( ${buildSimpleFilePath} )]`);
                }
                this._hasException = true;
                return 1;
            }
        }
        return 1;
    }
    tokenLookupOffset(in_token, in_bbuf, in_offset_token, in_offset_bbuf, in_bytes_number) {
        let loc_arrayToken = in_token;
        let loc_arrayBbuf = in_bbuf;
        let loc_offsetToken = in_offset_token;
        let loc_offsetBbuf = in_offset_bbuf;
        let loc_bytes_number = in_bytes_number;
        let ret_val = {
            numberOfBytes: 0,
            tokenFound: false
        };
        // let loc_logger_infos: any[] = ( new Array() );
        let equals = true;
        let MAX_COUNTER = 10;
        let loc_decr = 2;
        let loc_lenToken = loc_arrayToken.length;
        let loc_lenBbuf = loc_arrayBbuf.length;
        let loc_maxCounterToken = (loc_lenToken + loc_decr);
        let loc_maxCounterBbuf = (loc_lenBbuf + loc_decr);
        let loc_maxIxToken = (loc_lenToken - 1);
        let loc_maxIxBbuf = (loc_lenBbuf - 1);
        let loc_tokenIx = 1;
        let loc_bbufIx = 1;
        let loc_tokenByte = 1;
        let loc_bbufByte = 1;
        if (loc_bytes_number > MAX_COUNTER) {
            loc_bytes_number = MAX_COUNTER;
        }
        if (loc_maxCounterToken > MAX_COUNTER) {
            loc_maxCounterToken = MAX_COUNTER;
        }
        if (loc_maxCounterBbuf > MAX_COUNTER) {
            loc_maxCounterBbuf = MAX_COUNTER;
        }
        if (loc_maxCounterToken > (loc_offsetToken + loc_bytes_number + loc_decr)) {
            loc_maxCounterToken = (loc_offsetToken + loc_bytes_number + loc_decr);
        }
        if (loc_maxCounterBbuf > (loc_offsetBbuf + loc_bytes_number + loc_decr)) {
            loc_maxCounterBbuf = (loc_offsetBbuf + loc_bytes_number + loc_decr);
        }
        loc_maxIxToken = (loc_maxCounterToken - loc_decr);
        loc_maxIxBbuf = (loc_maxCounterBbuf - loc_decr);
        let loc_counterToken = 1;
        let loc_counterBbuf = 1;
        let loc_counter = 0;
        equals = false;
        ci_c_marker: while (loc_counterToken < loc_maxCounterToken) {
            loc_counterToken++;
            loc_counterBbuf++;
            loc_counter++;
            if (loc_counterToken >= loc_maxCounterToken) {
                break ci_c_marker;
            }
            if (loc_counterBbuf > loc_maxCounterBbuf) {
                break ci_c_marker;
            }
            if (loc_counter > loc_bytes_number) {
                break ci_c_marker;
            }
            if (this._typeToConsole === true) {
                this._poc_log_infos.push({
                    "name": "Jaisocx Workspace Builder buildSimple. Line 1118",
                    loc_counter,
                    loc_lenToken,
                    loc_tokenIx,
                    loc_tokenByte,
                    loc_lenBbuf,
                    loc_bbufIx,
                    loc_bbufByte,
                    equals,
                    loc_offsetToken,
                    loc_offsetBbuf,
                    loc_bytes_number
                });
            }
            loc_tokenIx = ((loc_counterToken - loc_decr) + loc_offsetToken);
            if (loc_tokenIx > loc_maxIxToken) {
                break ci_c_marker;
            }
            loc_bbufIx = ((loc_counterBbuf - loc_decr) + loc_offsetBbuf);
            if (loc_bbufIx > loc_maxIxBbuf) {
                break ci_c_marker;
            }
            loc_tokenByte = loc_arrayToken[loc_tokenIx];
            loc_bbufByte = loc_arrayBbuf[loc_bbufIx];
            equals = (loc_bbufByte === loc_tokenByte);
            if (equals === false) {
                break ci_c_marker;
            }
            loc_offsetToken++;
            loc_offsetBbuf++;
            continue ci_c_marker;
        }
        // the token bytes were all equal each every to the bitsbuf
        if (equals === true) {
            ret_val = {
                numberOfBytes: loc_counter,
                tokenFound: true
            };
        }
        return ret_val;
    }
    cssImporterRun(confNodeCss, packagePath) {
        if (this._hasException === true) {
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Exit on exception before...]`);
            }
            return 1;
        }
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
        if (this._hasException === true) {
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Exit on exception before...]`);
            }
            return 1;
        }
        const consoleCommand = `cd "${tsconfigCatalogPath}" && tsc -p "${tsconfigFileName}"`;
        return this.command(tsconfigCatalogPath, consoleCommand);
    }
    transpileTypescriptSourcesWithPath(packagePath, tsconfigPath, locale) {
        if (this._hasException === true) {
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Exit on exception before...]`);
            }
            return 1;
        }
        const tsconfigJson = fs.readFileSync(tsconfigPath);
        const tsconfig = JSON.parse(tsconfigJson);
        const compilerOptions = tsconfig && tsconfig["compilerOptions"];
        if (!compilerOptions) {
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Package ( ${packagePath} )] [Errpr ( Typescript config file has no compilerOptions, or was not found )] [Path ( ${tsconfigPath} )]`);
            }
            this._hasException = true;
            return 1;
        }
        const transpileOptions = [
            `     --locale \"${locale}\" \\\n`
        ];
        let compilerOptionValue = (new String());
        let compilerOptionLine = (new String());
        for (let compilerOptionName in compilerOptions) {
            let tsConfigOptionValue = compilerOptions[compilerOptionName];
            if (Array.isArray(tsConfigOptionValue) === true) {
                tsConfigOptionValue = compilerOptions[compilerOptionName].join(", ");
            }
            else {
                tsConfigOptionValue = compilerOptions[compilerOptionName];
            }
            compilerOptionValue = ['"', tsConfigOptionValue, '"'].join('');
            compilerOptionLine = ['     --', compilerOptionName, ' ', compilerOptionValue, " \\\n"].join('');
            transpileOptions.push(compilerOptionLine);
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
        const transpileOptionsString = transpileOptions.join('');
        const filesListJoinedString = ['  ', '"./src/', filesList.join("\" \\\n   \"./src/"), '"'].join('');
        // cd packagePath ensures usage of package.json installed deps for this exact subpackage.
        const transpileCommand = ["cd ", '"', packagePath, '"', " && \\\n", '  npx tsc ', transpileOptionsString, ' ', filesListJoinedString].join('');
        if (this._typeToConsole === true) {
            console.log(("\n\n" + transpileCommand));
        }
        return this.command(`${packagePath}`, transpileCommand);
    }
    command(configCatalogPath, consoleCommand) {
        if (this._hasException === true) {
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Exit on exception before...]`);
            }
            return 1;
        }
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
        if (this._hasException === true) {
            if (this._typeToConsole === true) {
                let timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Exit on exception before...]`);
            }
            return 1;
        }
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