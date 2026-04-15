#!/bin/bash

CATEGORY="$1"
NAME="$2"
FILES="$3"

LOG="/data/qbit-cursos.log"

echo "---- $(date) ----" >> $LOG
echo "Categoria: $CATEGORY" >> $LOG
echo "Nome: $NAME" >> $LOG
echo "Files: $FILES" >> $LOG

if [ "$CATEGORY" = "Cursos" ]; then
    DEST="/data/medias/Cursos/$NAME"

    mkdir -p "$DEST"

    # Se for diretório
    if [ -d "$FILES" ]; then
        cp -al "$FILES"/. "$DEST"/
    else
        cp -al "$FILES" "$DEST"/
    fi

    echo "OK: Copiado para $DEST" >> $LOG
else
    echo "IGNORADO" >> $LOG
fi

