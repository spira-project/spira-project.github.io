(function startAtlas() {
  'use strict';

  // Geometry loads independently so the rest of the page stays usable on slow connections.
  if (!window.SPIRA_GEOMETRY) {
    document.getElementById('atlas-data').addEventListener('load', startAtlas, { once: true });
    return;
  }
  const hero = document.querySelector('.publication-header');
  const canvas = hero.querySelector('.atlas-canvas');
  const toggle = hero.querySelector('.atlas-toggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
  if (!gl) return;

  // The three surfaces are rendered in local coordinates. Y is superior.
  const anatomyVertex = `
    layout(location=0) in vec4 samplePoint;
    layout(location=1) in vec3 normal;
    uniform vec3 angles;
    uniform bool scatter;
    uniform float density;
    uniform vec3 frame;
    out float energy;
    out vec3 local, rotated, viewNormal;
    out float occlusion;

    float random(float n) {
      float x = fract(n * .1031);
      x *= x + 33.33;
      return fract(x * (x + x));
    }
    mat2 turn(float a) { return mat2(cos(a), sin(a), -sin(a), cos(a)); }
    vec3 rotate(vec3 p) {
      p.xz = turn(angles.x) * p.xz;
      p.yz = turn(angles.y) * p.yz;
      p.xy = turn(angles.z) * p.xy;
      return p;
    }
    void main() {
      local = samplePoint.xyz - .5;
      occlusion = samplePoint.w;
      viewNormal = rotate(normal);
      rotated = rotate(local);
      vec3 coord = rotated;
      energy = 0.;
      if (scatter) {
        float seed = float(gl_VertexID) + 1.;
        float phase = time * .49 + random(seed) * 6.2832;
        float spread = pow(.5-.5*cos(phase),2.) * (.15 + random(seed+95.7));
        vec3 dir = normalize(rotated + .095*viewNormal + .0001);
        coord.xy += dir.xy * spread * .32;
        coord.y += spread * (.03 + .07*sin(phase + 19.*rotated.x));
        energy = (.78-spread*.64) * smoothstep(.00,.07,spread) * smoothstep(-.24,.18,rotated.z);
        gl_PointSize = density * (1.15 + 2.5*pow(random(seed+45.3),3.));
      }
      vec2 xy = frame.xy + frame.z * coord.xy / (1. - .14 * rotated.z);
      gl_Position = vec4(2. * xy / resolution - 1., -rotated.z, 1.);
    }
  `;

  const anatomyFragment = `
    in vec3 local, rotated, viewNormal;
    in float energy;
    uniform vec3 frame;
    uniform bool scatter;
    in float occlusion;
    uniform int organ;
    out vec4 frag;

    // Screen-space derivatives keep the section lines legible under rotation.
    float section(float s) {
      float slope = max(fwidth(s), .001);
      return (1. - smoothstep(.0, .95 * slope, abs(fract(s) - .5))) * (1.-smoothstep(.25,.84,slope));
    }
    void main() {
      bool left = organ == 0;
      vec3 n = normalize(viewNormal);
      if(n.z < 0.) n = -n;
      float rim = pow(1. - n.z, 2.);
      float light = .48 + .5 * dot(n, normalize(vec3(-.52,.7,.56)));
      float ao = clamp((occlusion - .29) * 2.3, 0., 1.);
      float hue = smoothstep(-.48,.48, -rotated.y + .43 * rotated.x);
      vec3 cool = left ? vec3(.0,.75,.64) : vec3(.18,.50,.96);
      vec3 warm = left ? vec3(.13,.37,.84) : vec3(.65,.24,.86);
      vec3 ink = mix(cool, warm, hue);
      if (scatter) {
        float d = length(gl_PointCoord - .5);
        float a = energy * (.23 + .66 * smoothstep(88.,245.,frame.z)) * (1. - smoothstep(.08,.5,d));
        if (dark) ink = mix(ink, vec3(1.), .46);
        frag = vec4(ink * a, a);
        return;
      }
      float s = local.y + local.x * (left ? .09 : -.12) + .08 * local.z;
      float scan = .55 * sin(.47 * time + (left ? -.38 : 2.67));
      float dist = abs(s - scan);
      float line = section(clamp(frame.z * .20, 24., 54.) * s);
      float flare = exp(-dist * 19.);
      float sheet = exp(-dist * 205.);
      float wave = smoothstep(-.19,.21,s - scan);
      float fleck = section(71.*local.x + 49.*local.z) * section(74.*s);
      float strength = .19 + .60 * (1. - light) + .33 * ao + .52 * rim;
      if (dark) {
        ink = mix(ink, vec3(.63,.98,1.), .12 + light * .28);
        strength = .18 + .67 * light - .30 * ao + .78 * rim;
      }
      strength = strength * (.78 - .52 * wave) + line * (.07 + .24 * wave) + fleck * (.10+.60*wave);
      strength += flare * .12 + sheet * .28;
      ink = mix(ink, dark ? vec3(.89,1.,1.) : cool, .25 * flare + .71 * sheet);
      if (organ == 2) {
        ink = mix(ink,dark ? vec3(.98,.94,1.) : vec3(.18,.24,.64), .53);
        strength = .10 + rim * .14 + .13 * wave + .1 * flare;
      }
      float alpha = clamp(strength, .055, .95);
      frag = vec4(ink * alpha, alpha);
    }
  `;

  // Two continuous, undulating grids of luminous samples. The central opening
  // scales with the headline, independently of the width of the browser.
  const tideVertex = `
    uniform vec3 grid;
    uniform float upper, edge;
    out vec4 tint;
    void main() {
      float i = float(gl_VertexID);
      float z = floor(i / grid.x) / (grid.y - 1.);
      float u = mod(i,grid.x) / grid.x;
      float a = time * .27;
      float x = fract(u + .013 * time + .027 * sin(a + 4. * z));
      float dx = abs(x - .5) * 2.;
      float k = smoothstep(.24,.89,dx);
      float depth = z - .5;
      float w = sin(12. * x + 3.2 * z - a) + .42 * cos(21. * x - 3.8 * z + a);
      float y = .91 - .28*k + (.12 + .32*k)*depth + (.028+.10*k)*w;
      if(upper>.5) {
        float height = (.5 + .46*sin(x * 14. + depth * 5. + a));
        y = (.014 + .072 * height + depth * .096) * edge + k * (.32 + .15 * w + .32 * depth);
      }
      vec3 start = dark ? vec3(.20,.9,.81) : vec3(.0,.67,.64);
      vec3 end = dark ? vec3(.78,.56,1.) : vec3(.56,.32,.9);
      vec3 mid = dark ? vec3(.27,.62,1.) : vec3(.23,.48,.89);
      vec3 hue = mix(mix(start,mid,smoothstep(.05,.58,x)), end, smoothstep(.45,.95,x));
      float power = .24 + .25 * k + .12 * sin(9. * z + 7. * x + a);
      power *= smoothstep(.0,.35,z) * (1. - smoothstep(.7,1.,z));
      float flash = pow(max(0.,cos(24. * x + 6.*depth - time * 1.2)),18.);
      power *= upper>.5 ? 1. : smoothstep(.24,.76,dx);
      tint = vec4(hue, power * (.9 + .68*flash));
      gl_Position = vec4(x*2.-1.,1.-2.*y,0.,1.);
      gl_PointSize = max(1.,grid.z * (1.55 + 1.24*z + flash*1.1));
    }
  `;

  const tideFragment = `
    in vec4 tint;
    out vec4 frag;
    void main() {
      float alpha = tint.a * (1. - smoothstep(.20,.5,length(gl_PointCoord - .5)));
      frag = vec4(tint.rgb * alpha,alpha);
    }
  `;
  function program(vertex, fragment) {
    const shaderProgram = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, '#version 300 es\nprecision highp float;\nuniform float time;uniform vec2 resolution;uniform bool dark;\n' + source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
      gl.attachShader(shaderProgram, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(shaderProgram);
    if (!gl.getProgramParameter(shaderProgram, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(shaderProgram));
    const locations = {};
    for (let i = 0; i < gl.getProgramParameter(shaderProgram, gl.ACTIVE_UNIFORMS); i++) {
      const { name } = gl.getActiveUniform(shaderProgram, i);
      locations[name] = gl.getUniformLocation(shaderProgram, name);
    }
    return { shaderProgram, ...locations };
  }

  // Generate smooth, area-weighted surface normals once when uploading a mesh.
  function upload(bytes) {
    const count = new DataView(bytes.buffer).getUint32(0,true);
    const p = bytes.subarray(4, 4 + count * 4);
    const triangles = new Uint16Array(bytes.buffer, 4 + count * 4);
    const normals = new Float32Array(count * 3);
    for (let f = 0; f < triangles.length; f += 3) {
      const i = 4 * triangles[f], j = 4 * triangles[f+1], k = 4 * triangles[f+2];
      const ax = p[j]-p[i], ay = p[j+1]-p[i+1], az = p[j+2]-p[i+2];
      const bx = p[k]-p[i], by = p[k+1]-p[i+1], bz = p[k+2]-p[i+2];
      for (let v = f; v < f+3; v++) {
        const n = 3 * triangles[v];
        normals[n] += ay*bz - az*by;
        normals[n+1] += az*bx - ax*bz;
        normals[n+2] += ax*by - ay*bx;
      }
    }
    for(let i = 0; i < normals.length; i += 3) {
      const length = Math.hypot(normals[i], normals[i+1], normals[i+2]) || 1;
      for (let j = i; j < i+3; j++) normals[j] /= length;
    }
    function buffer(target, values) {
      gl.bindBuffer(target, gl.createBuffer());
      gl.bufferData(target, values, gl.STATIC_DRAW);
    }
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    buffer(gl.ARRAY_BUFFER, p);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.UNSIGNED_BYTE, true, 0, 0);
    buffer(gl.ARRAY_BUFFER, normals);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);
    buffer(gl.ELEMENT_ARRAY_BUFFER, triangles);
    return { vao, size:triangles.length, count };
  }

  let surface, tide, geometry;
  function setup() {
    surface = program(anatomyVertex, anatomyFragment);
    tide = program(tideVertex, tideFragment);
    geometry = window.SPIRA_GEOMETRY.map(upload);
    gl.bindVertexArray(null);
  }

  let width, height, dpr, elapsed = 0, lastTime = 0, raf = 0, inView = true;
  let pointerX = 0, pointerY = 0, aimX = 0, aimY = 0;
  function draw() {
    const dark = document.documentElement.dataset.theme === 'dark';
    const t = elapsed / 1000;
    const mobile = width <= 740;
    const span = Math.min(width, 1760);
    const diameter = mobile ? Math.min(width * .233, 88) : Math.min(width * .196, 308);
    // Leave room for the fixed section navigator on wide screens.
    const lungScale = width > 1280 && width < 1560 ? .86 : .93;
    const x = mobile ? Math.min(width * .148, 110) : .128 * span;
    const y = mobile ? 55 : Math.min(height * .405, span * .17);
    const offset = (width - span) / 2 + x;

    function activate(prog) {
      gl.useProgram(prog.shaderProgram);
      gl.uniform1f(prog.time, t);
      gl.uniform1i(prog.dark, dark);
      gl.uniform2f(prog.resolution, width, height);
    }

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    activate(surface);
    gl.uniform1f(surface.density, dpr * (mobile ? .65 : 1.));
    geometry.forEach(({ vao, size, count }, organ) => {
      const left = organ === 0;
      if (organ === 2) {
        gl.clear(gl.DEPTH_BUFFER_BIT);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      }
      const yaw = left ? .36 + .36*Math.sin(t*.36) : -.21 + .32*Math.sin(t*.36 + .64);
      const tilt = left ? -.26 + .06*Math.cos(t*.38) : .04 + .065*Math.cos(t*.37);
      const roll = left ? -.04 + .065*Math.sin(t*.32) : .04 - .035*Math.sin(t*.47);
      gl.uniform3f(surface.angles, yaw + .12*pointerX, tilt + .065*pointerY, roll);
      gl.uniform3f(surface.frame, left ? offset : width - offset, height - y, diameter * (left ? 1.04 : lungScale));
      gl.uniform1i(surface.organ, organ);
      gl.bindVertexArray(vao);
      gl.uniform1i(surface.scatter,0);
      gl.drawElements(gl.TRIANGLES, size, gl.UNSIGNED_SHORT, 0);
      if (organ !== 2) {
        gl.disable(gl.DEPTH_TEST);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.uniform1i(surface.scatter,1);
        gl.drawArrays(gl.POINTS,0,count);
        gl.disable(gl.BLEND);
        gl.enable(gl.DEPTH_TEST);
      }
    });
    gl.bindVertexArray(null);
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE_MINUS_DST_ALPHA, gl.ONE);
    activate(tide);
    const columns = Math.round(width / (mobile ? 5.7 : 7));
    gl.uniform1f(tide.edge,mobile ? .65 : 1.);
    for (const upper of [0,1]) {
      const rows = (mobile ? 20 : 36) - upper*5;
      gl.uniform3f(tide.grid, columns, rows, dpr * (mobile ? .65 : 1.));
      gl.uniform1f(tide.upper,upper);
      gl.drawArrays(gl.POINTS,0,columns*rows);
    }
  }

  let paused = reduced.matches;
  function step(now) {
    raf = 0;
    if (!inView || paused || document.hidden || gl.isContextLost() || !geometry) return;
    if (now - lastTime >= 1000/32) {
      elapsed += Math.min(now - lastTime, 65);
      lastTime = now;
      pointerX += (aimX-pointerX) * .07;
      pointerY += (aimY-pointerY) * .07;
      draw();
    }
    raf = requestAnimationFrame(step);
  }
  function refresh() {
    cancelAnimationFrame(raf);
    lastTime = performance.now();
    if (geometry && !gl.isContextLost() && inView && !document.hidden) {
      draw();
      if (!paused) raf = requestAnimationFrame(step);
    }
  }
  function resize(force = false) {
    const w = hero.clientWidth, h = hero.clientHeight;
    if (!w || !h) return;
    const scale = Math.min(devicePixelRatio || 1, 2, 2600 / w);
    if (!force && width === w && height === h && dpr === scale) return;
    width = w;
    height = h;
    dpr = scale;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    refresh();
  }
  function pause(value) {
    const changed = paused !== value;
    paused = value;
    toggle.setAttribute('aria-label',paused ? 'Play background animation' : 'Pause background animation');
    toggle.title = toggle.getAttribute('aria-label');
    toggle.classList.toggle('paused', paused);
    if (changed) refresh();
  }

  function initialize() {
    try {
      setup();
      resize(true);
    } catch (error) {
      console.warn('Keeping static header artwork.', error);
      return false;
    }
    canvas.hidden = toggle.hidden = false;
    return true;
  }

  if (!initialize()) return;
  toggle.addEventListener('click', () => pause(!paused));
  pause(paused);
  reduced.addEventListener('change', () => pause(reduced.matches));
  new ResizeObserver(() => resize()).observe(hero);
  new IntersectionObserver(([entry]) => {
    if (inView === entry.isIntersecting) return;
    inView = entry.isIntersecting;
    refresh();
  }).observe(hero);
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  document.addEventListener('visibilitychange', refresh);
  hero.addEventListener('pointermove', event => {
    if (paused || event.pointerType !== 'mouse') return;
    aimX = (event.clientX / width - .5)*2;
    aimY = ((event.clientY - hero.getBoundingClientRect().top) / height - .5)*2;
  });
  hero.addEventListener('pointerleave', () => { aimX = aimY = 0; });
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    cancelAnimationFrame(raf);
    geometry = null;
    canvas.hidden = toggle.hidden = true;
  });
  canvas.addEventListener('webglcontextrestored', initialize);
})();
