const path = require('path');

const filePath = path.join(__dirname, 'data', 'abcdd.txt'); //dirnaem = location. __dirname = current directory.
console.log(filePath);
// path join - join multiple path segments together and normalize the resulting path.
const filepath = path.join(
__dirname,
"..",
"..", 
"file",
"abcdd.txt"
);
// .. fiel se bahar ane ke liye
console.log(filepath);

console.log(path.basename(filepath)); //abcdd.txt
console.log(path.extname("employee.pdf"));  //C:\Users\Shreya\OneDrive\Desktop\FULLSTACKMERN\file
console.log(path.resolve("files","data.txt")); //generates absolute path. //C:\Users\Shreya\OneDrive\Desktop\FULLSTACKMERN\files\data.txt