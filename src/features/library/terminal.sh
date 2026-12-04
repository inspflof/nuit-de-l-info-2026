#!/usr/bin/env bash

site=${1%/}
if [[ ! $site =~ ^https?://[^/]+$ ]]; then
  printf 'Indiquez l’adresse du site, par exemple http://localhost:3000.\n' >&2
  exit 1
fi

if ! { exec 3</dev/tty; } 2>/dev/null; then
  printf 'Ouvrez cette commande dans un terminal interactif.\n' >&2
  exit 1
fi

fetch() {
  curl --write-out $'\n%{size_download}' -sS --globoff --connect-timeout 10 --max-time 30 -H 'Accept: text/plain' "$@"
}

home=/?format=menu
history=()
session_bytes=0
if ! screen=$(fetch "$site$home"); then
  exit 1
fi

show_weight() {
  local downloaded=${screen##*$'\n'}
  screen=${screen%$'\n'*}
  ((session_bytes += downloaded))
  printf 'Page %d octets | Session %d octets\n' "$downloaded" "$session_bytes"
}

link_pattern='^(.*[^[:space:]])[[:blank:]]{2,}(/[^[:space:]]*)$'
while true; do
  printf '\n'
  show_weight
  links=()
  labels=()
  while IFS= read -r line; do
    if [[ $line =~ $link_pattern ]]; then
      labels+=("${BASH_REMATCH[1]}")
      links+=("${BASH_REMATCH[2]}")
    else
      printf '%s\n' "$line"
    fi
  done <<< "$screen"

  for index in "${!links[@]}"; do
    printf '%3d. %s\n' "$((index + 1))" "${labels[index]}"
  done

  while true; do
    printf '\n[s] Rechercher   [r] Retour   [a] Accueil   [q] Quitter\n'
    IFS= read -r -u 3 -p '> ' choice || exit 0
    case $choice in
      q) exit 0 ;;
      s)
        IFS= read -r -u 3 -p 'Fragment : ' query || exit 0
        if [[ -z $query ]]; then
          continue
        fi
        next_path=/recherche
        if ! next_screen=$(fetch -G --data-urlencode "q=$query" "$site$next_path"); then
          continue
        fi
        ;;
      r)
        if (( ${#history[@]} == 0 )); then
          printf 'Vous êtes au début de la navigation.\n'
          continue
        fi
        last=$(("${#history[@]}" - 1))
        next_screen=${history[last]}$'\n0'
        unset 'history[last]'
        ;;
      a)
        if ! next_screen=$(fetch "$site$home"); then
          continue
        fi
        history=()
        ;;
      *)
        if [[ ! $choice =~ ^[1-9][0-9]{0,2}$ ]] || (( choice > ${#links[@]} )); then
          printf 'Choisissez un numéro du menu.\n'
          continue
        fi
        next_path=${links[choice-1]}
        if ! next_screen=$(fetch "$site$next_path"); then
          continue
        fi
        ;;
    esac
    if [[ $choice != r && $choice != a ]]; then
      history+=("$screen")
    fi
    screen=$next_screen
    break
  done
done
