import { getFileData } from '../../helpers/index.js';

const testCondition = (str, acc) => {
	if (str.includes(' < ')) {
		const parts = str.split(' < ');
		const left = parts[0] === 'acc' ? acc : Number(parts[0]);
		const right = parts[1] === 'acc' ? acc : Number(parts[1]);
		return left < right;
	}
	if (str.includes(' > ')) {
		const parts = str.split(' > ');
		const left = parts[0] === 'acc' ? acc : Number(parts[0]);
		const right = parts[1] === 'acc' ? acc : Number(parts[1]);
		return left > right;
	}
	throw new Error('No test condition', str);
};

const calcValue = (str, acc) => {
	if (str.includes(' + ')) {
		const parts = str.split(' + ');
		const left = parts[0] === 'acc' ? acc : Number(parts[0]);
		const right = parts[1] === 'acc' ? acc : Number(parts[1]);
		return left + right;
	}
	if (str.includes(' - ')) {
		const parts = str.split(' - ');
		const left = parts[0] === 'acc' ? acc : Number(parts[0]);
		const right = parts[1] === 'acc' ? acc : Number(parts[1]);
		return left - right;
	}
	throw new Error('No calc value', str);
};

const solve = (input) => {
	const instructions = input.map(i => i.slice(6).split(' if '));
	let acc = 2026;
	instructions.forEach(i => {
		if (i[1] && !testCondition(i[1], acc)) return;
		acc = calcValue(i[0], acc);
	});
	return acc;
};

console.log('Sample: ', solve(getFileData(import.meta, 'sample')));
console.log('Puzzle: ', solve(getFileData(import.meta, 'puzzle')));
