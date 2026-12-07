"""Gera os arquivos de logo da TimeLabs (visual B, dez/2026) em SVG.

O texto "tımeLabs" vira desenho vetorial (contornos) a partir da Bricolage
Grotesque ExtraBold Condensed: assim o logo não depende da fonte instalada.
O pingo do "i" é o hexágono de mel.

Precisa do fontTools (não vem no Python do sistema). No Arch, sem sudo pip:
    python -m venv /tmp/venv-ft && /tmp/venv-ft/bin/pip install fonttools brotli
    /tmp/venv-ft/bin/python src/gerar_logo.py
"""

from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

RAIZ = Path(__file__).resolve().parent.parent
FONTE = RAIZ / "fontes" / "BricolageGrotesque-ExtraBold-Condensed.woff"
SAIDA = RAIZ / "logo"

# Cores oficiais (ver manual, página de cores)
TINTA = "#2B2520"
PAPEL = "#FAF8F2"
MEL = "#E0B03A"

TEXTO = "tımeLabs"
ESPACO_LETRAS = 0.012  # em "em": a versão opsz 96 já é justa; sem isso as letras se tocam


def pontos_hexagono(cx: float, cy: float, r: float) -> str:
    """Hexágono de ponta para cima (mesmo desenho do favicon e do site)."""
    import math

    pts = []
    for i in range(6):
        ang = math.radians(60 * i - 90)
        pts.append(f"{cx + r * math.cos(ang):.1f},{cy + r * math.sin(ang):.1f}")
    return " ".join(pts)


def contornos(fonte: TTFont, texto: str):
    """Devolve (lista de paths SVG, largura total, posição x do ı, métricas)."""
    upm = fonte["head"].unitsPerEm
    cmap = fonte.getBestCmap()
    glifos = fonte.getGlyphSet()
    hmtx = fonte["hmtx"]
    caminhos, x, x_i = [], 0.0, None
    for ch in texto:
        nome = cmap[ord(ch)]
        avanco = hmtx[nome][0]
        if ch == "ı":
            x_i = (x, avanco)
        pen = SVGPathPen(glifos)
        # fonte tem y para cima; SVG tem y para baixo → espelha no eixo y
        glifos[nome].draw(TransformPen(pen, (1, 0, 0, -1, x, 0)))
        caminhos.append(pen.getCommands())
        x += avanco + ESPACO_LETRAS * upm
    largura = x - ESPACO_LETRAS * upm
    return caminhos, largura, x_i, upm


def svg_marca(cor_texto: str, cor_hex: str, fundo: str | None = None) -> str:
    fonte = TTFont(FONTE)
    caminhos, largura, pos_i, upm = contornos(fonte, TEXTO)
    assert pos_i is not None, "o texto precisa ter o ı"
    x_i, avanco_i = pos_i
    os2 = fonte["OS/2"]
    topo = -os2.sTypoAscender  # em coordenadas SVG (y para baixo)
    base = 0
    altura_x = os2.sxHeight
    # hexágono centrado no ı, um pouco acima da altura-x (onde ficaria o pingo)
    r = upm * 0.08
    cx = x_i + avanco_i / 2
    cy = -altura_x - r * 1.3
    margem = upm * 0.04
    vb_y = min(topo, cy - r) - margem
    vb_h = (base + upm * 0.22) - vb_y  # inclui descendente do texto
    vb = f"{-margem:.0f} {vb_y:.0f} {largura + 2 * margem:.0f} {vb_h:.0f}"
    fundo_svg = (
        f'<rect x="{-margem:.0f}" y="{vb_y:.0f}" width="{largura + 2 * margem:.0f}" height="{vb_h:.0f}" fill="{fundo}"/>'
        if fundo
        else ""
    )
    corpo = "".join(f'<path d="{d}"/>' for d in caminhos)
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="TimeLabs">'
        f"<title>TimeLabs</title>{fundo_svg}"
        f'<g fill="{cor_texto}">{corpo}</g>'
        f'<polygon points="{pontos_hexagono(cx, cy, r)}" fill="{cor_hex}"/>'
        "</svg>\n"
    )


