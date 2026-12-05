#!/bin/bash

php_command="php -m"

  . "./.env"
  . "./.env_beyond_yml"

  docker compose exec -u $USER_PHP_NAME php_composer bash -c "${php_command}"


