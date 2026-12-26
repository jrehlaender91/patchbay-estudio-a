---
name: nuevo-ejercicio
description: Agrega un ejercicio de ruteo al simulador de patchbay a partir de una descripción en palabras normales.
argument-hint: "[qué debe rutear el alumno]"
disable-model-invocation: true
---

Ejercicio pedido: $ARGUMENTS

1. Traduce el pedido a conexiones, cada una de una salida (SUP) a una entrada (INF). Si falta un dato que cambia el ruteo, como el canal o mono/estéreo, pregúntalo.
2. Busca cada jack con `node .claude/hooks/check-patchbay.mjs --buscar "texto"`. Usa la posición que aparece ahí; no la calcules a mano.
3. Si algún jack está sin confirmar, no lo uses. Avisa y propone otra ruta.
4. Agrega el ejercicio al final de `EXERCISES` en `index.html`, con el siguiente `id` libre y el mismo formato que los demás:
   - `title`: corto, nombra la técnica o el equipo.
   - `desc`: la consigna en español, hablándole de "tú" al alumno.
   - `label` de cada conexión: `Salida → Entrada`, con el nombre y número del jack tal como están en el patchbay.
5. Si el ruteo simplifica algo que en la consola real se haría distinto, dilo en `desc`, como en el ejercicio del API 512.
6. Corre `node .claude/hooks/check-patchbay.mjs`.
7. Muestra las conexiones y pide a Jorge que confirme que el ruteo es correcto en el estudio. El script revisa posiciones y nombres, no si la ruta tiene sentido.
