import { getFileData } from '../../helpers/index.js';

/*
roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
obbvb -> 16
roygbv -> 11
vbgyor -> 30
vvvvvv -> 35
*/

const solve = (source) => {
	const rawData = getFileData(import.meta, source);
	const instructions = rawData[0];
	const pattern = 'roygbv';
	const distances = [];
	for (let i=0, j=0, d=0; i < instructions.length; d++) {
		if (instructions[i].localeCompare(pattern[j])===0) {
			distances.push(d);
			d = 0;
			i++;
		}
		j = j===pattern.length-1?0:j+1;
	}

	const distance = distances.reduce((p, c)=>p+c,0)

	console.log(source, distance);
};

solve('sample');
solve('puzzle');
