import React, { useEffect, useRef } from "react";

function AnimatedBackground() {
    const canvasRef = useRef(null);
    const animationRef = useRef(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const context = canvas.getContext("2d");

        let width = window.innerWidth;
        let height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;

        const handleResize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };

        window.addEventListener("resize", handleResize);

        // Create nodes for a neural network style mesh
        const nodeCount = Math.min(90, Math.floor((width * height) / 16000));
        const nodes = new Array(nodeCount).fill(0).map(() => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.6,
            vy: (Math.random() - 0.5) * 0.6,
        }));

        function draw() {
            context.clearRect(0, 0, width, height);

            // subtle vignette
            const gradient = context.createRadialGradient(width / 2, height / 2, Math.min(width, height) / 4, width / 2, height / 2, Math.max(width, height));
            gradient.addColorStop(0, "rgba(0,0,0,0)");
            gradient.addColorStop(1, "rgba(0,0,0,0.4)");
            context.fillStyle = gradient;
            context.fillRect(0, 0, width, height);

            // update node positions
            for (let i = 0; i < nodes.length; i++) {
                const node = nodes[i];
                node.x += node.vx;
                node.y += node.vy;
                if (node.x < 0 || node.x > width) node.vx *= -1;
                if (node.y < 0 || node.y > height) node.vy *= -1;
            }

            // connect close nodes
            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const dx = nodes[i].x - nodes[j].x;
                    const dy = nodes[i].y - nodes[j].y;
                    const dist2 = dx * dx + dy * dy;
                    const maxDist2 = 140 * 140;
                    if (dist2 < maxDist2) {
                        const t = 1 - dist2 / maxDist2;
                        const hue = 170 + 90 * t; // cyan to magenta
                        context.strokeStyle = `hsla(${hue}, 100%, 60%, ${0.25 * t})`;
                        context.lineWidth = 1;
                        context.beginPath();
                        context.moveTo(nodes[i].x, nodes[i].y);
                        context.lineTo(nodes[j].x, nodes[j].y);
                        context.stroke();
                    }
                }
            }

            // draw nodes
            for (let i = 0; i < nodes.length; i++) {
                const t = 0.6 + 0.4 * Math.sin((i * 17 + Date.now() * 0.002));
                context.fillStyle = `rgba(25, 249, 216, ${0.35 * t})`;
                context.beginPath();
                context.arc(nodes[i].x, nodes[i].y, 1.6 + 1.4 * t, 0, Math.PI * 2);
                context.fill();
            }

            animationRef.current = requestAnimationFrame(draw);
        }

        draw();

        return () => {
            cancelAnimationFrame(animationRef.current);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return <canvas ref={canvasRef} className="ai-bg-canvas" aria-hidden="true" />;
}

export default AnimatedBackground;

