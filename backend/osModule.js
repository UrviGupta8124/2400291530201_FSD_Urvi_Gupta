const os = require("os");
console.log("OS platform: ", os.platform());
console.log("CPU architecture ", os.arch());
console.log(os.cpus())
console.log("cpu cores:", os.cpus().length);
console.log("free memory", os.freemem());

console.log("total memory", os.totalmem());
console.log(os.hostname());
console.log(os.homedir());
console.log(os.tmpdir());
console.log(os.uptime());