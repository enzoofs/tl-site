"""Desenho do símbolo da TimeLabs: a ampulheta dentro do hexágono (dez/2026).

Quatro peças arredondadas formam um hexágono deitado; os vãos entre elas
desenham a ampulheta. Na de cima, a onda separa a tampa do mel que escorre.
Tudo sai como contorno fechado (sem stroke nem clipPath): é o que gráfica,
plotter e o gerador de imagem do site aceitam sem surpresa.

Centro em (0, 0). O hexágono ocupa 200 de largura por 166 de altura.
"""

import math

RAIO = 7.0  # arredondamento dos cantos

Ponto = tuple[float, float]

# Esqueleto das peças (antes do arredondamento), em sentido horário na tela
LOSANGO_DIR: tuple[Ponto, ...] = ((17, 0), (55, -66), (93, 0), (55, 66))
LOSANGO_ESQ: tuple[Ponto, ...] = ((-17, 0), (-55, 66), (-93, 0), (-55, -66))
TRI_CIMA: tuple[Ponto, ...] = ((0, -17), (-34, -76), (34, -76))
TRI_BAIXO: tuple[Ponto, ...] = ((0, 17), (34, 76), (-34, 76))

# Superfície do mel: duas curvas emendadas, da esquerda para a direita.
ONDA = (((-60, -47), (-22, -62), (0, -48)), ((0, -48), (22, -34), (60, -52)))
VAO_ONDA = 11.0  # distância entre a tampa e o mel


def _n(v: float) -> str:
    return f"{round(v, 2) + 0:g}"


def _p(p: Ponto) -> str:
    return f"{_n(p[0])} {_n(p[1])}"


def _lados(pts: tuple[Ponto, ...], r: float) -> list[tuple[Ponto, Ponto]]:
    """Lados do polígono afastados r para fora; entre eles entra o arco do canto."""
    lados = []
    for a, b in zip(pts, pts[1:] + pts[:1]):
        dx, dy = b[0] - a[0], b[1] - a[1]
        c = math.hypot(dx, dy)
        nx, ny = dy / c * r, -dx / c * r  # normal para fora no sentido horário (y para baixo)
        lados.append(((a[0] + nx, a[1] + ny), (b[0] + nx, b[1] + ny)))
    return lados


def arredondado(pts: tuple[Ponto, ...], r: float = RAIO) -> str:
    lados = _lados(pts, r)
    d = f"M{_p(lados[0][0])}"
    for i, (_, fim) in enumerate(lados):
        prox = lados[(i + 1) % len(lados)][0]
        d += f"L{_p(fim)}A{_n(r)} {_n(r)} 0 0 1 {_p(prox)}"
    return d + "Z"


def _bez(q, t: float) -> Ponto:
    return tuple((1 - t) ** 2 * q[0][k] + 2 * t * (1 - t) * q[1][k] + t * t * q[2][k] for k in (0, 1))


def _cruza(q, a: Ponto, b: Ponto) -> float:
    """t em que a curva q cruza a reta ab (bissecção; cruza uma vez só)."""
    lado = lambda p: (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])
    ini, fim = 0.0, 1.0
    s0 = lado(_bez(q, 0))
    if s0 * lado(_bez(q, 1)) > 0:
        raise ValueError("a onda não cruza o lado da peça")
    for _ in range(50):
        meio = (ini + fim) / 2
        ini, fim = (meio, fim) if s0 * lado(_bez(q, meio)) > 0 else (ini, meio)
    return (ini + fim) / 2


def _topo() -> tuple[str, str]:
    """Corta o triângulo de cima pela onda: devolve (tampa, mel)."""
    esq, cima, dir_ = _lados(TRI_CIMA, RAIO)  # subindo pela esquerda, topo, descendo pela direita
    r = _n(RAIO)

    def corte(dy: float):
        a, b = (tuple((x, y + dy) for x, y in q) for q in ONDA)
        te, td = _cruza(a, *esq), _cruza(b, *dir_)
        mistura = lambda p, q, t: (p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t)
        # pontos de controle dos trechos que sobram depois do corte
        return _bez(a, te), mistura(a[1], a[2], te), a[2], mistura(b[0], b[1], td), _bez(b, td)

    e, c1, m, c2, d = corte(-VAO_ONDA)
    tampa = (
        f"M{_p(e)}L{_p(esq[1])}A{r} {r} 0 0 1 {_p(cima[0])}L{_p(cima[1])}A{r} {r} 0 0 1 {_p(dir_[0])}"
        f"L{_p(d)}Q{_p(c2)} {_p(m)}Q{_p(c1)} {_p(e)}Z"
    )
    e, c1, m, c2, d = corte(0)
    mel = f"M{_p(e)}Q{_p(c1)} {_p(m)}Q{_p(c2)} {_p(d)}L{_p(dir_[1])}A{r} {r} 0 0 1 {_p(esq[0])}Z"
    return tampa, mel


def caminhos(simples: bool = False) -> tuple[str, str]:
    """Devolve (estrutura, mel) como atributos `d`.

    simples=True é a versão sem onda, para 32 px ou menos (favicon).
    """
    estrutura = arredondado(LOSANGO_ESQ) + arredondado(LOSANGO_DIR)
    if simples:
        return estrutura + arredondado(TRI_CIMA), arredondado(TRI_BAIXO)
    tampa, mel = _topo()
    return estrutura + tampa, mel + arredondado(TRI_BAIXO)
