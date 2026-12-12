import { getFileData } from '../../helpers/index.js';

// each region consists of paths (.), crystals (#), robots (@), and shelters (S)
// Robots are isolated: each walkable component has exactly one robot and one shelter.
// Minimum instructions for a region = sum of shortest paths robot → shelter.

const DIRS = [[0, 1], [0, -1], [1, 0], [-1, 0]];

const shortestPath = (grid, startR, startC) => {
	const rows = grid.length;
	const cols = grid[0].length;
	const seen = Array.from({ length: rows }, () => Array(cols).fill(false));
	const q = [[startR, startC, 0]];
	seen[startR][startC] = true;

	while (q.length) {
		const [r, c, dist] = q.shift();
		if (grid[r][c] === 'S') return dist;

		for (const [dr, dc] of DIRS) {
			const nr = r + dr;
			const nc = c + dc;
			if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue;
			if (seen[nr][nc] || grid[nr][nc] === '#') continue;
			seen[nr][nc] = true;
			q.push([nr, nc, dist + 1]);
		}
	}
	return Infinity;
};

const solveRegion = (input) => {
	const grid = input.map(r => r.split(''));
	const rows = grid.length;
	const cols = grid[0].length;

	let total = 0;
	for (let r = 0; r < rows; r++) {
		for (let c = 0; c < cols; c++) {
			if (grid[r][c] === '@') {
				total += shortestPath(grid, r, c);
			}
		}
	}
	return total;
};

const solve = (input) => {
	// Split into regions (blank-line separated)
	const regions = [];
	let region = [];
	for (const row of input) {
		if (row.length === 0) {
			if (region.length) regions.push(region);
			region = [];
		} else {
			region.push(row);
		}
	}
	if (region.length) regions.push(region);

	const steps = regions.map(r => solveRegion(r));
	return steps.reduce((p, c) => p * c, 1);
};

console.log('Sample: ', solve(getFileData(import.meta, 'sample')));
console.log('Puzzle: ', solve(getFileData(import.meta, 'puzzle')));
