import { getFileData } from '../../helpers/index.js';

/*
roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
rybryb -> rrbbyy -> 32
vrvbvg -> rvvvbg -> 33
groovyyoyo -> ? -> 55
roygbvroygbvroygbv -> ? -> 103
*/

const pattern = 'roygbv';

const rearrange = (init) => {
	const counts = { r: 0, v: 0, b: 0, g: 0, y: 0, o: 0 };
	for (let i = 0; i < init.length; i++) {
		counts[init[i]] = counts[init[i]] + 1;
	}
	let optimum = '';
	Object.entries(counts).forEach((c) => optimum += c[0].repeat(c[1]))
	return optimum;
}

const getDistance = (instructions) => {
	const distances = [];
	for (let i = 0, j = 0, d = 0; i < instructions.length; d++) {
		if (instructions[i].localeCompare(pattern[j]) === 0) {
			distances.push(d);
			d = 0;
			i++;
		}
		j = j === pattern.length - 1 ? 0 : j + 1;
	}

	const distance = distances.reduce((p, c) => p + c, 0)
	return distance;
};

const sample = 'rybryb';
console.log('Sample distance: ', getDistance('r' + rearrange(sample)));
const puzzle = getFileData(import.meta, 'puzzle')[0];
console.log('Puzzle distance: ', getDistance('r' + rearrange(puzzle)));
