import React from 'react';

// ═══════════════════════════════════════════════════════════════════
// BRAND COLORS — Reference for each icon
// ═══════════════════════════════════════════════════════════════════
// React:       Primary #61DAFB (cyan)
// React Redux: React #61DAFB + Redux #764ABC (purple)
// TypeScript:  Primary #3178C6 (blue)
// Google:      Blue #4285F4, Red #EA4335, Yellow #FBBC05, Green #34A853
// Harvard:     Crimson #A51C30
// Python:      Blue #3776AB, Yellow #FFD43B
// UiPath:      Orange #FA4616
// Unity:       White #FFFFFF on dark
// AWS:         Orange #FF9900, wordmark white on dark (Devicon, MIT)
// University:  White #FFFFFF on dark
// ═══════════════════════════════════════════════════════════════════

// ─────────────────────────────────────────────────────────────────
//  VARIANT 1 — SOLID VIBRANT
//  Bold filled icons with strong brand colors and subtle color glow
// ─────────────────────────────────────────────────────────────────
const Variant1 = {
  react: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
      <defs>
        <filter id="reactGlow1" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <circle cx="24" cy="24" r="22" fill="#0A1628" />
      <g filter="url(#reactGlow1)">
        <circle cx="24" cy="24" r="3.5" fill="#61DAFB" />
        <ellipse cx="24" cy="24" rx="16" ry="6.5" stroke="#61DAFB" strokeWidth="1.8" fill="none" />
        <ellipse cx="24" cy="24" rx="16" ry="6.5" stroke="#61DAFB" strokeWidth="1.8" fill="none" transform="rotate(60 24 24)" />
        <ellipse cx="24" cy="24" rx="16" ry="6.5" stroke="#61DAFB" strokeWidth="1.8" fill="none" transform="rotate(120 24 24)" />
      </g>
    </svg>
  ),

  react_redux: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
      <defs>
        <linearGradient id="rrGrad1" x1="0" y1="0" x2="48" y2="48">
          <stop offset="0%" stopColor="#61DAFB" />
          <stop offset="100%" stopColor="#764ABC" />
        </linearGradient>
        <filter id="rrGlow1" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <circle cx="24" cy="24" r="22" fill="#0D0B1A" />
      <g filter="url(#rrGlow1)">
        <circle cx="24" cy="24" r="3.5" fill="url(#rrGrad1)" />
        <ellipse cx="24" cy="24" rx="16" ry="6.5" stroke="#61DAFB" strokeWidth="1.4" fill="none" />
        <ellipse cx="24" cy="24" rx="16" ry="6.5" stroke="#61DAFB" strokeWidth="1.4" fill="none" transform="rotate(60 24 24)" />
        <ellipse cx="24" cy="24" rx="16" ry="6.5" stroke="#61DAFB" strokeWidth="1.4" fill="none" transform="rotate(120 24 24)" />
        {/* Redux accent ring */}
        <circle cx="24" cy="24" r="11" stroke="#764ABC" strokeWidth="2" strokeDasharray="4 3" fill="none" opacity="0.8" />
      </g>
    </svg>
  ),

  typescript: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
      <rect x="3" y="3" width="42" height="42" rx="8" fill="#3178C6" />
      <text x="24" y="30" dominantBaseline="middle" textAnchor="middle"
        fill="white" fontFamily="'Segoe UI', system-ui, sans-serif" fontWeight="bold" fontSize="20">
        TS
      </text>
    </svg>
  ),

  google: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="#1A1A1A" />
      <path d="M36.48 24.48c0-1.18-.1-2.32-.31-3.42H24v6.48h7a6.01 6.01 0 01-2.6 3.93v3.27h4.2c2.46-2.27 3.88-5.61 3.88-10.26z" fill="#4285F4" />
      <path d="M24 38c3.52 0 6.47-1.17 8.63-3.16l-4.2-3.27c-1.17.78-2.66 1.25-4.43 1.25-3.4 0-6.28-2.3-7.32-5.39h-4.33v3.37A13 13 0 0024 38z" fill="#34A853" />
      <path d="M16.68 27.43a7.82 7.82 0 010-4.86v-3.37h-4.33a13 13 0 000 11.6l4.33-3.37z" fill="#FBBC05" />
      <path d="M24 16.18c1.93 0 3.65.66 5.01 1.96l3.75-3.75C30.44 12.38 27.5 11 24 11a13 13 0 00-11.65 7.2l4.33 3.37c1.04-3.1 3.92-5.39 7.32-5.39z" fill="#EA4335" />
    </svg>
  ),

  harvard: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
      {/* Shield shape */}
      <path d="M24 4L8 11v11c0 10 6.8 19.4 16 21 9.2-1.6 16-11 16-21V11L24 4z" fill="#A51C30" />
      <path d="M24 4L8 11v11c0 10 6.8 19.4 16 21 9.2-1.6 16-11 16-21V11L24 4z" fill="none" stroke="#C1272D" strokeWidth="1" />
      {/* Bold "H" for Harvard */}
      <text x="24" y="27" dominantBaseline="middle" textAnchor="middle"
        fill="white" fontFamily="'Georgia', 'Times New Roman', serif" fontWeight="bold" fontSize="22">
        H
      </text>
    </svg>
  ),

  python: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
      <defs>
        <linearGradient id="pyBlue1" x1="12" y1="7" x2="28" y2="28">
          <stop offset="0%" stopColor="#5A9FD4" />
          <stop offset="100%" stopColor="#306998" />
        </linearGradient>
        <linearGradient id="pyYellow1" x1="20" y1="20" x2="36" y2="41">
          <stop offset="0%" stopColor="#FFD43B" />
          <stop offset="100%" stopColor="#FFE873" />
        </linearGradient>
      </defs>
      {/* Top (blue) half */}
      <path d="M23.5 6C17.2 6 13.5 8.4 13.5 12v3.5h10v1.5H11c-3 0-5.5 2.5-5.5 6v6c0 3.5 2.5 6 5.5 6h3v-5c0-3 2.5-5.5 5.5-5.5h10c2.5 0 4.5-2 4.5-4.5V12c0-3-2.2-6-10.5-6zm-5.8 3.5a2 2 0 110 4 2 2 0 010-4z" fill="url(#pyBlue1)" />
      {/* Bottom (yellow) half */}
      <path d="M24.5 42c6.3 0 10-2.4 10-6v-3.5h-10V31H37c3 0 5.5-2.5 5.5-6v-6c0-3.5-2.5-6-5.5-6h-3v5c0 3-2.5 5.5-5.5 5.5h-10c-2.5 0-4.5 2-4.5 4.5V36c0 3 2.2 6 10.5 6zm5.8-3.5a2 2 0 110-4 2 2 0 010 4z" fill="url(#pyYellow1)" />
    </svg>
  ),

  uipath: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
      <rect x="3" y="3" width="42" height="42" rx="10" fill="#FA4616" />
      {/* Simplified robot head / automation icon */}
      <rect x="15" y="14" width="18" height="14" rx="4" fill="white" opacity="0.95" />
      <circle cx="20" cy="21" r="2.5" fill="#FA4616" />
      <circle cx="28" cy="21" r="2.5" fill="#FA4616" />
      <rect x="20" y="25" width="8" height="2" rx="1" fill="#FA4616" />
      {/* Antenna */}
      <line x1="24" y1="14" x2="24" y2="10" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="9" r="2" fill="white" />
      {/* Base */}
      <rect x="18" y="30" width="12" height="4" rx="2" fill="white" opacity="0.8" />
    </svg>
  ),

  unity: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="#1A1A1A" />
      {/* Unity "U" style cube mark */}
      <g transform="translate(10, 8) scale(1.15)">
        <path d="M12.24 0L6 3.6l2.25 4L12.24 5.6l3.99 2L18.48 3.6 12.24 0z" fill="white" />
        <path d="M5.4 4.7L0 8.3l.2 10.4 8.95 5.3L11.4 20l-6.5-3.7V8.7l5.55-3.2L5.4 4.7z" fill="white" />
        <path d="M19.68 4.7l-5.1-1.3 5.55 3.2v7.6l-6.5 3.7 2.25 4 8.95-5.3.2-10.4-5.35-1.5z" fill="white" opacity="0.85" />
      </g>
    </svg>
  ),

  aws: (
    <svg viewBox="0 0 128 128" className="w-10 h-10" aria-hidden="true">
      <path fill="#FFFFFF" d="M36.379 53.64c0 1.56.168 2.825.465 3.75.336.926.758 1.938 1.347 3.032.207.336.293.672.293.969 0 .418-.254.84-.8 1.261l-2.653 1.77c-.379.25-.758.379-1.093.379-.422 0-.844-.211-1.266-.59a13.28 13.28 0 0 1-1.516-1.98 34.153 34.153 0 0 1-1.304-2.485c-3.282 3.875-7.41 5.813-12.38 5.813-3.535 0-6.355-1.012-8.421-3.032-2.063-2.023-3.114-4.718-3.114-8.086 0-3.578 1.262-6.484 3.833-8.671 2.566-2.192 5.976-3.286 10.316-3.286 1.43 0 2.902.125 4.46.336 1.56.211 3.161.547 4.845.926v-3.074c0-3.2-.676-5.43-1.98-6.734C26.061 32.633 23.788 32 20.546 32c-1.473 0-2.988.168-4.547.547a33.416 33.416 0 0 0-4.547 1.433c-.676.293-1.18.461-1.473.547-.296.082-.507.125-.675.125-.59 0-.883-.422-.883-1.304v-2.063c0-.676.082-1.18.293-1.476.21-.293.59-.586 1.18-.883 1.472-.758 3.242-1.39 5.304-1.895 2.063-.547 4.254-.8 6.57-.8 5.008 0 8.672 1.136 11.032 3.41 2.316 2.273 3.492 5.726 3.492 10.359v13.64Zm-17.094 6.403c1.387 0 2.82-.254 4.336-.758 1.516-.508 2.863-1.433 4-2.695.672-.8 1.18-1.684 1.43-2.695.254-1.012.422-2.23.422-3.665v-1.765a34.401 34.401 0 0 0-3.871-.719 31.816 31.816 0 0 0-3.961-.25c-2.82 0-4.883.547-6.274 1.684-1.387 1.136-2.062 2.734-2.062 4.84 0 1.98.504 3.453 1.558 4.464 1.012 1.051 2.485 1.559 4.422 1.559Zm33.809 4.547c-.758 0-1.262-.125-1.598-.422-.34-.254-.633-.84-.887-1.64L40.715 29.98c-.25-.843-.38-1.39-.38-1.687 0-.672.337-1.05 1.013-1.05h4.125c.8 0 1.347.124 1.644.421.336.25.59.84.84 1.64l7.074 27.876 6.57-27.875c.208-.84.462-1.39.797-1.64.34-.255.93-.423 1.688-.423h3.367c.8 0 1.348.125 1.684.422.336.25.633.84.8 1.64l6.653 28.212 7.285-28.211c.25-.84.547-1.39.84-1.64.336-.255.887-.423 1.644-.423h3.914c.676 0 1.055.336 1.055 1.051 0 .21-.043.422-.086.676-.043.254-.125.59-.293 1.05L80.801 62.57c-.254.84-.547 1.387-.887 1.64-.336.255-.883.423-1.598.423h-3.62c-.801 0-1.348-.13-1.684-.422-.34-.297-.633-.844-.801-1.684l-6.527-27.16-6.485 27.117c-.21.844-.46 1.391-.8 1.684-.337.297-.926.422-1.684.422Zm54.105 1.137c-2.187 0-4.379-.254-6.484-.758-2.106-.504-3.746-1.055-4.84-1.684-.676-.379-1.137-.8-1.305-1.18a2.919 2.919 0 0 1-.254-1.18v-2.148c0-.882.336-1.304.97-1.304.25 0 .503.043.757.129.25.082.629.25 1.05.418a23.102 23.102 0 0 0 4.634 1.476c1.683.336 3.324.504 5.011.504 2.653 0 4.715-.465 6.145-1.39 1.433-.926 2.191-2.274 2.191-4 0-1.18-.379-2.145-1.136-2.946-.758-.8-2.192-1.516-4.254-2.191l-6.106-1.895c-3.074-.969-5.348-2.398-6.734-4.293-1.39-1.855-2.106-3.918-2.106-6.105 0-1.77.38-3.328 1.137-4.676a10.829 10.829 0 0 1 3.031-3.453c1.262-.965 2.696-1.684 4.38-2.188 1.683-.504 3.452-.715 5.304-.715.926 0 1.894.043 2.82.168.969.125 1.852.293 2.738.461.84.211 1.641.422 2.399.676.758.254 1.348.504 1.77.758.59.336 1.011.672 1.261 1.05.254.34.379.802.379 1.391v1.98c0 .884-.336 1.348-.969 1.348-.336 0-.883-.171-1.597-.507-2.403-1.094-5.098-1.641-8.086-1.641-2.399 0-4.293.379-5.598 1.18-1.309.797-1.98 2.02-1.98 3.746 0 1.18.421 2.191 1.261 2.988.844.8 2.403 1.602 4.633 2.316l5.98 1.895c3.032.969 5.22 2.316 6.524 4.043 1.305 1.727 1.938 3.707 1.938 5.895 0 1.812-.38 3.453-1.094 4.882-.758 1.434-1.77 2.696-3.074 3.707-1.305 1.051-2.864 1.809-4.672 2.36-1.895.586-3.875.883-6.024.883Zm0 0" />
      <path fill="#FF9900" d="M118 73.348c-4.432.063-9.664 1.052-13.621 3.832-1.223.883-1.012 2.062.336 1.894 4.508-.547 14.44-1.726 16.21.547 1.77 2.23-1.976 11.62-3.663 15.79-.504 1.26.59 1.769 1.726.8 7.41-6.231 9.348-19.242 7.832-21.137-.757-.925-4.388-1.79-8.82-1.726zM1.63 75.859c-.927.116-1.347 1.236-.368 2.121 16.508 14.902 38.359 23.872 62.613 23.872 17.305 0 37.43-5.43 51.281-15.66 2.273-1.688.297-4.254-2.02-3.204-15.534 6.57-32.421 9.77-47.788 9.77-22.778 0-44.8-6.273-62.653-16.633-.39-.231-.755-.304-1.064-.266z" />
    </svg>
  ),

  university: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
      {/* Graduation cap */}
      <path d="M24 11L42 19.5 24 28 6 19.5 24 11z" fill="white" />
      <path d="M13 23.6V31c0 2.9 4.9 5.2 11 5.2s11-2.3 11-5.2v-7.4L24 28.8 13 23.6z" fill="white" opacity="0.85" />
      {/* Tassel */}
      <line x1="38.5" y1="21.2" x2="38.5" y2="31" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="38.5" cy="32.4" r="1.8" fill="white" />
    </svg>
  ),
};

// Default export: Solid Vibrant icons
export default Variant1;

