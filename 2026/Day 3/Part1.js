import { getFileData } from '../../helpers/index.js';

const solve = (input) => {
	const map = input.map(i => i.split(''))
	const maxX = map[0].length;
	const maxY = map.length;
	let squareCount = 0;

	const hasTree = (y, x) => map[y][x] === "#"
	const check = (y1, x1, y2, x2) => {
		const sideLength = x2 - x1;
		if (y1 + sideLength > maxY - 1) return false
		const BL = hasTree(y1 + sideLength, x1)
		const BR = hasTree(y2 + sideLength, x2)
		return BL && BR
	}

	for (let y = 0; y < maxY; y++) {
		const rowTreeLocations = [];
		// Get all row tree locations
		for (let x = 0; x < maxX; x++) {
			if (hasTree(y, x)) rowTreeLocations.push([y, x])
		}
		// Check each tree in row against all other trees in row
		for (let i = 0; i < rowTreeLocations.length; i++) {
			for (let j = i + 1; j < rowTreeLocations.length; j++) {
				if (check(rowTreeLocations[i][0], rowTreeLocations[i][1], rowTreeLocations[j][0], rowTreeLocations[j][1])) {
					squareCount++
				}
			}
		}
	}

	return squareCount
};

console.log('Sample: ', solve(getFileData(import.meta, 'sample')));
console.log('Puzzle: ', solve(getFileData(import.meta, 'puzzle')));
