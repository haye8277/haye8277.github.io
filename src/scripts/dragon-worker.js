// Draws the moving dragon, in its own thread, so the page never waits for it. dragon.js starts this and tells it what to
// do: which picture, how wide, where the mouse is, and whether to move

// where each picture sits in the fractal: centre x, centre y, width of view, height over width, anchor x, anchor y, turn
const views = {
  'home-wide': [0, 0, 3, .625, .66, .5, .5],
  'home-tall': [0, 0, 1.55, 1862 / 860, .5, .27, .9],
  'about-wide': [0, 0, 2.5, .625, .66, .42, -.5],
  'about-tall': [0, 0, 1.45, 1862 / 860, .5, .27, -.6],
  'blog-wide': [1.1, -.08, 1.5, .625, .73, .48, 1.85],
  'blog-tall': [1.1, -.08, .85, 1862 / 860, .62, .22, 1.95],
  'work-wide': [1.1497276, -.0971335, .5, .625, .68, .5, 2.6],
  'work-tall': [1.1497276, -.0971335, .36, 1862 / 860, .62, .24, 2.6],
  'review-wide': [.1876044, .233734, 1, .625, .68, .5, 3.6],
  'review-tall': [.1876044, .233734, .5, 1862 / 860, .55, .25, 3.6],
  'analytics-wide': [.989059, -.3798466, .62, .625, .68, .5, .8],
  'analytics-tall': [.989059, -.3798466, .24, 1862 / 860, .52, .24, .8],
  'sale-wide': [.51739125852947, -.0752201787923045, .62, .625, .7, .5, .5],
  'sale-tall': [.51739125852947, -.0752201787923045, .17, 1862 / 860, .55, .3, .5],
  'lost-wide': [.51739125852947, -.0752201787923045, .42, .625, .7, .5, 3.8],
  'lost-tall': [.51739125852947, -.0752201787923045, .2, 1862 / 860, .52, .24, 3.8],
};

// C and V are the view above. K: dive or coil, dark or light, strength. M: lean toward the mouse. T: seconds
// c is the number behind the dragon, al the heart of its spirals, lm one full repeat of the spiral, fan the heart of
// the big fan on the Review Sharer page
const maths = `#version 300 es
precision highp float; precision highp int;
uniform vec3 C; uniform vec4 V; uniform vec3 K; uniform vec2 M; uniform float T;
const vec2 c = vec2(-.79, .15), al = vec2(-.5224386604934, .0733540337482), lm = vec2(.1073216, -.2789902), bb = vec2(-.4520249, -.0968734), fan = vec2(.1876044, .233734);
vec2 mul(vec2 a, vec2 b) { return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); }
vec2 cexp(vec2 a) { return exp(a.x) * vec2(cos(a.y), sin(a.y)); }
vec2 root(vec2 z) { float r = length(z); vec2 q = sqrt(max(vec2(r + z.x, r - z.x) * .5, 0.)); return vec2(q.x, z.y < 0. ? -q.y : q.y); }
vec2 toZ(vec2 p) { vec2 a = vec2((p.x - V.y) * C.z, (V.z - p.y) * V.x * C.z); float k = cos(V.w), s = sin(V.w); return C.xy + vec2(a.x * k - a.y * s, a.x * s + a.y * k); }
vec2 toUV(vec2 z) { z -= C.xy; float k = cos(V.w), s = sin(V.w); vec2 a = vec2(z.x * k + z.y * s, z.y * k - z.x * s) / C.z; return vec2(a.x + V.y, V.z - a.y / V.x); }
float wind() { return fract(T * .22 + .12 * sin(T * .7)); }
vec2 lean(vec2 u) { vec2 e = smoothstep(0., .12, u) * smoothstep(0., .12, 1. - u); return u - M * e.x * e.y; }`;

// a grid of 40 by 40 squares. For the dive, each corner works out where it was one repeat ago
const mesh = `${maths}
out vec2 uv, A, B;
vec2 flow(vec2 d, float u) { vec2 w = mul(d + mul(bb, mul(d, d)), cexp(-lm * u)), q = w; for (int i = 0; i < 4; i++) q = w - mul(bb, mul(q, q)); q += al; for (int i = 0; i < 16; i++) q = mul(q, q) + c; return toUV(-q); }
void main() {
  int q = gl_VertexID / 6, k = gl_VertexID % 6;
  uv = (vec2(q % 40, q / 40) + vec2(k == 1 || k == 2 || k == 4, k == 2 || k == 4 || k == 5)) / 40.;
  gl_Position = vec4(uv.x * 2. - 1., 1. - uv.y * 2., 0, 1);
  A = B = uv;
  if (K.x > .5) {
    vec2 y = -toZ(lean(uv)); float s = wind(), R = C.z * (1. - V.y);
    for (int i = 0; i < 16; i++) y = -root(y - c);
    y -= al;
    y = mul(y, cexp(vec2(.03, .2) * .5 * min(0., log(dot(y, y) / (R * R) + .01)) * K.z * sin(T * .7)));
    A = flow(y, s - 1.); B = flow(y, s);
  }
}`;

