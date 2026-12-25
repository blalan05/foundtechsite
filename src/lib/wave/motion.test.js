import assert from 'node:assert/strict';
import { test } from 'node:test';
import { advance, poseAt } from './motion.js';

const FRAME_RATES = [30, 60, 120, 144, 240];

/** @param {number} fps @param {number} seconds */
function runFor(fps, seconds) {
	let moved = 0;
	for (let frame = 0; frame < Math.round(fps * seconds); frame++) moved = advance(moved, 1000 / fps);
	return poseAt(moved);
}

for (const seconds of [1, 5, 60]) {
	test(`the wave is in the same place after ${seconds} s at every frame rate`, () => {
		const expected = poseAt(seconds);
		for (const fps of FRAME_RATES) {
			const actual = runFor(fps, seconds);
			for (const key of /** @type {const} */ (['phase', 'cameraX', 'cameraY'])) {
				assert.ok(
					Math.abs(actual[key] - expected[key]) < 1e-6,
					`${fps} fps: ${key} is ${actual[key]}, expected ${expected[key]}`
				);
			}
		}
	});
}

test('uneven frames cover the same distance as even ones', () => {
	const uneven = [4, 7, 33, 16, 50, 9, 21, 60].reduce(advance, 0);
	assert.ok(Math.abs(uneven - 0.2) < 1e-9);
});

test('coming back to a background tab moves the wave by one short step', () => {
	assert.ok(advance(10, 60_000) - 10 <= 0.1 + 1e-9);
});

test('a clock that runs backwards never rewinds the wave', () => {
	assert.equal(advance(10, -500), 10);
});
