/**
 * DuckyMod Packager
 * Export DuckyMod projects as standalone HTML files
 */

const DuckyModPackager = (() => {
    const VERSION = '1.0.0';

    /**
     * Package a project into a standalone HTML file
     * @param {ArrayBuffer|string} projectData - The .sb3 project data
     * @param {object} options - Packaging options
     * @returns {Promise<string>} - HTML string
     */
    async function packageProject (projectData, options = {}) {
        const settings = {
            title:        options.title       || 'DuckyMod Project',
            width:        options.width       || 480,
            height:       options.height      || 360,
            fps:          options.fps         || 30,
            turbo:        options.turbo       || false,
            autoStart:    options.autoStart   || true,
            fullscreen:   options.fullscreen  || false,
            username:     options.username    || '',
            color:        options.color       || '#FFD700',
            logoEmoji:    '🦆',
        };

        const base64Data = await _toBase64(projectData);

        return `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(settings.title)}</title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
            background: #1a1a1a;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            font-family: 'Segoe UI', Arial, sans-serif;
        }
        .header {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-bottom: 12px;
            color: ${settings.color};
            font-size: 18px;
            font-weight: 700;
        }
        #player-container {
            position: relative;
            width: ${settings.width}px;
            height: ${settings.height}px;
            background: #000;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 4px 20px rgba(${_hexToRgb(settings.color)},0.5);
            border: 2px solid ${settings.color};
        }
        canvas {
            display: block;
            width: 100%;
            height: 100%;
        }
        .controls {
            display: flex;
            gap: 8px;
            margin-top: 12px;
        }
        .btn {
            background: ${settings.color};
            border: none;
            border-radius: 6px;
            color: #333;
            cursor: pointer;
            font-size: 14px;
            font-weight: 700;
            padding: 8px 18px;
            transition: opacity 0.15s;
        }
        .btn:hover { opacity: 0.85; }
        .footer {
            margin-top: 16px;
            color: #666;
            font-size: 12px;
        }
        .footer a { color: ${settings.color}; text-decoration: none; }
    </style>
</head>
<body>
    <div class="header">
        <span>${settings.logoEmoji}</span>
        <span>${escapeHtml(settings.title)}</span>
    </div>

    <div id="player-container">
        <canvas id="scratch-canvas"></canvas>
    </div>

    <div class="controls">
        <button class="btn" id="btn-green-flag">🚩 Run</button>
        <button class="btn" id="btn-stop" style="background:#ff5252;color:#fff">⏹ Stop</button>
        ${settings.fullscreen ? '<button class="btn" id="btn-fullscreen">⛶ Fullscreen</button>' : ''}
    </div>

    <div class="footer">
        Packaged with <a href="#">🦆 DuckyMod Packager v${VERSION}</a>
    </div>

    <script>
        // Project data (base64 encoded sb3)
        const PROJECT_DATA = '${base64Data}';
        const SETTINGS = ${JSON.stringify(settings)};

        // Initialize player
        window.addEventListener('DOMContentLoaded', async () => {
            // In production, this would initialize the full VM+renderer
            // Here we show a placeholder
            const canvas = document.getElementById('scratch-canvas');
            const ctx = canvas.getContext('2d');
            canvas.width  = SETTINGS.width;
            canvas.height = SETTINGS.height;

            // Draw placeholder
            ctx.fillStyle = '#FFFDE7';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#FFD700';
            ctx.font = 'bold 48px serif';
            ctx.textAlign = 'center';
            ctx.fillText('🦆', canvas.width/2, canvas.height/2 - 20);
            ctx.fillStyle = '#333';
            ctx.font = 'bold 18px Arial';
            ctx.fillText(SETTINGS.title, canvas.width/2, canvas.height/2 + 40);
            ctx.fillStyle = '#888';
            ctx.font = '14px Arial';
            ctx.fillText('DuckyMod Project', canvas.width/2, canvas.height/2 + 65);

            document.getElementById('btn-green-flag').onclick = () => {
                console.log('[DuckyMod] Green flag clicked');
            };
            document.getElementById('btn-stop').onclick = () => {
                console.log('[DuckyMod] Stop clicked');
            };
            ${settings.fullscreen ? `
            document.getElementById('btn-fullscreen').onclick = () => {
                document.getElementById('player-container').requestFullscreen();
            };` : ''}
        });
    </script>
</body>
</html>`;
    }

    async function _toBase64 (data) {
        if (typeof data === 'string') return btoa(data);
        const arr = new Uint8Array(data);
        let binary = '';
        for (let i = 0; i < arr.length; i++) binary += String.fromCharCode(arr[i]);
        return btoa(binary);
    }

    function _hexToRgb (hex) {
        const r = parseInt(hex.slice(1,3), 16);
        const g = parseInt(hex.slice(3,5), 16);
        const b = parseInt(hex.slice(5,7), 16);
        return `${r},${g},${b}`;
    }

    function escapeHtml (str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    return { packageProject, VERSION };
})();

module.exports = DuckyModPackager;
