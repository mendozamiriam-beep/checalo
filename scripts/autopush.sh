#!/usr/bin/env bash
# Sube los cambios a GitHub cada 5 minutos (Builder Day: historial de commits visible).
# Antes de cada commit revisa que no se cuele ninguna llave secreta.
cd "$(dirname "$0")/.." || exit 1
while true; do
  git add -A
  if ! git diff --cached --quiet; then
    if git diff --cached | grep -E '^\+' | grep -Eq 'sb_secret_|sbp_[A-Za-z0-9]{10}|postgres(ql)?://[^ ]+:[^ ]+@|service_role'; then
      echo "$(date +%T) ALERTA: posible secreto en los cambios, no se sube"; git reset -q
    else
      git commit -q -m "Avance automático $(date '+%H:%M')" && echo "$(date +%T) commit"
    fi
  fi
  if [ -n "$(git log origin/main..main --oneline 2>/dev/null)" ] || ! git rev-parse -q --verify origin/main >/dev/null; then
    git push -q origin main 2>&1 && echo "$(date +%T) push ok" || echo "$(date +%T) push falló (se reintenta en 5 min)"
  fi
  sleep 300
done
