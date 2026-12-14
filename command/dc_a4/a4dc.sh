#!/bin/bash

  . "./.env"
  . "./.env_beyond_yml"
  . "./command/dc_a4/.env_a4dc"
  . "./command/dc_a4/security/.https_auth_creds"
  . "./command/dc_a4/security/.owner_pwd"
  user_pwd="$( cat "./command/dc_a4/security/.user_pwd")"
  gen_path="gen/${doc_name}${letter_name}.pdf"
  func_contents="$(cat "./command/dc_a4/a4dc_func.sh")"

  script_sources="
      . \"/home/${USER_A4DC_NAME}/.bashrc\"
      ${func_contents}
      a4dc_func \"${Author}\" \"${Creator}\" \"${Title}\" \"${doc_name}\" \"${letter_name}\" \"${letter_doc}\" \"${user_pwd}\" \"${owner_pwd}\" \"${page_margin}\" \"${IN_DOCKER_WORKSPACE_VOLUME}\" \"${https_auth_method}\" \"${https_auth_user}\" \"${https_auth_p}\"
  "



  if [ -e "${WORKSPACE_VOLUME}/${gen_path}" ]; then
    rm "${gen_path}"
  fi

  docker compose exec -u $USER_A4DC_NAME a4dc bash -c "${script_sources}"



echo "---------------------------------------------------------------"

  if [ -e "${WORKSPACE_VOLUME}/${gen_path}" ]; then
      echo "DONE"
      echo "Produced: $(date)   "${WORKSPACE_VOLUME}/${gen_path}""
      echo -e "\n\n"
      exit 0;

    else
      echo "ERROR, didn't write "${WORKSPACE_VOLUME}/${gen_path}""
      echo -e "\n\n"
      exit 1;

  fi


