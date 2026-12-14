# Music Organizer

Aplicativo web para organizar uma biblioteca musical, identificar duplicatas e facilitar a criação e manutenção de coleções e playlists.

## O que já existe
- Dashboard responsivo com resumo da biblioteca.
- Lista de faixas com busca por música, artista e álbum.
- Favoritar e desfavoritar faixas.
- Adicionar faixas manualmente.
- Salvamento automático local no navegador.
- Base de integração com Supabase e esquema SQL com políticas de segurança por usuário.

## Tecnologias
- React + TypeScript + Vite
- Supabase (Auth e PostgreSQL)
- Lucide React

## Rodar localmente
```bash
npm install
npm run dev
```

## Configurar Supabase
1. Crie um projeto em https://supabase.com.
2. No painel do projeto, abra **SQL Editor** e execute o arquivo `supabase/schema.sql`.
3. Em **Project Settings > API**, copie a Project URL e a chave publicável (anon/public).
4. Crie um arquivo `.env.local` na raiz com:
   ```env
   VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
   VITE_SUPABASE_ANON_KEY=SUA_CHAVE_PUBLICA
   ```
5. Reinicie o servidor de desenvolvimento.

O cliente Supabase fica em `src/lib/supabase.ts`. Sem as variáveis de ambiente, o aplicativo não inicializa a conexão remota e continua usando o armazenamento local.

## Segurança
- Nunca coloque service_role keys, senhas ou tokens privados no frontend.
- A chave publicável/anon pode estar no frontend quando o Row Level Security (RLS) estiver habilitado.
- O arquivo `.env.local` é ignorado pelo Git.
- As políticas em `supabase/schema.sql` limitam cada usuário aos próprios registros.

## Próximas etapas
1. Tela de cadastro e login.
2. Sincronização autenticada da biblioteca com Supabase.
3. Importação do Spotify e análise de duplicatas.
