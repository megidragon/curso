# Curso de IA: estado

**Estado: diseñado, sin clases escritas.** El diseño completo del curso está en esta carpeta; empieza por [`README.md`](README.md).

- Visión general, mapa de fases, rutas y herramientas: [`README.md`](README.md)
- Plantilla de clase, ficha de fórmula y convenciones de Python: [`ESTRUCTURA_DE_CLASE.md`](ESTRUCTURA_DE_CLASE.md)
- Temario detallado, clase a clase: `TEMARIO_FASE_0.md` a `TEMARIO_FASE_7.md` (8 fases, 31 módulos, 127 clases)

## En la web

La plataforma tiene reservado el curso: tarjeta «En diseño» en el catálogo (`public/assets/js/cursos.js`, id `ia`) y página `public/ia.html`. Esa página todavía muestra los cuatro bloques provisionales de la maqueta inicial, que corresponden a estas fases del diseño:

| Bloque de la maqueta | Dónde queda en el diseño |
|---|---|
| ia-A · Redes neuronales evolutivas | Fase 4 |
| ia-B · Tipos de redes neuronales | Fases 2 y 3 |
| ia-C · Modelos de lenguaje: del LM al LLM | Fase 5 |
| ia-D · IA para juegos | Fase 6 |

## Cómo pasarlo de maqueta a curso real

Ver [`../README.md`](../README.md): temario en `public/assets/js/cursos/ia-data.js`, clases en `public/ia/…` con ids con prefijo (`ia-1.1.1`), `estado: 'disponible'` en `cursos.js` y registro del curso en el servidor.
