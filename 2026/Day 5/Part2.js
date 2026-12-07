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
	let result = null;
	if (!isNaN(command)) result = append(value, command)
	else if (command[0] === '*') result = multiply(value, command)
	else if (command[0] === '/') result = divide(value, command)
	else if (command.includes('>')) result = replace(value, command)
	else if (command === 'oct') result = oct(value)
	else if (command === 'bksp') result = bksp(value)
	// Buttons that would exceed 4 digits do nothing
	if (result.toString().length > 4) return value
	return result
}

const solve = (input) => {
	const availableCommands = input[0].split(' ').map(i => i.replace(/[[\]]/g, ''));
	const seenNumbers = new Set();
	const queue = [0]

	while (queue.length > 0) {
		const value = queue.shift()
		availableCommands.forEach(c => {
			const result = router(value, c)
			if (seenNumbers.has(result)) return;
			seenNumbers.add(result)
			queue.push(result)
		})
	}


	const result = Array.from(seenNumbers).reduce((p, c) => p + c)
	return result
};

console.log('Sample: ', solve(getFileData(import.meta, 'sample')));
console.log('Puzzle: ', solve(getFileData(import.meta, 'puzzle')));