def svg_simbolo(fundo: str, cor_i: str, cor_hex: str, raio_canto: float = 0.22) -> str:
    """Símbolo: o "i" da TimeLabs (ı + hexágono) num quadrado arredondado."""
    fonte = TTFont(FONTE)
    upm = fonte["head"].unitsPerEm
    glifos = fonte.getGlyphSet()
    nome = fonte.getBestCmap()[ord("ı")]
    avanco = fonte["hmtx"][nome][0]
    altura_x = fonte["OS/2"].sxHeight
    lado = upm * 1.0
    # altura do conjunto: haste do ı (altura-x) + vão + hexágono
    r = upm * 0.11
    vao = r * 0.55
    conjunto = altura_x + vao + 2 * r
    escala = (lado * 0.62) / conjunto
    base_y = (lado + conjunto * escala) / 2  # linha de base do ı
    x0 = (lado - avanco * escala) / 2
    pen = SVGPathPen(glifos)
    glifos[nome].draw(TransformPen(pen, (escala, 0, 0, -escala, x0, base_y)))
    cx = lado / 2
    cy = base_y - (altura_x + vao + r) * escala
    rc = lado * raio_canto
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {lado:.0f} {lado:.0f}" role="img" aria-label="TimeLabs">'
        f"<title>TimeLabs</title>"
        f'<rect width="{lado:.0f}" height="{lado:.0f}" rx="{rc:.0f}" fill="{fundo}"/>'
        f'<path d="{pen.getCommands()}" fill="{cor_i}"/>'
        f'<polygon points="{pontos_hexagono(cx, cy, r * escala)}" fill="{cor_hex}"/>'
        "</svg>\n"
    )


def svg_endosso(cor_texto: str, cor_hex: str) -> str:
    """Selo de endosso dos produtos: "um produto" + marca TimeLabs, numa linha."""
    media = TTFont(RAIZ / "fontes" / "BricolageGrotesque-Medium.woff")
    upm = media["head"].unitsPerEm
    glifos, cmap, hmtx = media.getGlyphSet(), media.getBestCmap(), media["hmtx"]
    escala = 0.44  # "um produto" bem menor que a marca
    x, caminhos = 0.0, []
    for ch in "um produto":
        nome = cmap[ord(ch)]
        pen = SVGPathPen(glifos)
        glifos[nome].draw(TransformPen(pen, (escala, 0, 0, -escala, x, 0)))
        caminhos.append(pen.getCommands())
        x += hmtx[nome][0] * escala
    # a marca entra como <g> deslocado, reaproveitando o desenho principal
    marca = svg_marca(cor_texto, cor_hex)
    vb = [float(v) for v in marca.split('viewBox="')[1].split('"')[0].split()]
    miolo = marca.split("</title>", 1)[1].rsplit("</svg>", 1)[0]
    dx = x + upm * 0.12 - vb[0]
    largura = dx + vb[0] + vb[2]
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 {vb[1]:.0f} {largura:.0f} {vb[3]:.0f}" role="img" aria-label="um produto TimeLabs">'
        f"<title>um produto TimeLabs</title>"
        f'<g fill="{cor_texto}">' + "".join(f'<path d="{d}"/>' for d in caminhos) + "</g>"
        f'<g transform="translate({dx:.0f} 0)">{miolo}</g>'
        "</svg>\n"
    )


def main() -> None:
    SAIDA.mkdir(exist_ok=True)
    arquivos = {
        # marca principal (sem fundo)
        "timelabs-marca.svg": svg_marca(TINTA, MEL),
        "timelabs-marca-clara.svg": svg_marca(PAPEL, MEL),
        "timelabs-marca-mono-tinta.svg": svg_marca(TINTA, TINTA),
        "timelabs-marca-mono-papel.svg": svg_marca(PAPEL, PAPEL),
        "timelabs-marca-sobre-mel.svg": svg_marca(TINTA, TINTA, fundo=MEL),
        # símbolo (avatar, favicon, ícone de app)
        "timelabs-simbolo.svg": svg_simbolo(TINTA, PAPEL, MEL),
        "timelabs-simbolo-claro.svg": svg_simbolo(PAPEL, TINTA, MEL),
        "timelabs-simbolo-mel.svg": svg_simbolo(MEL, TINTA, TINTA),
        # selo de endosso dos produtos ("um produto TimeLabs")
        "timelabs-endosso.svg": svg_endosso(TINTA, MEL),
        "timelabs-endosso-claro.svg": svg_endosso(PAPEL, MEL),
    }
    for nome, conteudo in arquivos.items():
        (SAIDA / nome).write_text(conteudo, encoding="utf-8")
        print("ok", nome)


if __name__ == "__main__":
    main()
