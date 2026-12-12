import { getFileData } from '../../helpers/index.js';

const reverse = (str) => str.split('').reverse().join('');

const solve = (input) => {
	let seed = input[0].slice(6);
	const seedLen = seed.length;
	const pw_start = Number(input[1].slice(16)) + 100000000000000;
	const pw_length = Number(input[2].slice(17));

	const target = pw_start + pw_length - 1;

	// After k steps, length = seedLen + 1+2+...+k
	//                        = seedLen + k(k+1)/2
	//
	// We want the smallest k where that length reaches `target`:
	//   seedLen + k(k+1)/2 >= target
	//   k(k+1)/2           >= target - seedLen
	//   k² + k             >= 2(target - seedLen)      // multiply by 2
	//   k² + k - 2n        >= 0                         // where n = target - seedLen
	//
	// Solve k² + k - 2n = 0 with the quadratic formula:
	//   k = (-b ± sqrt(b² - 4ac)) / 2a
	//   a = 1, b = 1, c = -2n
	//   b² - 4ac = 1² - 4(1)(-2n) = 1 + 8n
	//   k = (-1 + sqrt(1 + 8n)) / 2
	//
	// ceil() because k must be a whole step number.
	const stepNeeded = Math.ceil((-1 + Math.sqrt(1 + 8 * (target - seedLen))) / 2);

	// Step k reads seed.slice(k-1, 2k-1), so the last index it needs is 2k-2.
	// needLen is that index + 1 (a length).
	const needLen = 2 * stepNeeded - 1;

	let step = 1;
	while (seed.length < needLen) {
		const suffix = seed.slice(step - 1, step * 2 - 1);
		seed = seed + reverse(suffix);
		step++;
	}

	// For each password position, find which step wrote it (same quadratic as above),
	// then read that char out of the reverse(suffix) block that step would append.
	let password = '';
	for (let pos = pw_start; pos < pw_start + pw_length; pos++) {
		let k = Math.ceil((-1 + Math.sqrt(1 + 8 * (pos - seedLen))) / 2);
		const lenBefore = seedLen + ((k - 1) * k) / 2; // length before step k runs
		const j = pos - lenBefore - 1; // 0-based index inside the appended block
		password += reverse(seed.slice(k - 1, k * 2 - 1))[j];
	}
	return password;
};

console.log('Sample: ', solve(getFileData(import.meta, 'sample')));
console.log('Puzzle: ', solve(getFileData(import.meta, 'puzzle')));
