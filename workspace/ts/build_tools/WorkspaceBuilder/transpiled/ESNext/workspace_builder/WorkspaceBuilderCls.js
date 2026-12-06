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
        this._typeToConsole = false;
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
        this._typeToConsole = dataJson["type_to_console"];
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
        if (dataJson["link_libs"] === true) {
            this.installPackageJsonDeps(packageJson, packagePath);
        }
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
        if (dataJson["esnext"] === true) {
            if (this._typeToConsole === true) {
                timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Package ( ${dataJson["npm-registry-name"]}/${packageJson.name} )] [Action start ( ESNext Transpiling TypeScript code... )] [Path ( ${packagePath} )]`);
            }
            // transpile modern node version compatible
            const tsconfigESNextName = "tsconfig_ESNext.json";
            const tsconfigESNextPath = `${this.absolutePathToProjectRoot}/${tsconfigESNextName}`;
            this.transpileTypescriptSourcesWithPath(packagePath, tsconfigESNextPath, dataJson["locale"]);
        }
        if (dataJson["commonjs"] === true) {
            if (this._typeToConsole === true) {
                timeStamp = (new Date()).toISOString();
                console.log(`Jaisocx Project Builder [${timeStamp}] [Package ( ${dataJson["npm-registry-name"]}/${packageJson.name} )] [Action start ( CommonJS Transpiling TypeScript code... )] [Path ( ${packagePath} )]`);
            }
            // transpile modern node version compatible
            const tsconfigCommonJSName = "tsconfig_CommonJS.json";
            const tsconfigCommonJSPath = `${this.absolutePathToProjectRoot}/${tsconfigCommonJSName}`;
            this.transpileTypescriptSourcesWithPath(packagePath, tsconfigCommonJSPath, dataJson["locale"]);
        }
        // link this package for usage in local development in other .ts files
        if (this.getIsLocalDevelopment()) {
            if (dataJson["link_libs"] === true) {
                if (this._typeToConsole === true) {
                    timeStamp = (new Date()).toISOString();
                    console.log(`Jaisocx Project Builder [${timeStamp}] [Package ( ${dataJson["npm-registry-name"]}/${packageJson.name} )] [Actions start ( npm link package ${packageJson.name} for local imports... )]`);
                }
                this.command(packagePath, "npm link");
            }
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
        /**
        * @const   max number of bytes ( 100 hundred ) read in file until number of bytes (MAX_COUNTER_a_FILE_READ) in order to find the first byte of the first token,
        * then save to number[] array entries of the first byte of the first token,
        * for the later smaller number ( MAX_COUNTER_b_NUMBER_ENTRIES_OF_TOKEN_COMPARE ) of subcalls to the method,
        * comparing every byte of the token until sure the token was found.
        */
        const MAX_COUNTER_a_FILE_READ = 600;
        /**
        * @const   max number of subcalls ( 3 three ) ( MAX_COUNTER_b_NUMBER_ENTRIES_OF_TOKEN_COMPARE ) to the method,
        * comparing every byte of the token until sure the token was found.
        */
        const MAX_COUNTER_b_NUMBER_ENTRIES_OF_TOKEN_COMPARE = 30;
        /**
        * @const   max number of bytes ( 10 ten ) ( MAX_COUNTER_c_TOKEN_LEN_EACH_BYTE_COMPARE ),
        * comparing every byte of the token until sure the token was found.
        */
        const MAX_COUNTER_c_TOKEN_LEN_EACH_BYTE_COMPARE = 10;
        /**
        * @const   increasing to, or decreasing from, counters. The counters, for having tasks easier, are declared like unsigned number one.
        * @aim     For the very normal code, the (ci_ Ix) variables have Zero CODE_BASE. e.g. like variables for offsets.
        * @story   For secure envelope,
        *  a. the counters increase on the very first code instruction.
        *  b. any other allowed just after, and the fine-tuning if blocks, like for the break or continue instructions.
        * same like CODE_BASE of counters, zero or one. in our method, 2 ( two ).
        * in order to set other variables, where we need their Zero CODE_BASE.
        */
        const CONST_CI_COUNTER_CODE_BASE = 2;
        const CONST_H_CODE_BASE = 1;
        const CONST_CI_MOREOREQUAL_FINETUNER = 1;
        let buildCatalogPath = "";
        // let loc_logging_infos: any[] = ( new Array(1) );
        // if ( this._typeToConsole === true ) {
        //   loc_logging_infos = ( new Array(50) );
        // }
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
            let loc_findIndexOpts = {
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
                    loc_findIndexOpts
                });
            }
            loc_findIndexOpts.bbTokens = loc_findIndexOpts.tokens.map((ci_token) => {
                let locci_bbToken = this.textEncoder.encode(ci_token);
                return locci_bbToken;
            });
            loc_findIndexOpts.firstByte = loc_findIndexOpts.bbTokens[0][0];
            if (this._typeToConsole === true) {
                console.log("debug: Jaisocx Workspace Builder buildSimple. Line 694.", {
                    loc_findIndexOpts
                });
            }
            let loc_arrayOfTokenEntries = (new Array(MAX_COUNTER_a_FILE_READ));
            let locm_oTokensFoundInFile = (new Object()); // number[][] = ( ( new Array( MAX_COUNTER_a_FILE_READ ) ) as number[][] );
            locm_oTokensFoundInFile[buildFileName] = (new Array(loc_findIndexOpts.bbTokens.length));
            let locci_a_byte_TokenFirstByte = loc_findIndexOpts.firstByte;
            let locci_a_byte_FileReadLookup = 1;
            let locci_a_equals_TokenByteToFileByte = true;
            let locci_a_fileSize_FileReadLookup = loc_findIndexOpts.lookupBbuf.length;
            let locci_a_lastIx_FileReadLookup = (locci_a_fileSize_FileReadLookup - CONST_H_CODE_BASE);
            let locci_a_lastIxFound_FileReadLookup = 1;
            let locci_a_lastIxCompared_FileReadLookup = 1;
            let locci_a_counter_FileReadLookup = 1;
            let locci_a_ix_FileReadLookup = 1;
            let locci_a_ix_foundByteOfToken = 1;
            let locci_a_maxCounter_FileReadLookup = (locci_a_fileSize_FileReadLookup + CONST_CI_COUNTER_CODE_BASE);
            let locci_a_untilThanCounter_FileReadLookup = (locci_a_fileSize_FileReadLookup + CONST_CI_COUNTER_CODE_BASE + CONST_CI_MOREOREQUAL_FINETUNER);
            if (locci_a_maxCounter_FileReadLookup > (MAX_COUNTER_a_FILE_READ + CONST_CI_COUNTER_CODE_BASE)) {
                locci_a_maxCounter_FileReadLookup = (MAX_COUNTER_a_FILE_READ + CONST_CI_COUNTER_CODE_BASE);
                locci_a_untilThanCounter_FileReadLookup = (locci_a_maxCounter_FileReadLookup + CONST_CI_MOREOREQUAL_FINETUNER);
            }
            if (this._typeToConsole === true) {
                this._poc_log_infos = (new Object());
                this._poc_log_infos["ci_a_marker_logs"] = (new Array(locci_a_maxCounter_FileReadLookup));
            }
            locci_a_ix_foundByteOfToken = 0;
            /**
             * @ci  entries offsets of a token, presuming...
             * @aim   compare the Single, first byte of the first Token,
             *            with Every byte of the Bitsbuffer to find the token there later.
             */
            ci_a_marker: while (locci_a_counter_FileReadLookup < locci_a_untilThanCounter_FileReadLookup) {
                // @var  unsigned int h_based counter.
                locci_a_counter_FileReadLookup++;
                if (locci_a_counter_FileReadLookup > locci_a_maxCounter_FileReadLookup) {
                    break ci_a_marker;
                }
                // @var  zero base offset of a byte in the file to compare with the same single first byte of the first token.
                locci_a_ix_FileReadLookup = (locci_a_counter_FileReadLookup - CONST_CI_COUNTER_CODE_BASE);
                if (locci_a_ix_FileReadLookup > locci_a_lastIx_FileReadLookup) {
                    break ci_a_marker;
                }
                // @line-optional
                locci_a_lastIxCompared_FileReadLookup = locci_a_ix_FileReadLookup;
                locci_a_byte_FileReadLookup = fileTranspiledBitsBuf[locci_a_ix_FileReadLookup];
                locci_a_equals_TokenByteToFileByte = (locci_a_byte_TokenFirstByte === locci_a_byte_FileReadLookup);
                if (locci_a_equals_TokenByteToFileByte === true) {
                    loc_arrayOfTokenEntries[locci_a_ix_foundByteOfToken] = (locci_a_ix_FileReadLookup);
                    locci_a_ix_foundByteOfToken++;
                    locci_a_lastIxFound_FileReadLookup = locci_a_ix_FileReadLookup;
                }
                if (this._typeToConsole === true) {
                    this._poc_log_infos["ci_a_marker_logs"][locci_a_ix_FileReadLookup] = ({
                        "name": "ci_a_marker",
                        "line": "Line 810",
                        "mxcnt": locci_a_maxCounter_FileReadLookup,
                        "untilmxcnt": locci_a_untilThanCounter_FileReadLookup,
                        "cnt": locci_a_counter_FileReadLookup,
                        "ix": locci_a_ix_FileReadLookup,
                        "lixe": locci_a_ix_foundByteOfToken,
                        "lixfound": locci_a_lastIxFound_FileReadLookup,
                        "lixcmp": locci_a_lastIxCompared_FileReadLookup,
                        "b": locci_a_byte_FileReadLookup,
                        "eq": locci_a_equals_TokenByteToFileByte
                    });
                }
                // @finish if type to console.
                continue ci_a_marker;
            }
            // locci_a_lastIxCompared_FileReadLookup = locci_a_ix_FileReadLookup;
            // @finish ci_a_marker. Lookup in Bitsbuffer the Token's first byte.  The first token's first byte.
            if (this._typeToConsole === true) {
                console.log({
                    "log": "ci_a_marker_logs",
                    "line": "Line 835"
                });
                console.table(loc_arrayOfTokenEntries);
                // console.table (this._poc_log_infos[ "ci_a_marker_logs" ] );
            }
            // @finish if type to console.
            // @finish relevant ci_a_marker block.
            // =================
            // let loc_arrayOfTokenEntries: number[] = ( ( new Array( MAX_COUNTER_a_FILE_READ ) ) as number[] );
            // let locm_oTokensFoundInFile: number[] = ( ( new Array( MAX_COUNTER_a_FILE_READ ) ) as number[] );
            // let locci_b_byte_TokenFirstByte: number = loc_findIndexOpts.firstByte;
            let locci_b_byte_FileReadLookup = 1;
            let locci_b_isFound_Token = true;
            // let locci_a_fileSize_FileReadLookup: number = loc_findIndexOpts.lookupBbuf.length;
            // let locci_a_lastIx_FileReadLookup: number = ( locci_a_fileSize_FileReadForLookup - CONST_H_CODE_BASE );
            // let locci_a_lastIxFound_FileReadLookup: number = 1;
            // let locci_a_lastIxCompared_FileReadLookup: number = 1;
            let locci_b_arrayLength_EntriesOfTokenByte = loc_arrayOfTokenEntries.length;
            let locci_b_lastIx_EntriesOfTokenByte = (locci_b_arrayLength_EntriesOfTokenByte - CONST_H_CODE_BASE);
            let locci_b_lastIxFound_Token_EntriesOfTokenByte = 1;
            let locci_b_lastIxCompared_Token_EntriesOfTokenByte = 1;
            let locci_b_ix_FileReadLookup = 1;
            // let locci_b_lastIx_FileReadLookup: number = 1;
            let locci_b_lastIxFound_Token_FileReadLookup = 1;
            let locci_b_lastIxCompared_Token_FileReadLookup = 1;
            let locci_b_counter_EntriesOfTokenByte = 1;
            let locci_b_ix_EntriesOfTokenByte = 1;
            let locci_b_maxCounter_EntriesOfTokenByte = (locci_a_ix_foundByteOfToken + CONST_CI_COUNTER_CODE_BASE);
            let locci_b_untilThanCounter_EntriesOfTokenByte = (locci_a_ix_foundByteOfToken + CONST_CI_COUNTER_CODE_BASE + CONST_CI_MOREOREQUAL_FINETUNER);
            if (locci_b_maxCounter_EntriesOfTokenByte > (MAX_COUNTER_b_NUMBER_ENTRIES_OF_TOKEN_COMPARE + CONST_CI_COUNTER_CODE_BASE)) {
                locci_b_maxCounter_EntriesOfTokenByte = (MAX_COUNTER_b_NUMBER_ENTRIES_OF_TOKEN_COMPARE + CONST_CI_COUNTER_CODE_BASE);
                locci_b_untilThanCounter_EntriesOfTokenByte = (locci_b_maxCounter_EntriesOfTokenByte + CONST_CI_MOREOREQUAL_FINETUNER);
            }
            let locci_b_Token = loc_findIndexOpts.bbTokens[0];
            // let locci_b_strToken: string = "";
            /* if ( this._typeToConsole === true ) {
              locci_b_strToken = loc_findIndexOpts.tokens[0];
            } */
            let locci_b_oTokenFound = {
                numberOfBytes: 0,
                tokenFound: false,
                tokenOffset: 1,
                tokenLength: 1,
                offsetBbufTokenStart: 0,
                offsetBbufTokenFinish: 0,
                bbufOffset: 1,
                bbufLength: fileTranspiledBitsBuf.length
            };
            // let locci_b_offsetOfToken: number = 1;
            let locci_b_bbufOffsetOfToken = 1;
            let locci_b_bytesNumberForLookup = (locci_b_Token.length - 1);
            let locci_t_Token = loc_findIndexOpts.bbTokens[0];
            let locci_t_strToken = "";
            if (this._typeToConsole === true) {
                locci_t_strToken = loc_findIndexOpts.tokens[0];
            }
            let locci_t_oTokenFound = {
                numberOfBytes: 0,
                tokenFound: false,
                tokenOffset: 1,
                tokenLength: locci_t_Token.length,
                offsetBbufTokenStart: 0,
                offsetBbufTokenFinish: 0,
                bbufOffset: 1,
                bbufLength: fileTranspiledBitsBuf.length
            };
            let locci_t_offsetOfToken = 1;
            let locci_t_bbufOffsetOfToken = 1;
            let locci_t_bytesNumberForLookup = (locci_t_Token.length - 1);
            if (this._typeToConsole === true) {
                this._poc_log_infos["ci_b_marker_logs"] = (new Array(locci_b_maxCounter_EntriesOfTokenByte));
                this._poc_log_infos["ci_c_marker_logs"] = (new Array());
                this._poc_log_infos["ci_t_marker_logs"] = (new Array());
            }
            /**
            * @ci   invokes token every byte compare method by the entries of the token's first byte.
            * @aim  finds the token in the file.
            */
            ci_b_marker: while (locci_b_counter_EntriesOfTokenByte < locci_b_untilThanCounter_EntriesOfTokenByte) {
                locci_b_counter_EntriesOfTokenByte++;
                if (locci_b_counter_EntriesOfTokenByte > locci_b_maxCounter_EntriesOfTokenByte) {
                    break ci_b_marker;
                }
                locci_b_ix_EntriesOfTokenByte = (locci_b_counter_EntriesOfTokenByte - CONST_CI_COUNTER_CODE_BASE);
                if (locci_b_ix_EntriesOfTokenByte > locci_b_lastIx_EntriesOfTokenByte) {
                    break ci_b_marker;
                }
                locci_b_ix_FileReadLookup = loc_arrayOfTokenEntries[locci_b_ix_EntriesOfTokenByte] || 0;
                locci_b_byte_FileReadLookup = fileTranspiledBitsBuf[locci_b_ix_FileReadLookup];
                // locci_b_offsetOfToken = 1;
                locci_b_bbufOffsetOfToken = (locci_b_ix_FileReadLookup + 1);
                if (locci_b_bytesNumberForLookup > MAX_COUNTER_c_TOKEN_LEN_EACH_BYTE_COMPARE) {
                    locci_b_bytesNumberForLookup = MAX_COUNTER_c_TOKEN_LEN_EACH_BYTE_COMPARE;
                }
                let locci_token_counter = 1;
                let locci_token_ix = 0;
                let locci_token_untilLastCounter = (loc_findIndexOpts.bbTokens.length + CONST_CI_COUNTER_CODE_BASE);
                let locci_token_maxCounter = (locci_token_untilLastCounter - CONST_CI_MOREOREQUAL_FINETUNER);
                let locci_t_Token = (new Array());
                let locci_t_arrayOTokensFound = locm_oTokensFoundInFile[buildFileName];
                let locci_t_isFound_Token = true;
                locci_t_oTokenFound = {
                    numberOfBytes: 0,
                    tokenFound: false,
                    tokenOffset: 1,
                    tokenLength: locci_t_Token.length,
                    offsetBbufTokenStart: 0,
                    offsetBbufTokenFinish: 0,
                    bbufOffset: 1,
                    bbufLength: fileTranspiledBitsBuf.length
                };
                locci_b_Token = loc_findIndexOpts.bbTokens[0];
                locci_t_Token = locci_b_Token;
                locci_t_offsetOfToken = 1;
                locci_t_bbufOffsetOfToken = locci_b_bbufOffsetOfToken;
                locci_t_bytesNumberForLookup = (locci_t_Token.length - locci_t_offsetOfToken);
                locci_t_isFound_Token = false;
                locci_token_counter = 1;
                ci_token: while (locci_token_counter < locci_token_untilLastCounter) {
                    locci_token_counter++;
                    if (locci_token_counter > locci_token_maxCounter) {
                        break ci_token;
                    }
                    locci_token_ix = (locci_token_counter - CONST_CI_COUNTER_CODE_BASE);
                    locci_t_Token = loc_findIndexOpts.bbTokens[locci_token_ix];
                    if (this._typeToConsole === true) {
                        locci_t_strToken = loc_findIndexOpts.tokens[locci_token_ix];
                    }
                    if (locci_t_isFound_Token === true) {
                        locci_t_offsetOfToken = 0;
                        locci_t_bbufOffsetOfToken += (locci_t_oTokenFound.numberOfBytes);
                        locci_b_ix_FileReadLookup = locci_t_bbufOffsetOfToken;
                        locci_t_bytesNumberForLookup = (locci_t_Token.length);
                    }
                    locci_t_oTokenFound = {
                        numberOfBytes: 0,
                        tokenFound: false,
                        tokenOffset: 1,
                        tokenLength: locci_t_Token.length,
                        offsetBbufTokenStart: 0,
                        offsetBbufTokenFinish: 0,
                        bbufOffset: locci_t_bbufOffsetOfToken,
                        bbufLength: fileTranspiledBitsBuf.length
                    };
                    locci_t_isFound_Token = false;
                    locci_t_oTokenFound = this.tokenLookupOffset(locci_t_Token, fileTranspiledBitsBuf, locci_t_offsetOfToken, locci_t_bbufOffsetOfToken, locci_t_bytesNumberForLookup, locci_b_ix_EntriesOfTokenByte);
                    locci_b_lastIxCompared_Token_EntriesOfTokenByte = locci_b_ix_EntriesOfTokenByte;
                    locci_b_lastIxCompared_Token_FileReadLookup = locci_b_ix_FileReadLookup;
                    locci_t_isFound_Token = ((locci_t_oTokenFound.tokenFound === true)
                        && (locci_t_oTokenFound.numberOfBytes === locci_t_bytesNumberForLookup));
                    locci_b_isFound_Token = locci_t_isFound_Token;
                    if (this._typeToConsole === true) {
                        this._poc_log_infos["ci_t_marker_logs"].push({ ...locci_t_oTokenFound });
                        this._poc_log_infos["ci_b_marker_logs"][locci_b_ix_EntriesOfTokenByte] = ({
                            "name": "ci_b_marker",
                            "line": "Line 958",
                            "isfound": locci_t_isFound_Token,
                            "strtoken": locci_t_strToken,
                            "otkn_isfound": locci_t_oTokenFound.tokenFound,
                            "otkn_len_cmp": locci_t_oTokenFound.numberOfBytes,
                            "len_entries": locci_b_maxCounter_EntriesOfTokenByte,
                            "mxcnt": locci_b_maxCounter_EntriesOfTokenByte,
                            "untilmxcnt": locci_b_untilThanCounter_EntriesOfTokenByte,
                            "cnt": locci_b_counter_EntriesOfTokenByte,
                            "ix": locci_b_ix_EntriesOfTokenByte,
                            "offs": locci_b_ix_FileReadLookup,
                            "b": locci_b_byte_FileReadLookup,
                            "lixfound": locci_b_lastIxFound_Token_EntriesOfTokenByte,
                            "offslixfound": locci_b_lastIxFound_Token_FileReadLookup,
                            "lixcmp": locci_b_lastIxCompared_Token_EntriesOfTokenByte,
                            "offslixcmp": locci_b_lastIxCompared_Token_FileReadLookup,
                            "toffs": locci_t_offsetOfToken,
                            "bboffs": locci_t_bbufOffsetOfToken,
                            "lenlookup": locci_t_bytesNumberForLookup
                        });
                    }
                    // @finish if type to console.
                    locci_t_arrayOTokensFound[locci_token_ix] = { ...locci_t_oTokenFound };
                    if (locci_t_isFound_Token === true) {
                        continue ci_token;
                    }
                    break ci_token;
                }
                if (locci_b_isFound_Token === true) {
                    locci_b_lastIxFound_Token_FileReadLookup = locci_b_ix_FileReadLookup;
                    break ci_b_marker;
                }
                locci_b_isFound_Token = false;
                continue ci_b_marker;
            }
            locci_b_lastIxCompared_Token_EntriesOfTokenByte = locci_b_ix_EntriesOfTokenByte;
            locci_b_lastIxCompared_Token_FileReadLookup = locci_b_ix_FileReadLookup;
            // @finish ci_b_marker.
            if (this._typeToConsole === true) {
                this._poc_log_infos["ci_b_marker_logs"][locci_b_maxCounter_EntriesOfTokenByte] = ({
                    "name": "ci_b_marker_logs",
                    "line": "Line 1005",
                    "isfound": locci_b_isFound_Token,
                    "strtoken": locci_t_strToken,
                    "otkn_isfound": locci_b_oTokenFound.tokenFound,
                    "otkn_len_cmp": locci_b_oTokenFound.numberOfBytes,
                    "len_entries": locci_b_maxCounter_EntriesOfTokenByte,
                    "mxcnt": locci_b_maxCounter_EntriesOfTokenByte,
                    "untilmxcnt": locci_b_untilThanCounter_EntriesOfTokenByte,
                    "cnt": locci_b_counter_EntriesOfTokenByte,
                    "ix": locci_b_ix_EntriesOfTokenByte,
                    "offs": locci_b_ix_FileReadLookup,
                    "b": locci_b_byte_FileReadLookup,
                    "lixfound": locci_b_lastIxFound_Token_EntriesOfTokenByte,
                    "offslixfound": locci_b_lastIxFound_Token_FileReadLookup,
                    "lixcmp": locci_b_lastIxCompared_Token_EntriesOfTokenByte,
                    "offslixcmp": locci_b_lastIxCompared_Token_FileReadLookup,
                    "toffs": locci_t_offsetOfToken,
                    "bboffs": locci_t_bbufOffsetOfToken,
                    "lenlookup": locci_t_bytesNumberForLookup
                });
            }
            if (this._typeToConsole === true) {
                console.table(this._poc_log_infos["ci_b_marker_logs"]);
                console.table(this._poc_log_infos["ci_c_marker_logs"]);
                console.table(this._poc_log_infos["ci_t_marker_logs"]);
            }
            // @finish if type to console.
            // @finish relevant ci_b_marker block.
            // =================
            let classExportIndexOf = 1;
            let loc_tokenClassOffset_FileRead = 1;
            let loc_indexof_keywordClass = loc_tokenClassOffset_FileRead;
            let loc_offsetStartFwrite = (loc_indexof_keywordClass);
            if (locci_b_isFound_Token === true) {
                loc_tokenClassOffset_FileRead = locm_oTokensFoundInFile[buildFileName][1].offsetBbufTokenStart;
                loc_indexof_keywordClass = loc_tokenClassOffset_FileRead;
                loc_offsetStartFwrite = loc_indexof_keywordClass;
            }
            else {
                loc_offsetStartFwrite = 0;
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
                let loc_fwrite = await loc_fileHandle.write(fileTranspiledBitsBuf, loc_offsetStartFwrite, (fileTranspiledBitsBuf.byteLength - loc_offsetStartFwrite - 2), classExportIndexOf);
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
    tokenLookupOffset(in_token, in_bbuf, in_offset_token, in_offset_bbuf, in_bytes_number, log_ci_b_ix) {
        /**
         * @const   max number of bytes ( 10 ten ) ( MAX_COUNTER_c_TOKEN_LEN_EACH_BYTE_COMPARE ),
         * comparing every byte of the token until sure the token was found.
         */
        const MAX_COUNTER = 10;
        /**
         * @const   increasing to, or decreasing from, counters. The counters, for having tasks easier, are declared like unsigned number one.
         * @aim     For the very normal code, the (ci_ Ix) variables have Zero CODE_BASE. e.g. like variables for offsets.
         * @story   For secure envelope,
         *  a. the counters increase on the very first code instruction.
         *  b. any other allowed just after, and the fine-tuning if blocks, like for the break or continue instructions.
         * same like CODE_BASE of counters, zero or one. in our method, 2 ( two ).
         * in order to set other variables, where we need their Zero CODE_BASE.
         */
        const CONST_CI_COUNTER_CODE_BASE = 2;
        const CONST_H_CODE_BASE = 1;
        const CONST_CI_MOREOREQUAL_FINETUNER = 1;
        let locm_c_arrayToken = in_token;
        let locm_c_arrayBbuf = in_bbuf;
        let locm_c_offsetToken = in_offset_token;
        let locm_c_offsetBbuf = in_offset_bbuf;
        let locm_c_bytes_number = in_bytes_number;
        let locm_c_ret_val = {
            numberOfBytes: 0,
            tokenFound: false,
            tokenOffset: locm_c_offsetToken,
            tokenLength: locm_c_arrayToken.length,
            offsetBbufTokenStart: 0,
            offsetBbufTokenFinish: 0,
            bbufOffset: locm_c_offsetBbuf,
            bbufLength: locm_c_arrayBbuf.length
        };
        let locci_c_equals = true;
        if (locm_c_bytes_number > MAX_COUNTER) {
            locm_c_bytes_number = MAX_COUNTER;
        }
        let locm_c_lenToken = locm_c_arrayToken.length;
        let locm_c_lenBbuf = locm_c_arrayBbuf.length;
        let locm_c_leftLenBbuf = (locm_c_lenBbuf - locm_c_offsetBbuf);
        if (locm_c_bytes_number > (locm_c_lenToken - locm_c_offsetToken)) {
            locm_c_bytes_number = (locm_c_lenToken - locm_c_offsetToken);
        }
        if ((locm_c_lenToken - locm_c_offsetToken) > locm_c_bytes_number) {
            locm_c_lenToken = (locm_c_offsetToken + locm_c_bytes_number);
        }
        if (locm_c_leftLenBbuf < locm_c_bytes_number) {
            return locm_c_ret_val;
        }
        let locm_c_untilCounterToken = (locm_c_bytes_number + CONST_CI_COUNTER_CODE_BASE);
        // let locm_c_untilCounterBbuf: number       = ( locm_c_bytes_number + CONST_CI_COUNTER_CODE_BASE );
        /**
        * @var  the cnt until the iterations do. cnt=1; cnt++ => 2; until 10 => 2-10
        */
        let locm_c_maxCounterToken = (locm_c_untilCounterToken - CONST_CI_MOREOREQUAL_FINETUNER);
        let locm_c_maxCounterBbuf = (locm_c_untilCounterToken - CONST_CI_MOREOREQUAL_FINETUNER);
        /**
         * @var  offset of a byte to compare, less than size of the token, or filesize, or bitsbuf size.
         */
        let locm_c_maxIxToken = (locm_c_lenToken - CONST_H_CODE_BASE);
        let locm_c_maxIxBbuf = (locm_c_lenBbuf - CONST_H_CODE_BASE);
        let locci_c_tokenIx = 1;
        let locci_c_bbufIx = 1;
        let locci_c_tokenByte = 1;
        let locci_c_bbufByte = 1;
        let locci_c_counter = 1;
        let locci_c_tokenCounter = 1;
        let locci_c_bbufCounter = 1;
        let locci_c_lastIxEquals_Counter = 1;
        // let locci_c_lastIxEquals_TokenChar: number   = 1;
        let locci_c_lastIxEquals_BbufChar = 1;
        locci_c_equals = false;
        ci_c_marker: while (locci_c_tokenCounter < locm_c_untilCounterToken) {
            locci_c_counter++;
            if (locci_c_counter > locm_c_maxCounterToken) {
                break ci_c_marker;
            }
            locci_c_tokenCounter = locci_c_counter;
            locci_c_bbufCounter = locci_c_counter;
            if (locci_c_tokenCounter > locm_c_maxCounterToken) {
                break ci_c_marker;
            }
            if (locci_c_bbufCounter > locm_c_maxCounterBbuf) {
                break ci_c_marker;
            }
            locci_c_tokenIx = (locm_c_offsetToken + (locci_c_tokenCounter - CONST_CI_COUNTER_CODE_BASE));
            locci_c_bbufIx = (locm_c_offsetBbuf + (locci_c_bbufCounter - CONST_CI_COUNTER_CODE_BASE));
            if (locci_c_tokenIx > locm_c_maxIxToken) {
                break ci_c_marker;
            }
            if (locci_c_bbufIx > locm_c_maxIxBbuf) {
                break ci_c_marker;
            }
            locci_c_tokenByte = locm_c_arrayToken[locci_c_tokenIx];
            locci_c_bbufByte = locm_c_arrayBbuf[locci_c_bbufIx];
            locci_c_equals = (locci_c_tokenByte === locci_c_bbufByte);
            locci_c_lastIxEquals_Counter = locci_c_counter;
            // locci_c_lastIxEquals_TokenChar = locci_c_tokenIx;
            locci_c_lastIxEquals_BbufChar = locci_c_bbufIx;
            if (this._typeToConsole === true) {
                this._poc_log_infos["ci_c_marker_logs"].push({
                    "name": "ci_c_marker",
                    "line": "Line 1252.",
                    "b_ix": log_ci_b_ix,
                    locm_c_bytes_number,
                    locm_c_offsetToken,
                    locm_c_offsetBbuf,
                    locci_c_counter,
                    locm_c_lenToken,
                    locm_c_lenBbuf,
                    locci_c_tokenCounter,
                    locci_c_bbufCounter,
                    locci_c_tokenIx,
                    locci_c_bbufIx,
                    locci_c_tokenByte,
                    locci_c_bbufByte,
                    locci_c_equals
                });
            }
            if (locci_c_equals === true) {
                continue ci_c_marker;
            }
            break ci_c_marker;
        }
        // @finish :ci_c_marker: token_in_bitsbuf_byte_by_byte
        // the token bytes were all equal each every to the bitsbuf
        locm_c_ret_val = {
            numberOfBytes: (locci_c_lastIxEquals_Counter - CONST_CI_COUNTER_CODE_BASE + CONST_H_CODE_BASE),
            tokenFound: locci_c_equals,
            tokenOffset: locm_c_offsetToken,
            tokenLength: locm_c_arrayToken.length,
            offsetBbufTokenStart: ((locci_c_lastIxEquals_BbufChar + CONST_H_CODE_BASE) - locm_c_bytes_number - locm_c_offsetToken),
            offsetBbufTokenFinish: (locci_c_lastIxEquals_BbufChar),
            bbufOffset: locm_c_offsetBbuf,
            bbufLength: locm_c_arrayBbuf.length
        };
        return locm_c_ret_val;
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
        let loc_command = this.command(`${packagePath}`, transpileCommand);
        let arrIndexJsPath = [
            packagePath,
            "/",
            tsconfig["compilerOptions"]["declarationDir"],
            "index",
            ""
        ];
        let indexJsFnameExtension = ".mjs";
        if (compilerOptions["module"] === "commonjs") {
            indexJsFnameExtension = ".cjs";
        }
        arrIndexJsPath[4] = ".js";
        let indexJsPath = arrIndexJsPath.join('');
        arrIndexJsPath[4] = indexJsFnameExtension;
        let indexJsMvToPath = arrIndexJsPath.join('');
        let mvCommand = ["cp -a ", indexJsPath, indexJsMvToPath].join(" ");
        if (fs.existsSync(indexJsPath) === true) {
            // @ts-ignore
            let loc_mv_command = this.command(`/`, mvCommand);
        }
        return loc_command;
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