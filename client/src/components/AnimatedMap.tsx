import React, { useEffect, useRef } from "react";

/**
 * AnimatedMap — Palantir-style animated world map with pulsing nodes and connection lines
 * Design: Canvas-based animation with amber accents on dark background
 * Purpose: Visual showcase of technical capability and data flow coordination
 * NOT the actual Sentinel system — purely a capability demonstration
 */

interface Node {
  id: string;
  x: number;
  y: number;
  label: string;
  pulsePhase: number;
}

interface Connection {
  from: string;
  to: string;
  active: boolean;
}

export const AnimatedMap: React.FC<Record<string, never>> = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  // Define nodes representing global operations
  const nodes: Node[] = [
    { id: "us-west", x: 150, y: 200, label: "US West", pulsePhase: 0 },
    { id: "us-east", x: 350, y: 220, label: "US East", pulsePhase: 0.3 },
    { id: "eu", x: 450, y: 150, label: "Europe", pulsePhase: 0.6 },
    { id: "asia", x: 600, y: 180, label: "Asia", pulsePhase: 0.9 },
    { id: "africa", x: 480, y: 300, label: "Africa", pulsePhase: 0.45 },
  ];

  // Define connections between nodes (baton handoffs)
  const connections: Connection[] = [
    { from: "us-west", to: "us-east", active: true },
    { from: "us-east", to: "eu", active: true },
    { from: "eu", to: "asia", active: true },
    { from: "asia", to: "africa", active: true },
    { from: "africa", to: "us-west", active: true },
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const animate = () => {
      timeRef.current += 1;

      // Clear canvas with dark background
      ctx.fillStyle = "rgba(10, 10, 10, 1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw subtle grid
      ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let i = 0; i < canvas.height; i += 40) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }

      // Draw connections with animated flow
      connections.forEach((conn) => {
        const fromNode = nodes.find((n) => n.id === conn.from);
        const toNode = nodes.find((n) => n.id === conn.to);
        if (!fromNode || !toNode) return;

        // Connection line
        ctx.strokeStyle = "rgba(251, 191, 36, 0.2)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(fromNode.x, fromNode.y);
        ctx.lineTo(toNode.x, toNode.y);
        ctx.stroke();

        // Animated flow particle
        const flowProgress = ((timeRef.current % 60) / 60 + conn.from.charCodeAt(0) / 1000) % 1;
        const flowX = fromNode.x + (toNode.x - fromNode.x) * flowProgress;
        const flowY = fromNode.y + (toNode.y - fromNode.y) * flowProgress;

        ctx.fillStyle = `rgba(251, 191, 36, ${0.6 + Math.sin(timeRef.current * 0.05) * 0.3})`;
        ctx.beginPath();
        ctx.arc(flowX, flowY, 2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw nodes with pulsing effect
      nodes.forEach((node) => {
        const pulse = Math.sin((timeRef.current * 0.03 + node.pulsePhase * Math.PI * 2) * 0.5) * 0.5 + 0.5;
        const nodeRadius = 6 + pulse * 4;

        // Outer pulse ring
        ctx.strokeStyle = `rgba(251, 191, 36, ${pulse * 0.4})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(node.x, node.y, nodeRadius + 4, 0, Math.PI * 2);
        ctx.stroke();

        // Node core
        ctx.fillStyle = "rgba(251, 191, 36, 0.9)";
        ctx.beginPath();
        ctx.arc(node.x, node.y, nodeRadius, 0, Math.PI * 2);
        ctx.fill();

        // Node label
        ctx.fillStyle = "rgba(241, 245, 245, 0.8)";
        ctx.font = "11px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.fillText(node.label, node.x, node.y + nodeRadius + 8);
      });

      // Draw center indicator
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const centerPulse = Math.sin(timeRef.current * 0.02) * 0.5 + 0.5;

      ctx.strokeStyle = `rgba(251, 191, 36, ${centerPulse * 0.3})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 30 + centerPulse * 10, 0, Math.PI * 2);
      ctx.stroke();

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className="w-full">
      <canvas
        ref={canvasRef}
        width={800}
        height={400}
        className="w-full rounded-[28px] border border-white/10 bg-black backdrop-blur-xl"
        style={{ backgroundColor: "#0a0a0a" }}
      />
    </div>
  );
};
