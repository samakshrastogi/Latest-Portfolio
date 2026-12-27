import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import type { SeasonalThemeConfig } from "../lib/seasonalTheme";

interface SeasonalOverlayProps {
    theme: SeasonalThemeConfig | null;
}

type Particle = {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    alpha: number;
    depth: number; // 0 = far, 1 = mid, 2 = near
    color: string;
    phase: number;
    rot: number;
    vRot: number;
    life: number;
    maxLife: number;
    kind?: "flake" | "orb" | "streak" | "ripple" | "spark" | "puff" | "confetti" | "petal" | "star" | "mote";
};

function drawSnowflake(ctx: CanvasRenderingContext2D, r: number) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r;
        ctx.moveTo(0, 0);
        ctx.lineTo(x, y);
        // Tiny side branches for realism
        const bx = Math.cos(a) * r * 0.58;
        const by = Math.sin(a) * r * 0.58;
        const bLen = r * 0.3;
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(a + 0.65) * bLen, by + Math.sin(a + 0.65) * bLen);
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(a - 0.65) * bLen, by + Math.sin(a - 0.65) * bLen);
    }
    ctx.stroke();
}

function drawFourPointStar(ctx: CanvasRenderingContext2D, r: number) {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? r : r * 0.24;
        const a = (i * Math.PI) / 4;
        const x = Math.cos(a) * rad;
        const y = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
}

