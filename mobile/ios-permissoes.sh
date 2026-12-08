#!/bin/sh
# Rode uma vez depois de "npx cap add ios": textos de localização exigidos pela Apple e GPS em segundo plano.
set -e
P=ios/App/App/Info.plist
B=/usr/libexec/PlistBuddy
"$B" -c "Add :NSLocationWhenInUseUsageDescription string 'Sua localização mostra onde você está na rota e avisa se sair do caminho.'" $P
"$B" -c "Add :NSLocationAlwaysAndWhenInUseUsageDescription string 'Com a navegação ativa, a localização continua sendo usada com a tela apagada para gravar o percurso e avisar desvios.'" $P
"$B" -c "Add :UIBackgroundModes array" $P
"$B" -c "Add :UIBackgroundModes: string location" $P
