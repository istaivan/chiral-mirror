// ─── Shared Utility Functions ─────────────────────────────────────────────────

import { CHIRAL_L, CHIRAL_R, ATOM_TYPES } from './config.js';

// Bond data is now carried directly in ATOM_TYPES (config.js).
// These lookup functions read from the imported ATOM_TYPES object.
function getBondEa(type) {
  return (ATOM_TYPES[type] && ATOM_TYPES[type].bondEa) || 350;
}
function getBondOrder(type) {
  return (ATOM_TYPES[type] && ATOM_TYPES[type].bondOrder) || 1;
}
function isMetal(type) {
  return !!(ATOM_TYPES[type] && ATOM_TYPES[type].isMetal);
}

/**
 * Compute the chirality of a tetrahedral molecule using a simplified
 * Cahn-Ingold-Prelog priority scheme based on atom type ordering.
 *
 * atoms: array of { type, angle, dist } — the current angular positions
 * Returns CHIRAL_L or CHIRAL_R
 */
export function computeChirality(atoms) {
  // CIP priority — read from ATOM_TYPES.cipPriority (1 = highest); fallback table
  const fallback = { COOH: 1, OH: 2, NH2: 3, C: 4, H: 9 };
  const getPri = t => (ATOM_TYPES[t] && ATOM_TYPES[t].cipPriority) || fallback[t] || 99;

  // Sort by priority (1 = highest)
  const sorted = [...atoms].sort((a, b) => getPri(a.type) - getPri(b.type));

  // Take the top 3 highest-priority groups and measure the rotation
  // from 1→2→3 when viewed with lowest-priority (H/4th) pointing away
  const [a1, a2, a3] = sorted;

  // Normalise angles to [0, 2π)
  const norm = a => ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);

  const ang1 = norm(a1.angle);
  const ang2 = norm(a2.angle);
  const ang3 = norm(a3.angle);

  // Cross product Z of 2D vectors from a1→a2 and a1→a3
  const v1x = Math.cos(ang2) - Math.cos(ang1);
  const v1y = Math.sin(ang2) - Math.sin(ang1);
  const v2x = Math.cos(ang3) - Math.cos(ang1);
  const v2y = Math.sin(ang3) - Math.sin(ang1);
  const cross = v1x * v2y - v1y * v2x;

  return cross > 0 ? CHIRAL_L : CHIRAL_R;
}

/**
 * Draw a tetrahedral molecule in 2D projection with sp³ orbital lobes,
 * bond-order visual, and ambient node glow.
 *
 * atoms: array of { type, angle, dist }
 * cx, cy: center position
 * scale: size multiplier
 * alpha: transparency
 * highlight: override bond color (number) or null
 */
