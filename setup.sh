#!/bin/bash
# ============================================================
#  DuckyMod - Setup Script
#  Sets up all DuckyMod repos for local development
# ============================================================

set -e

YELLOW='\033[1;33m'
ORANGE='\033[0;33m'
RESET='\033[0m'
GREEN='\033[0;32m'
RED='\033[0;31m'

echo -e "${YELLOW}"
echo "  🦆  DuckyMod Setup"
echo "  =================="
echo -e "${RESET}"

# ─── Clone repos from GitHub ──────────────────────────────────────────────────

REPOS=(
    "https://github.com/YOUR_USERNAME/DuckyMod-Gui        gui"
    "https://github.com/YOUR_USERNAME/DuckyMod-Vm         vm"
    "https://github.com/YOUR_USERNAME/DuckyMod-Blocks     blocks"
    "https://github.com/YOUR_USERNAME/DuckyMod-Packager   packager"
    "https://github.com/YOUR_USERNAME/DuckyMod-Home       home"
    "https://github.com/YOUR_USERNAME/DuckyMod-Extensions extensions"
)

clone_or_update() {
    local url=$1
    local dir=$2
    if [ -d "$dir/.git" ]; then
        echo -e "${ORANGE}↻ Updating $dir...${RESET}"
        git -C "$dir" pull --ff-only
    else
        echo -e "${YELLOW}⬇ Cloning $dir...${RESET}"
        git clone "$url" "$dir"
    fi
}

# Uncomment to clone repos:
# for entry in "${REPOS[@]}"; do
#     read -r url dir <<< "$entry"
#     clone_or_update "$url" "$dir"
# done

# ─── Install dependencies ─────────────────────────────────────────────────────

echo ""
echo -e "${YELLOW}📦 Installing dependencies...${RESET}"

for dir in vm blocks gui packager home extensions; do
    if [ -f "$dir/package.json" ]; then
        echo -e "${ORANGE}  npm install in $dir...${RESET}"
        (cd "$dir" && npm install --legacy-peer-deps)
        echo -e "${GREEN}  ✓ $dir done${RESET}"
    fi
done

# ─── Link local packages ──────────────────────────────────────────────────────

echo ""
echo -e "${YELLOW}🔗 Linking local packages...${RESET}"

# Link vm into gui
if [ -d "vm" ] && [ -d "gui" ]; then
    (cd vm  && npm link)
    (cd gui && npm link duckymod-vm)
    echo -e "${GREEN}  ✓ duckymod-vm linked${RESET}"
fi

# Link blocks into gui
if [ -d "blocks" ] && [ -d "gui" ]; then
    (cd blocks && npm link)
    (cd gui    && npm link duckymod-blocks)
    echo -e "${GREEN}  ✓ duckymod-blocks linked${RESET}"
fi

# ─── Done ─────────────────────────────────────────────────────────────────────

echo ""
echo -e "${YELLOW}╔════════════════════════════════════╗${RESET}"
echo -e "${YELLOW}║  🦆 DuckyMod is ready!              ║${RESET}"
echo -e "${YELLOW}║                                    ║${RESET}"
echo -e "${YELLOW}║  Run the editor:                   ║${RESET}"
echo -e "${YELLOW}║    cd gui && npm start             ║${RESET}"
echo -e "${YELLOW}║                                    ║${RESET}"
echo -e "${YELLOW}║  Open: http://localhost:8601       ║${RESET}"
echo -e "${YELLOW}╚════════════════════════════════════╝${RESET}"
