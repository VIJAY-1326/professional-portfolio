import React, { useRef, useState, useCallback } from 'react';
import heroImg from '../assets/vijay-hero.jpg';
import './HeroPhoto3D.css';

/**
 * HeroPhoto3D — Modern Architectural Dual-Frame Portrait with Optical Scan
 * - Sleek slim metallic-gradient frame with a 3D parallax offset wireframe behind it
 * - Zero text clutter or bulky borders — large, crisp, editorial portrait
 * - Continuous thin laser scan line sweeping top-to-bottom & bottom-to-top:
 *     • Top → Bottom pass reveals high-contrast Black & White portrait
 *     • Bottom → Top pass restores vibrant Full-Color portrait
 * - Interactive 3D parallax tilt & subtle glass glare on hover
 */
export default function HeroPhoto3D() {
  const containerRef = useRef(null);
  const [tilt, setTilt] = useState({
    rotX: 0,
    rotY: 0,
    glareX: 50,
    glareY: 50,
    isHovered: false,
  });

  const handleMouseMove = useCallback((e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.clientX;
    const clientY = e.clientY;

    const x = (clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const y = (clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

    const rotY = Math.max(-9, Math.min(9, x * 7.5));
    const rotX = Math.max(-9, Math.min(9, -y * 7.5));
    const glareX = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const glareY = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));

    setTilt({ rotX, rotY, glareX, glareY, isHovered: true });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ rotX: 0, rotY: 0, glareX: 50, glareY: 50, isHovered: false });
  }, []);

  return (
    <div
      className="hero-exec-stage"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ambient Optical Backlight */}
      <div className="hero-exec-ambient-aura" aria-hidden="true" />

      {/* 3D Interactive Frame Assembly */}
      <div
        className={`hero-exec-glass-card ${tilt.isHovered ? 'is-active' : ''}`}
        style={{
          transform: `perspective(1200px) rotateX(${tilt.rotX}deg) rotateY(${tilt.rotY}deg) scale3d(${tilt.isHovered ? 1.02 : 1}, ${tilt.isHovered ? 1.02 : 1}, 1)`,
        }}
      >
        {/* Layered Architectural Offset Frame */}
        <div className="exec-back-frame" aria-hidden="true" />

        {/* Slim Sculpted Trim & Portrait Viewport */}
        <div className="exec-frame-rim">
          <div className="exec-portrait-frame">
            <div className="exec-portrait-viewport">
              {/* Base Layer: Full-Color Portrait (revealed bottom -> top) */}
              <img
                src={heroImg}
                alt="Malla Vijay Sai - Full-Stack Developer"
                className="exec-portrait-image exec-portrait-color"
              />

              {/* Clipped Overlay: High-Contrast B&W Portrait (revealed top -> bottom) */}
              <div className="exec-bw-layer" aria-hidden="true">
                <img
                  src={heroImg}
                  alt=""
                  className="exec-portrait-image exec-portrait-bw"
                />
              </div>

              {/* Synchronized Thin Optical Scan Line */}
              <div className="exec-scan-line-wrap" aria-hidden="true">
                <div className="exec-scan-line-aura" />
                <div className="exec-scan-line-core" />
              </div>

              {/* Subtle Edge Vignette */}
              <div className="exec-atmosphere-gradient" aria-hidden="true" />

              {/* Interactive Glass Specular Sheen */}
              <div
                className="exec-specular-glare"
                style={{
                  background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.04) 36%, transparent 65%)`,
                  opacity: tilt.isHovered ? 1 : 0,
                }}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
