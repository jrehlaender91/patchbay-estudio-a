# Simulador de Patchbay · Estudio A

Simulador educativo del patchbay del Estudio A (consola Neve Genesys). Los alumnos conectan cables virtuales y resuelven ejercicios de ruteo; no hay audio. Todo el texto está en español.

**Sitio:** https://jrehlaender91.github.io/patchbay-estudio-a/

## Cómo está hecho

Todo vive en `index.html`: estilos, datos y lógica. No hay build ni dependencias; se abre directo en el navegador. Mantén el proyecto en un solo archivo.

- `CATS`: categorías y colores
- `SECTIONS`: las 6 secciones del patchbay, con sus etiquetas
- `EXERCISES`: ejercicios y conexiones que pide cada uno

## Reglas

- **48 jacks por fila.** Cada sección tiene una fila SUP (salidas) y una INF (entradas). La posición de un jack sale de su orden en `SECTIONS`: agregar o quitar uno recorre los siguientes.
- **Los ejercicios apuntan a posiciones,** no a nombres. Si las posiciones cambian, calificarían mal.
- **No inventes etiquetas.** Vienen de fotos del patchbay real. Lo que no se ha verificado en el estudio lleva `confirmed:false`.
- **Patcheo de los alumnos:** el modo Sandbox se guarda por posición en su navegador (`patchbay_sandbox_v1`). Si cambias el formato, usa una clave nueva o convierte los datos anteriores.
- **Cables:** se dibujan en una sola capa dentro de `#sections` para que se muevan junto con los jacks al hacer scroll. No agregues código que los reposicione al hacer scroll.

## Revisar los cambios

```bash
node .claude/hooks/check-patchbay.mjs                   # revisa jacks y ejercicios
node .claude/hooks/check-patchbay.mjs --buscar "lexicon" # encuentra posiciones
```

Un hook corre la revisión antes de que Claude termine. No prueba la interfaz: los cambios visuales o de interacción se revisan en el navegador, también en tamaño de celular.

## Comandos

- `/nuevo-ejercicio`: agrega un ejercicio a partir de una descripción
- `/confirmar-jacks`: actualiza etiquetas verificadas en el estudio
