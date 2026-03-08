/**
 * DuckyMod Extension - "DuckyMod Extras"
 * Special blocks unique to DuckyMod 🦆
 *
 * Block colors: #FFD700 (primary yellow)
 */

class DuckyModExtension {
    constructor (runtime) {
        this.runtime = runtime;
    }

    getInfo () {
        return {
            id:    'duckymod',
            name:  '🦆 DuckyMod',
            color1: '#FFD700',
            color2: '#FFA500',
            color3: '#FF8C00',
            menuIconURI: DuckyModExtension._getDuckIconDataURI(),
            blocks: [
                // ─── Duck Character ──────────────────────────────────────────
                {
                    opcode:     'sayDucky',
                    blockType:  'command',
                    text:       '🦆 duck says [TEXT]',
                    arguments: {
                        TEXT: { type: 'string', defaultValue: 'quack!' },
                    },
                },
                {
                    opcode:     'quack',
                    blockType:  'command',
                    text:       'play quack sound',
                },
                {
                    opcode:     'getDuckName',
                    blockType:  'reporter',
                    text:       'duck name',
                },

                '---', // separator

                // ─── Color / Yellow ──────────────────────────────────────────
                {
                    opcode:     'setYellowTheme',
                    blockType:  'command',
                    text:       '🎨 set theme to [THEME]',
                    arguments: {
                        THEME: {
                            type:    'string',
                            menu:    'themeMenu',
                            defaultValue: 'yellow',
                        },
                    },
                },
                {
                    opcode:     'getDuckyColor',
                    blockType:  'reporter',
                    text:       'DuckyMod primary color',
                },

                '---',

                // ─── Advanced ────────────────────────────────────────────────
                {
                    opcode:     'setFrameRate',
                    blockType:  'command',
                    text:       '⚡ set frame rate to [FPS] fps',
                    arguments: {
                        FPS: { type: 'number', defaultValue: 30 },
                    },
                },
                {
                    opcode:     'getFrameRate',
                    blockType:  'reporter',
                    text:       'current frame rate',
                },
                {
                    opcode:     'setStageSize',
                    blockType:  'command',
                    text:       '📐 set stage size to [W] × [H]',
                    arguments: {
                        W: { type: 'number', defaultValue: 480 },
                        H: { type: 'number', defaultValue: 360 },
                    },
                },
                {
                    opcode:     'getModVersion',
                    blockType:  'reporter',
                    text:       'DuckyMod version',
                },

                '---',

                // ─── JSON / Data ─────────────────────────────────────────────
                {
                    opcode:     'jsonStringify',
                    blockType:  'reporter',
                    text:       'stringify [VALUE] to JSON',
                    arguments: {
                        VALUE: { type: 'string', defaultValue: 'hello' },
                    },
                },
                {
                    opcode:     'jsonParse',
                    blockType:  'reporter',
                    text:       'parse JSON [JSON] key [KEY]',
                    arguments: {
                        JSON: { type: 'string', defaultValue: '{"key":"value"}' },
                        KEY:  { type: 'string', defaultValue: 'key' },
                    },
                },
            ],

            menus: {
                themeMenu: {
                    acceptReporters: true,
                    items: ['yellow', 'dark', 'light', 'ocean', 'candy'],
                },
            },
        };
    }

    // ─── Block implementations ────────────────────────────────────────────────

    sayDucky ({ TEXT }, util) {
        const sprite = util.target;
        if (sprite && sprite.setSay) {
            sprite.setSay(String(TEXT));
        }
        console.log(`🦆 Ducky says: ${TEXT}`);
    }

    quack (args, util) {
        // Play quack sound
        if (util.target && util.target.runtime && util.target.runtime._audioEngine) {
            // Play quack via audio engine
        }
        console.log('🦆 Quack!');
    }

    getDuckName () {
        return 'DuckyMod';
    }

    setYellowTheme ({ THEME }) {
        const themes = {
            yellow: { primary: '#FFD700', secondary: '#FFA500' },
            dark:   { primary: '#424242', secondary: '#212121' },
            light:  { primary: '#FFFFFF', secondary: '#F5F5F5' },
            ocean:  { primary: '#0288D1', secondary: '#01579B' },
            candy:  { primary: '#E91E63', secondary: '#880E4F' },
        };
        const theme = themes[THEME] || themes.yellow;
        document.documentElement.style.setProperty('--duckymod-primary', theme.primary);
        document.documentElement.style.setProperty('--duckymod-primary-dark', theme.secondary);
    }

    getDuckyColor () {
        return '#FFD700';
    }

    setFrameRate ({ FPS }, util) {
        const fps = Math.max(1, Math.min(240, Number(FPS)));
        if (util.runtime) {
            util.runtime.setFrameRate(fps);
        }
    }

    getFrameRate (args, util) {
        return util.runtime ? util.runtime.frameRate : 30;
    }

    setStageSize ({ W, H }, util) {
        const w = Math.max(1, Number(W));
        const h = Math.max(1, Number(H));
        if (util.runtime) {
            util.runtime.stageWidth  = w;
            util.runtime.stageHeight = h;
            util.runtime.emit('STAGE_SIZE_CHANGED', { width: w, height: h });
        }
    }

    getModVersion () {
        return 'DuckyMod 1.0.0';
    }

    jsonStringify ({ VALUE }) {
        try { return JSON.stringify(VALUE); }
        catch { return '{}'; }
    }

    jsonParse ({ JSON: jsonStr, KEY }) {
        try {
            const obj = JSON.parse(jsonStr);
            return KEY in obj ? String(obj[KEY]) : '';
        } catch {
            return '';
        }
    }

    // ─── Icon ─────────────────────────────────────────────────────────────────

    static _getDuckIconDataURI () {
        // Simple yellow duck SVG as data URI
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
            <ellipse cx="20" cy="27" rx="13" ry="9" fill="#FFD700"/>
            <circle cx="28" cy="16" r="8" fill="#FFD700"/>
            <circle cx="30" cy="14" r="1.5" fill="#333"/>
            <path d="M35 16 L40 15 L40 17 Z" fill="#FFA500"/>
        </svg>`;
        return `data:image/svg+xml;base64,${btoa(svg)}`;
    }
}

module.exports = DuckyModExtension;
