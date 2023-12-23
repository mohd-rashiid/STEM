1. npm i husky
2. npm pkg set scripts.prepare="husky install"
3. npm run prepare
4. npx husky add .husky/pre-commit
5. npm i lint-staged
6. npm install --save-dev lint-staged

# commitlint

1.  npm install @commitlint{config-conventional} --save-dev
    npm install @commitlint{config-cli} --save-dev

2.  commitlint.config.js
    module.exports = {
    extends: ['@commitlint/config-conventional'],
    rules: {
    // Add custom commit message rules if needed
    },
    };

3.  json

"husky": {
"hooks": {
"pre-commit": "lint-staged",
"commit-msg": "commitlint -E HUSKY_GIT_PARAMS"
}
},
"devDependencies": {
"@commitlint/cli": "^17.6.7",
"@commitlint/config-conventional": "^17.6.7",
"husky": "^8.0.3",
"lint-staged": "^13.2.3",
}

##### pre-commit file

#!/usr/bin/env sh
. "$(dirname -- "$0")/\_/husky.sh"

# Set the dynamic value for PROJECT_CODE (modify this according to your needs)

PROJECT_CODE="PRJ-BD02"

# ANSI color codes

RED="\033[1;31m"
GREEN="\033[1;32m"
RESET="\033[0m"

# Validate the branch name using grep with a regular expression

if ! git rev-parse --abbrev-ref HEAD | grep -Eq "^${PROJECT_CODE}/(hotfix|bugfix|feature)/"; then
echo -e "${RED}Invalid branch name. Branch name must start with '${PROJECT_CODE}/feature/{your branch name}', '${PROJECT_CODE}/hotfix/{your branch name}', or '${PROJECT_CODE}/bugfix/{your branch name}'.${RESET}"
exit 1
fi

# Run ESLint to check for linting errors

# npm run lint

# Run Prettier to format the code

npm run format

# Run Redux Saga tests // jest

# npm test

# Check if either ESLint or Prettier had errors, and prevent the commit if any failed

if [ $lint_result -ne 0 ] || [ $format_result -ne 0 ] || [ $test_result -ne 0 ]; then
echo -e "${RED}Pre-commit checks failed. Please fix the issues before committing.${RESET}"
exit 1
fi

echo -e "${GREEN}The pre-commit checks passed. The commit has been approved by senior dev: Ameen Arshad Nediya, and Proceeding with the commit🚀.${RESET}"
