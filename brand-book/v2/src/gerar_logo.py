"""Gera os arquivos de logo da TimeLabs (ampulheta, dez/2026) em SVG.

A marca é o símbolo (simbolo.py) ao lado do nome "timeLabs", desenhado a
partir da Bricolage Grotesque ExtraBold Condensed: vira contorno, então o
logo não depende da fonte instalada. O pingo do "i" é um hexágono deitado,
na mesma posição do símbolo. A cor de mel aparece só dentro da ampulheta.

Precisa do fontTools (não vem no Python do sistema). No Arch, sem sudo pip:
    python -m venv /tmp/venv-ft && /tmp/venv-ft/bin/pip install fonttools brotli
    /tmp/venv-ft/bin/python src/gerar_logo.py
"""

import math
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

from simbolo import caminhos

RAIZ = Path(__file__).resolve().parent.parent
FONTE = RAIZ / "fontes" / "BricolageGrotesque-ExtraBold-Condensed.woff"
SAIDA = RAIZ / "logo"

# Cores oficiais (ver manual, página de cores)
TINTA = "#2B2520"
PAPEL = "#FAF8F2"
MEL = "#E0B03A"

TEXTO = "tımeLabs"
ESPACO_LETRAS = 0.012  # em "em": a versão opsz 96 já é justa; sem isso as letras se tocam

# Medidas da assinatura, nas unidades do símbolo (hexágono = 200 de largura)
ESCALA_NOME = 200  # tamanho do corpo do nome
BASE_NOME = 72  # linha de base: centra o "L" na altura do hexágono
X_NOME = 140  # onde começa o nome (símbolo termina em 100)
ALTURA = 232  # altura do desenho, com folga em cima e embaixo


def hexagono(cx: float, cy: float, r: float) -> str:
    """Hexágono deitado (lados retos em cima e embaixo), como o símbolo."""
    pts = [(cx + r * math.cos(math.radians(60 * i)), cy + r * math.sin(math.radians(60 * i))) for i in range(6)]
    return "M" + "L".join(f"{x:.2f} {y:.2f}" for x, y in pts) + "Z"


def texto(arquivo: str, frase: str, corpo: float, x: float, base: float, espaco: float = 0.0) -> tuple[str, float]:
    """Frase em contornos. Devolve (atributo d, x onde termina)."""
    fonte = TTFont(RAIZ / "fontes" / arquivo)
    glifos, cmap, hmtx = fonte.getGlyphSet(), fonte.getBestCmap(), fonte["hmtx"]
    k = corpo / fonte["head"].unitsPerEm
    partes = []
    for ch in frase:
        nome = cmap[ord(ch)]
        pen = SVGPathPen(glifos, ntos=lambda v: f"{round(v, 2) + 0:g}")
        # fonte tem y para cima; SVG tem y para baixo: espelha no eixo y
        glifos[nome].draw(TransformPen(pen, (k, 0, 0, -k, x, base)))
        partes.append(pen.getCommands())
        if ch == "ı":  # pingo: hexágono centrado na haste
            r = corpo * 0.08
            altura_x = fonte["OS/2"].sxHeight * k
            partes.append(hexagono(x + hmtx[nome][0] * k / 2, base - altura_x - r * 1.3, r))
        x += hmtx[nome][0] * k + espaco * corpo
    return "".join(partes), x - espaco * corpo


def nome_marca(x: float = X_NOME) -> tuple[str, float]:
    return texto(FONTE.name, TEXTO, ESCALA_NOME, x, BASE_NOME, ESPACO_LETRAS)


def svg(titulo: str, caixa: tuple[float, float, float, float], miolo: str) -> str:
    vb = " ".join(f"{round(v, 1):g}" for v in caixa)
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="{titulo}">'
        f"<title>{titulo}</title>{miolo}</svg>\n"
    )


def desenho_simbolo(cor: str, cor_mel: str, simples: bool = False) -> str:
    estrutura, mel = caminhos(simples)
    return f'<path d="{estrutura}" fill="{cor}"/><path d="{mel}" fill="{cor_mel}"/>'


