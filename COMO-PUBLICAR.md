# Como publicar o portfólio (VS Code + GitHub)

Tempo estimado: 15 a 20 minutos.

## Parte 1 · Abrir no VS Code e ver o site

1. Descompacte o `portfolio.zip` numa pasta fácil, por exemplo `Documentos/portfolio`.
2. Abra o **VS Code** → **File > Open Folder** (Arquivo > Abrir Pasta) → escolha a pasta `portfolio`.
3. Instale a extensão **Live Server**: clique no ícone de quadradinhos na barra lateral (Extensions), pesquise `Live Server` (autor: Ritwick Dey) e clique em **Install**.
4. Abra o `index.html`, clique com o botão direito no código e escolha **Open with Live Server**.
   O site abre no navegador. Cada vez que você salvar um arquivo (Ctrl+S), a página atualiza sozinha.

> Confira tudo com calma: textos, links e se as imagens aparecem. Mude o que quiser antes de publicar.

## Parte 2 · Publicar no GitHub

O nome do repositório **precisa ser exatamente** `rodrigofonsecamotta.github.io`. É esse nome que faz o GitHub publicar o site no endereço principal.

### Pelo próprio VS Code (mais fácil)

1. Na barra lateral, clique no ícone **Source Control** (três bolinhas ligadas por linhas) ou aperte **Ctrl+Shift+G**.
2. Clique em **Publish to GitHub**.
   - Se pedir login, clique em **Allow** e entre na sua conta do GitHub pelo navegador.
3. No topo do VS Code aparece o nome do repositório. **Apague o nome sugerido e digite:**
   `rodrigofonsecamotta.github.io`
4. Escolha **Publish to GitHub public repository** (precisa ser público).
5. Se o VS Code perguntar quais arquivos incluir, deixe todos marcados e confirme.

> Se aparecer o aviso "Make sure you configure your user.name and user.email", abra o terminal do VS Code (Ctrl+') e rode, com seus dados:
> ```bash
> git config --global user.name "Rodrigo Fonseca dos Reis Motta"
> git config --global user.email "rodrigofonsecamotta9@gmail.com"
> ```
> Depois repita o passo 2.

### Ativar o site (GitHub Pages)

1. Abra `https://github.com/rodrigofonsecamotta/rodrigofonsecamotta.github.io`
2. Vá em **Settings** → no menu da esquerda, **Pages**.
3. Em **Build and deployment** → **Source**: escolha **Deploy from a branch**.
4. Em **Branch**: escolha **main** e a pasta **/ (root)** → **Save**.
5. Espere de 1 a 3 minutos e acesse: **https://rodrigofonsecamotta.github.io** 🎉

## Parte 3 · Atualizar o site depois

Sempre que mudar algo:
1. Salve os arquivos (Ctrl+S).
2. Em **Source Control** (Ctrl+Shift+G), escreva uma mensagem curta, como `atualiza projetos`.
3. Clique em **Commit** e depois em **Sync Changes** (ou **Push**).
4. Em 1 ou 2 minutos o site atualiza sozinho.

## Depois de publicar
- Coloque o link `rodrigofonsecamotta.github.io` no seu **LinkedIn** (seção "Sobre" ou "Destaques") e no **currículo**.
- No seu perfil do GitHub, **fixe** (Pin) os repositórios do portfólio e do Detetives em Ação.
