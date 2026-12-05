# DART

Jogo em pixel art do servidor Omigols. Roda no navegador, no PC e no celular (deitado).

## Publicar no GitHub Pages

1. Crie um repositório novo (por exemplo `dart`).
2. Envie TODO o conteúdo desta pasta para a raiz do repositório: `index.html`, `.nojekyll`, `README.md` e as pastas `css`, `js`, `assets` e `audio`.
   - Pelo site o GitHub aceita até 100 arquivos por envio e o jogo tem mais de 400: envie em partes (primeiro `index.html`, `.nojekyll`, `README.md`, `css`, `js` e `audio`; depois a pasta `assets` em 4 ou 5 levas).
   - Pelo terminal:
     ```
     git init
     git add .
     git commit -m "DART"
     git branch -M main
     git remote add origin https://github.com/SEU_USUARIO/dart.git
     git push -u origin main
     ```
3. No repositório: **Settings > Pages > Deploy from a branch**, branch **main**, pasta **/ (root)**, **Save**.
4. Em 1 ou 2 minutos o jogo fica em `https://SEU_USUARIO.github.io/dart/`.

## Testar no computador

Abrir o `index.html` com dois cliques pode bloquear as músicas. Rode numa pasta:

```
python -m http.server 8000
```

e acesse `http://localhost:8000`.

## Modo teste

- Versão de teste: tudo liberado (capítulos, finais, minigames, galeria).
- Versão final: capítulos e finais liberam jogando.
- Em qualquer versão, no menu **SENHA**: `pizzadeacaraje` libera tudo e `bloquear` bloqueia de novo (fica salvo no navegador de quem joga).

## Músicas opcionais

Coloque na pasta `audio` com estes nomes que o jogo usa no lugar da trilha gerada: `mus_fuga.mp3`, `mus_jogo.mp3`, `mus_feliz.mp3`, `mus_call.mp3`, `sfx_entrar.mp3`, `parabens.mp3`.
