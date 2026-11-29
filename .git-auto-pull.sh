#!/bin/bash
cd /home/abuba/primatas-tech
echo "[$(date)] Iniciando auto-pull a cada 10s (Ctrl+C para parar)"

while true; do
    # Fetch sem merge para ver se há commits novos
    git fetch origin main 2>/dev/null
    
    # Compara HEAD local com origin/main
    LOCAL=$(git rev-parse HEAD)
    REMOTE=$(git rev-parse origin/main 2>/dev/null)
    
    if [ "$LOCAL" != "$REMOTE" ]; then
        echo "[$(date)] Commits novos detectados! Fazendo pull..."
        git pull origin main
        echo "[$(date)] Pull concluído."
    else
        echo "[$(date)] Sem commits novos (HEAD: ${LOCAL:0:7})"
    fi
    
    sleep 10
done
