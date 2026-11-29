// Rehype plugin: makes Markdown tables stack into labeled blocks on phones (checklist 04).
// - The first column becomes a row header (<th scope="row">), since it names the row (checklist 05).
// - Every other cell gets data-label="<column heading>", which the phone CSS shows above the value.
// - Only tables with three or more columns stack; two-column tables fit a phone as they are.
// No dependencies: walks the HAST tree directly.

/** @param {any} node */
function textOf(node) {
  if (node.type === 'text') return node.value;
  return (node.children ?? []).map(textOf).join('');
}

/** @param {any} node @param {string} tag */
function childrenByTag(node, tag) {
  return (node.children ?? []).filter((c) => c.type === 'element' && c.tagName === tag);
}

/** @param {any} table */
function decorate(table) {
  const [thead] = childrenByTag(table, 'thead');
  const [tbody] = childrenByTag(table, 'tbody');
  if (!thead || !tbody) return;
  const [headRow] = childrenByTag(thead, 'tr');
  if (!headRow) return;

  const headCells = (headRow.children ?? []).filter((c) => c.type === 'element');
  const labels = headCells.map((c) => textOf(c).trim());
  for (const th of headCells) th.properties = { ...th.properties, scope: 'col' };

  if (labels.length >= 3) {
    const className = table.properties?.className ?? [];
    table.properties = { ...table.properties, className: [...className, 'stack'] };
  }

  for (const tr of childrenByTag(tbody, 'tr')) {
    const cells = (tr.children ?? []).filter((c) => c.type === 'element');
    cells.forEach((cell, i) => {
      if (i === 0) {
        cell.tagName = 'th';
        cell.properties = { ...cell.properties, scope: 'row' };
      } else {
        cell.properties = { ...cell.properties, dataLabel: labels[i] ?? '' };
      }
    });
  }
}

/** @param {any} node */
function walk(node) {
  if (node.type === 'element' && node.tagName === 'table') decorate(node);
  for (const child of node.children ?? []) walk(child);
}

export default function rehypeStackTables() {
  /** @param {any} tree */
  return (tree) => walk(tree);
}
