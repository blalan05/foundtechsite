// Draws the homepage wave with plain WebGL: every dot in one draw call, moved by the graphics card.
import { STILL_SECONDS, advance, poseAt } from './motion.js';

const SPACING = 150;
const ROWS = 12;
const FIRST_COLUMN = -36;
const CAMERA_DISTANCE = 1000;
const NEAR = 1;
const FAR = 3000;
const LENS = 1 / Math.tan((100 * Math.PI) / 360);

/** Beyond two, extra pixels cost battery and can't be seen on soft white dots. */
const MAX_PIXEL_RATIO = 2;

const VERTEX_SHADER = `
attribute vec2 cell;
uniform float phase;
uniform mat4 view;
uniform vec2 lens;
uniform float halfHeight;
varying float radius;

void main() {
	float across = sin((cell.x + phase) * 0.3);
	float along = sin((cell.y + phase) * 0.5);
	vec3 place = vec3(
		(cell.x + float(${FIRST_COLUMN})) * float(${SPACING}),
		(across + along) * 150.0,
		(cell.y - float(${ROWS / 2})) * float(${SPACING})
	);
	vec4 seen = view * vec4(place, 1.0);
	float depth = -seen.z;
	float size = (across + along + 2.0) * 8.0;
	radius = 0.5 * size * lens.y * halfHeight / depth;
	gl_Position = vec4(
		seen.xy * lens,
		depth * float(${(FAR + NEAR) / (FAR - NEAR)}) - float(${(2 * FAR * NEAR) / (FAR - NEAR)}),
		depth
	);
	gl_PointSize = 2.0 * radius + 1.0;
}`;

const FRAGMENT_SHADER = `
precision mediump float;
varying float radius;

void main() {
	float fromCentre = length(gl_PointCoord - 0.5) * (2.0 * radius + 1.0);
	gl_FragColor = vec4(clamp(radius + 0.5 - fromCentre, 0.0, 1.0));
}`;

/** @param {WebGLRenderingContext} gl @param {number} type @param {string} source */
function compile(gl, type, source) {
	const shader = /** @type {WebGLShader} */ (gl.createShader(type));
	gl.shaderSource(shader, source);
	gl.compileShader(shader);
	return shader;
}

/** @param {WebGLRenderingContext} gl */
function createProgram(gl) {
	const program = /** @type {WebGLProgram} */ (gl.createProgram());
	gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER));
	gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER));
	gl.linkProgram(program);
	return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/**
 * The columns a screen of this shape can see, so a phone doesn't move dots nobody sees
 * and an ultra-wide monitor has them right to its edges.
 * @param {number} aspect width divided by height
 */
function visibleColumns(aspect) {
	const farthestRow = CAMERA_DISTANCE + (ROWS / 2) * SPACING;
	const reach = Math.ceil((farthestRow / LENS) * (aspect / SPACING)) + 2;
	return { from: -FIRST_COLUMN - reach, to: -FIRST_COLUMN + reach };
}

/** Camera at (x, y, CAMERA_DISTANCE) looking at the middle of the field. @param {number} x @param {number} y */
function viewMatrix(x, y) {
	const flat = Math.hypot(x, CAMERA_DISTANCE);
	const far = Math.hypot(flat, y);
	const [rightX, rightZ] = [CAMERA_DISTANCE / flat, -x / flat];
	const [backX, backY, backZ] = [x / far, y / far, CAMERA_DISTANCE / far];
	const [upX, upY, upZ] = [backY * rightZ, backZ * rightX - backX * rightZ, -backY * rightX];
	// prettier-ignore
	return new Float32Array([
		rightX, upX, backX, 0,
		0, upY, backY, 0,
		rightZ, upZ, backZ, 0,
		0, 0, -far, 1
	]);
}

/**
 * Starts the wave on a canvas. It rests while the canvas is off screen, the tab is hidden or it is paused,
 * and shows one still picture instead when `moving` is false.
 * Returns null when the browser has no WebGL; the page's own gradient is the background then.
 * @param {HTMLCanvasElement} canvas
 * @param {{ moving: boolean }} options
 */
