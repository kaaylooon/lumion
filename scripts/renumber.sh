#!/usr/bin/env bash
# scripts/renumber.sh
# Uso: ./scripts/renumber.sh _exercicios/funcoes.md
#      ./scripts/renumber.sh _exercicios/*.md

for f in "$@"; do
  awk '
    /^## Exercício [0-9]+/ {
      n++
      sub(/^## Exercício [0-9]+/, "## Exercício " n)
    }
    { print }
  ' "$f" > "$f.tmp" && mv "$f.tmp" "$f"
  echo "renumerado: $f"
done
