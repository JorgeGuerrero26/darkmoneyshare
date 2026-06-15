# @darkmoney/shared

Lógica de cálculo compartida del dashboard DarkMoney (web + móvil). Es la
**fuente de verdad** del contrato de paridad: conversión de moneda, agregaciones,
flujo futuro, proyección de mes, patrimonio, salud financiera, etc.

Consumido por:
- **Web** (`DarkMoney`, Vite) vía `file:../DarkMoneyShared`, condición ESM.
- **Móvil** (`DarkMoneyApp`, Expo/Metro) vía `file:../DarkMoneyShared`, condición CommonJS.

## Build

El paquete emite **dual** (ESM + CommonJS) para soportar ambos consumidores:

```bash
npm run build
# dist/        -> ESM  (import)  + .d.ts
# dist/cjs/    -> CJS  (require) + .d.cts
```

El `exports` map expone por subruta las condiciones `import` (ESM) y `require` (CJS).
`dist/` se versiona para que los consumidores que resuelven por symlink tengan el
build listo sin un paso previo.

## Paridad

`tests/parity/` en web y móvil verifica que ambas plataformas producen los mismos
números sobre un fixture compartido. El móvil genera el `parity-expected.json`
(referencia) y la web lo reproduce.
