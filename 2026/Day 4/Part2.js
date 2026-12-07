import { getFileData } from '../../helpers/index.js';

// red (r), orange (o), yellow (y), green (g), blue (b), and violet (v).
// rgbrgbrgbr is 3 (rgb).
// ?rv is 2 (vr).
// o??v???y is 5 (ovyvoovy).
// ??bg?v?? is 4 (bvbg).
// ??b????? is 1 (bbbbbbbb).
// ??? is 1 (e.g. rrr).
// Sample total: 16

const canUseLength = (barcode, length) => {
	const slots = Array(length).fill(null);
	for (let i = 0; i < barcode.length; i++) {
		const colour = barcode[i];
		if (colour === '?') continue;

		const slot = i % length;
		if (slots[slot] !== null && slots[slot] !== colour) return false;
		slots[slot] = colour;
	}
	return true;
};

const findMinimumInstructionCount = (barcode) => {
	for (let length = 1; length < barcode.length; length++) {
		if (canUseLength(barcode, length)) return length;
	}
	return barcode.length;
};

const solve = (input) => {
	return findMinimumInstructionCount(input.join(''));
};

console.log('Sample: ', solve(getFileData(import.meta, 'sample2')));
console.log('Puzzle: ', solve(getFileData(import.meta, 'puzzle')));
