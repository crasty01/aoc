type Input = Array<number>;

export const solutions: Array<(input: Input, run?: boolean) => number | string> = [];
export const parseInput = (rawInut: string): Input => {
  return rawInut.split(/\r?\n/gi).map(e => parseInt(e, 10));
}

const getItemCount = (items: Array<number>): Map<number, number> => {
	const numbersMap = new Map<number, number>();
	for (const n of items) {
		const current = numbersMap.get(n) ?? 0;
		numbersMap.set(n, current + 1);
	}

	return numbersMap;
}

solutions[0] = (input: Input, run = false): number => {
	const numbersMap = getItemCount(input);
	const top3 = [...numbersMap.entries()].sort((a, b) => Math.sign(b[1] - a[1]));
  return top3[0][0] * top3[1][0] * top3[2][0];
}

solutions[1] = (input: Input, run = false): number => {
	const numbersMap = getItemCount(input);
	const least3 = [...numbersMap.entries()].sort((a, b) => Math.sign(a[1] - b[1]));
  return least3[0][0] * least3[1][0] * least3[2][0];
}

const example = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

export const runExamples = () => {
	for (let i = 0; i < solutions.length; i++) {
		console.log(`example[${i}]:`, solutions[i](parseInput(example), true))
	}
}