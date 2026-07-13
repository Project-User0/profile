import React, { useEffect, useRef, useState } from "react";

const BendingGrid = () => {
  const canvasRef = useRef(null);
  const [mouse, setMouse] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const handleMouseMove = (e) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);

    const drawGrid = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const spacing = 30;

      for (let x = 0; x < canvas.width; x += spacing) {
        ctx.beginPath();
        for (let y = 0; y < canvas.height; y += spacing) {
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const bend = Math.min(20, 200 / (dist + 1)); // bend strength
          ctx.lineTo(x + bend * Math.cos(dist / 20), y + bend * Math.sin(dist / 20));
        }
        ctx.strokeStyle = "rgba(0,0,0,0.03)";
        ctx.stroke();
      }

      for (let y = 0; y < canvas.height; y += spacing) {
        ctx.beginPath();
        for (let x = 0; x < canvas.width; x += spacing) {
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const bend = Math.min(20, 200 / (dist + 1));
          ctx.lineTo(x + bend * Math.cos(dist / 20), y + bend * Math.sin(dist / 20));
        }
        ctx.strokeStyle = "rgba(0,0,0,0.03)";
        ctx.stroke();
      }

      requestAnimationFrame(drawGrid);
    };

    drawGrid();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouse]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: -1,
      }}
    />
  );
};

export default BendingGrid;
