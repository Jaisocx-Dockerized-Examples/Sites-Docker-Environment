#!/bin/bash

php_command="\"echo \\\"\\\n\\\n\\\n\\\"; echo '  Hello Console  '; echo \\\"\\\n\\\n\\\n\\\"; \""

  . "./.env"
  . "./.env_beyond_yml"

  docker compose exec -u $USER_PHP_NAME php_composer bash -c "php -r ${php_command}"