export function drawTetrahedralMolecule(gfx, cx, cy, atoms, scale = 1, alpha = 1, highlight = null) {
  gfx.setAlpha(alpha);

  const bondLen   = 90 * scale;
  const isL       = computeChirality(atoms) === CHIRAL_L;
  const bondColor = highlight || (isL ? 0x00bcd4 : 0xffa000);

  // ── 1. sp³ orbital lobes (drawn first, furthest back) ─────────────────────
  // Each sp³ bond has a large lobe toward the substituent and a small
  // back-lobe toward the nucleus. We approximate with two ellipses aligned
  // along the bond vector, very transparent so they feel like ambient geometry.
  atoms.forEach(atom => {
    const ang  = atom.angle;
    const cos  = Math.cos(ang), sin = Math.sin(ang);
    const meta = ATOM_TYPES[atom.type] || ATOM_TYPES.C;

    // Large bonding lobe — centred at 55% of bond length, elongated along bond
    const lobeR_x = 18 * scale;   // half-width perpendicular to bond
    const lobeR_y = 34 * scale;   // half-length along bond

    // Save/restore via alpha — Phaser Graphics has no matrix push, so we
    // rotate by building a manual ellipse via polyline approximation.
    const drawEllipse = (ox, oy, rx, ry, fillCol, fillA, strokeCol, strokeA) => {
      const pts = 28;
      const verts = [];
      for (let i = 0; i <= pts; i++) {
        const t  = (i / pts) * Math.PI * 2;
        // Local ellipse coords, then rotate by bond angle
        const lx =  Math.cos(t) * rx;
        const ly =  Math.sin(t) * ry;
        const wx = lx * (-sin) + ly * cos;  // rotated: x-axis = perpendicular, y-axis = along bond
        const wy = lx *   cos  + ly * sin;
        verts.push(ox + wx, oy + wy);
      }
      if (fillA > 0) {
        gfx.fillStyle(fillCol, fillA);
        gfx.fillPoints(
          verts.reduce((acc, v, i) => {
            if (i % 2 === 0) acc.push({ x: v, y: verts[i + 1] });
            return acc;
          }, []),
          true
        );
      }
      if (strokeA > 0) {
        gfx.lineStyle(1 * scale, strokeCol, strokeA);
        gfx.strokePoints(
          verts.reduce((acc, v, i) => {
            if (i % 2 === 0) acc.push({ x: v, y: verts[i + 1] });
            return acc;
          }, []),
          true
        );
      }
    };

    // Bonding lobe centre: midpoint slightly toward atom end
    const lobeCX = cx + cos * bondLen * 0.52;
    const lobeCY = cy + sin * bondLen * 0.52;
    drawEllipse(
      lobeCX, lobeCY,
      lobeR_x, lobeR_y,
      meta.color, 0.055,
      meta.color, 0.10
    );

    // Small back-lobe (anti-bonding region, opposite direction, much smaller)
    const backCX = cx - cos * bondLen * 0.18;
    const backCY = cy - sin * bondLen * 0.18;
    drawEllipse(
      backCX, backCY,
      lobeR_x * 0.45, lobeR_y * 0.38,
      meta.color, 0.025,
      meta.color, 0.04
    );
  });

  // ── 2. Bond lines (with bond-order decoration) ────────────────────────────
  atoms.forEach(atom => {
    const ax    = cx + Math.cos(atom.angle) * bondLen;
    const ay    = cy + Math.sin(atom.angle) * bondLen;
    const order = getBondOrder(atom.type);
    const bw    = Math.max(2, 4 * scale);

    if (order >= 1.5) {
      // Partial double bond: two parallel lines slightly offset
      const perp  = atom.angle + Math.PI / 2;
      const off   = 2.5 * scale;
      const px    = Math.cos(perp) * off;
      const py    = Math.sin(perp) * off;
      gfx.lineStyle(Math.max(1.5, 2.5 * scale), bondColor, 0.9);
      gfx.lineBetween(cx + px, cy + py, ax + px, ay + py);
      gfx.lineStyle(Math.max(1.5, 2.5 * scale), bondColor, 0.55);
      gfx.lineBetween(cx - px, cy - py, ax - px, ay - py);
    } else {
      // Single bond
      gfx.lineStyle(bw, bondColor, 0.85);
      gfx.lineBetween(cx, cy, ax, ay);
    }
  });

  // ── 3. Central carbon ─────────────────────────────────────────────────────
  // Outer sp³ ambient glow shell
  gfx.fillStyle(0x607d8b, 0.08);
  gfx.fillCircle(cx, cy, 32 * scale);
  // Core body
  gfx.fillStyle(0x455a64, 1);
  gfx.fillCircle(cx, cy, 20 * scale);
  // Highlight rim
  gfx.lineStyle(1.5 * scale, 0x90a4ae, 0.5);
  gfx.strokeCircle(cx, cy, 20 * scale);
  gfx.lineStyle(1 * scale, bondColor, 0.35);
  gfx.strokeCircle(cx, cy, 22 * scale);

  // ── 4. Atom nodes ─────────────────────────────────────────────────────────
  atoms.forEach(atom => {
    const meta = ATOM_TYPES[atom.type] || ATOM_TYPES.C;
    const ax   = cx + Math.cos(atom.angle) * bondLen;
    const ay   = cy + Math.sin(atom.angle) * bondLen;
    const r    = meta.radius * scale;

    if (meta.isMetal) {
      // ── Metal ion: crystalline hexagonal geometry, charge badge ──────────
      // Outer coordination sphere glow
      gfx.fillStyle(meta.color, 0.06);
      gfx.fillCircle(ax, ay, r * 4.0);
      gfx.fillStyle(meta.color, 0.14);
      gfx.fillCircle(ax, ay, r * 2.5);

      // Hexagonal body (metal ions have non-spherical d-orbital distributions)
      const sides = 6;
      const hexPts = [];
      for (let i = 0; i < sides; i++) {
        const ang = (i / sides) * Math.PI * 2 + Math.PI / 6;
        hexPts.push({ x: ax + Math.cos(ang) * r, y: ay + Math.sin(ang) * r });
      }
      gfx.fillStyle(meta.color, 1);
      gfx.fillPoints(hexPts, true);

      // Crystalline inner pattern — smaller rotated hexagon
      const innerPts = [];
      for (let i = 0; i < sides; i++) {
        const ang = (i / sides) * Math.PI * 2;
        innerPts.push({ x: ax + Math.cos(ang) * r * 0.55, y: ay + Math.sin(ang) * r * 0.55 });
      }
      gfx.fillStyle(0xffffff, 0.15);
      gfx.fillPoints(innerPts, true);

      // d-orbital cross lines (coordinate axes visual)
      gfx.lineStyle(1.2 * scale, 0xffffff, 0.30);
      gfx.lineBetween(ax - r * 0.8, ay, ax + r * 0.8, ay);
      gfx.lineBetween(ax, ay - r * 0.8, ax, ay + r * 0.8);

      // Hex border
      gfx.lineStyle(2 * scale, 0xffffff, 0.50);
      gfx.strokePoints(hexPts, true);

      // Bright corner specular highlights at two hex vertices
      gfx.fillStyle(0xffffff, 0.35);
      gfx.fillCircle(ax + Math.cos(Math.PI / 6) * r * 0.72, ay + Math.sin(Math.PI / 6) * r * 0.72, r * 0.18);

      // Charge badge — top-right of atom: +2, +3 etc
      if (meta.charge) {
        const bx = ax + r * 0.75;
        const by = ay - r * 0.75;
        gfx.fillStyle(0xffffff, 0.92);
        gfx.fillCircle(bx, by, r * 0.38);
        gfx.lineStyle(1, meta.color, 0.9);
        gfx.strokeCircle(bx, by, r * 0.38);
        // charge text is added by drawAtomLabels (handled in scene)
      }
    } else {
      // ── Organic/standard atom: spherical ─────────────────────────────────
      // Wide soft glow halo (outer)
      gfx.fillStyle(meta.color, 0.07);
      gfx.fillCircle(ax, ay, r * 3.2);
      // Inner glow
      gfx.fillStyle(meta.color, 0.18);
      gfx.fillCircle(ax, ay, r * 1.9);
      // Atom body
      gfx.fillStyle(meta.color, 1);
      gfx.fillCircle(ax, ay, r);
      // Specular highlight (top-left quadrant small white circle)
      gfx.fillStyle(0xffffff, 0.28);
      gfx.fillCircle(ax - r * 0.28, ay - r * 0.28, r * 0.35);
      // Rim stroke
      gfx.lineStyle(1.5 * scale, 0xffffff, 0.35);
      gfx.strokeCircle(ax, ay, r);
    }
  });

  gfx.setAlpha(1);
}

