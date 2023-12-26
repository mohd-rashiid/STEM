// const fs = typeof window !== 'undefined' ? null : require('fs');
// const path = typeof window !== 'undefined' ? null : require('path');

// let jsonData;

// if (fs && path) {
//   const packageJsonPath = path.resolve(__dirname, 'package.json');
//   const packageJson = fs.readFileSync(packageJsonPath, 'utf8');
//   jsonData = JSON.parse(packageJson);
// } else {
//   jsonData = {}; // Provide some default data if fs and path are not available
// }

// const packageData = {
//   name: jsonData.name || '',
//   author: jsonData.author || '',
//   version: jsonData.version || '',
// };

// export default packageData;
