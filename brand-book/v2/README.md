# Brand book v2 — TimeLabs (dezembro de 2026)

Identidade do visual B: Bricolage Grotesque, tinta #2B2520, papel #FAF8F2, mel #E0B03A, azulejo e a logo da ampulheta
(15/12/2026; antes era o nome com um hexágono no pingo do i).
Substitui a v1 (`../`), que fica guardada como histórico.

- `manual/manual-de-marca.pdf`: manual completo (28 páginas)
- `logo/`: marca, símbolo, favicon, selo de endosso e azulejo (SVG); `logo/png/`: PNG
- `documentos/`, `cartoes/`, `papelaria/`, `assinaturas/`, `redes/`, `apresentacao/`: peças prontas
- `dados.json`: nomes, cargos e contatos (campo "PREENCHER" sai marcado em amarelo)
- `src/`: modelos em HTML e os scripts

## Gerar de novo

    python3 src/gerar.py            # tudo (Chrome, rsvg-convert e ImageMagick)
    python3 src/gerar.py cartao     # só as peças cujo modelo contém "cartao"

O logo só precisa ser refeito se mudar o desenho (precisa de fontTools num venv):

    python -m venv /tmp/venv-ft && /tmp/venv-ft/bin/pip install fonttools brotli
    /tmp/venv-ft/bin/python src/gerar_logo.py

O desenho da ampulheta fica em `src/simbolo.py`. As cópias usadas pelo site
(`next/lib/marca.ts`, `next/app/icon.svg`, `favicon.ico`, `apple-icon.png` e `public/assets/timelabs-simbolo-512.png`) precisam ser trocadas junto.
