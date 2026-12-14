#!/bin/bash

a4dc_func() {

  local doc_author="$1"
  local doc_creator="$2"
  local doc_title="$3"
  local doc_name="$4"
  local letter_name="$5"
  local html_doc="$6"
  local user_pwd="$7"
  local owner_pwd="$8"
  local page_margin="$9"
  local workspace="${10}"
  local https_auth_method="${11}"
  local https_auth_user="${12}"
  local https_auth_p="${13}"

  jaisocx_port_internal_network=8447

# after line 27:
#      --user-password "${user_pwd}" \
#      --disallow-print \
#      --disallow-copy \

#  prince --media=print-for-screen "http://${JAISOCX_DOMAIN_NAME}:${JAISOCX_HTTP_FLAT_PORT}/Letters/${letter_name}/${html_doc}" \
  prince --media=print-for-screen "https://${JAISOCX_DOMAIN_NAME}:${jaisocx_port_internal_network}/Letters/${letter_name}/${html_doc}" \
      -o "${workspace}/gen/${doc_name}${letter_name}.pdf" \
      --pdf-author "${doc_author}" \
      --pdf-creator "${doc_creator}" \
      --pdf-title "${doc_title}" \
      --pdf-subject "${doc_title}" \
      --auth-user "${https_auth_user}" \
      --auth-password "${https_auth_p}" \
      --auth-method "${https_auth_method}" \
      --encrypt \
      --key-bits 40 \
      --owner-password "${owner_pwd}" \
      --user-password "${user_pwd}" \
      --disallow-copy \
      --disallow-modify \
      --page-margin "${page_margin}"
}


