/**
 * DuckyMod Target
 * Base class for Sprite and Stage targets
 */

const EventEmitter = require('events');

class Target extends EventEmitter {
    constructor (blocks, runtime) {
        super();

        /** @type {string} */
        this.id = Target._generateId();

        /** @type {Blocks} */
        this.blocks = blocks;

        /** @type {Runtime} */
        this.runtime = runtime;

        /** @type {object} */
        this.variables = {};

        /** @type {object} */
        this.lists = {};

        /** @type {object} */
        this.broadcasts = {};

        /** @type {Array<object>} */
        this.costumes = [];

        /** @type {number} */
        this.currentCostume = 0;

        /** @type {Array<object>} */
        this.sounds = [];

        /** @type {boolean} */
        this.isOriginal = true;

        /** @type {boolean} */
        this.isStage = false;

        // DuckyMod: extra target properties
        this.duckyProperties = {
            visible: true,
            layer:   0,
        };
    }

    // ─── Variables ────────────────────────────────────────────────────────────

    getVariable (id) {
        return this.variables[id] || null;
    }

    setVariable (id, value) {
        if (this.variables[id]) {
            this.variables[id].value = value;
        } else {
            this.variables[id] = { id, name: id, value };
        }
    }

    deleteVariable (id) {
        delete this.variables[id];
    }

    // ─── Looks ────────────────────────────────────────────────────────────────

    setCostume (costumeIndex) {
        this.currentCostume = costumeIndex % this.costumes.length;
        this.emit('COSTUME_CHANGE', this.currentCostume);
    }

    getCostume () {
        return this.costumes[this.currentCostume];
    }

    // ─── Serialization ────────────────────────────────────────────────────────

    toJSON () {
        return {
            id:             this.id,
            name:           this.name,
            isStage:        this.isStage,
            variables:      this.variables,
            lists:          this.lists,
            broadcasts:     this.broadcasts,
            costumes:       this.costumes,
            currentCostume: this.currentCostume,
            sounds:         this.sounds,
            blocks:         this.blocks ? this.blocks.toJSON() : {},
        };
    }

    static _generateId () {
        return Math.random().toString(36).substr(2, 12);
    }
}

module.exports = Target;
