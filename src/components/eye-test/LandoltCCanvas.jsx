'use client';

import React, { useEffect, useRef } from 'react';

const DIRECTION_RADIANS = {
  UP: -Math.PI / 2,
  RIGHT: 0,
  DOWN: Math.PI / 2,
  LEFT: Math.PI
};

/**
 * Draws an ISO 8596 Landolt C optotype onto an HTML5 <canvas> without exposing
 * rotation transforms, SVG coordinates, data attributes, or direction labels in the DOM.
 */
export default function LandoltCCanvas({
  sizePx,
  direction,
  color = '#000000'
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !sizePx || sizePx <= 0) return;

    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    const renderSize = Math.max(2, Math.ceil(sizePx * dpr));
    canvas.width = renderSize;
    canvas.height = renderSize;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, renderSize, renderSize);

    const drawSize = sizePx * dpr;
    const R = drawSize / 2;
    const r = R * 0.6; // Stroke thickness = R - r = 0.4R = 1/5 of total height (2R)
    const g = R * 0.2; // Opening half-width = 1/10 height -> total gap = 1/5 of height

    const outerAlpha = Math.asin(Math.min(0.99, g / R));
    const innerAlpha = Math.asin(Math.min(0.99, g / r));
    const angle = DIRECTION_RADIANS[direction] ?? 0;

    ctx.save();
    ctx.translate(renderSize / 2, renderSize / 2);
    ctx.rotate(angle);
    ctx.fillStyle = color;

    ctx.beginPath();
    ctx.arc(0, 0, R, outerAlpha, -outerAlpha, false);
    ctx.arc(0, 0, r, -innerAlpha, innerAlpha, true);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }, [sizePx, direction, color]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Test symbol"
      style={{
        width: `${sizePx}px`,
        height: `${sizePx}px`
      }}
      className="block shrink-0"
    />
  );
}
