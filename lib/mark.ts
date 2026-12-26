/**
 * The MY monogram on a 38 by 18 grid. Every edge is straight or at 45 degrees, so each grid cell is
 * either a full block or a half one. y points up. Check the Y at 46px in the header before changing it.
 * TODO: if Yasser settles on his own logo as an SVG, replace this while keeping the 38 by 18 box.
 */
export type Point = [number, number];

export const M: Point[] = [[0, 0], [0, 18], [4, 18], [10, 12], [16, 18], [20, 18], [20, 0], [16, 0], [16, 12], [10, 6], [4, 12], [4, 0]];
export const Y: Point[] = [[23, 18], [27, 18], [30.5, 14.5], [34, 18], [38, 18], [32.5, 12.5], [32.5, 0], [28.5, 0], [28.5, 12.5]];
export const COLS = 38;
export const ROWS = 18;

export const markPath = [M, Y].map((shape) => "M" + shape.map(([x, y]) => `${x} ${ROWS - y}`).join("L") + "Z").join("");
