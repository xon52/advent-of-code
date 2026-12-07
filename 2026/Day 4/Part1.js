import { getFileData } from '../../helpers/index.js';

// red (r), orange (o), yellow (y), green (g), blue (b), and violet (v).
// rgbrgbrgbr is 3 (rgb).
// ?rv is 2 (vr).
// o??v???y is 5 (ovyvoovy).
// ??bg?v?? is 4 (bvbg).
// ??b????? is 1 (bbbbbbbb).
// ??? is 1 (e.g. rrr).
// Sample total: 16

// Example: instruction "rgb" (length 3) prints:
//   barcode index:  0 1 2 3 4 5 6 7 8 9
//   instruction:    r g b r g b r g b r
//                   ^     ^     ^     ^   all use instruction[0]
//                     ^     ^     ^       all use instruction[1]
//                       ^     ^     ^     all use instruction[2]
//
// So barcode[i] always comes from instruction[i % length].
// Those positions must agree on a color when they aren't '?'.

const canUseLength = (barcode, length) => {
	// One remembered color per instruction position (0 .. length-1).
	// null means "we haven't seen a known color for this slot yet".
	const rememberedColourForSlot = Array(length).fill(null);

	for (let barcodeIndex = 0; barcodeIndex < barcode.length; barcodeIndex++) {
		const colourAtThisPosition = barcode[barcodeIndex];

		// Step 1: illegible positions can be anything — skip them.
		if (colourAtThisPosition === '?') {
			continue;
		}

		// Step 2: which instruction position produced this barcode cell?
		// As the printer repeats, index wraps: 0,1,2,...,length-1, then back to 0.
		const instructionSlot = barcodeIndex % length;

		// Step 3: have we already decided what color this instruction slot must be?
		const colourAlreadyRequired = rememberedColourForSlot[instructionSlot];
		const slotAlreadyHasAColour = colourAlreadyRequired !== null;
		const coloursDisagree = colourAlreadyRequired !== colourAtThisPosition;

		if (slotAlreadyHasAColour && coloursDisagree) {
			// Same instruction slot would need two different colors — impossible.
			return false;
		}

		// Step 4: lock this slot to the known color we just saw.
		rememberedColourForSlot[instructionSlot] = colourAtThisPosition;
	}

	// No conflicts found — an instruction of this length can work.
	return true;
};

const findMinimumInstructionCount = (barcode) => {
	// Try shortest instruction first; first success is the answer.
	for (let length = 1; length < barcode.length; length++) {
		if (canUseLength(barcode, length)) {
			return length;
		}
	}
	return barcode.length;
};

const solve = (input) => {
	return input.map(barcode => findMinimumInstructionCount(barcode)).reduce((p, c) => p + c, 0);
};

console.log('Sample: ', solve(getFileData(import.meta, 'sample')));
console.log('Puzzle: ', solve(getFileData(import.meta, 'puzzle')));
