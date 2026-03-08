/**
 * DuckyMod Virtual Machine Engine
 * Core VM class - handles project execution, sprites, and blocks
 */

const EventEmitter = require('events');
const Runtime = require('./runtime');
const Thread = require('./thread');

const DUCKYMOD_VERSION = '1.0.0';
const MOD_NAME = 'DuckyMod';

class VirtualMachine extends EventEmitter {
    constructor () {
        super();

        /**
         * VM Runtime - manages threads, targets, and execution
         * @type {Runtime}
         */
        this.runtime = new Runtime();

        /**
         * DuckyMod version info
         */
        this.modInfo = {
            name: MOD_NAME,
            version: DUCKYMOD_VERSION,
            color: '#FFD700',
            author: 'DuckyMod Team',
        };

        this._initRuntime();
    }

    _initRuntime () {
        // Forward runtime events
        this.runtime.on('PROJECT_RUN_START', () => this.emit('PROJECT_RUN_START'));
        this.runtime.on('PROJECT_RUN_STOP',  () => this.emit('PROJECT_RUN_STOP'));
        this.runtime.on('TARGETS_UPDATE',    data => this.emit('targetsUpdate', data));
        this.runtime.on('MONITORS_UPDATE',   data => this.emit('monitorsUpdate', data));
        this.runtime.on('BLOCK_DRAG_UPDATE', data => this.emit('blockDragUpdate', data));
    }

    /**
     * Start running the VM
     */
    start () {
        this.runtime.start();
    }

    /**
     * Stop the VM
     */
    stop () {
        this.runtime.stopAll();
    }

    /**
     * Green flag - start all when green flag clicked
     */
    greenFlag () {
        this.runtime.greenFlag();
    }

    /**
     * Stop all scripts
     */
    stopAll () {
        this.runtime.stopAll();
    }

    /**
     * Clear the project
     */
    clear () {
        this.runtime.dispose();
    }

    /**
     * Load a project from JSON (sb3 format)
     * @param {ArrayBuffer|string} input
     * @returns {Promise}
     */
    loadProject (input) {
        return new Promise((resolve, reject) => {
            try {
                const sb3 = require('../serialization/sb3');
                sb3.deserialize(input, this.runtime)
                    .then(({ targets, extensions }) => {
                        this.runtime.targets = targets;
                        resolve();
                    })
                    .catch(reject);
            } catch (e) {
                reject(e);
            }
        });
    }

    /**
     * Save project to sb3 JSON
     * @returns {Promise<ArrayBuffer>}
     */
    saveProjectSb3 () {
        const sb3 = require('../serialization/sb3');
        return sb3.serialize(this.runtime);
    }

    /**
     * Get target (sprite/stage) by id
     * @param {string} targetId
     * @returns {Target|undefined}
     */
    getTargetById (targetId) {
        return this.runtime.getTargetById(targetId);
    }

    /**
     * Get all targets
     * @returns {Array<Target>}
     */
    getAllRenderedTargets () {
        return this.runtime.targets.filter(t => t.isOriginal);
    }

    /**
     * Get VM info including DuckyMod metadata
     * @returns {object}
     */
    getInfo () {
        return {
            ...this.modInfo,
            targets:    this.runtime.targets.length,
            threads:    this.runtime.threads.length,
        };
    }

    /**
     * Set the renderer
     * @param {RenderWebGL} renderer
     */
    attachRenderer (renderer) {
        this.runtime.attachRenderer(renderer);
    }

    /**
     * Set the audio engine
     * @param {AudioEngine} audioEngine
     */
    attachAudioEngine (audioEngine) {
        this.runtime.attachAudioEngine(audioEngine);
    }

    /**
     * Set the storage interface
     * @param {ScratchStorage} storage
     */
    attachStorage (storage) {
        this.runtime.attachStorage(storage);
    }

    /**
     * DuckyMod: run a block manually (for testing/extensions)
     * @param {string} blockType
     * @param {object} args
     * @param {Target} target
     */
    async runBlock (blockType, args, target) {
        return this.runtime.runBlock(blockType, args, target);
    }
}

module.exports = VirtualMachine;
