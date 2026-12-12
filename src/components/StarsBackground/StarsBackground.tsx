import { useEffect, useRef } from "react";
import "./StarsBackground.css";

// Keep the original orbital behaviour, expressed relative to a 60 Hz frame.
type Star = { x: number; y: number; vx: number; vy: number; r: number; a: number };
type Point = { x: number; y: number };

const MIN_EFFECT_RADIUS = 40;
const SIZE_EFFECT_FACTOR = 30;
const ORBIT_TAN_GAIN = 6;
const RADIAL_DAMP_GAIN = 7;
const INWARD_PULL_GAIN = 2.2;
const MIN_SPEED = 0.02;
const MAX_SPEED = 1.2;
const SPEED_DAMP = 0.995;
const BASE_ORBIT_SPEED = 0.25;
const SIZE_ORBIT_SPEED_BOOST = 0.22;
const GLOW_PULSE_SPEED = 6;
const MAX_STARS = 400;
const MAX_CANVAS_PIXELS = 4_000_000;

function rand(min: number, max: number) {
    return Math.random() * (max - min) + min;
}

function makeStar(width: number, height: number): Star {
    return { x: rand(0, width), y: rand(0, height), vx: rand(-0.1, 0.1),
        vy: rand(-0.15, 0.08), r: rand(0.6, 2.5), a: rand(0.25, 0.9) };
}

