import { getFileData } from '../../helpers/index.js';

const merge = (ranges) => {
	ranges.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
	const out = [];
	for (const [lo, hi] of ranges) {
		if (lo > hi) continue;
		if (!out.length || lo > out.at(-1)[1] + 1n) out.push([lo, hi]);
		else if (hi > out.at(-1)[1]) out.at(-1)[1] = hi;
	}
	return out;
};

const keepCond = (ranges, cond) => {
	const lt = cond.includes(' < ');
	const n = BigInt(cond.split(lt ? ' < ' : ' > ')[1]);
	return merge(ranges.map(([lo, hi]) => {
		if (lt) return [lo, hi < n - 1n ? hi : n - 1n];
		return [lo > n + 1n ? lo : n + 1n, hi];
	}));
};

const keepNot = (ranges, cond) => {
	const lt = cond.includes(' < ');
	const n = BigInt(cond.split(lt ? ' < ' : ' > ')[1]);
	return merge(ranges.map(([lo, hi]) => {
		if (lt) return [lo > n ? lo : n, hi];
		return [lo, hi < n ? hi : n];
	}));
};

const reverseRanges = (str, ranges) => {
	if (str.includes(' + ')) {
		const parts = str.split(' + ');
		const other = BigInt(parts[0] === 'acc' ? parts[1] : parts[0]);
		return ranges.map(([lo, hi]) => [lo - other, hi - other]);
	}
	if (str.includes(' - ')) {
		const parts = str.split(' - ');
		if (parts[0] === 'acc') {
			const n = BigInt(parts[1]);
			return ranges.map(([lo, hi]) => [lo + n, hi + n]);
		}
		const k = BigInt(parts[0]);
		return ranges.map(([lo, hi]) => [k - hi, k - lo]);
	}
	throw new Error('No reverse value');
};

const solve = (input) => {
	const instructions = input.map(i => i.slice(6).split(' if '));
	let ranges = [[2026n, 2026n]];

	for (let i = instructions.length - 1; i >= 0; i--) {
		const [expr, cond] = instructions[i];
		if (!cond) {
			ranges = merge(reverseRanges(expr, ranges));
			continue;
		}
		ranges = merge([
			...keepNot(ranges, cond),
			...keepCond(reverseRanges(expr, ranges), cond),
		]);
	}

	return ranges.reduce((sum, [lo, hi]) => sum + (hi - lo + 1n), 0n);
};

console.log('Sample: ', String(solve(getFileData(import.meta, 'sample'))));
console.log('Puzzle: ', String(solve(getFileData(import.meta, 'puzzle'))));
