// SVG icons and fallback project artwork.
"use strict";

// --------------------------------------------------------------------------
// Minimal Custom SVG Icons (Pillar & Project Editorial Artworks)
// --------------------------------------------------------------------------
const PILLAR_ICONS = [
  // 01 Development
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`,
  // 02 UI/UX Design
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><circle cx="17" cy="17" r="4"/></svg>`,
  // 03 Artificial Intelligence
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/><circle cx="12" cy="12" r="3.5"/></svg>`,
  // 04 Creative Technology
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/><line x1="12" y1="22" x2="12" y2="12"/><polyline points="21 7 12 12 3 7"/></svg>`,
];

function getProjectArtwork(style) {
  const artworks = {
    "editorial-web": `
      <svg class="art-canvas__svg" viewBox="0 0 420 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="20" y="16" width="380" height="188" rx="10" fill="#0B0B0D" stroke="rgba(255,255,255,0.14)"/>
        <line x1="20" y1="44" x2="400" y2="44" stroke="rgba(255,255,255,0.08)"/>
        <circle cx="38" cy="30" r="3.5" fill="#E50925"/>
        <circle cx="51" cy="30" r="3.5" fill="rgba(255,255,255,0.22)"/>
        <circle cx="64" cy="30" r="3.5" fill="rgba(255,255,255,0.12)"/>
        <rect x="44" y="68" width="136" height="10" rx="2" fill="rgba(255,255,255,0.75)"/>
        <rect x="44" y="88" width="94" height="7" rx="2" fill="rgba(255,255,255,0.2)"/>
        <rect x="44" y="114" width="66" height="22" rx="11" fill="#E50925"/>
        <rect x="218" y="64" width="156" height="114" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(229,9,37,0.35)"/>
        <path d="M240 154L276 112L308 136L354 88" stroke="#E50925" stroke-width="2" stroke-linecap="round"/>
        <circle cx="354" cy="88" r="4" fill="#F4F3F0"/>
      </svg>`,
    "editorial-code": `
      <svg class="art-canvas__svg" viewBox="0 0 420 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="34" y="20" width="352" height="180" rx="10" fill="#0B0B0D" stroke="rgba(255,255,255,0.14)"/>
        <line x1="94" y1="20" x2="94" y2="200" stroke="rgba(255,255,255,0.07)"/>
        <rect x="52" y="48" width="24" height="5" rx="2" fill="rgba(255,255,255,0.15)"/>
        <rect x="52" y="72" width="24" height="5" rx="2" fill="rgba(229,9,37,0.7)"/>
        <rect x="52" y="96" width="24" height="5" rx="2" fill="rgba(255,255,255,0.15)"/>
        <rect x="52" y="120" width="24" height="5" rx="2" fill="rgba(255,255,255,0.15)"/>
        <rect x="116" y="48" width="90" height="6" rx="2" fill="#E50925"/>
        <rect x="216" y="48" width="110" height="6" rx="2" fill="rgba(255,255,255,0.5)"/>
        <rect x="134" y="72" width="176" height="6" rx="2" fill="rgba(255,255,255,0.28)"/>
        <rect x="134" y="96" width="128" height="6" rx="2" fill="rgba(255,255,255,0.45)"/>
        <rect x="134" y="120" width="198" height="6" rx="2" fill="rgba(255,255,255,0.2)"/>
        <rect x="116" y="152" width="62" height="18" rx="4" fill="rgba(229,9,37,0.18)" stroke="rgba(229,9,37,0.5)"/>
      </svg>`,
    "editorial-ui": `
      <svg class="art-canvas__svg" viewBox="0 0 420 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="30" y="28" width="150" height="164" rx="10" fill="#0B0B0D" stroke="rgba(255,255,255,0.14)"/>
        <text x="52" y="88" fill="#F4F3F0" font-family="Satoshi, sans-serif" font-size="38" font-weight="800">Aa</text>
        <rect x="52" y="108" width="96" height="4" rx="2" fill="rgba(255,255,255,0.22)"/>
        <rect x="52" y="122" width="68" height="4" rx="2" fill="rgba(255,255,255,0.12)"/>
        <circle cx="64" cy="158" r="10" fill="#080808" stroke="rgba(255,255,255,0.3)"/>
        <circle cx="92" cy="158" r="10" fill="#E50925"/>
        <circle cx="120" cy="158" r="10" fill="#F4F3F0"/>
        <rect x="200" y="28" width="190" height="74" rx="10" fill="#0B0B0D" stroke="rgba(229,9,37,0.35)"/>
        <rect x="220" y="54" width="76" height="22" rx="11" fill="#E50925"/>
        <rect x="308" y="54" width="62" height="22" rx="11" stroke="rgba(255,255,255,0.3)"/>
        <rect x="200" y="118" width="190" height="74" rx="10" fill="#0B0B0D" stroke="rgba(255,255,255,0.12)"/>
        <rect x="222" y="146" width="146" height="6" rx="3" fill="rgba(255,255,255,0.14)"/>
        <rect x="222" y="146" width="94" height="6" rx="3" fill="#E50925"/>
      </svg>`,
    "editorial-ai": `
      <svg class="art-canvas__svg" viewBox="0 0 420 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="210" cy="110" r="76" stroke="rgba(255,255,255,0.08)" stroke-dasharray="4 6"/>
        <circle cx="210" cy="110" r="46" stroke="rgba(229,9,37,0.45)"/>
        <circle cx="210" cy="110" r="14" fill="#E50925"/>
        <line x1="210" y1="34" x2="210" y2="64" stroke="rgba(255,255,255,0.3)"/>
        <line x1="210" y1="156" x2="210" y2="186" stroke="rgba(255,255,255,0.3)"/>
        <line x1="134" y1="110" x2="164" y2="110" stroke="rgba(255,255,255,0.3)"/>
        <line x1="256" y1="110" x2="286" y2="110" stroke="rgba(255,255,255,0.3)"/>
        <circle cx="210" cy="34" r="4" fill="#F4F3F0"/>
        <circle cx="210" cy="186" r="4" fill="#F4F3F0"/>
        <circle cx="134" cy="110" r="4" fill="#F4F3F0"/>
        <circle cx="286" cy="110" r="4" fill="#F4F3F0"/>
        <circle cx="156" cy="56" r="3" fill="#E50925"/>
        <circle cx="264" cy="164" r="3" fill="#E50925"/>
      </svg>`,
    "editorial-creative": `
      <svg class="art-canvas__svg" viewBox="0 0 420 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M36 144C94 42 152 178 210 110C268 42 326 178 384 76" stroke="#E50925" stroke-width="2"/>
        <path d="M36 164C94 62 152 198 210 130C268 62 326 198 384 96" stroke="rgba(255,255,255,0.28)" stroke-width="1.2"/>
        <path d="M36 124C94 22 152 158 210 90C268 22 326 158 384 56" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
        <circle cx="210" cy="110" r="5" fill="#F4F3F0"/>
      </svg>`,
  };
  return artworks[style] || artworks["editorial-web"];
}