// within: of the two copies in a dive, trust the one that is still inside the picture. A dive only repeats within .26 of
// its centre, so anything further out melts into the page colour. coil: turns each spiral around its own heart.
// g is the glint of light passing over the scales
const paint = `${maths}
uniform sampler2D I; in vec2 uv, A, B; out vec4 o;
float within(vec2 u) { u = min(u, 1. - u); return .002 + smoothstep(0., .06, min(u.x, u.y)); }
vec2 coil(vec2 z0, float much) {
  vec2 z = z0, H[6];
  for (int k = 0; k < 6; k++) {
    vec2 d = z - al; float r = length(d);
    if (r < .27) {
      float l = .5 * log((r * r + 1e-5) / .0729) * smoothstep(.27, .15, r);
      z = al + mul(d, cexp(vec2(.09, .42) * l * much * sin(T * .8 - float(k) * .9)));
      for (int j = k - 1; j >= 0; j--) { vec2 q = root(z - c); z = dot(q, H[j]) < 0. ? -q : q; }
      return z;
    }
    H[k] = z; z = mul(z, z) + c;
  }
  return z0;
}
void main() {
  vec2 z = toZ(lean(uv)), e = smoothstep(0., .07, uv) * smoothstep(0., .07, 1. - uv); vec3 p;
  if (K.x > .5) {
    float s = wind(), a = s * within(A), b = (1. - s) * within(B);
    p = (texture(I, A).rgb * a + texture(I, B).rgb * b) / (a + b);
    p = mix(p, K.y > .5 ? vec3(.008, .03, .05) : vec3(.984, .976, .953), .94 * K.z * smoothstep(.25, .33, length(z - C.xy)));
  } else {
    float n = sin(T * .21);
    z = C.xy + mul(z - C.xy, cexp(vec2(-.13 * n * n, .05 * n * n * n)));
    vec2 sway = vec2(sin(z.y * 2.6 + T * .9), cos(z.x * 2.1 - T * .7)) * min(.034, C.z * min(.022, .018 * V.x)) * K.z * e.x * e.y;
    float much = K.z;
    if (C.x > 0.) { // everything but home and about. The frame cuts through a close up, so it calms down toward the edges. The big fan turns to and fro
      vec2 q = min(uv, 1. - uv), d = z - fan;
      much *= smoothstep(0., .22, min(q.x, q.y));
      z = fan + mul(d, cexp(vec2(0, .4 * much * sin(T * .55) * (1. - smoothstep(0., .42, length(d))))));
    }
    p = textureGrad(I, toUV(coil(z + sway, much)), dFdx(uv), dFdy(uv)).rgb;
  }
  float g = pow(.5 + .5 * sin(dot(z - C.xy, vec2(.8, -.6)) * 5. / C.z - T * .9), 8.) * K.z, b = dot(p, vec3(.3, .55, .15));
  o = vec4(K.y > .5 ? p * (1. + .6 * g * b) : mix(p, vec3(1., .97, .87), .3 * g * (1. - b)), 1);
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
  const w = Math.min(set.width, Math.round(width * detail)), h = Math.round(w * set.view[3]);
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
  gl.uniform1f(set.T, clock);
  gl.uniform2f(set.M, at[0], at[1]);
  gl.uniform3f(set.K, set.dive, set.dark, Math.min(1, clock / 4)); // it wakes up slowly, over 4 seconds
  gl.drawArrays(gl.TRIANGLES, 0, 9600);
}

function start() {
  gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return giveUp();
  canvas.addEventListener('webglcontextlost', giveUp);
  program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, mesh], [gl.FRAGMENT_SHADER, paint]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return giveUp();
  gl.useProgram(program);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
  return true;
}

// the picture the page is already showing, from the browser's own copy. AVIF first, the next one if that can't be read
async function picture(urls) {
  for (const url of urls) {
    try { return await createImageBitmap(await (await fetch(url, { cache: 'force-cache' })).blob()); } catch { /* on to the next */ }
  }
}

async function load({ key, view, dive, dark, urls }) {
  const mine = ++turn;
  set = null;
  sleep();
  const img = await picture(urls);
  if (!img || !ready || mine !== turn) return;
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  gl.generateMipmap(gl.TEXTURE_2D);
  const spot = key => gl.getUniformLocation(program, key), v = views[view];
  gl.uniform3f(spot('C'), v[0], v[1], v[2]);
  gl.uniform4f(spot('V'), v[3], v[4], v[5], v[6]);
  set = { view: v, width: img.width, T: spot('T'), K: spot('K'), M: spot('M'), dive: +dive, dark: +dark };
  show();
  postMessage({ drawn: key });
  if (awake) wake();
}
