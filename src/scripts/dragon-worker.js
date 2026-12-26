// Draws the moving dragon, in its own thread, so the page never waits for it. dragon.js starts this and tells it what to
// do: which picture, how wide, where the mouse is, and whether to move

// for each picture: the point it grows from, across and down
const views = {
  'home-wide': [.8011, .6679], 'home-tall': [.6724, .4055],
  'about-wide': [.66, .42], 'about-tall': [.5, .27],
  'blog-wide': [.73, .48], 'blog-tall': [.62, .22],
  'work-wide': [.68, .5], 'work-tall': [.62, .24],
  'review-wide': [.68, .5], 'review-tall': [.55, .25],
  'analytics-wide': [.68, .5], 'analytics-tall': [.52, .24],
  'stores-wide': [.7, .5], 'stores-tall': [.5, .25],
  'sale-wide': [.7, .5], 'sale-tall': [.55, .3],
  'lost-wide': [.7, .5], 'lost-tall': [.52, .24],
};

// A fractal spiral repeats itself. Grow it by the first number (as a power of e) and turn it by the second, and it is the
// same picture again, so a page that starts deep inside one can fall forever. The third is how many repeats go by a second
const spiral = [.1073213, -.2789901, .22], fan = [.3494591, .5395590, .13];
const falls = { sale: spiral, lost: spiral, review: fan };

// Nothing here may bend the picture. It only ever grows, turns and slides, the way a real trip into the fractal looks
const cover = `#version 300 es
out vec2 uv;
void main() { uv = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.; gl_Position = vec4(uv.x * 2. - 1., 1. - uv.y * 2., 0, 1); }`;

// I: the picture. N: the heart of the dragon three times closer, only for home. A: the point it grows from, height over
// width, and whether N is there. L: a fall, or zeros. K: dark or light, strength. M: lean toward the mouse. T: seconds
const paint = `#version 300 es
precision highp float;
uniform sampler2D I, N; uniform vec4 A; uniform vec3 L; uniform vec2 K, M; uniform float T;
in vec2 uv; out vec4 o;
vec2 p; float lod;
// where this dot of the screen was, l ago (growth, turn)
vec2 back(vec2 l) { float c = cos(l.y), s = sin(l.y); return A.xy + exp(-l.x) * vec2(p.x * c + p.y * s, (p.x * s - p.y * c) / A.z); }
float within(vec2 u, float edge) { u = min(u, 1. - u); return smoothstep(0., edge, min(u.x, u.y)); }
// where a turn would show a bare corner, the same view from a few repeats deeper fills it
vec3 fall(float t) {
  vec3 c = vec3(0); float left = 1.;
  for (int i = 0; i < 9 && left > .004; i++, t += 1.) {
    vec2 u = back(L.xy * t); float a = i > 7 ? 1. : within(u, min(abs(t), .06) + .0001);
    c += left * a * textureLod(I, u, lod - t * L.x * 1.4427).rgb; left *= 1. - a;
  }
  return c;
}
void main() {
  p = (uv - M - A.xy) * vec2(1, -A.z); lod = log2(float(textureSize(I, 0).x) * dFdx(uv.x));
  vec3 c;
  if (L.z > 0.) { float s = fract(T * L.z); c = mix(fall(s), fall(s - 1.), s); }
  else {
    // there and back: home goes all the way into the heart, the rest grow by up to 45% and turn 10 degrees, 5 on a phone.
    // More turn than that shows the corners
    vec2 l = vec2(.08, 0) + (.5 - .5 * cos(T * (A.w > 0. ? .08 : .28))) * (A.w > 0. ? vec2(1.72, -.6) : vec2(.29, A.z > 1. ? -.09 : -.175)), u = back(l * K.y), n = A.xy + (u - A.xy) * 3.;
    c = textureLod(I, u, lod - l.x * 1.4427).rgb;
    c = mix(c, textureLod(N, n, lod + (1.0986 - l.x) * 1.4427).rgb, A.w * within(n, .06) * smoothstep(.15, .6, l.x));
  }
  float g = pow(.5 + .5 * sin(dot(p, vec2(.8, -.6)) * 5. - T * .9), 8.) * K.y, b = dot(c, vec3(.3, .55, .15)); // a glint of light
  o = vec4(K.x > .5 ? c * (1. + .6 * g * b) : mix(c, vec3(1., .97, .87), .3 * g * (1. - b)), 1);
}`;

