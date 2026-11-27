// src/cli/run.ts

import fs from "node:fs";
import path from "node:path";

import { WorkspaceBuilderCls } from "../workspace_builder/WorkspaceBuilderCls.ts";



const argv = process.argv.slice(2);


// Get command-line arguments starting from index 2
const commandArgs: any = {
  ProjectRoot: "",
  BuildData: "",
  PackagesPath: ""
};
argv.forEach( ( arg: string ) => {

    let key: string = "";
    let value: string|undefined = "";

    let argSplitted: string[] = [];
    if ( arg.length !== 0 ) {
        argSplitted = arg.split("=");
    }

    if (  argSplitted[0] && ( argSplitted[0].length !== 0 ) ) {
        key = argSplitted[0].replace (
            "--",
            "");
    }


    if ( argSplitted.length === 2 ) {
        value = argSplitted[1];
    }

    commandArgs[key] = value ? value.replace (
        /(^"|"$)/g,
        ""
    ) : "";


    // Remove quotes if any
});


// console.log(
//   "commandArgs",
//   commandArgs
// );

const buildDataPath: any = path.resolve(
  commandArgs.ProjectRoot,
  commandArgs.BuildData
);

if (false === fs.existsSync( buildDataPath ) ) {
  throw new Error(`BuildData.json not available at path: ${buildDataPath}`);
}

const packagesPath: any = path.resolve(
  commandArgs.ProjectRoot,
  commandArgs.PackagesPath
);

if (false === fs.existsSync( packagesPath ) ) {
  throw new Error(`modulesPath not available at path: ${packagesPath}`);
}

const buildDataJson: any = fs.readFileSync(
  path.resolve(
    commandArgs.ProjectRoot,
    commandArgs.BuildData
  ),
  "utf8"
);

const buildData: any = JSON.parse(buildDataJson);


// console.log(
//   "buildDataPath",
//   buildDataPath
// );
// console.log(
//   "buildData",
//   buildData
// );
// console.log(
//   "packagesPath",
//   packagesPath
// );


const builder = new WorkspaceBuilderCls();
builder
  .setIsLocalDevelopment(1)
  .setAbsolutePathToProjectRoot(commandArgs.ProjectRoot)
  .setRelativePathFromRootTsConfigCatalogPath("/opt/jaisocx/sites_docker_environment/workspace/ts")
  .setRelativePathFromRootLintCatalog(".")
  .setRelativePathFromRootWww("cloned_repos/jaisocx_sitestools")
  .setBuildCjsCatalogName("transpiled/CommonJS")
  .setBuildEsmCatalogName("transpiled/ESNext")
  .setBuildSimpleCatalogName("transpiled/Simple")
  .build(buildData);


