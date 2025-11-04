import { useEffect, useRef } from "react";
import "./CursorEffect.css";

function CursorEffect() {
    const canvasRef = useRef(null);
    const particlesRef = useRef([]);
    const mouseRef = useRef({ x: 0, y: 0 });
    const animationFrameRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");

        // Set canvas size
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);

        // Create particles
        const createParticle = (x, y, isMain = false) => {
            const colors = [
                { r: 127, g: 66, b: 167 }, // Purple (#7f42a7)
                { r: 102, g: 0, b: 197 },  // Deep purple (#6600c5)
                { r: 83, g: 0, b: 160 },   // Dark purple (#5300a0)
                { r: 173, g: 216, b: 230 }, // Light blue
                { r: 255, g: 255, b: 255 }, // White
            ];

            const color = isMain
                ? colors[1] // Use deep purple for main cursor
                : colors[Math.floor(Math.random() * colors.length)];

            return {
                x,
                y,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                radius: isMain
                    ? 6 + Math.random() * 4
                    : 2 + Math.random() * 3,
                color: color,
                opacity: isMain ? 0.8 : 0.3 + Math.random() * 0.4,
                life: 1.0,
                decay: isMain ? 0.015 : 0.008 + Math.random() * 0.015,
                isMain: isMain,
            };
        };

        // Mouse move handler
        let lastMouseTime = 0;
        const handleMouseMove = (e) => {
            const now = Date.now();
            mouseRef.current = { x: e.clientX, y: e.clientY };

            // Throttle particle creation for performance
            if (now - lastMouseTime > 16) { // ~60fps
                // Create main cursor particle
                particlesRef.current.push(createParticle(e.clientX, e.clientY, true));

                // Create trailing particles (in arc pattern)
                const particleCount = 2 + Math.floor(Math.random() * 2);
                for (let i = 0; i < particleCount; i++) {
                    const angle = (Math.PI / 4) * (Math.random() - 0.5); // Arc spread
                    const distance = 12 + Math.random() * 30;
                    const px = e.clientX + Math.cos(angle) * distance;
                    const py = e.clientY + Math.sin(angle) * distance;
                    particlesRef.current.push(createParticle(px, py, false));
                }

                lastMouseTime = now;
            }

            // Limit particle count
            if (particlesRef.current.length > 200) {
                particlesRef.current = particlesRef.current.slice(-150);
            }
        };

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Update and draw particles
            particlesRef.current = particlesRef.current.filter((particle) => {
                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;

                // Apply slight attraction to cursor for trailing effect
                if (!particle.isMain) {
                    const dx = mouseRef.current.x - particle.x;
                    const dy = mouseRef.current.y - particle.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance > 0 && distance < 80) {
                        particle.vx += dx * 0.0008;
                        particle.vy += dy * 0.0008;
                    }
                }

                // Add slight friction for smoother movement
                particle.vx *= 0.98;
                particle.vy *= 0.98;

                // Decay
                particle.life -= particle.decay;
                particle.opacity = particle.life;

                // Draw particle
                if (particle.opacity > 0) {
                    const gradientSize = particle.radius * 2;
                    const gradient = ctx.createRadialGradient(
                        particle.x,
                        particle.y,
                        0,
                        particle.x,
                        particle.y,
                        gradientSize
                    );

                    gradient.addColorStop(0, `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, ${particle.opacity})`);
                    gradient.addColorStop(0.5, `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, ${particle.opacity * 0.5})`);
                    gradient.addColorStop(1, `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, 0)`);

                    ctx.fillStyle = gradient;
                    ctx.beginPath();
                    ctx.arc(particle.x, particle.y, gradientSize, 0, Math.PI * 2);
                    ctx.fill();

                    // Draw inner bright core
                    ctx.fillStyle = `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, ${particle.opacity * 0.7})`;
                    ctx.beginPath();
                    ctx.arc(particle.x, particle.y, particle.radius * 0.4, 0, Math.PI * 2);
                    ctx.fill();
                }

                return particle.life > 0;
            });

            animationFrameRef.current = requestAnimationFrame(animate);
        };

        window.addEventListener("mousemove", handleMouseMove);
        animate();

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("resize", resizeCanvas);
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, []);

    return <canvas ref={canvasRef} className="cursor-effect-canvas" />;
}

export default CursorEffect;

