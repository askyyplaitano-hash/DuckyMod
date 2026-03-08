/**
 * DuckyMod Blocks - Color & Theme Definitions
 * Overrides default Scratch/PenguinMod block colors
 * with DuckyMod yellow palette
 */

// ─── Category Colors ──────────────────────────────────────────────────────────

const DuckyModColors = {
    // Standard categories (keeping accessible colors)
    motion: {
        primary:   '#4C97FF',
        secondary: '#4280D7',
        tertiary:  '#3373CC',
    },
    looks: {
        primary:   '#9966FF',
        secondary: '#855CD6',
        tertiary:  '#774DCB',
    },
    sound: {
        primary:   '#CF63CF',
        secondary: '#C94FC9',
        tertiary:  '#BD42BD',
    },
    events: {
        // DuckyMod: Events are YELLOW 🦆
        primary:   '#FFD700',
        secondary: '#FFC200',
        tertiary:  '#FFB300',
    },
    control: {
        primary:   '#FFAB19',
        secondary: '#EC9C13',
        tertiary:  '#CF8B17',
    },
    sensing: {
        primary:   '#5CB1D6',
        secondary: '#47A8D1',
        tertiary:  '#2E8EB8',
    },
    operators: {
        primary:   '#59C059',
        secondary: '#46B946',
        tertiary:  '#389438',
    },
    variables: {
        primary:   '#FF8C1A',
        secondary: '#FF8000',
        tertiary:  '#DB6E00',
    },
    lists: {
        primary:   '#FF661A',
        secondary: '#FF5500',
        tertiary:  '#E64D00',
    },
    myBlocks: {
        primary:   '#FF6680',
        secondary: '#FF4D6A',
        tertiary:  '#FF3355',
    },
    extensions: {
        primary:   '#0FBD8C',
        secondary: '#0DA57A',
        tertiary:  '#0B8E69',
    },

    // ─── DuckyMod special category ────────────────────────────────────────────
    duckymod: {
        primary:   '#FFD700',
        secondary: '#FFA500',
        tertiary:  '#FF8C00',
    },

    // ─── PenguinMod/DuckyMod extended categories ─────────────────────────────
    pen: {
        primary:   '#0e9a6c',
        secondary: '#0b7a55',
        tertiary:  '#096644',
    },
    text: {
        primary:   '#6699FF',
        secondary: '#5577DD',
        tertiary:  '#4466CC',
    },
};

// ─── UI Colors ────────────────────────────────────────────────────────────────

const DuckyModUIColors = {
    menuBar: {
        background:   '#FFD700',
        text:         '#333333',
        hover:        '#FFA500',
        border:       '#FFB300',
    },
    flyout: {
        background:   '#FFFDE7',
        border:       '#FFD700',
    },
    toolbox: {
        background:   '#FFF9C4',
        border:       '#FFD700',
        selectedBg:   '#FFD700',
        selectedText: '#333333',
    },
    workspace: {
        background:   '#F9F9F9',
        grid:         '#E8E8E8',
    },
    input: {
        background:   '#FFFFFF',
        border:       '#FFD700',
        focus:        '#FFA500',
    },
    button: {
        primary: {
            bg:    '#FFD700',
            text:  '#333333',
            hover: '#FFA500',
        },
        danger: {
            bg:    '#F44336',
            text:  '#FFFFFF',
            hover: '#D32F2F',
        },
        success: {
            bg:    '#4CAF50',
            text:  '#FFFFFF',
            hover: '#388E3C',
        },
    },
    greenFlag: '#4CBF56',
    stopButton: '#EC3131',
};

// ─── Scratch-Blocks integration ───────────────────────────────────────────────

/**
 * Apply DuckyMod theme to Scratch Blockly workspace
 * Call after Blockly is initialized.
 * @param {Blockly.WorkspaceSvg} workspace
 */
function applyDuckyTheme (workspace) {
    if (!workspace || !workspace.setTheme) return;

    const theme = {
        name:        'DuckyMod',
        blockStyles:  {},
        categoryStyles: {},
        componentStyles: {
            workspaceBackgroundColour: DuckyModUIColors.workspace.background,
            toolboxBackgroundColour:   DuckyModUIColors.toolbox.background,
            toolboxForegroundColour:   '#333333',
            flyoutBackgroundColour:    DuckyModUIColors.flyout.background,
            flyoutForegroundColour:    '#333333',
            flyoutOpacity:             0.9,
            scrollbarColour:           '#FFD700',
            insertionMarkerColour:     '#FFA500',
            insertionMarkerOpacity:    0.3,
            scrollbarOpacity:          0.6,
            cursorColour:              '#FFD700',
        },
    };

    // Apply block category colors
    for (const [cat, colors] of Object.entries(DuckyModColors)) {
        theme.categoryStyles[cat + '_category'] = { colour: colors.primary };
        theme.blockStyles[cat + '_blocks'] = {
            colourPrimary:   colors.primary,
            colourSecondary: colors.secondary,
            colourTertiary:  colors.tertiary,
        };
    }

    try {
        workspace.setTheme(theme);
    } catch (e) {
        console.warn('[DuckyMod] Could not apply Blockly theme:', e);
    }
}

module.exports = {
    DuckyModColors,
    DuckyModUIColors,
    applyDuckyTheme,
};
