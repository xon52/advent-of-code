import { getFileData } from '../../helpers/index.js';

const reverse = (str) => str.split('').reverse().join('');

const solve = (input) => {
	let seed = input[0].slice(6);
	const pw_start = Number(input[1].slice(16));
	const pw_length = Number(input[2].slice(17));

	let step = 1;
	while (seed.length < pw_start + pw_length) {
		const suffix = seed.slice(step - 1, step * 2 - 1);
		seed = seed + reverse(suffix);
		step++;
	}

	return seed.slice(pw_start - 1, pw_length + pw_start - 1);
};

console.log('Sample: ', solve(getFileData(import.meta, 'sample')));
console.log('Puzzle: ', solve(getFileData(import.meta, 'puzzle')));