// Draw the soft glow once, then reuse it rather than blurring every star every frame.
function makeGlow() {
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 64;
    const ctx = sprite.getContext("2d");
    if (ctx) {
        const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        gradient.addColorStop(0, "rgba(94, 234, 212, 0.7)");
        gradient.addColorStop(0.3, "rgba(94, 234, 212, 0.22)");
        gradient.addColorStop(1, "rgba(94, 234, 212, 0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 64, 64);
    }
    return sprite;
}

export default function StarsBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;

        const glowSprite = makeGlow();
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const coarsePointer = window.matchMedia("(pointer: coarse)");
        let width = 0;
        let height = 0;
        let stars: Star[] = [];
        let mouse: Point | null = null;
        let frame: number | null = null;
        let lastTime: number | null = null;
        let time = 0;

        const draw = (dt: number) => {
            const frameScale = dt * 60;
            const damping = Math.pow(SPEED_DAMP, frameScale);
            time += dt;
            ctx.clearRect(0, 0, width, height);
            for (const s of stars) {
                let glow = 0;
                if (mouse && dt > 0) {
                    const dx = mouse.x - s.x;
                    const dy = mouse.y - s.y;
                    const effectRadius = MIN_EFFECT_RADIUS + s.r * SIZE_EFFECT_FACTOR;
                    const distSquared = dx * dx + dy * dy;
                    if (distSquared < effectRadius * effectRadius) {
                        const dist = Math.max(Math.sqrt(distSquared), 0.0001);
                        const p = 1 - dist / effectRadius;
                        const nx = dx / dist;
                        const ny = dy / dist;
                        const tx = -ny;
                        const ty = nx;
                        const vr = s.vx * nx + s.vy * ny;
                        const vt = s.vx * tx + s.vy * ty;
                        const speedFactor = 1 / (1 + Math.hypot(s.vx, s.vy) * 1.5);
                        const targetVt = (BASE_ORBIT_SPEED + s.r * SIZE_ORBIT_SPEED_BOOST) * (0.35 + 0.65 * p);
                        const tangAccel = (targetVt - vt) * ORBIT_TAN_GAIN * p;
                        const radialAccel = (-vr * RADIAL_DAMP_GAIN + INWARD_PULL_GAIN) * p * speedFactor;
                        s.vx += (tx * tangAccel + nx * radialAccel) * dt;
                        s.vy += (ty * tangAccel + ny * radialAccel) * dt;
                        glow = p * (0.5 + 0.5 * Math.sin(time * GLOW_PULSE_SPEED + (s.x + s.y) * 0.01));
                    }
                }

                if (dt > 0) {
                    s.vx *= damping;
                    s.vy *= damping;
                    const speed = Math.hypot(s.vx, s.vy);
                    if (speed === 0) s.vx = MIN_SPEED;
                    else if (speed > MAX_SPEED || speed < MIN_SPEED) {
                        const scale = Math.min(MAX_SPEED, Math.max(MIN_SPEED, speed)) / speed;
                        s.vx *= scale;
                        s.vy *= scale;
                    }
                    s.x += s.vx * frameScale;
                    s.y += s.vy * frameScale;
                    if (s.x < -10) s.x = width + 10;
                    else if (s.x > width + 10) s.x = -10;
                    if (s.y < -10) s.y = height + 10;
                    else if (s.y > height + 10) s.y = -10;
                }

                const halo = s.r + 5 + glow * 23;
                ctx.globalAlpha = s.a * (0.24 + glow * 0.65);
                ctx.drawImage(glowSprite, s.x - halo, s.y - halo, halo * 2, halo * 2);
                ctx.globalAlpha = s.a;
                ctx.fillStyle = "#e1e1dd";
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
        };

        const resize = () => {
            const nextWidth = canvas.clientWidth;
            const nextHeight = canvas.clientHeight;
            if (!nextWidth || !nextHeight) return;
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5,
                Math.sqrt(MAX_CANVAS_PIXELS / (nextWidth * nextHeight)));
            const pixelWidth = Math.max(1, Math.floor(nextWidth * dpr));
            const pixelHeight = Math.max(1, Math.floor(nextHeight * dpr));
            if (nextWidth === width && nextHeight === height && canvas.width === pixelWidth && canvas.height === pixelHeight) return;
            for (const star of stars) {
                star.x *= nextWidth / width;
                star.y *= nextHeight / height;
            }
            width = nextWidth;
            height = nextHeight;
            canvas.width = pixelWidth;
            canvas.height = pixelHeight;
            ctx.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0);
            const count = Math.min(MAX_STARS, Math.floor(width * height / 9000));
            stars = stars.slice(0, count);
            while (stars.length < count) stars.push(makeStar(width, height));
            draw(0);
        };

        const stop = () => {
            if (frame !== null) cancelAnimationFrame(frame);
            frame = null;
            lastTime = null;
        };

        const tick = (now: number) => {
            frame = null;
            if (document.hidden || reducedMotion.matches) return;
            const interval = coarsePointer.matches ? 1000 / 30 : 1000 / 60;
            const elapsed = lastTime === null ? interval : now - lastTime;
            // Allow a little timer jitter on displays running at exactly 60 Hz.
            if (elapsed >= interval - 1) {
                lastTime = now;
                draw(Math.min(elapsed / 1000, 1 / 15));
            }
            frame = requestAnimationFrame(tick);
        };

        const syncAnimation = () => {
            stop();
            mouse = null;
            if (!document.hidden && !reducedMotion.matches) frame = requestAnimationFrame(tick);
            else if (!document.hidden) draw(0);
        };
        const handleMove = (event: PointerEvent) => {
            if (event.pointerType === "mouse" && !reducedMotion.matches) {
                mouse = { x: event.clientX, y: event.clientY };
            }
        };
        const clearMouse = () => { mouse = null; };

        resize();
        syncAnimation();
        const observer = new ResizeObserver(resize);
        observer.observe(canvas);
        window.addEventListener("resize", resize);
        window.addEventListener("pointermove", handleMove, { passive: true });
        document.documentElement.addEventListener("pointerleave", clearMouse);
        window.addEventListener("blur", clearMouse);
        document.addEventListener("visibilitychange", syncAnimation);
        reducedMotion.addEventListener("change", syncAnimation);
        return () => {
            stop();
            observer.disconnect();
            window.removeEventListener("resize", resize);
            window.removeEventListener("pointermove", handleMove);
            document.documentElement.removeEventListener("pointerleave", clearMouse);
            window.removeEventListener("blur", clearMouse);
            document.removeEventListener("visibilitychange", syncAnimation);
            reducedMotion.removeEventListener("change", syncAnimation);
        };
    }, []);

    return <canvas className="stars-canvas" ref={canvasRef} aria-hidden="true" />;
}
