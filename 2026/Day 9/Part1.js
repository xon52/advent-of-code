import { getFileData } from '../../helpers/index.js';

/*
# is an obstruction; no traces can pass through this tile.
. is a damaged trace. A trace clearly was supposed to be here, but you can't tell what shape it needs to be.
| is a vertical trace. It connects to the tiles above and below it.
- is a horizontal trace. It connects to its left and right.
The last four types of tiles are all corner-shaped traces:
F connects to the tile below it and the tile to the right.
7 connects to the tile below it and the tile to the left.
L connects to the tile above it and the tile to the right.
J connects to the tile above it and the tile to the left.

| takes 2 microseconds to print.
- takes 3 microseconds to print.
F takes 5 microseconds to print.
7 takes 7 microseconds to print.
L takes 11 microseconds to print.
J takes 13 microseconds to print.
However, these are only the base print times; to find the actual print time of a tile, you need to multiply the base print time by the tile's position factor. The position factor starts at 1; it goes up by 1 for each tile between this tile and the top edge of the board, and it goes up by 1000 for each tile between this tile and the left edge of the board.
*/

const solve = (input) => {
	const grid = input.map(r => r.split(''));
	const rows = grid.length;
	const cols = grid[0].length;
	let loopChange = true;
	while (loopChange) {
		loopChange = false;
		for (let r = 0; r < rows; r++) {
			for (let c = 0; c < cols; c++) {
				if (grid[r][c] !== '.') continue;
				const possible = { '|': true, '-': true, 'F': true, '7': true, 'L': true, 'J': true };
				const setFalse = (str) => str.split('').forEach(a => possible[a] = false);
				if (r < 1) setFalse('|LJ'); // top row
				if (r === rows - 1) setFalse('|F7'); // bottom row
				if (c < 1) setFalse('-7J'); // left edge
				if (c === cols - 1) setFalse('-FL'); // right edge
				if (r > 0 && '|F7'.includes(grid[r - 1][c])) setFalse('-7F'); // above
				if (r > 0 && '-LJ#'.includes(grid[r - 1][c])) setFalse('|LJ'); // above
				if (r < rows - 1 && '|LJ'.includes(grid[r + 1][c])) setFalse('-LJ'); // below
				if (r < rows - 1 && '-F7#'.includes(grid[r + 1][c])) setFalse('|F7'); // below
				if (c > 0 && '-FL'.includes(grid[r][c - 1])) setFalse('|FL'); // left
				if (c > 0 && '|7J#'.includes(grid[r][c - 1])) setFalse('-7J'); // left
				if (c < cols - 1 && '-7J'.includes(grid[r][c + 1])) setFalse('|7J'); // right
				if (c < cols - 1 && '|FL#'.includes(grid[r][c + 1])) setFalse('-FL'); // right

				const opts = Object.keys(possible).filter(k => possible[k]);
				if (opts.length === 1) {
					grid[r][c] = opts[0];
					loopChange = true;
				}
			}
		}
	}

	const costs = { '|': 2, '-': 3, 'F': 5, '7': 7, 'L': 11, 'J': 13 };
	let total = 0;
	for (let r = 0; r < rows; r++)
		for (let c = 0; c < cols; c++)
			if (costs[grid[r][c]]) total += costs[grid[r][c]] * (1 + r + c * 1000);

	return total;
};

console.log(`Sample:`, solve(getFileData(import.meta, 'sample')));
console.log(`Puzzle:`, solve(getFileData(import.meta, 'puzzle')));
