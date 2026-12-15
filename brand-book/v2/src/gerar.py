"""Gera todas as peças da marca TimeLabs (brand book v2) a partir dos HTML de src/.

Uso (na pasta brand-book/v2):
    python3 src/gerar.py            # gera tudo
    python3 src/gerar.py cartao     # só as peças cujo modelo contém "cartao"

Precisa só de Python 3, Google Chrome (google-chrome-stable), rsvg-convert e
ImageMagick (magick). Dados de pessoas e contatos ficam em dados.json.
"""

import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SRC = RAIZ / "src"
BUILD = RAIZ / ".build"  # HTML montado (não vai pro git)
CHROME = shutil.which("google-chrome-stable") or shutil.which("chromium") or "google-chrome"

# (modelo, saída, tipo, largura, altura, uma por pessoa?)
PECAS = [
    ("cartao.html", "cartoes/cartao-{id}.pdf", "pdf", 0, 0, True),
    ("cracha.html", "papelaria/cracha-{id}.pdf", "pdf", 0, 0, True),
    ("assinatura.html", "assinaturas/assinatura-{id}.html", "html", 0, 0, True),
    ("envelope.html", "papelaria/envelope-dl.pdf", "pdf", 0, 0, False),
    ("adesivo.html", "papelaria/adesivo-50mm.pdf", "pdf", 0, 0, False),
    ("timbrado.html", "documentos/papel-timbrado.pdf", "pdf", 0, 0, False),
    ("proposta.html", "documentos/proposta-comercial.pdf", "pdf", 0, 0, False),
    ("relatorio.html", "documentos/relatorio-diagnostico.pdf", "pdf", 0, 0, False),
    ("apresentacao.html", "apresentacao/apresentacao.pdf", "pdf", 0, 0, False),
    ("avatar.html", "redes/avatar-1080.png", "png", 1080, 1080, False),
    ("avatar-mel.html", "redes/avatar-mel-1080.png", "png", 1080, 1080, False),
    ("avatar-papel.html", "redes/avatar-papel-1080.png", "png", 1080, 1080, False),
    ("capa-linkedin.html", "redes/capa-linkedin-1584x396.png", "png", 1584, 396, False),
    ("post-frase.html", "redes/post-frase-1080x1350.png", "png", 1080, 1350, False),
    ("post-marca.html", "redes/post-marca-1080x1350.png", "png", 1080, 1350, False),
    ("post-produto.html", "redes/post-produto-1080x1350.png", "png", 1080, 1350, False),
    ("story.html", "redes/story-1080x1920.png", "png", 1080, 1920, False),
    # o manual vem por último: ele mostra prévias das outras peças
    ("manual.html", "manual/manual-de-marca.pdf", "pdf", 0, 0, False),
]

# Exportações do logo em PNG: (svg, largura em px, nome do png)
LOGOS_PNG = [
    ("timelabs-marca.svg", 2000, "timelabs-marca-2000.png"),
    ("timelabs-marca-clara.svg", 2000, "timelabs-marca-clara-2000.png"),
    ("timelabs-marca-sobre-mel.svg", 2000, "timelabs-marca-sobre-mel-2000.png"),
    ("timelabs-endosso.svg", 1200, "timelabs-endosso-1200.png"),
    ("timelabs-endosso-claro.svg", 1200, "timelabs-endosso-claro-1200.png"),
    ("timelabs-simbolo.svg", 1024, "timelabs-simbolo-1024.png"),
    ("timelabs-simbolo.svg", 512, "timelabs-simbolo-512.png"),
    ("timelabs-simbolo.svg", 180, "timelabs-simbolo-180.png"),
    ("timelabs-favicon.svg", 32, "timelabs-simbolo-32.png"),
    ("timelabs-simbolo-solto.svg", 1024, "timelabs-simbolo-solto-1024.png"),
    ("timelabs-simbolo-solto-claro.svg", 1024, "timelabs-simbolo-solto-claro-1024.png"),
    ("timelabs-simbolo-claro.svg", 1024, "timelabs-simbolo-claro-1024.png"),
    ("timelabs-simbolo-mel.svg", 1024, "timelabs-simbolo-mel-1024.png"),
]


def preencher(valor: str) -> str:
    """Campo vazio sai marcado em amarelo na peça."""
    return '<span class="preencher">preencher</span>' if valor == "PREENCHER" else valor


def montar(modelo: str, dados: dict, pessoa: dict | None) -> str:
    html = (SRC / modelo).read_text(encoding="utf-8")

    def troca(m: re.Match) -> str:
        grupo, campo = m.group(1), m.group(2)
        fonte = pessoa if grupo == "pessoa" else dados["empresa"]
        if fonte is None or campo not in fonte:
            raise KeyError(f"{modelo}: campo {grupo}.{campo} não existe em dados.json")
        return preencher(str(fonte[campo]))

    return re.sub(r"\{\{(empresa|pessoa)\.(\w+)\}\}", troca, html)


