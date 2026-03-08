/**
 * DuckyMod Sprite
 * Represents a sprite (non-stage target) with motion, looks, etc.
 */

const Target = require('./target');

class Sprite extends Target {
    constructor (blocks, runtime) {
        super(blocks, runtime);

        this.name       = 'Sprite';
        this.isStage    = false;

        // Motion
        this.x          = 0;
        this.y          = 0;
        this.direction  = 90;
        this.size       = 100;
        this.visible    = true;

        // Drag mode (DuckyMod extended)
        this.draggable  = false;
        this.rotationStyle = Sprite.ROTATION_STYLE_ALL_AROUND;
    }

    // ─── Motion ───────────────────────────────────────────────────────────────

    setXY (x, y, force = false) {
        const prevX = this.x;
        const prevY = this.y;

        // Stage bounds: -240 to 240, -180 to 180
        this.x = Math.max(-240, Math.min(240, x));
        this.y = Math.max(-180, Math.min(180, y));

        if (this.x !== prevX || this.y !== prevY || force) {
            this.emit('POSITION_CHANGE', { x: this.x, y: this.y });
            if (this.runtime) {
                this.runtime.emit('TARGETS_UPDATE');
            }
        }
    }

    setDirection (direction) {
        // Normalize to -179 to 180
        this.direction = ((direction + 179) % 360) - 179;
        this.emit('DIRECTION_CHANGE', this.direction);
    }

    setSize (size) {
        this.size = Math.max(5, Math.min(535, size));
        this.emit('SIZE_CHANGE', this.size);
    }

    show () {
        this.visible = true;
        this.emit('VISIBILITY_CHANGE', true);
    }

    hide () {
        this.visible = false;
        this.emit('VISIBILITY_CHANGE', false);
    }

    // ─── Clone support (DuckyMod) ─────────────────────────────────────────────

    makeClone () {
        const clone = new Sprite(this.blocks, this.runtime);
        clone.name           = this.name;
        clone.x              = this.x;
        clone.y              = this.y;
        clone.direction      = this.direction;
        clone.size           = this.size;
        clone.visible        = this.visible;
        clone.costumes       = this.costumes.slice();
        clone.currentCostume = this.currentCostume;
        clone.sounds         = this.sounds.slice();
        clone.isOriginal     = false;
        // Copy variables
        for (const id of Object.keys(this.variables)) {
            clone.variables[id] = { ...this.variables[id] };
        }
        return clone;
    }

    toJSON () {
        return {
            ...super.toJSON(),
            x:             this.x,
            y:             this.y,
            size:          this.size,
            direction:     this.direction,
            visible:       this.visible,
            draggable:     this.draggable,
            rotationStyle: this.rotationStyle,
        };
    }
}

Sprite.ROTATION_STYLE_ALL_AROUND      = 'all around';
Sprite.ROTATION_STYLE_LEFT_RIGHT      = 'left-right';
Sprite.ROTATION_STYLE_NONE            = "don't rotate";

module.exports = Sprite;
