const ink = '#211e20';
const paper = '#f6e4c6';
const teal = '#0a7260';
const red = '#c4301a';

/** Box coordinates mark the lower-left edge of each voxel run. */
export function editorBlocks() {
  const pieces = [];
  const box = (part, color, x, y, z, width, height, depth) =>
    pieces.push({ part, color, x, y, z, width, height, depth });
  const rows = [
    [6, 1, 18, 1], [7, 0, 20, 14], [21, 0, 19, 1],
    [22, 1, 17, 1], [23, 2, 15, 1], [24, 3, 13, 1],
  ];
  for (const [y, x, width, height] of rows) {
    box('edge', ink, x, y, -2, width, height, 4.5);
    if (y === 6 || y === 24) continue;
    for (const [z, color] of [[-2.05, '#d6baa0'], [-.5, '#e5c9aa'], [1.05, paper]]) {
      box('paper', color, x + 1, y, z, width - 2, height, 1.55);
    }
    // Expose the individual sheets between the dark covers when viewed edge-on.
    for (const edge of [x - .1, x + width]) {
      for (const [index, color] of ['#cbb092', '#ead2b0', paper].entries()) {
        box('paper-edge', color, edge, y, -1.7 + index * 1.28, .1, height, 1.24);
      }
    }
  }
  for (let step = 0; step < 5; step++) {
    box('fold', '#bfa48b', 14 + step, 22 - step, 2.61, 1, 2, .23);
    box('fold', '#d7bca0', 14 + step, 24 - step, 2.61, 1, 1, .35);
  }
  for (const x of [5, 13]) {
    box('eye', ink, x, 15, 2.6, 2, 3, .09);
    box('leg', ink, x + 1, 2, -.5, 2, 4, 2.3);
    box('heel', ink, x, 1, -.5, 4, 2, 3.3);
  }
  for (const x of [3.5, 11.5]) {
    box('glasses', ink, x, 14, 2.72, 5, .65, .28);
    box('glasses', ink, x, 18.45, 2.72, 5, .65, .28);
    box('glasses', ink, x, 14.65, 2.72, .65, 3.8, .28);
    box('glasses', ink, x + 4.35, 14.65, 2.72, .65, 3.8, .28);
  }
  box('glasses', ink, 8.5, 16.3, 2.72, 3, .65, .28);
  for (let row = 0; row < 3; row++) {
    box('print', teal, 4, 12 - row * 1.6, 2.6, 13 - row * 1.6, .85, .09);
  }
  for (let step = 0; step < 5; step++) {
    box('pencil', [red, red, red, paper, ink][step], 17 + step, 21 + step, -.8,
      step === 4 ? 1 : 2, 1, 1.9);
  }
  return pieces;
}