def chrome(args: list[str]) -> None:
    base = [CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--virtual-time-budget=4000"]
    resultado = subprocess.run(base + args, capture_output=True, text=True, timeout=180)
    if resultado.returncode != 0:
        raise RuntimeError(f"Chrome falhou: {resultado.stderr[-400:]}")


def exportar(html_path: Path, saida: Path, tipo: str, w: int, h: int) -> None:
    saida.parent.mkdir(parents=True, exist_ok=True)
    url = html_path.as_uri()
    if tipo == "pdf":
        chrome(["--no-pdf-header-footer", f"--print-to-pdf={saida}", url])
    elif tipo == "png":
        # o headless desconta a barra da janela da área visível: captura maior e recorta no tamanho exato
        chrome([f"--window-size={w},{h + 200}", "--force-device-scale-factor=1", f"--screenshot={saida}", url])
        subprocess.run(["magick", str(saida), "-crop", f"{w}x{h}+0+0", "+repage", str(saida)], check=True)
    elif tipo == "html":
        # assinatura de e-mail: o HTML montado já é a entrega
        shutil.copyfile(html_path, saida)


def previa(pdf: Path, pagina: int, destino: Path, largura: int = 1400) -> None:
    """Primeira(s) página(s) do PDF em PNG, para o manual mostrar a peça."""
    destino.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        ["magick", "-density", "200", f"{pdf}[{pagina}]", "-background", "white", "-flatten",
         "-resize", f"{largura}x", str(destino)],
        check=True, capture_output=True,
    )


def gerar_logos_png() -> None:
    pasta = RAIZ / "logo" / "png"
    pasta.mkdir(parents=True, exist_ok=True)
    for svg, largura, nome in LOGOS_PNG:
        subprocess.run(["rsvg-convert", "-w", str(largura), str(RAIZ / "logo" / svg), "-o", str(pasta / nome)], check=True)


def gerar_previas() -> None:
    """Prévias usadas pelo manual (em .build/previas/)."""
    p = BUILD / "previas"
    previa(RAIZ / "cartoes/cartao-enzo.pdf", 0, p / "cartao-frente.png", 900)
    previa(RAIZ / "cartoes/cartao-enzo.pdf", 1, p / "cartao-verso.png", 900)
    previa(RAIZ / "papelaria/cracha-enzo.pdf", 0, p / "cracha.png", 600)
    previa(RAIZ / "papelaria/envelope-dl.pdf", 0, p / "envelope.png", 1200)
    previa(RAIZ / "papelaria/adesivo-50mm.pdf", 0, p / "adesivo.png", 600)
    previa(RAIZ / "documentos/papel-timbrado.pdf", 0, p / "timbrado.png", 900)
    previa(RAIZ / "documentos/proposta-comercial.pdf", 0, p / "proposta-capa.png", 900)
    previa(RAIZ / "documentos/proposta-comercial.pdf", 1, p / "proposta-miolo.png", 900)
    previa(RAIZ / "documentos/relatorio-diagnostico.pdf", 1, p / "relatorio-miolo.png", 900)
    for i, nome in enumerate(["capa", "secao", "conteudo", "numeros"]):
        previa(RAIZ / "apresentacao/apresentacao.pdf", i, p / f"slide-{nome}.png", 1200)
    for png in (RAIZ / "redes").glob("*.png"):
        shutil.copyfile(png, p / png.name)


def montar_web() -> None:
    """Versão web do manual (.build/web/): os mesmos arquivos, com caminhos sem "../"."""
    web = BUILD / "web"
    shutil.rmtree(web, ignore_errors=True)
    web.mkdir(parents=True)
    html = (BUILD / "manual-de-marca.html").read_text(encoding="utf-8").replace("../", "")
    (web / "index.html").write_text(html, encoding="utf-8")
    (web / "base.css").write_text((SRC / "base.css").read_text(encoding="utf-8").replace("../", ""), encoding="utf-8")
    shutil.copytree(BUILD / "previas", web / "previas")
    shutil.copytree(RAIZ / "imagens", web / "imagens")
    (web / "logo").mkdir()
    for svg in (RAIZ / "logo").glob("*.svg"):
        shutil.copyfile(svg, web / "logo" / svg.name)
    (web / "fontes").mkdir()
    shutil.copyfile(RAIZ / "fontes/BricolageGrotesque-Variavel.woff2", web / "fontes/BricolageGrotesque-Variavel.woff2")


def main() -> None:
    filtro = sys.argv[1] if len(sys.argv) > 1 else ""
    dados = json.loads((RAIZ / "dados.json").read_text(encoding="utf-8"))
    BUILD.mkdir(exist_ok=True)
    for css in SRC.glob("*.css"):  # base.css, doc.css...
        shutil.copyfile(css, BUILD / css.name)
    if not filtro:
        gerar_logos_png()
    for modelo, saida, tipo, w, h, por_pessoa in PECAS:
        if filtro and filtro not in modelo:
            continue
        if modelo == "manual.html":
            gerar_previas()
        pessoas = dados["pessoas"] if por_pessoa else [None]
        for pessoa in pessoas:
            nome_saida = saida.format(id=pessoa["id"]) if pessoa else saida
            html_path = BUILD / (Path(nome_saida).stem + ".html")
            html_path.write_text(montar(modelo, dados, pessoa), encoding="utf-8")
            exportar(html_path, RAIZ / nome_saida, tipo, w, h)
            print("ok", nome_saida)
        if modelo == "manual.html":
            montar_web()


if __name__ == "__main__":
    main()
