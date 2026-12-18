<p align="center"><img src="assets/demo.gif" alt="ARA 1841 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1841 logo" width="120"></p>

# ARA 1841 — Laboratorio de Huella de Carbono del Viaje

**Emisiones del viaje por modo en rangos honestos mínimo–máximo, sin precisión falsa.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1841/actions/workflows/ci.yml/badge.svg)

## Qué hace

Trip emissions by mode with honest ranges. Funciona totalmente en tu máquina (solo 127.0.0.1), solo biblioteca estándar, cero dependencias, sin nube, sin telemetría. Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada; README en los tres idiomas.

- Emisiones por modo (g CO₂e / pasajero-km, medio)
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interfaz

![ARA 1841](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

TypeScript, standard library only.

```bash
./bin/ara1841 demo
./bin/ara1841 estimate exemplo/legs.json
./bin/ara1841 grafico assets/grafico.svg
./bin/ara1841 serve   # http://127.0.0.1:18410
make check
```

## Demo determinista

```text
ARA 1841 — Carbon Footprint Trip Lab (demo, 2026-12-18)
- train                  620 km · 12.4–27.9 kg CO2e (mid 20.15)
- bus                    180 km · 9.9–17.1 kg CO2e (mid 13.5)
- car                    240 km · 9.6–16.8 kg CO2e (mid 13.2) · 3 passengers
- ferry                  90 km · 7.2–14.4 kg CO2e (mid 10.8)
- bike                   35 km · 0–0 kg CO2e (mid 0)
1165 km · 39.1–76.2 kg CO2e (mid 57.65) · dominant train · saved 192.83 kg vs all-flight
```

## Entrada de ejemplo

[`exemplo/legs.json`](exemplo/legs.json) — Datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1841","porta":18410}` |
| GET | `/api/demo` | resumen de la demo determinista |
| POST | `/api/estimate` | analiza tu JSON (mismo formato del ejemplo) |

## Pruebas

```bash
make check   # tests (incl. EN/PT/ES coverage) + demo + chart diff
```

## Privacidad

Tus datos nunca salen de la máquina: el servidor escucha solo en 127.0.0.1 y no hace peticiones externas.

## Límites honestos

Los rangos son estimaciones de planificación con factores típicos; las emisiones reales varían según vehículo, ocupación y energía. No es contabilidad de carbono certificada.

## Licencia

MIT — ver [LICENSE](LICENSE).
