"use client";

import { useEffect, useRef } from "react";

interface Spring2D {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface Spring1D {
  value: number;
  velocity: number;
}

function stepSpring2D(
  state: Spring2D,
  targetX: number,
  targetY: number,
  stiffness: number,
  damping: number,
  dt: number,
) {
  const ax = (targetX - state.x) * stiffness - state.vx * damping;
  const ay = (targetY - state.y) * stiffness - state.vy * damping;
  state.vx += ax * dt;
  state.vy += ay * dt;
  state.x += state.vx * dt;
  state.y += state.vy * dt;
}

function stepSpring1D(
  state: Spring1D,
  target: number,
  stiffness: number,
  damping: number,
  dt: number,
) {
  const accel = (target - state.value) * stiffness - state.velocity * damping;
  state.velocity += accel * dt;
  state.value += state.velocity * dt;
}

const VERTEX_SHADER_SOURCE = `
attribute vec2 a_position;
varying vec2 v_uv;

void main() {
  v_uv = vec2(a_position.x * 0.5 + 0.5, 0.5 - a_position.y * 0.5);
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER_SOURCE = `
precision highp float;

varying vec2 v_uv;

uniform float u_time;
uniform float u_aspect;
uniform vec2 u_mouse;
uniform vec2 u_mouseVel;
uniform float u_hoverEnergy;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise2D(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);

  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));

  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    value += amp * (noise2D(p) * 2.0 - 1.0);
    p = rot * p * 2.04 + vec2(1.7, 9.2);
    amp *= 0.5;
  }
  return value;
}

// Diagonal confluence line separating the upper white river and lower blue river
float getBorderY(float x) {
  float diag = 0.62 - 0.38 * smoothstep(0.0, 1.0, x);
  float bend = 0.07 * sin(x * 4.2 + 0.55) * (1.0 - 0.45 * x);
  return diag + bend;
}

