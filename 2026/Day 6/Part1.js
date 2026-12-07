import { getFileData } from '../../helpers/index.js';

const solve = (input) => {
	const lights = new Map();
	input.forEach(i => {
		const [source, _nodes] = i.split('-');
		const nodes = _nodes.split(',')
		// Source
		if (lights.has(source)) nodes.forEach(n => lights.get(source).add(n))
		else (lights.set(source, new Set(nodes)))
		// Nodes
		nodes.forEach(n => {
			if (lights.has(n)) lights.get(n).add(source)
			else (lights.set(n, new Set([source])))
		})
	});

	// Check square
	const sideLength = Math.sqrt(lights.size);
	if (!Number.isInteger(sideLength)) throw new Error('Not square. Sides not equal.')
	const corners = new Map([...lights.entries()].filter(([k, v]) => v.size === 2))
	const edges = new Map([...lights.entries()].filter(([k, v]) => v.size === 3))
	const numberOfCorners = corners.size;
	if (numberOfCorners != 4) throw new Error('Not square. Not 4 corners.')

	// Distances to edge
	const distancesToEdge = new Map();
	const queue = [...corners.keys(), ...edges.keys()]
	queue.forEach(e => distancesToEdge.set(e, 0))

	// BFS
	while (queue.length > 0) {
		const current = queue.shift()
		lights.get(current).forEach(node => {
			if (!distancesToEdge.has(node)) {
				const d = distancesToEdge.get(current) + 1
				distancesToEdge.set(node, d)
				queue.push(node)
			}
		})
	}

	// Get max distance
	const maxDistance = Math.max(...distancesToEdge.values());
	const maxNode = [...distancesToEdge.entries()].find(([k, v]) => v === maxDistance)[0]

	return maxNode
};

console.log('Sample: ', solve(getFileData(import.meta, 'sample')));
console.log('Puzzle: ', solve(getFileData(import.meta, 'puzzle')));
