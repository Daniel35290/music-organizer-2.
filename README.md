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

O projeto já contém a tela de cadastro/login e o esquema da tabela `tracks`.

### Desenvolvimento local
1. No Supabase, copie a **Project URL** e a chave **Publishable** (ou a chave pública `anon` de projetos antigos).
2. Crie `.env.local` na raiz:
   ```env
   VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=SUA_CHAVE_PUBLICA
   ```
3. Nunca use uma chave `secret` ou `service_role` no frontend.

### Publicação na Vercel
1. Abra o projeto na Vercel e entre em **Settings > Environment Variables**.
2. Cadastre `VITE_SUPABASE_URL` com a URL do projeto Supabase.
3. Cadastre `VITE_SUPABASE_PUBLISHABLE_KEY` com a chave pública Publishable.
4. Marque os ambientes **Production**, **Preview** e **Development**.
5. Salve e faça um novo deploy para as variáveis entrarem no build.

Sem essas variáveis, o aplicativo continua no modo local e a autenticação fica desativada. O cliente Supabase fica em `src/lib/supabase.ts`.

## Segurança
- Nunca coloque service_role keys, senhas ou tokens privados no frontend.
- A chave publicável/anon pode estar no frontend quando o Row Level Security (RLS) estiver habilitado.
- O arquivo `.env.local` é ignorado pelo Git.
- As políticas em `supabase/schema.sql` limitam cada usuário aos próprios registros.

## Próximas etapas
1. Tela de cadastro e login.
2. Sincronização autenticada da biblioteca com Supabase.
3. Importação do Spotify e análise de duplicatas.