/**
 * Draw Eₐ (activation energy) labels at bond midpoints.
 * Returns array of text objects for the caller's label pool.
 * Only called from PuzzleScene (has access to scene).
 */
export function drawOrbitalLabels(scene, cx, cy, atoms, scale = 1, alpha = 1) {
  const bondLen = 90 * scale;
  const labels  = [];

  atoms.forEach(atom => {
    const ea = getBondEa(atom.type); if (!ea) return;
    if (!ea) return;

    // Position at ~62% of bond length, offset slightly perpendicular
    const midX = cx + Math.cos(atom.angle) * bondLen * 0.62;
    const midY = cy + Math.sin(atom.angle) * bondLen * 0.62;
    const perpX = Math.cos(atom.angle + Math.PI / 2) * 11 * scale;
    const perpY = Math.sin(atom.angle + Math.PI / 2) * 11 * scale;

    const txt = scene.add.text(midX + perpX, midY + perpY, `${ea}`, {
      fontFamily: 'Space Mono',
      fontSize:   `${Math.round(8 * scale)}px`,
      color:      '#1e3a4a',
    }).setOrigin(0.5).setAlpha(alpha * 0.55).setDepth(6);

    labels.push(txt);
  });

  return labels;
}

/**
 * Draw atom labels using a text object pool.
 * Returns array of text objects created (caller should destroy when done).
 */
