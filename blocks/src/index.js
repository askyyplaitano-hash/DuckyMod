/**
 * DuckyMod Blocks
 * Entry point - re-exports scratch-blocks with DuckyMod theme applied
 */

const ScratchBlocks = require('scratch-blocks');
const { DuckyModColors, DuckyModUIColors, applyDuckyTheme } = require('./duckymod-colors');

// Patch category colors
if (ScratchBlocks.Colours) {
    Object.assign(ScratchBlocks.Colours, {
        // Override event blocks to yellow
        event: {
            primary:   DuckyModColors.events.primary,
            secondary: DuckyModColors.events.secondary,
            tertiary:  DuckyModColors.events.tertiary,
        },
    });
}

// Expose DuckyMod theme API
ScratchBlocks.DuckyModColors   = DuckyModColors;
ScratchBlocks.DuckyModUIColors = DuckyModUIColors;
ScratchBlocks.applyDuckyTheme  = applyDuckyTheme;

module.exports = ScratchBlocks;
