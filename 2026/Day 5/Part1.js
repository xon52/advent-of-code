import { getFileData } from '../../helpers/index.js';

const append = (value, command) => Number(value.toString() + command)
const multiply = (value, command) => value * Number(command.slice(1))
const divide = (value, command) => Math.floor(value / Number(command.slice(1)))
const replace = (value, command) => {
	const [A, B] = command.split('->')
	return Number(value.toString().replaceAll(A, B))
}
const oct = (value) => Number(value.toString(8));
const bksp = (value) => Number(value.toString().slice(0, value.toString().length - 1))

const router = (value, command) => {
	if (!isNaN(command)) return append(value, command)
	if (command[0] === '*') return multiply(value, command)
	if (command[0] === '/') return divide(value, command)
	if (command.includes('>')) return replace(value, command)
	if (command === 'oct') return oct(value)
	if (command === 'bksp') return bksp(value)
}

const generateAllPermutations = (arr) => {
	const result = [];
	for (let i = 0; i < arr.length; i++) {
		for (let j = 0; j < arr.length; j++) {
			for (let k = 0; k < arr.length; k++) {
				result.push([arr[i], arr[j], arr[k]]);
			}
		}
	}
	return result;
}

const solve = (input) => {
	const availableCommands = input[0].split(' ').map(i => i.replace(/[[\]]/g, ''));
	const allPermutations = generateAllPermutations(availableCommands)
	const possibleResults = new Set();
	allPermutations.forEach(e => {
		const r1 = router(0, e[0])
		const r2 = router(r1, e[1])
		const r3 = router(r2, e[2])
		possibleResults.add(r3)
	})
	const result = Array.from(possibleResults).reduce((p, c) => p + c)
	return result
};

console.log('Sample: ', solve(getFileData(import.meta, 'sample')));
console.log('Puzzle: ', solve(getFileData(import.meta, 'puzzle')));
