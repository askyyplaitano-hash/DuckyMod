/**
 * DuckyMod Thread
 * Represents a single script execution thread
 */

class Thread {
    /**
     * @param {string} firstBlockId - ID of the first block to execute
     */
    constructor (firstBlockId) {
        /** @type {string} */
        this.firstBlock = firstBlockId;

        /** @type {string} */
        this.currentBlock = firstBlockId;

        /** @type {Target|null} */
        this.target = null;

        /** @type {number} */
        this.status = Thread.STATUS_RUNNING;

        /** @type {Array<object>} */
        this.stack = [];

        /** @type {object} */
        this.stackFrame = {};

        /** @type {boolean} */
        this.isKilled = false;

        /** @type {number} */
        this.warpTimer = null;
    }

    /**
     * Push a block id onto the stack
     * @param {string} blockId
     */
    pushStack (blockId) {
        this.stack.push(this.currentBlock);
        this.currentBlock = blockId;
    }

    /**
     * Pop from the stack
     * @returns {string}
     */
    popStack () {
        this.currentBlock = this.stack.pop();
        return this.currentBlock;
    }

    /**
     * Step the thread forward
     */
    step () {
        if (!this.currentBlock || this.isKilled) {
            this.status = Thread.STATUS_DONE;
            return;
        }

        const blocks = this.target && this.target.blocks;
        if (!blocks) {
            this.status = Thread.STATUS_DONE;
            return;
        }

        const block = blocks.getBlock(this.currentBlock);
        if (!block) {
            this.status = Thread.STATUS_DONE;
            return;
        }

        // Move to next block
        const nextBlock = blocks.getNextBlock(this.currentBlock);
        if (nextBlock) {
            this.currentBlock = nextBlock;
        } else {
            this.status = Thread.STATUS_DONE;
        }
    }

    /**
     * Kill this thread
     */
    kill () {
        this.isKilled = true;
        this.status = Thread.STATUS_DONE;
    }

    toString () {
        return `Thread[${this.firstBlock}] status=${this.status}`;
    }
}

Thread.STATUS_RUNNING  = 0;
Thread.STATUS_PROMISE  = 1;
Thread.STATUS_YIELD    = 2;
Thread.STATUS_DONE     = 3;

module.exports = Thread;
