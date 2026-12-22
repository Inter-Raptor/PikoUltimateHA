#!/bin/sh
# Puiko Ultimat 1.0.1 · Home Assistant OS / Terminal & SSH
set -eu
cd /config
test -f configuration.yaml || { echo "Configuration Home Assistant introuvable"; exit 1; }
for tool in ha curl sha256sum unzip mktemp; do
  command -v "$tool" >/dev/null || { echo "Outil absent : $tool"; exit 1; }
done
dest=custom_components/pikoultimateha
if [ -L custom_components ] || [ -L "$dest" ] || { [ -e "$dest" ] && [ ! -f "$dest/manifest.json" ]; }; then
  echo "Installation personnalisée détectée. Utilise la copie manuelle."; exit 1
fi
echo "Vérification de la configuration actuelle…"
ha core check
mkdir -p custom_components
work=$(mktemp -d .puiko-install.XXXXXX)
lock=.puiko-install-lock
mkdir "$lock" || { rmdir "$work"; echo "Installation en cours ou verrou présent."; exit 1; }
old=0
new=0
ok=0
finish(){
  if [ "$ok" = 0 ]; then
    if [ "$new" = 1 ] && [ -d "$dest" ]; then mv "$dest" "$work/rejected"; fi
    if [ "$old" = 1 ]; then mv "$work/previous" "$dest"; fi
    echo "Installation interrompue. Vérifie les fichiers avant tout redémarrage."
  fi
  rmdir "$lock"
  if [ -d "$work/previous" ]; then
    echo "Anciens fichiers conservés dans /config/$work/previous"
    rm -f "$work/puiko.zip"
  else
    rm -rf "$work"
  fi
}
trap finish EXIT
trap 'exit 1' INT TERM HUP
curl -fsSL https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/main/downloads/Puiko-Ultimat-1.0.1.zip -o "$work/puiko.zip"
echo "5f1dd0228940b8c49ed40c1d7419504bd58c81978a694f007de54febb93de8a9  $work/puiko.zip" | sha256sum -c -
unzip -q "$work/puiko.zip" 'custom_components/pikoultimateha/*' -d "$work"
test -f "$work/$dest/manifest.json"
if [ -d "$dest" ]; then
  mv "$dest" "$work/previous"
  old=1
fi
mv "$work/$dest" "$dest"
new=1
ha core check
ok=1
echo "Puiko Ultimat 1.0.1 installé. Redémarre avec ha core restart, puis actualise le navigateur."
