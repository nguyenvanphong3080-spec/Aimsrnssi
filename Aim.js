const memoryjs = require('memoryjs');

const processName = "freefire.exe";
const sensitivityAddr = 0x12345678;
const noRecoilAddr = 0x87654321;
const newSensitivity = 1.25;
const noRecoilValue = 0.0;

const processObj = memoryjs.openProcess(processName);
if (!processObj || !processObj.handle) {
console.log("Process not found");
process.exit(1);
}

function update() {
memoryjs.writeMemory(processObj.handle, sensitivityAddr, newSensitivity, "float");
memoryjs.writeMemory(processObj.handle, noRecoilAddr, noRecoilValue, "float");
setTimeout(update, 10);
}

update();