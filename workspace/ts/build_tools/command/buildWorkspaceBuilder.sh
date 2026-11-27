#!/bin/bash


echo -e "Jaisocx Workspace Builder [$(date)] [Rebuilds ...]"

export NODE_OPTIONS="--no-warnings"

#; npx eslint --config "${IN_DOCKER_WORKSPACE_VOLUME}/ts/eslint.config.js" --fix "${IN_DOCKER_WORKSPACE_VOLUME}/ts/build_tools/WorkspaceBuilder/src/**/*.ts"


echo -e "Jaisocx Workspace Builder [$(date)] [Rebuilds ESNext ...]"

# npx tsc --showConfig true --project "${IN_DOCKER_WORKSPACE_VOLUME}/ts/build_tools/WorkspaceBuilder/tsconfig.ESNext.overrides.json"
npx tsc  --project "${IN_DOCKER_WORKSPACE_VOLUME}/ts/build_tools/WorkspaceBuilder/tsconfig.ESNext.overrides.json"


# echo -e "Jaisocx Workspace Builder [$(date)] [Rebuilds CommonJS ...]"
# npx tsc -p "./tsconfig.CommonJS.overrides.json"




