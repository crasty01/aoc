type Input = {
	presents: Array<Array<string>>;
	regions: Array<{
		width: number;
		height: number;
		numbers: Array<number>;
	}>;
	sizes: Array<number>;
};

export const solutions: Array<(input: Input, run?: boolean) => number | string> = [];
export const parseInput = (rawInut: string): Input => {
  const parts = rawInut.split(/\r?\n\r?\n/g);
	const presents = parts.slice(0, -1).map(part => part.split(/\r?\n/g).slice(1));
	const sizes = presents.map(present => present.map(e => e.split('')).flat().filter(e => e === '#').length);
	const regions = parts.at(-1)!.split(/\r?\n/g).map(line => {
		const [_dimensions, ..._numbers] = line.split(/ /g);
		const dimensions = _dimensions.slice(0, -1).split('x').map(n => parseInt(n, 10));
		const numbers = _numbers.map(n => parseInt(n, 10));
		return {
			width: dimensions[0],
			height: dimensions[1],
			numbers,
		}
	});

	return { presents, regions, sizes };
}

solutions[0] = (input: Input, run = false): number => {
  // if (!run) return -1;

	const totalSize = input.sizes.reduce((acc, e) => acc + e);
	
	let more = 0;
	let less = 0;
	for (const region of input.regions) {
		const availableSpace = region.width * region.height;
		
		let presentSize = 0;
		for (let i = 0; i < region.numbers.length; i++) {
			presentSize += (input.sizes[i] * region.numbers[i]);
		}

		const diff = availableSpace - presentSize;
		if (diff > 0) {
			less += diff / availableSpace;
		} else {
			more += 
		}

		// if (1.3 * presentSize < availableSpace) {
		// 	count += 1;
		// }
	}

	console.log(`${count} / ${input.regions.length}`)

  return 0;
}

solutions[1] = (input: Input, run = false): number => {
  if (!run) return -1;
  return 0;
}

const example = `0:
###
##.
##.

1:
###
##.
.##

2:
.##
###
##.

3:
##.
###
##.

4:
###
#..
###

5:
###
.#.
###

4x4: 0 0 0 0 2 0
12x5: 1 0 1 0 2 2
12x5: 1 0 1 0 3 2`;

export const runExamples = () => {
	for (let i = 0; i < solutions.length; i++) {
		console.log(`example[${i}]:`, solutions[i](parseInput(example), true))
	}
}