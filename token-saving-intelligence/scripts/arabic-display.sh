#!/usr/bin/env bash
# Arabic display fix for Ubuntu: proper Arabic fonts, BiDi terminal, bigger Claude Desktop.
# Usage: bash arabic-display.sh [scale]   (default scale 1.25)
set -euo pipefail
SCALE="${1:-1.25}"

# 1) Fonts: good Arabic shapes + monospace with Arabic support
sudo apt-get update -qq
sudo apt-get install -y fonts-noto-core fonts-noto-mono fonts-kacst konsole fribidi
mkdir -p "$HOME/.local/share/fonts"
if ! fc-list | grep -qi vazirmatn; then
  tmp=$(mktemp -d)
  curl -fsSL -o "$tmp/v.zip" https://github.com/rastikerdar/vazirmatn/releases/latest/download/vazirmatn.zip \
    && unzip -oq "$tmp/v.zip" -d "$tmp/v" && find "$tmp/v" -name '*.ttf' -path '*fonts/ttf*' -exec cp {} "$HOME/.local/share/fonts/" \; \
    || echo "WARN: Vazirmatn download failed, Noto Arabic will be used"
  rm -rf "$tmp"
fi

# 2) fontconfig: Arabic text uses a real Arabic font everywhere (terminal + Electron apps)
mkdir -p "$HOME/.config/fontconfig/conf.d"
cat > "$HOME/.config/fontconfig/conf.d/60-arabic.conf" <<'XML'
<?xml version="1.0"?>
<!DOCTYPE fontconfig SYSTEM "fonts.dtd">
<fontconfig>
  <match target="pattern">
    <test name="lang" compare="contains"><string>ar</string></test>
    <edit name="family" mode="prepend" binding="strong">
      <string>Vazirmatn</string><string>Noto Sans Arabic</string>
    </edit>
  </match>
  <alias><family>monospace</family>
    <prefer><family>Ubuntu Mono</family><family>Noto Sans Mono</family><family>Vazirmatn</family><family>Noto Sans Arabic</family></prefer>
  </alias>
  <alias><family>sans-serif</family>
    <prefer><family>Ubuntu</family><family>Vazirmatn</family><family>Noto Sans Arabic</family></prefer>
  </alias>
</fontconfig>
XML
fc-cache -f >/dev/null

# 3) Konsole profile with BiDi on (Konsole = best Arabic RTL/LTR mixing on Linux)
mkdir -p "$HOME/.local/share/konsole"
cat > "$HOME/.local/share/konsole/Claude-Arabic.profile" <<EOF
[Appearance]
Font=Ubuntu Mono,15,-1,5,50,0,0,0,0,0
[General]
Name=Claude-Arabic
Parent=FALLBACK/
[Terminal Features]
BidiRenderingEnabled=true
EOF
mkdir -p "$HOME/.config"
grep -q '^DefaultProfile=Claude-Arabic.profile' "$HOME/.config/konsolerc" 2>/dev/null || \
  printf '[Desktop Entry]\nDefaultProfile=Claude-Arabic.profile\n' >> "$HOME/.config/konsolerc"

# 4) Claude Desktop: launch with a larger scale (persistent override)
SRC_DESK=$(ls /usr/share/applications/*laude*.desktop 2>/dev/null | head -1 || true)
if [ -n "$SRC_DESK" ]; then
  mkdir -p "$HOME/.local/share/applications"
  OUT="$HOME/.local/share/applications/$(basename "$SRC_DESK")"
  sed -E "s#^(Exec=[^ ]+)#\1 --force-device-scale-factor=$SCALE#" "$SRC_DESK" > "$OUT"
  update-desktop-database "$HOME/.local/share/applications" 2>/dev/null || true
  echo "Claude Desktop scale -> $SCALE ($OUT). Fine-tune live with Ctrl+= / Ctrl+-"
else
  echo "WARN: Claude Desktop .desktop file not found; use Ctrl+= inside the app."
fi
echo "Done. Log out/in once. Open Claude Code inside Konsole."
