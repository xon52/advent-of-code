import { getFileData } from '../../helpers/index.js';

const solve = (input) => {
	const locations = new Map();
	const queue = [...input];
	// If this reaches the queue size, a full pass made no progress.
	let deferred = 0;
	while (queue.length > 0) {
		if (deferred >= queue.length) break;

		const instruction = queue.shift();
		// Exact coords
		if (instruction.includes(' is at ')) {
			const [id, coords] = instruction.split(' is at ');
			locations.set(id, coords);
			deferred = 0;
			continue;
		}
		// Relative distance
		if (instruction.includes(' from ')) {
			const [id, rel_coords, rel_id] = instruction.split(/ is | from /);
			if (locations.has(rel_id)) {
				const [x, y] = locations.get(rel_id).split(',');
				const [rel_x, rel_y] = rel_coords.split(',');
				const new_x = Number(x) + Number(rel_x);
				const new_y = Number(y) + Number(rel_y);
				locations.set(id, `${new_x},${new_y}`);
				deferred = 0;
				continue;
			}
		}
		// Between
		if (instruction.includes(' between ')) {
			const [id, id_A, id_B] = instruction.split(/ is between | and /);
			if (locations.has(id_A) && locations.has(id_B)) {
				const [x_A, y_A] = locations.get(id_A).split(',');
				const [x_B, y_B] = locations.get(id_B).split(',');
				const new_x = Math.floor((Number(x_A) + Number(x_B)) / 2);
				const new_y = Math.floor((Number(y_A) + Number(y_B)) / 2);
				locations.set(id, `${new_x},${new_y}`);
				deferred = 0;
				continue;
			}
		}

		queue.push(instruction);
		deferred++;
	}

	// Get min/maxes
	let minX = Infinity
	let maxX = -1
	let minY = Infinity
	let maxY = -1
	locations.values().forEach((v => {
		const [x, y] = v.split(',')
		if (Number(x) < minX) minX = Number(x)
		if (Number(x) > maxX) maxX = Number(x)
		if (Number(y) < minY) minY = Number(y)
		if (Number(y) > maxY) maxY = Number(y)
	}))

	const grid = Array.from({ length: maxY - minY + 1 }, () => (new Array(maxX - minX + 1)).fill(' '));

	locations.forEach((v, k) => {
		const [x, y] = v.split(',')
		grid[y - minY][x - minX] = 'o'
	})

	return grid.map(r => r.join('')).join(`\n`)
};

console.log('Sample: ', solve(getFileData(import.meta, 'sample')));
console.log('Puzzle: ', solve(getFileData(import.meta, 'puzzle')));
