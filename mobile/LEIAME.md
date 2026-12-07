# Achei Aventura: app Android e iOS

O app usa os mesmos arquivos de `public/acheiaventura-assets/`, com GPS em segundo plano.
Precisa de Node 24.

## Android
O GitHub gera um APK de teste a cada mudança (aba Actions, "Apps", arquivo `achei-aventura-android`).
No computador: `npm install && npm run www && npx cap add android && npx cap sync && npx cap open android`

## iPhone (precisa de Mac com Xcode)
`npm install && npm run www && npx cap add ios && sh ios-permissoes.sh && npx cap sync && npx cap open ios`

## Antes de publicar
- Conta Apple Developer da empresa (CNPJ 57.263.841/0001-09, exige número D-U-N-S) e conta Google Play.
- Ícone e tela de abertura definitivos (hoje são os padrões do Capacitor).
- Política de privacidade revisada e publicada em /privacidade.
- Aplicar a migração `supabase/migrations/20261207180000_account_deletion_requests.sql`.
- Conta de teste para o revisor, com uma reserva fictícia.
- Teste em campo: tela apagada por mais de 30 minutos.
