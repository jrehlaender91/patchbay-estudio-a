// Revisa los datos del simulador en index.html. No modifica nada.
//   node .claude/hooks/check-patchbay.mjs                    revisa todo
//   node .claude/hooks/check-patchbay.mjs --buscar "ssl g"   lista los jacks que coinciden, con su posición
//   node .claude/hooks/check-patchbay.mjs --listar           lista todos los jacks
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "../..");
const JACKS_PER_ROW = 48;
const errors = [];

function fail(message) {
  console.error(`✗ ${message}`);
  process.exit(2);
}

function load() {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const js = html.match(/<script>([\s\S]*)<\/script>/)?.[1];
  if (!js) fail("No encontré el <script> en index.html.");
  try {
    new Function(js); // solo revisa la sintaxis, no ejecuta la página
  } catch (e) {
    fail(`Error de sintaxis en index.html: ${e.message}`);
  }
  const slice = (from, to) => {
    const start = js.indexOf(from);
    const end = js.indexOf(to, start);
    if (start < 0 || end < 0) fail(`No encontré "${from}" o "${to}" en index.html. Si cambiaste su nombre, actualiza este script.`);
    return js.slice(start, end);
  };
  const data = slice("const CATS", "const JACKS") + slice("const EXERCISES", "function renderExList");
  return new Function(`${data}; return { CATS, SECTIONS, EXERCISES };`)();
}

// "Avid 16x16 Input 08" -> avid, 16x16, input, 8
const words = (text) =>
  text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean).map((w) => w.replace(/^0+(?=\d)/, ""));

const { CATS, SECTIONS, EXERCISES } = load();
const jacks = new Map();

for (const section of SECTIONS) {
  for (const row of ["sup", "inf"]) {
    let pos = 0;
    for (const group of section[row]) {
      if (!CATS[group.cat]) errors.push(`Sección ${section.id} ${row}: la categoría "${group.cat}" no existe.`);
      for (const item of group.items) {
        pos++;
        const confirmed = group.confirmed !== false && group.cat !== "unconfirmed";
        jacks.set(`${section.id}|${row}|${pos}`, { section: section.id, row, pos, group: group.label, item: String(item), confirmed });
      }
    }
    if (pos !== JACKS_PER_ROW) errors.push(`Sección ${section.id} ${row}: tiene ${pos} jacks y deben ser ${JACKS_PER_ROW}.`);
  }
}

const show = (j) => `${j.section} ${j.row} ${String(j.pos).padStart(2)}  ${j.group} · ${j.item}${j.confirmed ? "" : "  (sin confirmar)"}`;
const [option, query = ""] = process.argv.slice(2);
if (option === "--listar" || option === "--buscar") {
  const found = [...jacks.values()].filter((j) => `${j.group} ${j.item}`.toLowerCase().includes(query.toLowerCase()));
  console.log(found.map(show).join("\n") || "Sin coincidencias.");
  process.exit(0);
}

const ids = new Set();
for (const ex of EXERCISES) {
  if (ids.has(ex.id)) errors.push(`${ex.id}: el id está repetido.`);
  ids.add(ex.id);
  for (const req of ex.req) {
    const sides = req.label.split("→");
    if (sides.length !== 2) errors.push(`${ex.id}: el texto "${req.label}" debe tener la forma "salida → entrada".`);
    for (const [end, row, label] of [[req.a, "sup", sides[0]], [req.b, "inf", sides[1] ?? ""]]) {
      const where = `${end.section} ${end.row} ${end.pos}`;
      const jack = jacks.get(`${end.section}|${end.row}|${end.pos}`);
      if (end.row !== row) errors.push(`${ex.id}: ${where} debe estar en la fila ${row}.`);
      if (!jack) {
        errors.push(`${ex.id}: ${where} no existe.`);
        continue;
      }
      if (!jack.confirmed) errors.push(`${ex.id}: usa un jack sin confirmar (${show(jack)}).`);
      // El texto debe nombrar el mismo jack al que apunta: así se nota si las posiciones se recorrieron.
      const said = new Set(words(label));
      const matches = words(jack.item).every((w) => said.has(w)) && words(jack.group).some((w) => /\p{L}/u.test(w) && said.has(w));
      if (!matches) errors.push(`${ex.id}: el texto dice "${label.trim()}", pero ${where} es "${jack.group} · ${jack.item}".`);
    }
  }
}

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join("\n"));
  process.exit(2);
}
const pending = [...jacks.values()].filter((j) => !j.confirmed).length;
console.log(`✓ ${jacks.size} jacks (${pending} sin confirmar) y ${EXERCISES.length} ejercicios correctos.`);
