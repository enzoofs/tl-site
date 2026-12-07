"use client";

import { useState, type ReactNode } from "react";

/* ==========================================================================
   Cartao de vidro escuro: backdrop blur, tint quase opaco, sombra externa e
   contorno de 1px. Hover troca o contorno pra dourado. Sem gradiente nem
   distorcao (filosofia Codex Operandi). Compartilhado entre Operacoes e Metodo.
   ========================================================================== */

interface LiquidGlassCardProps {
  children: ReactNode;
  className?: string;
  minHeight?: number | string;
  /** Callback de hover pra componentes internos que reagem (ex: glyphs) */
  onHoverChange?: (hovered: boolean) => void;
}

export function LiquidGlassCard({
  children,
  className,
  minHeight = 280,
  onHoverChange,
}: LiquidGlassCardProps) {
  const [hovered, setHovered] = useState(false);

  const edgeShadow = hovered
    ? "inset 0 0 0 1px rgba(224, 176, 58, 0.6)"
    : "inset 0 0 0 1px rgba(239, 233, 218, 0.16)";

  const faceShadow = hovered
    ? "0 2px 4px rgba(0, 0, 0, 0.2), 0 12px 32px rgba(0, 0, 0, 0.16), 0 0 24px rgba(224, 176, 58, 0.18)"
    : "0 1px 2px rgba(0, 0, 0, 0.2), 0 8px 24px rgba(0, 0, 0, 0.12)";

  const setHover = (v: boolean) => {
    setHovered(v);
    onHoverChange?.(v);
  };

  return (
    <div
      className={className}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: "relative",
        zIndex: 1,
        minHeight,
        height: "100%",
        padding: "var(--sp-4)",
        cursor: "default",
        transition: "transform 0.4s var(--ease)",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
      }}
    >
      {/* Bend — pure backdrop blur, no SVG filter here (it would void the blur) */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          backdropFilter: "blur(32px) saturate(140%)",
          WebkitBackdropFilter: "blur(32px) saturate(140%)",
        }}
      />
      {/* Tint — damps what remains of the mesh so content stays readable */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background: hovered
            ? "rgba(43, 37, 32, 0.94)"
            : "rgba(43, 37, 32, 0.97)",
          transition: "background 0.4s var(--ease)",
        }}
      />
      {/* Face — outer shadow + golden glow on hover */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 3,
          boxShadow: faceShadow,
          transition: "box-shadow 0.4s var(--ease)",
          pointerEvents: "none",
        }}
      />
      {/* Edge — inner highlights, swaps to gold on hover */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 4,
          boxShadow: edgeShadow,
          transition: "box-shadow 0.4s var(--ease)",
          pointerEvents: "none",
        }}
      />
      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 5,
          display: "flex",
          flexDirection: "column",
          gap: "var(--sp-3)",
          height: "100%",
        }}
      >
        {children}
      </div>
    </div>
  );
}
