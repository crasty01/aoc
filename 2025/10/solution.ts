type Input = Array<{
	diagram: string;
	buttons: Array<Array<number>>;
	joltage: Array<number>;
}>;

export const solutions: Array<(input: Input, run?: boolean) => number | string> = [];
export const parseInput = (rawInut: string): Input => {
  return rawInut.split(/\r?\n/g).map(line => {
		const parts = line.replace(/[^\d\.#, ]/g, '').split(' ');
		const l = parts[0].length;
		return {
			diagram: parts[0].replace(/[.#]/g, e => e === '.' ? '0' : '1'),
			buttons: parts.slice(1, -1).map(e => e.split(',').map(n => parseInt(n, 10))),
			joltage: parts[parts.length - 1].split(',').map(n => parseInt(n, 10)),
		}
	});
}

solutions[0] = (input: Input, run = false): number => {
	let sum = 0;

	const bfs = (goal: number, operations: Array<number>) => {
		const queue: Array<[number, number]> = [[0, 0]];
		let pointer = 0;
		
		while (pointer < queue.length) {
			const [current, n] = queue[pointer];
			pointer += 1;
			const step = n + 1;
			for (const operation of operations) {
				const result = current ^ operation;
				if (result === goal) return step;
				else queue.push([result, step]);
			}
		}

		return -1;
	}

	for (const { diagram, buttons } of input) {
		sum += bfs(parseInt(diagram, 2), buttons.map(n => {
			let acc = 0;
			for (let i = 0; i < n.length; i++) {
				acc ^= 1 << (diagram.length - n[i] - 1);
			}
			return acc;
		}));
	}

  return sum;
}

solutions[1] = (input: Input, run = false): number => {
  if (!run) return -1;
	return 0;
}

const example = `[.##.] (3) (1,3) (2) (2,3) (0,2) (0,1) {3,5,4,7}
[...#.] (0,2,3,4) (2,3) (0,4) (0,1,2) (1,2,3,4) {7,5,12,7,2}
[.###.#] (0,1,2,3,4) (0,3,4) (0,1,2,4,5) (1,2) {10,11,11,5,10,5}`;

export const runExamples = () => {
	for (let i = 0; i < solutions.length; i++) {
		console.log(`example[${i}]:`, solutions[i](parseInput(example), true))
	}
}