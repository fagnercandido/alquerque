# Alquerque — Landing Page

Landing page estática para o jogo **Alquerque**, pronta para ser servida pelo **GitHub Pages**.

## Estrutura

```
docs/
├── index.html           — redireciona para o idioma do browser
├── en/  pt/  es/  fr/  de/  — 5 versões da página principal
├── privacy/             — política de privacidade (multi-idioma, exigida pela Apple)
├── support/             — página de suporte (multi-idioma, exigida pela Apple)
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── images/favicon.svg
├── sitemap.xml
├── robots.txt
└── .nojekyll            — impede o GitHub de processar com Jekyll
```

## Como publicar no GitHub Pages

1. Faça push do repositório para o GitHub (p. ex. `github.com/fagnercandido/alquerque`).
2. No GitHub: **Settings → Pages**.
3. Em **Source**, escolha **Deploy from a branch**.
4. Selecione a branch `main` (ou `master`) e a pasta **`/docs`**.
5. Clique em **Save**. Em 1-2 minutos o site fica no ar em:

   `https://fagnercandido.github.io/alquerque-apple/`

## URLs para o App Store Connect

| Campo               | URL                                                           |
|---------------------|---------------------------------------------------------------|
| Marketing URL       | `https://fagnercandido.github.io/alquerque-apple/`                  |
| Privacy Policy URL  | `https://fagnercandido.github.io/alquerque-apple/privacy/`          |
| Support URL         | `https://fagnercandido.github.io/alquerque-apple/support/`          |

> Substitua `fagnercandido` pelo seu utilizador GitHub caso seja diferente,
> e `alquerque` pelo nome do repositório. Se usar um **domínio personalizado**,
> adicione um ficheiro `docs/CNAME` com o seu domínio.

## Idiomas

- 🇬🇧 English — `/en/`
- 🇵🇹 Português — `/pt/`
- 🇪🇸 Español — `/es/`
- 🇫🇷 Français — `/fr/`
- 🇩🇪 Deutsch — `/de/`

A página raiz deteta o idioma do browser e redireciona automaticamente.

## Localmente

Para pré-visualizar sem servidor:

```bash
cd docs
python3 -m http.server 8000
# abra http://localhost:8000
```
