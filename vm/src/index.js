/**
 * DuckyMod Virtual Machine
 * Fork of PenguinMod-Vm / scratch-vm
 *
 * Entry point
 */

const VirtualMachine = require('./engine/virtual-machine');
const sb3 = require('./serialization/sb3');

module.exports = VirtualMachine;
module.exports.sb3 = sb3;