export default function SeasonalOverlay({ theme }: SeasonalOverlayProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [dismissedId, setDismissedId] = useState<string | null>(null);
    const mouseRef = useRef<{ x: number; y: number; active: boolean }>({ x: -999, y: -999, active: false });

    useEffect(() => {
        const onMove = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
        };
        const onLeave = () => {
            mouseRef.current.active = false;
        };
        window.addEventListener("mousemove", onMove, { passive: true });
        document.addEventListener("mouseleave", onLeave);
        return () => {
            window.removeEventListener("mousemove", onMove);
            document.removeEventListener("mouseleave", onLeave);
        };
    }, []);

    useEffect(() => {
        if (!theme) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reducedMotion) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();

        const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
        const particles: Particle[] = [];
        const ripples: Particle[] = [];
        const sparks: Particle[] = [];

        const initParticles = () => {
            particles.length = 0;
            ripples.length = 0;
            sparks.length = 0;

            if (theme.effect === "snow") {
                const count = Math.min(60, Math.max(36, Math.floor(width / 24)));
                for (let i = 0; i < count; i++) {
                    const depth = Math.random() < 0.35 ? 0 : Math.random() < 0.75 ? 1 : 2;
                    particles.push({
                        x: Math.random() * width,
                        y: Math.random() * height,
                        vx: (Math.random() - 0.5) * 0.4,
                        vy: depth === 0 ? 0.4 + Math.random() * 0.35 : depth === 1 ? 0.8 + Math.random() * 0.5 : 1.25 + Math.random() * 0.75,
                        size: depth === 0 ? 3 + Math.random() * 1.5 : depth === 1 ? 6 + Math.random() * 2.5 : 9.5 + Math.random() * 3.5,
                        alpha: depth === 0 ? 0.48 : depth === 1 ? 0.75 : 0.92,
                        depth,
                        color: depth === 2 ? "#0284c7" : "#38bdf8",
                        phase: Math.random() * Math.PI * 2,
                        rot: Math.random() * Math.PI * 2,
                        vRot: (Math.random() - 0.5) * 0.015,
                        life: 0,
                        maxLife: 1,
                        kind: depth === 0 ? "orb" : "flake",
                    });
                }
            } else if (theme.effect === "rain") {
                const count = Math.min(68, Math.max(38, Math.floor(width / 22)));
                for (let i = 0; i < count; i++) {
                    const depth = Math.random() < 0.55 ? 0 : 1;
                    particles.push({
                        x: Math.random() * (width + 180) - 90,
                        y: Math.random() * height,
                        vx: depth === 0 ? -1.4 : -2.2,
                        vy: depth === 0 ? 8 + Math.random() * 3 : 12 + Math.random() * 5,
                        size: depth === 0 ? 18 + Math.random() * 10 : 28 + Math.random() * 14,
                        alpha: depth === 0 ? 0.42 : 0.68,
                        depth,
                        color: pick(theme.particleColors),
                        phase: 0,
                        rot: 0,
                        vRot: 0,
                        life: 0,
                        maxLife: 1,
                        kind: "streak",
                    });
                }
            } else if (theme.effect === "embers") {
                const count = 40;
                for (let i = 0; i < count; i++) {
                    particles.push({
                        x: Math.random() * width,
                        y: Math.random() * height,
                        vx: (Math.random() - 0.5) * 0.6,
                        vy: -(0.6 + Math.random() * 1.4),
                        size: 1.8 + Math.random() * 3.2,
                        alpha: 0.45 + Math.random() * 0.5,
                        depth: Math.random() < 0.5 ? 0 : 1,
                        color: pick(theme.particleColors),
                        phase: Math.random() * Math.PI * 2,
                        rot: 0,
                        vRot: 0,
                        life: Math.random() * 200,
                        maxLife: 180 + Math.random() * 160,
                        kind: "spark",
                    });
                }
            } else if (theme.effect === "colors") {
                // Holi: soft feathered powder-puff gulal clouds
                const count = 16;
                for (let i = 0; i < count; i++) {
                    particles.push({
                        x: Math.random() * width,
                        y: Math.random() * height,
                        vx: (Math.random() - 0.5) * 0.35,
                        vy: -0.15 + Math.random() * 0.35,
                        size: 36 + Math.random() * 58,
                        alpha: 0.14 + Math.random() * 0.12,
                        depth: 0,
                        color: pick(theme.particleColors),
                        phase: Math.random() * Math.PI * 2,
                        rot: 0,
                        vRot: 0,
                        life: Math.random() * 300,
                        maxLife: 320 + Math.random() * 220,
                        kind: "puff",
                    });
                }
            } else if (theme.effect === "diya") {
                // Diwali: warm floating diya/lantern bokeh + periodic micro fireworks
                for (let i = 0; i < 24; i++) {
                    particles.push({
                        x: Math.random() * width,
                        y: Math.random() * height,
                        vx: (Math.random() - 0.5) * 0.25,
                        vy: -(0.18 + Math.random() * 0.35),
                        size: 8 + Math.random() * 22,
                        alpha: 0.14 + Math.random() * 0.22,
                        depth: 0,
                        color: pick(theme.particleColors),
                        phase: Math.random() * Math.PI * 2,
                        rot: 0,
                        vRot: 0,
                        life: Math.random() * 100,
                        maxLife: 240,
                        kind: "orb",
                    });
                }
            } else if (theme.effect === "confetti") {
                const count = 42;
                for (let i = 0; i < count; i++) {
                    const depth = Math.random() < 0.45 ? 0 : 1;
                    particles.push({
                        x: Math.random() * width,
                        y: Math.random() * height,
                        vx: (Math.random() - 0.5) * 0.8,
                        vy: 0.9 + Math.random() * 1.4,
                        size: depth === 0 ? 6 + Math.random() * 3 : 9 + Math.random() * 4,
                        alpha: depth === 0 ? 0.55 : 0.85,
                        depth,
                        color: pick(theme.particleColors),
                        phase: Math.random() * Math.PI * 2,
                        rot: Math.random() * Math.PI * 2,
                        vRot: (Math.random() - 0.5) * 0.09,
                        life: 0,
                        maxLife: 1,
                        kind: "confetti",
                    });
                }
            } else if (theme.effect === "ribbon") {
                // Republic / Independence Day: gentle floating saffron/white/green petals
                for (let i = 0; i < 24; i++) {
                    particles.push({
                        x: Math.random() * width,
                        y: Math.random() * height,
                        vx: (Math.random() - 0.5) * 0.45,
                        vy: 0.45 + Math.random() * 0.65,
                        size: 5 + Math.random() * 4,
                        alpha: 0.52,
                        depth: 1,
                        color: pick(theme.particleColors),
                        phase: Math.random() * Math.PI * 2,
                        rot: Math.random() * Math.PI * 2,
                        vRot: (Math.random() - 0.5) * 0.03,
                        life: 0,
                        maxLife: 1,
                        kind: "petal",
                    });
                }
            } else if (theme.effect === "sun") {
                // Summer: warm sunlit floating dust motes
                for (let i = 0; i < 26; i++) {
                    particles.push({
                        x: Math.random() * width,
                        y: Math.random() * height,
                        vx: (Math.random() - 0.5) * 0.25,
                        vy: -(0.12 + Math.random() * 0.22),
                        size: 2 + Math.random() * 3.5,
                        alpha: 0.35 + Math.random() * 0.35,
                        depth: 0,
                        color: pick(theme.particleColors),
                        phase: Math.random() * Math.PI * 2,
                        rot: 0,
                        vRot: 0,
                        life: 0,
                        maxLife: 1,
                        kind: "mote",
                    });
                }
            } else {
                // Winter: crystalline frost sparkles
                for (let i = 0; i < 26; i++) {
                    particles.push({
                        x: Math.random() * width,
                        y: Math.random() * height,
                        vx: (Math.random() - 0.5) * 0.15,
                        vy: 0.15 + Math.random() * 0.25,
                        size: 5 + Math.random() * 7,
                        alpha: 0.4 + Math.random() * 0.4,
                        depth: 0,
                        color: pick(theme.particleColors),
                        phase: Math.random() * Math.PI * 2,
                        rot: Math.random() * Math.PI,
                        vRot: (Math.random() - 0.5) * 0.008,
                        life: 0,
                        maxLife: 1,
                        kind: "star",
                    });
                }
            }
        };

        initParticles();

        let fireworkTimer = 0;
        const spawnFirework = () => {
            const side = Math.random() < 0.5 ? 0.12 + Math.random() * 0.18 : 0.72 + Math.random() * 0.18;
            const cx = width * side;
            const cy = height * (0.14 + Math.random() * 0.2);
            const burstColor = pick(["#fbbf24", "#fb923c", "#fde047", "#c084fc", "#38bdf8"]);
            const count = 20;
            for (let i = 0; i < count; i++) {
                const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.18;
                const speed = 1.2 + Math.random() * 2.1;
                sparks.push({
                    x: cx,
                    y: cy,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    size: 2 + Math.random() * 1.8,
                    alpha: 0.9,
                    depth: 1,
                    color: burstColor,
                    phase: 0,
                    rot: 0,
                    vRot: 0,
                    life: 0,
                    maxLife: 55 + Math.random() * 28,
                    kind: "spark",
                });
            }
        };

        let rafId = 0;
        let lastTime = performance.now();
        let paused = false;

        const onVisibility = () => {
            paused = document.hidden;
            if (!paused) {
                lastTime = performance.now();
                rafId = requestAnimationFrame(render);
            }
        };

        const render = (now: number) => {
            if (paused) return;
            const dt = Math.min(2, (now - lastTime) / 16.67);
            lastTime = now;

            ctx.clearRect(0, 0, width, height);

            // Summer: soft diagonal sunlit god-rays
            if (theme.effect === "sun") {
                ctx.save();
                ctx.translate(width * 0.88, -80);
                ctx.rotate(-0.42);
                const pulse = 0.08 + Math.sin(now * 0.0007) * 0.025;
                for (let i = 0; i < 3; i++) {
                    const grad = ctx.createLinearGradient(0, 0, 0, height * 1.15);
                    grad.addColorStop(0, `rgba(251, 191, 36, ${pulse})`);
                    grad.addColorStop(1, "rgba(251, 191, 36, 0)");
                    ctx.fillStyle = grad;
                    ctx.fillRect(-140 + i * 165, 0, 95, height * 1.15);
                }
                ctx.restore();
            }

            // Lohri / Chhath: soft warm glowing horizon band at bottom
            if (theme.effect === "embers") {
                const hGrad = ctx.createLinearGradient(0, height * 0.72, 0, height);
                hGrad.addColorStop(0, "rgba(249, 115, 22, 0)");
                hGrad.addColorStop(1, "rgba(234, 88, 12, 0.16)");
                ctx.fillStyle = hGrad;
                ctx.fillRect(0, height * 0.72, width, height * 0.28);
            }

            // Periodic micro firework bursts for Diwali & New Year
            if (theme.effect === "diya" || theme.effect === "confetti") {
                fireworkTimer += dt;
                if (fireworkTimer > 165) {
                    fireworkTimer = 0;
                    spawnFirework();
                }
            }

            // Draw main particles
            const mx = mouseRef.current.x;
            const my = mouseRef.current.y;
            const mActive = mouseRef.current.active;

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.phase += 0.02 * dt;
                p.rot += p.vRot * dt;

                // Interactive cursor swirl/repel force for living atmosphere
                if (mActive && p.kind !== "streak") {
                    const dx = p.x - mx;
                    const dy = p.y - my;
                    const distSq = dx * dx + dy * dy;
                    if (distSq < 19600 && distSq > 4) {
                        const dist = Math.sqrt(distSq);
                        const force = (140 - dist) / 140;
                        p.x += (dx / dist) * force * 2.2 * dt;
                        p.y += (dy / dist) * force * 2.2 * dt;
                    }
                }

                if (p.kind === "flake" || p.kind === "orb" && theme.effect === "snow") {
                    p.x += (p.vx + Math.sin(p.phase) * (0.28 + p.depth * 0.22)) * dt;
                    p.y += p.vy * dt;
                    if (p.y > height + 20) { p.y = -20; p.x = Math.random() * width; }
                    if (p.x > width + 20) p.x = -20;
                    if (p.x < -20) p.x = width + 20;

                    ctx.save();
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.rot);
                    if (p.kind === "flake") {
                        ctx.strokeStyle = `rgba(2, 132, 199, ${p.alpha * 0.78})`;
                        ctx.lineWidth = p.depth === 2 ? 2.1 : 1.5;
                        drawSnowflake(ctx, p.size);
                        ctx.strokeStyle = `rgba(255, 255, 255, ${p.alpha * 0.9})`;
                        ctx.lineWidth = p.depth === 2 ? 0.9 : 0.65;
                        drawSnowflake(ctx, p.size);
                    } else {
                        ctx.fillStyle = `rgba(56, 189, 248, ${p.alpha * 0.7})`;
                        ctx.beginPath();
                        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
                        ctx.fill();
                    }
                    ctx.restore();
                } else if (p.kind === "streak") {
                    p.x += p.vx * dt;
                    p.y += p.vy * dt;
                    if (p.y > height) {
                        if (Math.random() < 0.28 && ripples.length < 18) {
                            ripples.push({
                                x: p.x,
                                y: height - 8 - Math.random() * 26,
                                vx: 0, vy: 0, size: 3, alpha: 0.45,
                                depth: 0, color: p.color, phase: 0, rot: 0, vRot: 0,
                                life: 0, maxLife: 32, kind: "ripple",
                            });
                        }
                        p.y = -30 - Math.random() * 60;
                        p.x = Math.random() * (width + 180) - 40;
                    }
                    const grad = ctx.createLinearGradient(p.x, p.y, p.x - p.vx * 2.2, p.y - p.size);
                    grad.addColorStop(0, p.color);
                    grad.addColorStop(1, "rgba(56, 189, 248, 0)");
                    ctx.save();
                    ctx.globalAlpha = p.alpha;
                    ctx.strokeStyle = grad;
                    ctx.lineWidth = p.depth === 1 ? 1.5 : 1;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p.x - p.vx * 2.2, p.y - p.size);
                    ctx.stroke();
                    ctx.restore();
                } else if (p.kind === "spark") {
                    p.life += dt;
                    p.x += (p.vx + Math.sin(p.phase * 1.4) * 0.45) * dt;
                    p.y += p.vy * dt;
                    const lifeRatio = 1 - p.life / p.maxLife;
                    if (p.life >= p.maxLife || p.y < -20) {
                        p.life = 0;
                        p.x = Math.random() * width;
                        p.y = height + Math.random() * 30;
                    }
                    const r = Math.max(0.8, p.size * (0.4 + lifeRatio * 0.8));
                    ctx.save();
                    ctx.globalAlpha = Math.max(0, p.alpha * lifeRatio * (0.75 + Math.sin(p.phase * 4) * 0.25));
                    const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3.2);
                    g.addColorStop(0, "#fef08a");
                    g.addColorStop(0.45, p.color);
                    g.addColorStop(1, "rgba(234, 88, 12, 0)");
                    ctx.fillStyle = g;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, r * 3.2, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                } else if (p.kind === "puff") {
                    p.life += dt;
                    p.x += (p.vx + Math.sin(p.phase * 0.5) * 0.2) * dt;
                    p.y += p.vy * dt;
                    if (p.life >= p.maxLife) {
                        p.life = 0;
                        p.x = Math.random() * width;
                        p.y = Math.random() * height;
                        p.color = pick(theme.particleColors);
                    }
                    const progress = p.life / p.maxLife;
                    const fade = Math.sin(progress * Math.PI);
                    const rad = p.size * (0.8 + progress * 0.65);
                    ctx.save();
                    ctx.globalAlpha = p.alpha * fade;
                    const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad);
                    g.addColorStop(0, p.color);
                    g.addColorStop(1, "rgba(255,255,255,0)");
                    ctx.fillStyle = g;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                } else if (p.kind === "orb" && theme.effect === "diya") {
                    p.x += (p.vx + Math.sin(p.phase * 0.7) * 0.18) * dt;
                    p.y += p.vy * dt;
                    if (p.y < -40) { p.y = height + 40; p.x = Math.random() * width; }
                    ctx.save();
                    ctx.globalAlpha = p.alpha * (0.7 + Math.sin(p.phase * 1.8) * 0.3);
                    const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
                    g.addColorStop(0, "#fef3c7");
                    g.addColorStop(0.5, p.color);
                    g.addColorStop(1, "rgba(245, 158, 11, 0)");
                    ctx.fillStyle = g;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                } else if (p.kind === "confetti") {
                    p.x += (p.vx + Math.sin(p.phase) * 0.6) * dt;
                    p.y += p.vy * dt;
                    if (p.y > height + 20) { p.y = -20; p.x = Math.random() * width; }
                    ctx.save();
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.rot);
                    // 3D tumble illusion using scaleX cosine
                    const flip = Math.cos(p.phase * 2.5);
                    ctx.scale(Math.abs(flip) < 0.15 ? 0.15 : flip, 1);
                    ctx.globalAlpha = p.alpha;
                    ctx.fillStyle = p.color;
                    ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.48);
                    ctx.restore();
                } else if (p.kind === "petal") {
                    p.x += (p.vx + Math.sin(p.phase) * 0.5) * dt;
                    p.y += p.vy * dt;
                    if (p.y > height + 20) { p.y = -20; p.x = Math.random() * width; }
                    ctx.save();
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.rot);
                    ctx.globalAlpha = p.alpha;
                    ctx.fillStyle = p.color;
                    ctx.beginPath();
                    ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                } else if (p.kind === "mote") {
                    p.x += (p.vx + Math.sin(p.phase * 0.6) * 0.2) * dt;
                    p.y += p.vy * dt;
                    if (p.y < -10) { p.y = height + 10; p.x = Math.random() * width; }
                    ctx.save();
                    ctx.globalAlpha = p.alpha * (0.55 + Math.sin(p.phase * 2) * 0.45);
                    ctx.fillStyle = p.color;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                } else if (p.kind === "star") {
                    p.x += p.vx * dt;
                    p.y += p.vy * dt;
                    if (p.y > height + 20) { p.y = -20; p.x = Math.random() * width; }
                    const twinkle = 0.25 + Math.abs(Math.sin(p.phase * 1.4)) * 0.75;
                    ctx.save();
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.rot);
                    ctx.globalAlpha = p.alpha * twinkle;
                    ctx.fillStyle = "#0284c7";
                    drawFourPointStar(ctx, p.size * 1.15);
                    ctx.fillStyle = "#38bdf8";
                    drawFourPointStar(ctx, p.size * 0.65);
                    ctx.restore();
                }
            }

            // Rain bottom ripple rings
            for (let i = ripples.length - 1; i >= 0; i--) {
                const r = ripples[i];
                r.life += dt;
                if (r.life >= r.maxLife) {
                    ripples.splice(i, 1);
                    continue;
                }
                const prog = r.life / r.maxLife;
                ctx.save();
                ctx.globalAlpha = r.alpha * (1 - prog);
                ctx.strokeStyle = r.color;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.ellipse(r.x, r.y, 4 + prog * 18, 1.5 + prog * 5, 0, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
            }

            // Firework burst sparks (Diwali / New Year)
            for (let i = sparks.length - 1; i >= 0; i--) {
                const s = sparks[i];
                s.life += dt;
                if (s.life >= s.maxLife) {
                    sparks.splice(i, 1);
                    continue;
                }
                s.vx *= 0.975;
                s.vy = s.vy * 0.975 + 0.032 * dt;
                s.x += s.vx * dt;
                s.y += s.vy * dt;
                const lifeRatio = 1 - s.life / s.maxLife;
                ctx.save();
                ctx.globalAlpha = s.alpha * lifeRatio;
                const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.size * 3.5);
                g.addColorStop(0, "#ffffff");
                g.addColorStop(0.35, s.color);
                g.addColorStop(1, "rgba(0,0,0,0)");
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.size * 3.5, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }

            rafId = requestAnimationFrame(render);
        };

        window.addEventListener("resize", resize);
        document.addEventListener("visibilitychange", onVisibility);
        rafId = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener("resize", resize);
            document.removeEventListener("visibilitychange", onVisibility);
        };
    }, [theme]);

    if (!theme) return null;

    const showFairyLights = theme.id === "diwali" || theme.id === "christmas" || theme.id === "new-year";
    const fairyColors =
        theme.id === "christmas"
            ? ["#e11d48", "#fbbf24", "#059669", "#f8fafc"]
            : theme.id === "new-year"
              ? ["#eab308", "#6366f1", "#06b6d4", "#f8fafc"]
              : ["#f59e0b", "#fde047", "#fb923c", "#f97316"];

    const showGreeting = dismissedId !== theme.id;

    return (
        <>
            {/* Ambient seasonal atmospheric wash (behind content) */}
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
                style={{ background: theme.bgTint }}
            />

            {/* Outer edge frost/mist vignette for Winter & Monsoon */}
            {(theme.id === "winter" || theme.id === "rainy" || theme.id === "christmas") && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none fixed inset-0 z-[34]"
                    style={{
                        boxShadow:
                            theme.id === "rainy"
                                ? "inset 0 0 90px rgba(71, 85, 105, 0.22)"
                                : "inset 0 0 85px rgba(56, 189, 248, 0.2)",
                    }}
                />
            )}

            {/* Subtle top festive silk ribbon */}
            {theme.ribbon && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[4.5px] shadow-xs"
                    style={{ background: theme.ribbon }}
                />
            )}

            {/* Delicate festive fairy-light string along top edge (Diwali / Christmas / New Year) */}
            {showFairyLights && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none fixed inset-x-0 top-0 z-[55] flex justify-around px-2 pt-[2px]"
                >
                    {Array.from({ length: 16 }, (_, i) => {
                        const color = fairyColors[i % fairyColors.length];
                        const drop = i % 2 === 0 ? 4 : 9;
                        return (
                            <span
                                key={i}
                                style={{
                                    marginTop: `${drop}px`,
                                    width: "7px",
                                    height: "7px",
                                    borderRadius: "9999px",
                                    backgroundColor: color,
                                    boxShadow: `0 0 10px ${color}, 0 0 18px ${color}`,
                                    animation: `seasonal-twinkle ${1.8 + (i % 4) * 0.45}s ease-in-out ${i * 0.14}s infinite`,
                                }}
                            />
                        );
                    })}
                </div>
            )}

            {/* Flickering corner glow for Diwali / Lohri / Chhath */}
            {(theme.id === "diwali" || theme.id === "lohri" || theme.id === "chhath") && (
                <>
                    <div
                        aria-hidden="true"
                        className="pointer-events-none fixed bottom-[-40px] left-[-40px] z-[34] h-40 w-40 rounded-full opacity-55 blur-2xl"
                        style={{
                            background: "radial-gradient(circle, #fbbf24 0%, #f97316 45%, transparent 75%)",
                            animation: "seasonal-twinkle 2.6s ease-in-out infinite",
                        }}
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none fixed bottom-[-40px] right-[-40px] z-[34] h-40 w-40 rounded-full opacity-55 blur-2xl"
                        style={{
                            background: "radial-gradient(circle, #fbbf24 0%, #ea580c 45%, transparent 75%)",
                            animation: "seasonal-twinkle 2.9s ease-in-out 0.6s infinite",
                        }}
                    />
                </>
            )}

            {/* Crisp foreground-ambient 60 FPS canvas (above card surfaces, below Navbar z-50) */}
            <canvas
                ref={canvasRef}
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-[35] h-full w-full"
            />

            {/* Subtle dismissible Festival/Season greeting pill */}
            {showGreeting && (
                <div className="fixed bottom-4 left-4 z-[45] flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/90 px-3.5 py-1.5 text-xs font-bold text-slate-800 shadow-md backdrop-blur-md">
                    <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: theme.accentColor }}
                    />
                    <span>{theme.label}</span>
                    <button
                        type="button"
                        onClick={() => setDismissedId(theme.id)}
                        aria-label="Dismiss theme badge"
                        className="ml-0.5 rounded-full p-0.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                        <X size={12} />
                    </button>
                </div>
            )}
        </>
    );
}
