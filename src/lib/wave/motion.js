// How the homepage wave moves. Everything here depends on elapsed seconds only,
// never on how many frames were drawn, so a 240 Hz monitor shows the same wave as a 60 Hz one.
// `npm test` checks that at 30, 60, 120, 144 and 240 frames a second.

/** The most movement one frame may add, so the wave doesn't leap when a tab comes back. */
const MAX_STEP_SECONDS = 0.1;

const PHASE_PER_SECOND = 3;

/** The two ripples repeat together after this much phase. Wrapping there keeps the shader's numbers small. */
const PHASE_LOOP = 20 * Math.PI;

const CAMERA_X = 85;
const CAMERA_Y = 342;

/** Share of the camera's opening move still left after one second. */
const CAMERA_LEFT_AFTER_ONE_SECOND = Math.pow(0.95, 60);

/** A moment where the crests spread evenly; shown to people who prefer reduced motion. */
export const STILL_SECONDS = 12;

/**
 * @param {number} seconds movement so far
 * @param {number} frameMs time since the last frame
 */
export function advance(seconds, frameMs) {
	return seconds + Math.min(Math.max(frameMs / 1000, 0), MAX_STEP_SECONDS);
}

/** @param {number} seconds movement so far */
export function poseAt(seconds) {
	const settled = 1 - Math.pow(CAMERA_LEFT_AFTER_ONE_SECOND, seconds);
	return {
		phase: (seconds * PHASE_PER_SECOND) % PHASE_LOOP,
		cameraX: CAMERA_X * settled,
		cameraY: CAMERA_Y * settled
	};
}
