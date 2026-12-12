import { getFileData } from '../../helpers/index.js';

const getXY = (locations, id) => locations.get(id).split(',').map(Number);

// sum(coef * pos) = (rx, ry)
const toEquation = (instruction) => {
	if (instruction.includes(' from ')) {
		const [id, rel_coords, rel_id] = instruction.split(/ is | from /);
		const [dx, dy] = rel_coords.split(',').map(Number);
		return { terms: new Map([[id, 1], [rel_id, -1]]), rx: dx, ry: dy };
	}
	if (instruction.includes(' between ')) {
		const [id, id_A, id_B] = instruction.split(/ is between | and /);
		return { terms: new Map([[id, 2], [id_A, -1], [id_B, -1]]), rx: 0, ry: 0 };
	}
	return null;
};

const addTerm = (terms, id, value) => {
	const next = (terms.get(id) || 0) + value;
	if (Math.abs(next) < 1e-9) terms.delete(id);
	else terms.set(id, next);
};

const solve = (input) => {
	const locations = new Map();
	const queue = [...input];
	// If this reaches the queue size, a full pass made no progress.
	let deferred = 0;
	while (queue.length > 0) {
		if (deferred >= queue.length) break;

		const instruction = queue.shift();
		// Exact coords
		if (instruction.includes(' is at ')) {
			const [id, coords] = instruction.split(' is at ');
			locations.set(id, coords);
			deferred = 0;
			continue;
		}
		// Relative distance
		if (instruction.includes(' from ')) {
			const [id, rel_coords, rel_id] = instruction.split(/ is | from /);
			const [rel_x, rel_y] = rel_coords.split(',').map(Number);
			if (locations.has(rel_id) && !locations.has(id)) {
				const [x, y] = getXY(locations, rel_id);
				locations.set(id, `${x + rel_x},${y + rel_y}`);
				deferred = 0;
				continue;
			}
			if (locations.has(id) && !locations.has(rel_id)) {
				const [x, y] = getXY(locations, id);
				locations.set(rel_id, `${x - rel_x},${y - rel_y}`);
				deferred = 0;
				continue;
			}
		}
		// Between
		if (instruction.includes(' between ')) {
			const [id, id_A, id_B] = instruction.split(/ is between | and /);
			const knownId = locations.has(id);
			const knownA = locations.has(id_A);
			const knownB = locations.has(id_B);
			if (knownId + knownA + knownB === 2) {
				if (!knownId) {
					const [x_A, y_A] = getXY(locations, id_A);
					const [x_B, y_B] = getXY(locations, id_B);
					// keep exact halves — flooring breaks later equations
					locations.set(id, `${(x_A + x_B) / 2},${(y_A + y_B) / 2}`);
				} else if (!knownA) {
					const [x, y] = getXY(locations, id);
					const [x_B, y_B] = getXY(locations, id_B);
					locations.set(id_A, `${2 * x - x_B},${2 * y - y_B}`);
				} else {
					const [x, y] = getXY(locations, id);
					const [x_A, y_A] = getXY(locations, id_A);
					locations.set(id_B, `${2 * x - x_A},${2 * y - y_A}`);
				}
				deferred = 0;
				continue;
			}
		}

		queue.push(instruction);
		deferred++;
	}

	// Remaining instructions are linear equations.
	// from:     id - rel = (dx, dy)
	// between:  2*id - A - B = 0
	// Known locations from the first loop fold straight into the RHS.
	const pivots = new Map(); // id -> { terms, rx, ry } with that id normalized to coef 1

	for (const instruction of queue) {
		let eq = toEquation(instruction);

		// Fold anything the first loop already solved.
		for (const [id, coef] of [...eq.terms]) {
			if (!locations.has(id)) continue;
			const [x, y] = getXY(locations, id);
			eq.rx -= coef * x;
			eq.ry -= coef * y;
			eq.terms.delete(id);
		}

		// Second loop: substitute existing pivots until this eq is a new pivot (or empty).
		while (eq.terms.size > 0) {
			const variable = [...eq.terms.keys()].sort()[0];
			const coefficient = eq.terms.get(variable);
			const pivot = pivots.get(variable);

			if (!pivot) {
				for (const [term, value] of eq.terms) {
					eq.terms.set(term, value / coefficient);
				}
				eq.rx /= coefficient;
				eq.ry /= coefficient;
				pivots.set(variable, eq);
				break;
			}

			for (const [term, value] of pivot.terms) {
				addTerm(eq.terms, term, -coefficient * value);
			}
			eq.rx -= coefficient * pivot.rx;
			eq.ry -= coefficient * pivot.ry;
		}
	}

	// Back-substitute pivots into concrete locations where uniquely determined.
	const expressions = new Map();
	const locate = (name) => {
		if (locations.has(name)) {
			const [x, y] = getXY(locations, name);
			return { terms: new Map(), rx: x, ry: y };
		}
		if (expressions.has(name)) return expressions.get(name);

		const pivot = pivots.get(name);
		if (!pivot) return { terms: new Map([[name, 1]]), rx: 0, ry: 0 };

		const result = { terms: new Map(), rx: pivot.rx, ry: pivot.ry };
		for (const [term, coefficient] of pivot.terms) {
			if (term === name) continue;
			const expression = locate(term);
			result.rx -= coefficient * expression.rx;
			result.ry -= coefficient * expression.ry;
			for (const [variable, value] of expression.terms) {
				addTerm(result.terms, variable, -coefficient * value);
			}
		}
		expressions.set(name, result);

		// Unique => no free variables left in the expression.
		if (result.terms.size === 0) {
			locations.set(name, `${result.rx},${result.ry}`);
		}
		return result;
	};

	locate('X');

	// Part 2 asks for X (the barrel). Sample has no X.
	if (!locations.has('X')) {
		return 'no X in input';
	}
	const [x, y] = getXY(locations, 'X');
	return `${Math.round(x)},${Math.round(y)}`;
};

console.log('Sample: ', solve(getFileData(import.meta, 'sample')));
console.log('Puzzle: ', solve(getFileData(import.meta, 'puzzle')));
