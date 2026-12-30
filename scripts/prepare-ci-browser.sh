#!/usr/bin/env bash
# Ubuntu runner optimization for the audited, locked Playwright version.
# Any unknown environment or fast-path failure falls back to the previous setup.
fast_supported() {
  [[ "$(uname -m)" == x86_64 ]] || return 1
  ( . /etc/os-release; [[ "$ID" == ubuntu && "$VERSION_ID" == 24.04 ]] ) || return 1
  [[ "$(node -p "require('playwright-core/package.json').version")" == 1.51.1 ]]
}

package_installed() {
  [[ "$(dpkg-query -W -f='${db:Status-Status}' "$1" 2>/dev/null)" == installed ]]
}

install_missing_packages() {
  # Exact tools + chromium package list from Playwright v1.51.1 nativeDeps.ts,
  # ubuntu24.04-x64, plus the existing project's Noto CJK package.
  local packages=(
    xvfb fonts-noto-color-emoji fonts-unifont libfontconfig1 libfreetype6
    xfonts-cyrillic xfonts-scalable fonts-liberation fonts-ipafont-gothic
    fonts-wqy-zenhei fonts-tlwg-loma-otf fonts-freefont-ttf
    libasound2t64 libatk-bridge2.0-0t64 libatk1.0-0t64 libatspi2.0-0t64
    libcairo2 libcups2t64 libdbus-1-3 libdrm2 libgbm1 libglib2.0-0t64
    libnspr4 libnss3 libpango-1.0-0 libx11-6 libxcb1 libxcomposite1
    libxdamage1 libxext6 libxfixes3 libxkbcommon0 libxrandr2 fonts-noto-cjk
  )
  local missing=() p
  for p in "${packages[@]}"; do
    if ! package_installed "$p"; then missing+=("$p"); fi
  done
  if (("${#missing[@]}" == 0)); then
    echo 'All audited browser packages already installed'
    return 0
  fi
  printf 'Installing missing browser packages: %s\n' "${missing[*]}"
  # A fresh hosted runner normally has usable apt indexes. Do not update all
  # indexes or explicitly upgrade installed libraries on every PR.
  sudo apt-get install -y --no-install-recommends "${missing[@]}"
}

fast_setup() {
  install_missing_packages || return 1
  npx --no-install playwright install --only-shell chromium
}

full_setup() {
  npx --no-install playwright install --with-deps --only-shell chromium &&
    sudo apt-get install -y fonts-noto-cjk
}

verify_browser() {
  node scripts/verify-ci-browser.mjs
}

prepare_browser() {
  local start=$SECONDS
  if fast_supported && fast_setup && verify_browser; then
    echo "CI_BROWSER_SETUP route=fast seconds=$((SECONDS-start))"
    return 0
  fi
  echo '::warning::Optimized browser setup unavailable; using original dependency installation'
  if full_setup && verify_browser; then
    echo "CI_BROWSER_SETUP route=fallback seconds=$((SECONDS-start))"
    return 0
  fi
  echo '::error::Unable to prepare and verify Chromium and Japanese fonts'
  return 1
}

if [[ "${BASH_SOURCE[0]}" == "$0" ]]; then
  set -euo pipefail
  prepare_browser
fi
