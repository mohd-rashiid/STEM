module.exports = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [
      2,
      "always",
      [
        "build",
        "error",
        "feature",
        "bug",
        "docs",
        "feat",
        "fix",
        "perf",
        "refactor",
        "revert",
        "style",
        "test",
      ],
    ],
    "body-max-line-length": [2, "always", 100],
    "subject-case": [
      2,
      "never",
      ["sentence-case", "start-case", "pascal-case", "upper-case"],
    ],
  },
}

// 'type-custom-commit-msg': (commit) => {
//   console.log('data ', commit);
//   if (!/(pending|ongoing|completed)$/.test(commit)) {
//     return [
//       false,
//       "Invalid commit message. The commit message must end with '/pending', '/ongoing', or '/completed'.",
//     ];
//   }
//   return [true];
// },
