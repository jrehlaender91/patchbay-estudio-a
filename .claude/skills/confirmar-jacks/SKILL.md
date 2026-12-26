---
name: confirmar-jacks
description: Actualiza etiquetas del patchbay con lo verificado en el estudio, sin mover los demás jacks.
argument-hint: "[lo que viste en el estudio]"
disable-model-invocation: true
---

Verificado en el estudio: $ARGUMENTS

1. Guarda la lista actual: `node .claude/hooks/check-patchbay.mjs --listar > /tmp/patchbay-antes.txt`. Si no se indicó qué se verificó, muestra las posiciones sin confirmar y pregunta.
2. Ubica cada posición por sección, fila (SUP o INF) y número. Si el dato es ambiguo, pregunta. No completes etiquetas por suposición.
3. Edita `SECTIONS` en `index.html`:
   - Para confirmar solo una parte de un grupo, divídelo en grupos consecutivos y conserva el orden y el total de jacks.
   - Quita `confirmed:false` y cambia la categoría `unconfirmed` solo en lo que sí se verificó.
   - Una posición que existe pero no tiene conector sigue ocupando su lugar.
4. Compara: `node .claude/hooks/check-patchbay.mjs --listar | diff /tmp/patchbay-antes.txt -`. Solo deben cambiar las posiciones verificadas.
5. Corre `node .claude/hooks/check-patchbay.mjs`. Si un ejercicio usa un jack que cambió de nombre, corrige su `label` y avisa.
6. Resume qué se confirmó y cuántas posiciones faltan.