let canvas, gl, program, ready, set, width, awake = false, frame = 0, last = 0, clock = 0, detail = 1.1, slow = 0, turn = 0;
let aim = [0, 0];
const at = [0, 0];

onmessage = ({ data }) => {
  if (data.width) width = data.width;
  if (data.canvas) { canvas = data.canvas; ready = start(); }
  if (data.aim) aim = data.aim;
  if (data.key) load(data);
  if ('awake' in data) awake = data.awake;
  if (awake) wake(); else sleep();
};

function sleep() { cancelAnimationFrame(frame); frame = 0; }

function wake() {
  if (frame || !set) return;
  last = performance.now();
  frame = requestAnimationFrame(draw);
}

function giveUp() { sleep(); set = null; postMessage({ off: true }); }

// 30 pictures a second is plenty for something this slow. If a device can't keep up, lower the detail, and if that
// isn't enough, leave it still
function draw(now) {
  frame = requestAnimationFrame(draw);
  if (now - last < 32) return;
  slow = now - last > 55 ? slow + 1 : Math.max(0, slow - .5);
  if (slow > 12) { slow = 0; detail *= .7; if (detail < .5) return giveUp(); }
  clock += Math.min(now - last, 100) / 1000;
  last = now;
  at[0] += (aim[0] - at[0]) * .05;
  at[1] += (aim[1] - at[1]) * .05;
  show();
}

function show() {
  const w = Math.min(set.width, Math.round(width * detail)), h = Math.round(w * set.tall);
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
  gl.uniform1f(set.T, clock);
  gl.uniform2f(set.M, at[0], at[1]);
  const up = Math.min(1, clock / 4);
  gl.uniform2f(set.K, set.dark, up * up * (3 - 2 * up)); // it wakes up slowly, over 4 seconds
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}

function start() {
  gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return giveUp();
  canvas.addEventListener('webglcontextlost', giveUp);
  program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, cover], [gl.FRAGMENT_SHADER, paint]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return giveUp();
  gl.useProgram(program);
  for (const [i, name] of ['I', 'N'].entries()) {
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
    gl.uniform1i(gl.getUniformLocation(program, name), i);
  }
  return true;
}

// the pictures the page is already showing come from the browser's own copy. AVIF first, the next one if that can't be read
async function picture(urls) {
  for (const url of urls) {
    try { return await createImageBitmap(await (await fetch(url, { cache: 'force-cache' })).blob()); } catch { /* on to the next */ }
  }
}

async function load({ key, view, dark, urls, near }) {
  const mine = ++turn;
  set = null;
  sleep();
  const [img, closer] = await Promise.all([picture(urls), picture(near)]);
  if (!img || !ready || mine !== turn) return;
  for (const [i, one] of [img, closer].entries()) {
    if (!one) continue;
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, one);
    gl.generateMipmap(gl.TEXTURE_2D);
  }
  const spot = name => gl.getUniformLocation(program, name), tall = img.height / img.width;
  gl.uniform4f(spot('A'), ...views[view], tall, +!!closer);
  gl.uniform3f(spot('L'), ...(falls[view.split('-')[0]] ?? [0, 0, 0]));
  set = { tall, width: img.width, T: spot('T'), K: spot('K'), M: spot('M'), dark: +dark };
  clock = 0; // the still picture is what's on the page now, so start from it
  show();
  postMessage({ drawn: key });
  if (awake) wake();
}
