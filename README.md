# Music Organizer

Aplicativo web para organizar uma biblioteca musical, identificar duplicatas e facilitar a criação e manutenção de coleções e playlists.

## Primeira versão

Esta primeira entrega cria a base visual e funcional do produto:
- Dashboard com resumo da biblioteca.
- Lista de faixas com busca por música, artista e álbum.
- Favoritar e desfavoritar faixas.
- Adicionar faixas manualmente.
- Salvamento automático da biblioteca no armazenamento local do navegador.
- Layout responsivo para desktop e celular.

> Nesta etapa, os dados ficam salvos neste navegador e dispositivo. Ainda não existe sincronização entre dispositivos, login ou conexão com Spotify.

## Tecnologias

- React + TypeScript + Vite
- CSS responsivo
- Lucide React para ícones

## Rodar localmente

```bash
npm install
npm run dev
```

## Próximas etapas

1. Persistência de dados e modelo relacional.
2. Importação de biblioteca e identificação de duplicatas.
3. Autenticação e integração oficial com Spotify.
4. Playlists, participações especiais e estatísticas avançadas.

## Segurança

Tokens e segredos OAuth nunca devem ser enviados ao frontend nem versionados no Git.