export function drawAtomLabels(scene, cx, cy, atoms, scale = 1, alpha = 1, color = null) {
  const bondLen = 90 * scale;
  const labels = [];
  atoms.forEach(atom => {
    const meta = ATOM_TYPES[atom.type] || ATOM_TYPES.C;
    const ax = cx + Math.cos(atom.angle) * bondLen;
    const ay = cy + Math.sin(atom.angle) * bondLen;
    const r  = meta.radius * scale;

    // For metal ions: show symbol (e.g. "Fe") then charge badge separately
    const displayLabel = meta.isMetal ? meta.symbol || meta.label : meta.label;
    const txt = scene.add.text(ax, ay, displayLabel, {
      fontFamily: 'Space Mono',
      fontSize: `${Math.round(meta.isMetal ? 10 * scale : 11 * scale)}px`,
      color: color || (meta.isMetal ? '#ffffff' : '#ffffff'),
      fontStyle: 'bold',
    }).setOrigin(0.5).setAlpha(alpha).setDepth(10);
    labels.push(txt);

    // Metal charge superscript in badge position
    if (meta.isMetal && meta.charge) {
      const sign = meta.charge > 0 ? '+' : '−';
      const badgeLabel = `${Math.abs(meta.charge)}${sign}`;
      const bx = ax + r * 0.75;
      const by = ay - r * 0.75;
      const badge = scene.add.text(bx, by, badgeLabel, {
        fontFamily: 'Space Mono',
        fontSize: `${Math.round(7 * scale)}px`,
        color: color || ('#' + meta.color.toString(16).padStart(6,'0')),
        fontStyle: 'bold',
      }).setOrigin(0.5).setAlpha(alpha).setDepth(11);
      labels.push(badge);
    }
  });
  return labels;
}

/**
 * Mirror an atoms array horizontally (flip all angles around the vertical axis).
 * angle → π - angle
 */
export function mirrorAtoms(atoms) {
  return atoms.map(a => ({
    ...a,
    angle: Math.PI - a.angle,
  }));
}

/**
 * Rotate all atom angles by deltaAngle.
 */
export function rotateAtoms(atoms, deltaAngle) {
  return atoms.map(a => ({ ...a, angle: a.angle + deltaAngle }));
}

/**
 * Lerp between two hex colors.
 */
export function lerpColor(a, b, t) {
  const ar = (a >> 16) & 0xff, ag = (a >> 8) & 0xff, ab = a & 0xff;
  const br = (b >> 16) & 0xff, bg = (b >> 8) & 0xff, bb = b & 0xff;
  const rr = Math.round(ar + (br - ar) * t);
  const rg = Math.round(ag + (bg - ag) * t);
  const rb = Math.round(ab + (bb - ab) * t);
  return (rr << 16) | (rg << 8) | rb;
}

/**
 * Format charge number for display.
 */
export function formatCharge(c) {
  if (c === null || c === undefined) return '—';
  if (c === 0) return '0';
  return c > 0 ? `+${c}` : `${c}`;
}

/**
 * Ease in-out quad.
 */
export function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

/**
 * Wrap angle to [-π, π].
 */
export function wrapAngle(a) {
  while (a >  Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

/**
 * Snap angle to nearest 45° increment.
 */
export function snapAngle(a) {
  const snap = Math.PI / 4;
  return Math.round(a / snap) * snap;
}
