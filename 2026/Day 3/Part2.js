import { getFileData } from '../../helpers/index.js';

const solve = (input) => {
	const map = input.map(i => i.split(''))
	const maxX = map[0].length;
	const maxY = map.length;
	let squareCount = 0;

	const hasTree = (y, x) => {
		try {
			return map[y][x] === "#"
		}
		catch (e) {
			return false
		}
	}

	const check = (y1, x1, y2, x2) => {
		if (y2 < y1 || x1 > x2) return false // Not top
		const dy = y2 - y1;
		const dx = x2 - x1;
		// Is square
		if (dy === 0) {
			const BL = hasTree(y1 + dx, x1)
			const BR = hasTree(y2 + dx, x2)
			return BL && BR
		}
		// Is diamond
		if (dx !== 0) {
			const BL = hasTree(y1 + dx, x1 - dy)
			const BR = hasTree(y2 + dx, x2 - dy)
			return BL && BR
		}
		// Otherwise invalid
		return false
	}

	const treeLocations = [];
	for (let y = 0; y < maxY; y++) {
		for (let x = 0; x < maxX; x++) {
			if (hasTree(y, x)) treeLocations.push([y, x])
		}
	}
	// Check each tree in row against all other trees in row
	for (let i = 0; i < treeLocations.length; i++) {
		for (let j = i + 1; j < treeLocations.length; j++) {
			if (check(treeLocations[i][0], treeLocations[i][1], treeLocations[j][0], treeLocations[j][1])) {
				squareCount++
			}
		}
	}


	return squareCount
};

console.log('Sample: ', solve(getFileData(import.meta, 'sample')));
console.log('Puzzle: ', solve(getFileData(import.meta, 'puzzle')));
