import {
	FastAverageColor,
	type FastAverageColorRgba,
} from 'fast-average-color';

const fac = new FastAverageColor();

const MAX = 1;

let active = 0;
const pending: Array<() => void> = [];

export async function getColour(
	image: HTMLImageElement,
): Promise<FastAverageColorRgba> {
	if (active >= MAX) {
		await new Promise<void>((resolve) => {
			pending.push(resolve);
		});
	}

	active++;

	try {
		await image.decode().catch(() => {});

		const result = await fac.getColorAsync(image, {
			crossOrigin: 'anonymous',
		});

		return result.value;
	} finally {
		active--;
		pending.shift()?.();
	}
}
