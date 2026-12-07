import { getFileData } from '../../helpers/index.js';

const solve = (input, target, anchors) => {
	const lights = new Map();
	input.forEach(i => {
		const [source, _nodes] = i.split('-');
		const nodes = _nodes.split(',')
		// Source
		if (lights.has(source)) nodes.forEach(n => lights.get(source).add(n))
		else (lights.set(source, new Set(nodes)))
		// Nodes
		nodes.forEach(n => {
			if (lights.has(n)) lights.get(n).add(source)
			else (lights.set(n, new Set([source])))
		})
	});

	// Check square
	const sideLength = Math.sqrt(lights.size);
	if (!Number.isInteger(sideLength)) throw new Error('Not square. Sides not equal.')
	const corners = new Map([...lights.entries()].filter(([k, v]) => v.size === 2))
	const numberOfCorners = corners.size;
	if (numberOfCorners != 4) throw new Error('Not square. Not 4 corners.')

	// Create grid
	const grid = Array.from({ length: sideLength }, () => Array(sideLength));
	const placed = new Set();
	// First corner
	grid[0][0] = [...corners.keys()][0]
	placed.add(grid[0][0])
	// First row
	grid[0][1] = Array.from(lights.get(grid[0][0]))[0]
	placed.add(grid[0][1])
	for (let c = 2; c < sideLength; c++) {
		const prev = grid[0][c - 1]
		const options = Array.from(lights.get(prev))
		const curr = options.find(o => lights.get(o).size < 4 && !placed.has(o))
		grid[0][c] = curr
		placed.add(grid[0][c])
	}
	// First column
	grid[1][0] = Array.from(lights.get(grid[0][0])).find(n => !placed.has(n))
	placed.add(grid[1][0])
	for (let r = 2; r < sideLength; r++) {
		const prev = grid[r - 1][0]
		const options = Array.from(lights.get(prev))
		const curr = options.find(o => lights.get(o).size < 4 && !placed.has(o))
		grid[r][0] = curr
		placed.add(grid[r][0])
	}
	// Next rows
	for (let r = 1; r < sideLength; r++) {
		for (let c = 1; c < sideLength; c++) {
			const prevA = grid[r][c - 1]
			const prevB = grid[r - 1][c]
			const curr = Array.from(lights.get(prevA)).find(e => !placed.has(e) && lights.get(prevB).has(e))
			grid[r][c] = curr
			placed.add(curr)
		}
	}

	// Search grid
	const findInGrid = (id) => {
		for (let r = 0; r < sideLength; r++) {
			for (let c = 0; c < sideLength; c++) {
				if (grid[r][c] === id) return [r, c];
			}
		}
		throw new Error(`Light ${id} not found`);
	};
	const [r1, c1] = findInGrid("1");
	const [r2, c2] = findInGrid("2");
	const [r3, c3] = findInGrid("3");
	const [rT, cT] = findInGrid(target);

	// Real coordinates for lights 1, 2, 3
	const a = anchors;

	// The 8 dihedral orientations: each is a function (r, c) -> (r', c')
	// We then translate so light 1 maps to (47, 30), and check lights 2 and 3.
	const orientations = [
		(r, c) => [r, c],
		(r, c) => [r, -c],
		(r, c) => [-r, c],
		(r, c) => [-r, -c],
		(r, c) => [c, r],
		(r, c) => [c, -r],
		(r, c) => [-c, r],
		(r, c) => [-c, -r],
	];

	for (const orient of orientations) {
		// Map lights 1, 2, 3 through this orientation (no translation yet)
		const [o1r, o1c] = orient(r1, c1);
		const [o2r, o2c] = orient(r2, c2);
		const [o3r, o3c] = orient(r3, c3);

		// Translate so light 1 lands at (47, 30)
		const dr = a[0].R - o1r;
		const dc = a[0].C - o1c;

		// Check lights 2 and 3
		const p2R = o2r + dr, p2C = o2c + dc;
		const p3R = o3r + dr, p3C = o3c + dc;
		if (p2R === a[1].R && p2C === a[1].C &&
			p3R === a[2].R && p3C === a[2].C) {
			// This orientation works
			const [oTr, oTc] = orient(rT, cT);
			return `${oTr + dr},${oTc + dc}`;
		}
	}

	throw new Error('No orientation matched the anchors');

};

const PUZZLE_ANCHORS = [
	{ R: 47, C: 30 },
	{ R: 29, C: 59 },
	{ R: 56, C: 35 },
];
const SAMPLE_ANCHORS = [
	{ R: 11, C: 20 },
	{ R: 10, C: 22 },
	{ R: 12, C: 20 },
];

console.log('Sample: ', solve(getFileData(import.meta, 'sample'), "7", SAMPLE_ANCHORS));
console.log('Puzzle: ', solve(getFileData(import.meta, 'puzzle'), "2026", PUZZLE_ANCHORS));