def svg_marca(cor: str, cor_mel: str, fundo: str | None = None) -> str:
    d, fim = nome_marca()
    caixa = (-104, -ALTURA / 2, fim + 4 + 104, ALTURA)
    ret = f'<rect x="{caixa[0]}" y="{caixa[1]}" width="{caixa[2]:.1f}" height="{caixa[3]}" fill="{fundo}"/>' if fundo else ""
    return svg("TimeLabs", caixa, ret + desenho_simbolo(cor, cor_mel) + f'<path d="{d}" fill="{cor}"/>')


def svg_simbolo(cor: str, cor_mel: str) -> str:
    """Símbolo solto, sem fundo."""
    return svg("TimeLabs", (-104, -104, 208, 208), desenho_simbolo(cor, cor_mel))


def svg_icone(fundo: str, cor: str, cor_mel: str, ocupa: float = 0.64, canto: float = 0.22, simples: bool = False) -> str:
    """Símbolo num quadrado arredondado (avatar, app). ocupa = largura do hexágono sobre o lado."""
    lado = 200 / ocupa
    ret = f'<rect x="{-lado / 2:g}" y="{-lado / 2:g}" width="{lado:g}" height="{lado:g}" rx="{lado * canto:g}" fill="{fundo}"/>'
    return svg("TimeLabs", (-lado / 2, -lado / 2, lado, lado), ret + desenho_simbolo(cor, cor_mel, simples))


def svg_endosso(cor: str, cor_mel: str) -> str:
    """Selo de endosso dos produtos: "um produto" + marca TimeLabs, numa linha."""
    frase, fim = texto("BricolageGrotesque-Medium.woff", "um produto", ESCALA_NOME * 0.44, 0, BASE_NOME)
    dx = fim + 30 + 100
    nome, fim_nome = nome_marca()
    marca = f'<g transform="translate({dx:.1f} 0)">{desenho_simbolo(cor, cor_mel)}<path d="{nome}" fill="{cor}"/></g>'
    return svg("um produto TimeLabs", (-4, -ALTURA / 2, dx + fim_nome + 8, ALTURA), f'<path d="{frase}" fill="{cor}"/>{marca}')


def main() -> None:
    SAIDA.mkdir(exist_ok=True)
    arquivos = {
        # marca principal (símbolo + nome, sem fundo)
        "timelabs-marca.svg": svg_marca(TINTA, MEL),
        "timelabs-marca-clara.svg": svg_marca(PAPEL, MEL),
        "timelabs-marca-mono-tinta.svg": svg_marca(TINTA, TINTA),
        "timelabs-marca-mono-papel.svg": svg_marca(PAPEL, PAPEL),
        "timelabs-marca-sobre-mel.svg": svg_marca(TINTA, PAPEL, fundo=MEL),
        # ícone (avatar, app): símbolo num quadrado arredondado
        "timelabs-simbolo.svg": svg_icone(TINTA, PAPEL, MEL),
        "timelabs-simbolo-claro.svg": svg_icone(PAPEL, TINTA, MEL),
        "timelabs-simbolo-mel.svg": svg_icone(MEL, TINTA, PAPEL),
        # símbolo solto, sem fundo
        "timelabs-simbolo-solto.svg": svg_simbolo(TINTA, MEL),
        "timelabs-simbolo-solto-claro.svg": svg_simbolo(PAPEL, MEL),
        # favicon: sem a onda, que some em tamanho pequeno
        "timelabs-favicon.svg": svg_icone(TINTA, PAPEL, MEL, ocupa=0.86, canto=0.18, simples=True),
        # selo de endosso dos produtos ("um produto TimeLabs")
        "timelabs-endosso.svg": svg_endosso(TINTA, MEL),
        "timelabs-endosso-claro.svg": svg_endosso(PAPEL, MEL),
    }
    for nome, conteudo in arquivos.items():
        (SAIDA / nome).write_text(conteudo, encoding="utf-8")
        print("ok", nome)


if __name__ == "__main__":
    main()