void main() {
  vec2 uv = v_uv;
  float baseBorder = getBorderY(uv.x);
  float rawDist = uv.y - baseBorder;

  // Strictly isolate animation to the confluence border between white and blue
  float borderBand = exp(-(rawDist * rawDist) / (2.0 * 0.095 * 0.095));

  // Aspect-corrected coordinates for isotropic river eddies
  vec2 p = vec2(uv.x * u_aspect, uv.y);
  vec2 flow = normalize(vec2(1.0, -0.42));
  float t = u_time;

  // Ambient living turbulence along the border
  vec2 q = vec2(
    fbm(p * 2.6 - flow * t * 0.24),
    fbm(p * 2.6 + vec2(4.2, 1.9) - flow * t * 0.19)
  );
  float ambientCurl = fbm(p * 3.8 + 1.35 * q - flow * t * 0.32);

  // Extra localized turbulence when hovering/moving cursor in the border zone
  float mouseBorderDist = abs(u_mouse.y - getBorderY(u_mouse.x));
  float cursorNearBorder = 1.0 - smoothstep(0.06, 0.28, mouseBorderDist);

  vec2 toMouse = (uv - u_mouse) * vec2(u_aspect, 1.0);
  float mouseDist = length(toMouse);
  float mouseInfluence = exp(-(mouseDist * mouseDist) / (2.0 * 0.16 * 0.16))
    * cursorNearBorder
    * u_hoverEnergy;

  // Tangential swirl + velocity wake around the cursor in the border
  vec2 tangent = vec2(-toMouse.y, toMouse.x);
  vec2 cursorWarp = tangent * (1.65 * mouseInfluence) + u_mouseVel * (0.28 * mouseInfluence);
  float hoverCurl = fbm(p * 6.2 + cursorWarp * 2.8 + 1.7 * q - flow * t * 0.55);

  // Combine: zero away from border, living river mixing at border, extra eddies on hover
  float totalDisplacement = (ambientCurl * 0.068 + hoverCurl * 0.085 * mouseInfluence) * borderBand;
  float mixedDist = rawDist + totalDisplacement;

  // Keep the upper expanse crisp pure white for nav & headline contrast
  float topSafety = 1.0 - smoothstep(0.08, 0.28, uv.y);
  mixedDist = mix(mixedDist, -0.42, topSafety);

  // River palettes
  vec3 whiteRiver = vec3(1.0, 1.0, 1.0);
  vec3 foamCyan = vec3(0.847, 0.941, 1.0);     // #d8f0ff
  vec3 skyBlue = vec3(0.365, 0.729, 1.0);      // #5dbaff
  vec3 azureRiver = vec3(0.078, 0.518, 0.965); // #1484f6
  vec3 cobaltDeep = vec3(0.016, 0.278, 0.769); // #0447c4

  // Calm deep blue gradient in the lower river
  float depthFactor = smoothstep(0.02, 0.58, mixedDist) * 0.72 + uv.x * 0.18 + uv.y * 0.15;
  vec3 blueRiver = mix(azureRiver, cobaltDeep, clamp(depthFactor, 0.0, 1.0));

  // Turbulent cyan/sky mixing filaments inside the border zone
  float filament = smoothstep(-0.2, 0.65, ambientCurl * 0.75 + hoverCurl * 0.85 * mouseInfluence);
  vec3 confluenceColor = mix(skyBlue, foamCyan, filament * 0.88);
  confluenceColor = mix(confluenceColor, whiteRiver, smoothstep(0.3, 0.92, mouseInfluence) * 0.35);

  // Tight white-to-confluence edge so the upper area stays bright white
  float enterConfluence = smoothstep(-0.045, 0.015, mixedDist);
  float enterBlue = smoothstep(-0.005, 0.115, mixedDist);

  vec3 color = mix(whiteRiver, confluenceColor, enterConfluence);
  color = mix(color, blueRiver, enterBlue);

  // Subtle luminous sheen inside the turbulent border where the two rivers collide
  float sheen = exp(-(mixedDist * mixedDist) / (2.0 * 0.032 * 0.032)) * borderBand;
  color = mix(color, foamCyan, sheen * (0.18 + 0.30 * mouseInfluence));
  color = mix(color, whiteRiver, topSafety * 0.96);

  gl_FragColor = vec4(color, 1.0);
}
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function HeroBackdrop() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const host = root?.parentElement;
    if (!root || !canvas || !host) return;

    const heroEl: HTMLElement = host;
    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
    });
    if (!gl) return;

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
    if (!vert || !frag) {
      if (vert) gl.deleteShader(vert);
      if (frag) gl.deleteShader(frag);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      return;
    }
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTimeLoc = gl.getUniformLocation(program, "u_time");
    const uAspectLoc = gl.getUniformLocation(program, "u_aspect");
    const uMouseLoc = gl.getUniformLocation(program, "u_mouse");
    const uMouseVelLoc = gl.getUniformLocation(program, "u_mouseVel");
    const uHoverEnergyLoc = gl.getUniformLocation(program, "u_hoverEnergy");

    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointerMq = window.matchMedia("(hover: hover) and (pointer: fine)");

    let rafId = 0;
    let startTime = 0;
    let lastFrameTime = 0;
    let aspect = 1.75;
    let isIntersecting = true;
    let pointerInside = false;
    let targetMouseX = 0.5;
    let targetMouseY = 0.4;

    const mouseSpring: Spring2D = { x: 0.5, y: 0.4, vx: 0, vy: 0 };
    const hoverSpring: Spring1D = { value: 0, velocity: 0 };

    function resize() {
      if (!root || !canvas || !gl) return;
      const rect = root.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.round(rect.width * dpr));
      const height = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      aspect = rect.width / rect.height;
      gl.viewport(0, 0, width, height);

      if (reducedMotionMq.matches) {
        drawFrame(0);
      }
    }

    function drawFrame(elapsedSeconds: number) {
      if (!gl) return;
      gl.uniform1f(uTimeLoc, elapsedSeconds);
      gl.uniform1f(uAspectLoc, aspect);
      gl.uniform2f(uMouseLoc, mouseSpring.x, mouseSpring.y);
      gl.uniform2f(uMouseVelLoc, mouseSpring.vx, mouseSpring.vy);
      gl.uniform1f(uHoverEnergyLoc, Math.max(0, Math.min(1.5, hoverSpring.value)));
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    function tick(now: number) {
      if (reducedMotionMq.matches || document.hidden || !isIntersecting) {
        rafId = 0;
        lastFrameTime = 0;
        return;
      }

      if (!startTime) startTime = now;
      const dt = lastFrameTime ? Math.min((now - lastFrameTime) / 1000, 0.032) : 1 / 60;
      lastFrameTime = now;

      if (finePointerMq.matches) {
        stepSpring2D(mouseSpring, targetMouseX, targetMouseY, 64, 15, dt);
        const speed = Math.hypot(mouseSpring.vx, mouseSpring.vy);
        // Hovering near the border stirs extra turbulence; moving amplifies it further
        const targetEnergy = pointerInside ? Math.min(0.62 + speed * 0.48, 1.4) : 0;
        stepSpring1D(hoverSpring, targetEnergy, 28, 11, dt);
      } else {
        hoverSpring.value = 0;
        hoverSpring.velocity = 0;
      }

      drawFrame((now - startTime) / 1000);
      rafId = requestAnimationFrame(tick);
    }

    function startLoop() {
      if (reducedMotionMq.matches) {
        drawFrame(0);
        return;
      }
      if (!rafId && !document.hidden && isIntersecting) {
        lastFrameTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    }

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastFrameTime = 0;
    }

    function handlePointerMove(event: PointerEvent) {
      if (
        event.pointerType === "touch" ||
        reducedMotionMq.matches ||
        !finePointerMq.matches
      ) {
        return;
      }
      const rect = heroEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const nx = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));

      if (!pointerInside) {
        mouseSpring.x = nx;
        mouseSpring.y = ny;
        mouseSpring.vx = 0;
        mouseSpring.vy = 0;
      }
      targetMouseX = nx;
      targetMouseY = ny;
      pointerInside = true;
    }

    function handlePointerLeave() {
      pointerInside = false;
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    }

    function handlePreferenceChange() {
      if (reducedMotionMq.matches) {
        stopLoop();
        hoverSpring.value = 0;
        hoverSpring.velocity = 0;
        drawFrame(0);
      } else {
        startLoop();
      }
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(root);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isIntersecting = entries[0]?.isIntersecting ?? true;
        if (isIntersecting) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(heroEl);

    heroEl.addEventListener("pointermove", handlePointerMove, { passive: true });
    heroEl.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotionMq.addEventListener("change", handlePreferenceChange);
    finePointerMq.addEventListener("change", handlePreferenceChange);

    resize();
    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      heroEl.removeEventListener("pointermove", handlePointerMove);
      heroEl.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotionMq.removeEventListener("change", handlePreferenceChange);
      finePointerMq.removeEventListener("change", handlePreferenceChange);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0a63e4]"
    >
      {/* Static fallback gradient if WebGL is unavailable */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(155deg, #ffffff 0%, #ffffff 34%, #bce2ff 48%, #56b4ff 58%, #1484f6 74%, #0447c4 100%)",
        }}
      />

      <canvas
        ref={canvasRef}
        className="absolute inset-0 block h-full w-full"
      />

      {/* Subtle organic grain to prevent gradient banding */}
      <div className="hero-grain absolute inset-0 opacity-[0.02] mix-blend-overlay" />
    </div>
  );
}
