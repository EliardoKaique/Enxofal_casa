# CASA NOVA

Gerenciador de enxoval para casal. Aplicação React + TypeScript + Vite, responsiva e com persistência automática no navegador.

## O que já funciona
- Dashboard com indicadores e progresso automático.
- 10 cômodos iniciais; criar, editar e excluir cômodos.
- Cadastro, edição, duplicação e exclusão de itens.
- Status sincronizado com checkbox.
- Prioridades, busca, filtros e ordenação.
- Orçamento, gastos reais e gráficos por cômodo.
- Exportação CSV, impressão e tema claro/escuro.
- Salvamento automático em `localStorage`.
- Estrutura SQL preparada para Supabase.

> Os dados locais ficam no navegador e não são sincronizados entre dispositivos. Para uso compartilhado pelo casal, configure Supabase e implemente a conexão/autenticação antes de inserir dados reais em múltiplos dispositivos.

## Requisitos
Node.js 20.19+ ou 22.12+ e Git.

## Rodar no computador
```bash
npm install
npm run dev
```
Abra `http://localhost:5173/` (em desenvolvimento o Vite usa a raiz do endereço).

## Testar a versão de produção
```bash
npm run build
npm run preview
```

## Publicar gratuitamente no GitHub Pages
1. Crie uma conta em https://github.com/ (se ainda não tiver).
2. Instale Git: https://git-scm.com/downloads e Node.js: https://nodejs.org/.
3. Extraia o ZIP deste projeto para uma pasta chamada `casa-nova`.
4. Abra a pasta no VS Code (https://code.visualstudio.com/).
5. Abra o terminal do VS Code: Terminal > New Terminal.
6. Execute `npm install` e depois `npm run build`. Corrija qualquer erro antes de publicar.
7. No GitHub, clique em **New repository**. Nomeie exatamente `casa-nova`, escolha **Public** e crie o repositório.
8. No terminal, dentro da pasta do projeto, execute (substitua SEU-USUARIO pelo seu usuário do GitHub):
```bash
git init
git add .
git commit -m "Primeira versão do Casa Nova"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/casa-nova.git
git push -u origin main
```
9. No GitHub, abra o repositório `casa-nova` > **Settings** > **Pages**.
10. Em **Build and deployment**, selecione **GitHub Actions**.
11. Crie no projeto o arquivo `.github/workflows/deploy.yml` com o conteúdo abaixo, faça `git add .`, `git commit -m "Configura GitHub Pages"` e `git push`.
12. Aguarde a ação terminar em **Actions**. O site ficará em `https://SEU-USUARIO.github.io/casa-nova/`.

### Workflow de publicação
O arquivo `.github/workflows/deploy.yml` já vem incluído neste projeto. Ele usa `npm install` para não depender de um `package-lock.json` que não acompanha o ZIP inicial. O GitHub Actions compila o Vite e publica a pasta `dist`.

### Atenção ao nome do repositório
O `base` em `vite.config.ts` está configurado para `/casa-nova/`. Se você usar outro nome, altere para `base: '/NOME-DO-REPOSITORIO/'` e publique novamente. Para domínio próprio ou repositório `SEU-USUARIO.github.io`, use `base: '/'`.

## Configurar Supabase (etapa futura)
1. Crie projeto em https://supabase.com/.
2. No painel, abra **SQL Editor** e execute `supabase/schema.sql`.
3. Em Project Settings > API, copie Project URL e anon/public key.
4. Copie `.env.example` para `.env.local` e preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`.
5. A chave anon/public pode ser usada no navegador com RLS corretamente configurado. **Nunca coloque service_role key no frontend.**
6. A versão entregue ainda usa localStorage; o SQL prepara as tabelas e políticas, mas a sincronização e autenticação Supabase precisam ser conectadas em uma etapa de desenvolvimento posterior.

## Estrutura
```text
casa-nova/
├── .github/workflows/deploy.yml
├── public/
├── src/
│   ├── lib/storage.ts
│   ├── App.tsx
│   ├── main.tsx
│   ├── styles.css
│   └── types.ts
├── supabase/schema.sql
├── .env.example
├── index.html
├── package.json
├── vite.config.ts
└── README.md
```

## Privacidade e backup
A exportação CSV fica disponível em Relatórios e Configurações. Limpar os dados do navegador pode apagar o planejamento local. Exporte periodicamente uma cópia.


## Se aparecer tela branca
- No computador, abra `http://localhost:5173/` sem acrescentar `/casa-nova/`.
- Atualize a aba com Ctrl+Shift+R.
- No GitHub, abra Actions e confirme que o workflow terminou sem falhas.
- Se a compilação falhar, rode `npm install` e `npm run build` e verifique a primeira mensagem vermelha.
