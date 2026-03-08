/**
 * DuckyMod Runtime
 * Manages execution of all threads and targets
 */

const EventEmitter = require('events');

const THREAD_STEP_INTERVAL = 1000 / 30; // 30fps default
const DUCKYMOD_FRAME_RATE  = 30;

class Runtime extends EventEmitter {
    constructor () {
        super();

        /** @type {Array<Target>} */
        this.targets = [];

        /** @type {Array<Thread>} */
        this.threads = [];

        this._renderer     = null;
        this._audioEngine  = null;
        this._storage      = null;
        this._stepInterval = null;

        // DuckyMod: custom frame rate support
        this.frameRate = DUCKYMOD_FRAME_RATE;
    }

    // ─── Attachment ───────────────────────────────────────────────────────────

    attachRenderer (renderer)       { this._renderer    = renderer; }
    attachAudioEngine (audioEngine) { this._audioEngine = audioEngine; }
    attachStorage (storage)         { this._storage     = storage; }

    // ─── Lifecycle ────────────────────────────────────────────────────────────

    start () {
        if (this._stepInterval) return;
        this._stepInterval = setInterval(
            () => this._step(),
            1000 / this.frameRate
        );
    }

    dispose () {
        this.stopAll();
        if (this._stepInterval) {
            clearInterval(this._stepInterval);
            this._stepInterval = null;
        }
        this.targets = [];
        this.threads  = [];
    }

    // ─── Execution ────────────────────────────────────────────────────────────

    _step () {
        // Execute all active threads
        const doneThreads = [];
        for (const thread of this.threads) {
            if (thread.status === Thread.STATUS_RUNNING) {
                this._stepThread(thread);
            }
            if (thread.status === Thread.STATUS_DONE) {
                doneThreads.push(thread);
            }
        }
        // Cleanup done threads
        for (const thread of doneThreads) {
            this.threads.splice(this.threads.indexOf(thread), 1);
        }
        // Emit redraw
        if (this._renderer) {
            this._renderer.draw();
        }
    }

    _stepThread (thread) {
        // Simple thread stepping - executes next block
        thread.step();
    }

    greenFlag () {
        this.stopAll();
        this.emit('PROJECT_RUN_START');
        // Start all "when green flag clicked" hat blocks
        for (const target of this.targets) {
            const hatBlocks = target.blocks.getHatBlocks('event_whenflagclicked');
            for (const block of hatBlocks) {
                this._pushThread(block, target);
            }
        }
    }

    stopAll () {
        this.threads = [];
        this.emit('PROJECT_RUN_STOP');
    }

    _pushThread (block, target) {
        const Thread = require('./thread');
        const thread = new Thread(block.id);
        thread.target = target;
        this.threads.push(thread);
        return thread;
    }

    getTargetById (id) {
        return this.targets.find(t => t.id === id);
    }

    // ─── DuckyMod Extensions ─────────────────────────────────────────────────

    /**
     * Set frame rate (DuckyMod feature)
     * @param {number} fps
     */
    setFrameRate (fps) {
        this.frameRate = Math.max(1, Math.min(fps, 240));
        if (this._stepInterval) {
            clearInterval(this._stepInterval);
            this._stepInterval = setInterval(
                () => this._step(),
                1000 / this.frameRate
            );
        }
        this.emit('FRAMERATE_CHANGED', this.frameRate);
    }

    async runBlock (blockType, args, target) {
        // Find block executor and run it
        const executor = this._getBlockExecutor(blockType);
        if (executor) {
            return executor(args, { target, runtime: this });
        }
    }

    _getBlockExecutor (blockType) {
        // Returns block executor for given block type
        // Extended by block definitions
        return null;
    }
}

module.exports = Runtime;