export function startWave(canvas, { moving }) {
	const context = canvas.getContext('webgl', { antialias: false, depth: false, powerPreference: 'low-power' });
	if (!context) return null;
	const gl = context;

	/** @type {Record<string, WebGLUniformLocation | null>} */
	let uniforms = {};
	/** @type {WebGLBuffer | null} */
	let cells = null;
	let dots = 0;
	let seconds = moving ? 0 : STILL_SECONDS;
	let onScreen = true;
	let frame = 0;
	let lastFrameAt = 0;

	function prepare() {
		const program = createProgram(gl);
		if (!program) return false;
		gl.useProgram(program);
		uniforms = Object.fromEntries(
			['phase', 'view', 'lens', 'halfHeight'].map((name) => [name, gl.getUniformLocation(program, name)])
		);
		cells = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, cells);
		const cell = gl.getAttribLocation(program, 'cell');
		gl.enableVertexAttribArray(cell);
		gl.vertexAttribPointer(cell, 2, gl.FLOAT, false, 0, 0);
		gl.enable(gl.BLEND);
		gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
		return true;
	}

	function resize() {
		const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
		const width = Math.round(canvas.clientWidth * ratio);
		const height = Math.round(canvas.clientHeight * ratio);
		if (!width || !height) return;
		canvas.width = width;
		canvas.height = height;
		gl.viewport(0, 0, width, height);
		gl.uniform2f(uniforms.lens, (LENS * height) / width, LENS);
		gl.uniform1f(uniforms.halfHeight, height / 2);

		const { from, to } = visibleColumns(width / height);
		const positions = [];
		for (let column = from; column <= to; column++) {
			for (let row = 0; row < ROWS; row++) positions.push(column, row);
		}
		dots = positions.length / 2;
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.STATIC_DRAW);
		draw();
	}

	function draw() {
		const { phase, cameraX, cameraY } = poseAt(seconds);
		gl.uniform1f(uniforms.phase, phase);
		gl.uniformMatrix4fv(uniforms.view, false, viewMatrix(cameraX, cameraY));
		gl.clear(gl.COLOR_BUFFER_BIT);
		gl.drawArrays(gl.POINTS, 0, dots);
	}

	/** @param {number} now */
	function tick(now) {
		seconds = advance(seconds, now - lastFrameAt);
		lastFrameAt = now;
		draw();
		frame = requestAnimationFrame(tick);
	}

	function rest() {
		cancelAnimationFrame(frame);
		frame = 0;
	}

	function update() {
		if (!moving || !onScreen || document.hidden || gl.isContextLost()) return rest();
		if (frame) return;
		lastFrameAt = performance.now();
		frame = requestAnimationFrame(tick);
	}

	if (!prepare()) return null;

	const sizes = new ResizeObserver(resize);
	sizes.observe(canvas);
	const visibility = new IntersectionObserver((entries) => {
		// A busy computer can report several changes at once. Only the newest is still true.
		onScreen = entries[entries.length - 1].isIntersecting;
		update();
	});
	visibility.observe(canvas);

	/** @param {Event} event */
	const onLost = (event) => {
		event.preventDefault();
		rest();
	};
	const onRestored = () => {
		if (!prepare()) return;
		resize();
		update();
	};
	document.addEventListener('visibilitychange', update);
	canvas.addEventListener('webglcontextlost', onLost);
	canvas.addEventListener('webglcontextrestored', onRestored);

	resize();
	update();

	return {
		/** @param {boolean} value */
		setMoving(value) {
			moving = value;
			update();
		},
		destroy() {
			rest();
			sizes.disconnect();
			visibility.disconnect();
			document.removeEventListener('visibilitychange', update);
			canvas.removeEventListener('webglcontextlost', onLost);
			canvas.removeEventListener('webglcontextrestored', onRestored);
			gl.getExtension('WEBGL_lose_context')?.loseContext();
		}
	};
}
