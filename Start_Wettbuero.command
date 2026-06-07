#!/bin/bash
cd "$(dirname "$0")"

echo "====================================="
echo "   ⚽️ WETTBÜRO 2026 SERVER ⚽️"
echo "====================================="
echo ""
echo "Server wird gestartet..."
echo "Dein Browser sollte sich gleich automatisch öffnen."
echo ""
echo "WICHTIG: Um die App zu beenden, schließe einfach dieses schwarze Terminal-Fenster!"
echo "====================================="

# Öffne den Browser nach einer Sekunde
(sleep 1 && open http://localhost:8080) &

# Starte den Python Server blockierend, sodass er mit dem Terminal stirbt
python3 -m http.server 8080
