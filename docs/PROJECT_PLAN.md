# Music Organizer

## Objetivo
Aplicativo web para organizar uma biblioteca musical, identificar duplicatas e facilitar a criação e manutenção de coleções e playlists.

## Funcionalidades planejadas
- Biblioteca de faixas, artistas, álbuns e gêneros.
- Identificação de duplicatas por ISRC e metadados, distinguindo versões ao vivo, acústicas e remixes.
- Organização de participações especiais e artistas convidados.
- Favoritos, coleções, filtros e operações em massa.
- Estatísticas por artista, álbum, gênero e ano.
- Integração oficial com Spotify, respeitando OAuth, escopos e limites da API.

## Arquitetura inicial proposta
- Frontend: React + TypeScript + Vite.
- Estilo: Tailwind CSS.
- Backend e banco de dados: Supabase.
- Controle de versão: GitHub.
- Hospedagem: Vercel.

## Segurança
- Segredos e tokens OAuth nunca devem ser enviados ao frontend nem versionados no Git.
- A integração com Spotify deve usar fluxo de autenticação oficial e solicitar apenas os escopos necessários.

## Próximas etapas
1. Criar a estrutura inicial do frontend.
2. Definir o modelo de dados da biblioteca musical.
3. Implementar autenticação e navegação.
4. Construir importação e organização da biblioteca.
5. Adicionar detecção e revisão de duplicatas.
6. Integrar o Spotify após configurar credenciais e OAuth.
