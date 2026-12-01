#!/bin/sh



###------------------------------------------
## start block
## checks and validations

commandLineArgs="$@"

thisPath="$(dirname "$(realpath "$0")")"
fodlerName="$(basename "$thisPath")"

# echo "fodlerName: ${fodlerName}"

projectPath=""


if [[ "${fodlerName}" == "command" ]]; then
  projectPath="$(realpath "${thisPath}/..")"
elif [[ "${fodlerName}" == "dc_ts" ]]; then
  projectPath="$(realpath "${thisPath}/../..")"
elif [[ "${fodlerName}" == "ts_libs_calls" ]]; then
  projectPath="$(realpath "${thisPath}/../../..")"
else
  projectPath="$(realpath ".")"
fi

# echo "projectPath: ${projectPath}"



envPath="${projectPath}/.env"
envBeyondYmlPath="${projectPath}/.env_beyond_yml"
envDinamiquePath="${projectPath}/workspace/env_dc_dinamique/.env_ts"

# echo "envPath: ${envPath}"



if [[ -e "${envPath}" ]]; then
  . "${envPath}"
else
    # when no .env is in the Project,
    # this Exception text is written in the command line.
    exceptionNoticeLines=(
      "Error: .env file is not set,"
      "\n   the example of the .env file is the example_env"
      "\n   You need copy the example_env and rename to .env,"
      "\n   then to set in the new .env the for Your Project other constants for the sensitive infos."
      "\n"
    )

    echo "${exceptionNoticeLines[$'\052']}"


    exit 2;
fi



jsInvokePath="${projectPath}/command/base/js_invoke.sh"

# echo "jsInvokePath: ${jsInvokePath}"

if [[ ! -e "${jsInvokePath}" ]]; then
  echo "Error: call this script in the root of this project or in the folder command."
  exit 5;
fi

## finish block
## checks and validations
###------------------------------------------



 "${jsInvokePath}" "${commandLineArgs}" \
    --Root="${IN_DOCKER_WORKSPACE_VOLUME}" \
    --packagePath="ts/build_tools/WorkspaceBuilder" \
    --script="cli/run.js" \
      --ProjectRoot="${IN_DOCKER_WORKSPACE_VOLUME}/ts" \
      --BuildData="${IN_DOCKER_WORKSPACE_VOLUME}/ts/sites_environment.json" \
      --PackagesPath="${IN_DOCKER_WORKSPACE_VOLUME}/${TYPESCRIPT_PACKAGES}/"

exit 0;

--BuildData=/Users/illiapolianskyi/Projects/Projects2025/SitesTechno/MotivationSchreiben/workspace/ts/BuildData.json --packagePath=ts/build_tools/WorkspaceBuilder/ --PackagesPath=/Users/illiapolianskyi/Projects/Projects2025/SitesTechno/MotivationSchreiben/workspace/ts/cloned_repos/jaisocx_sitestools/ --ProjectRoot=/Users/illiapolianskyi/Projects/Projects2025/SitesTechno/MotivationSchreiben/workspace/ts/ --Root=/Users/illiapolianskyi/Projects/Projects2025/SitesTechno/MotivationSchreiben/workspace/ --script=cli/run.js
