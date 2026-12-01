type Input = Array<{
	id: string;
	out: Array<string>;
}>;

export const solutions: Array<(input: Input, run?: boolean) => number | string> = [];
export const parseInput = (rawInut: string): Input => {
  return rawInut.split(/\r?\n/g).map(line => {
		const [id, ...out] = line.split(/[: ]+/);
		return { id, out };
	});
}

solutions[0] = (input: Input, run = false): number => {
	const map = new Map(input.map(({ id, out }) => [id, out]));
	const queue: Array<string> = ['you'];
	let pointer = 0;
	let count = 0;

	while (pointer < queue.length) {
		const current = queue[pointer];
		pointer += 1;
		const paths = map.get(current) ?? [];
		for (const next of paths) {
			if (next === 'out') {
				count += 1;
			} else {
				queue.push(next);
			}
		}
	}

  return count;
}

solutions[1] = (input: Input, run = false): number => {
  if (!run) return -1;
	return 0;
}

const example = [
	`aaa: you hhh
you: bbb ccc
bbb: ddd eee
ccc: ddd eee fff
ddd: ggg
eee: out
fff: out
ggg: out
hhh: ccc fff iii
iii: out`,
`svr: aaa bbb
aaa: fft
fft: ccc
bbb: tty
tty: ccc
ccc: ddd eee
ddd: hub
hub: fff
eee: dac
dac: fff
fff: ggg hhh
ggg: out
hhh: out`
];

export const runExamples = () => {
	for (let i = 0; i < solutions.length; i++) {
		console.log(`example[${i}]:`, solutions[i](parseInput(example[i]), true))
	}
}

// aaa you
// aaa hhh
// you bbb
// you ccc
// bbb ddd
// bbb eee
// ccc ddd
// ccc eee
// ccc fff
// ddd ggg
// eee out
// fff out
// ggg out
// hhh ccc
// hhh fff
// hhh iii
// iii out