import { getFileData } from '../../helpers/index.js';

const solve = (source) => {
	const rawData = getFileData(import.meta, source);
	const data = rawData.map(Number);

	const counts = {};

	for (let i = 0; i < data.length; i++) {
		const current = data[i];
		if (counts[current]) {
			counts[current]++;
		} else {
			counts[current] = 1;
		}
	}

	const countsEntries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
	const top3 = countsEntries.slice(0, 3);
	const top3Sum = top3.reduce((acc, curr) => acc * curr[0], 1);

	console.log(source, top3Sum);
};

solve('sample');
// solve('puzzle');
