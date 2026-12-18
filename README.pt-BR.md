<p align="center"><img src="assets/demo.gif" alt="ARA 1841 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1841 logo" width="120"></p>

# ARA 1841 — Laboratório de Pegada de Carbono da Viagem

**Emissões da viagem por modal em faixas honestas mínimo–máximo, sem precisão falsa.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1841/actions/workflows/ci.yml/badge.svg)

## O que faz

Trip emissions by mode with honest ranges. Roda inteiramente na sua máquina (só 127.0.0.1), só biblioteca padrão, zero dependências, sem nuvem, sem telemetria. Interface trilíngue EN (padrão) / PT / ES com preferência salva; READMEs nos três idiomas.

- Emissões por modal (g CO₂e / passageiro-km, meio)
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interface

![ARA 1841](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

TypeScript, standard library only.

```bash
./bin/ara1841 demo
./bin/ara1841 estimate exemplo/legs.json
./bin/ara1841 grafico assets/grafico.svg
./bin/ara1841 serve   # http://127.0.0.1:18410
make check
```

## Demo determinística

```text
ARA 1841 — Carbon Footprint Trip Lab (demo, 2026-12-18)
- train                  620 km · 12.4–27.9 kg CO2e (mid 20.15)
- bus                    180 km · 9.9–17.1 kg CO2e (mid 13.5)
- car                    240 km · 9.6–16.8 kg CO2e (mid 13.2) · 3 passengers
- ferry                  90 km · 7.2–14.4 kg CO2e (mid 10.8)
- bike                   35 km · 0–0 kg CO2e (mid 0)
1165 km · 39.1–76.2 kg CO2e (mid 57.65) · dominant train · saved 192.83 kg vs all-flight
```

## Entrada de exemplo

[`exemplo/legs.json`](exemplo/legs.json) — Dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1841","porta":18410}` |
| GET | `/api/demo` | resumo da demo determinística |
| POST | `/api/estimate` | analisa seu JSON (mesmo formato do exemplo) |

## Testes

```bash
make check   # tests (incl. EN/PT/ES coverage) + demo + chart diff
```

## Privacidade

Seus dados nunca saem da máquina: o servidor escuta só em 127.0.0.1 e não faz requisições externas.

## Limites honestos

Faixas são estimativas de planejamento com fatores típicos; emissões reais variam com veículo, ocupação e matriz energética. Não é contabilidade de carbono certificada.

## Licença

MIT — veja [LICENSE](LICENSE).
