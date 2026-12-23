const symbols = {
  inicio: <>
    <path fill="#06112d" d="M4 1h17v1h1v14h-1v1h-3v1h4v2h1v3H1v-3h1v-2h4v-1H3V2h1z"/>
    <path fill="#9eb8fa" d="M4 2h17v14H4zm3 15h10v1H7zm-4 2h18v1H3zm-1 1h20v2H2z"/>
    <path fill="#f5f3ff" d="M4 2h16v1H5v12H4zm-2 18h18v1H2z"/>
    <path fill="#5366ae" d="M20 3h1v13H5v-1h15zM3 21h18v1H3z"/>
    <path fill="#091d49" d="M6 4h13v9H6zm8 10h4v1h-4z"/>
    <path fill="#75fff7" d="M9 6h1v3H9zm6 0h1v3h-1zm-5 4h1v1h-1zm4 0h1v1h-1zm-3 1h3v1h-3z"/>
  </>,
  projetos: <>
    <path fill="#170d31" d="M2 4h8v1h2v1h9v1h1v3h2v4h-1v4h-1v2h-1v1H1v-1H0V5h2z"/>
    <path fill="#ed8e32" d="M1 5h9v1h1v1h10v4L3 19H1z"/>
    <path fill="#fff5ae" d="M1 5h8v1H2v10H1z"/>
    <path fill="#fefefe" d="M5 8h14v5H5z"/>
    <path fill="#fff5aa" d="M4 10h19v4h-1v4h-1v2H2v-4h1v-4h1z"/>
    <path fill="#ffca50" d="M5 11h18v2h-1v4h-1v3H3v-4h1v-4h1z"/>
    <path fill="#e98e30" d="M22 12h1v2h-1v4h-1v2H3v-1h17v-3h1v-3h1z"/>
  </>,
  sobre: <>
    <path fill="#0a122f" d="M4 1h12v1h1v1h1v1h1v1h1v1h1v17H3V1z"/>
    <path fill="#e0ebff" d="M4 2h11v5h5v15H4z"/>
    <path fill="#82a2e2" d="M16 3v3h3zm3 4h1v15H4v-1h15zM7 17h10v1H7zm0 2h7v1H7z"/>
    <path fill="#334a96" d="M10 5h4v1h1v4h-1v1h-4v-1H9V6h1zM8 12h8v1h1v2H7v-2h1z"/>
    <path fill="#fbb678" d="M10 8h4v2h-4z"/>
  </>,
  tecnologias: <>
    <path fill="#08132d" d="M1 3h22v1h1v17H0V4h1z"/>
    <path fill="#75dfd7" d="M1 4h22v16H1z"/>
    <path fill="#1a2e56" d="M2 7h20v12H2z"/>
    <path fill="#e5ffff" d="M1 4h22v1H1zm2 1h2v1H3z"/>
    <path fill="#183869" d="M17 5h2v1h-2zm3 0h2v1h-2z"/>
    <path fill="#6affcd" d="M4 9h2v2H4zm2 2h2v2H6zm2 1h1v2H8zm-2 1h2v2H6zm-2 2h2v2H4zm6 0h8v2h-8z"/>
  </>,
  experiencia: <>
    <path fill="#120f37" d="M7 2h10v1h1v4h5v1h1v13h-1v1H1v-1H0V8h1V7h5V3h1z"/>
    <path fill="#c9beff" d="M7 3h10v4h-2V5H9v2H7zM1 8h22v13H1z"/>
    <path fill="#9173df" d="M2 9h21v12H2z"/>
    <path fill="#5446aa" d="M2 15h20v5H2z"/><path fill="#0a1437" d="M1 13h22v1H1z"/>
    <path fill="#fff399" d="M5 12h2v4H5zm12 0h2v4h-2z"/>
  </>,
  estudio: <>
    {/* Página de amostras e lápis de edição. */}
    <path fill="#091333" d="M1 3h19v18H1z"/>
    <path fill="#e0ebff" d="M2 4h17v16H2z"/>
    <path fill="#6b95ee" d="M2 4h17v3H2z"/>
    <path fill="#fff" d="M3 5h2v1H3zm3 0h2v1H6z"/>
    <path fill="#2549a9" d="M4 9h9v2H4zm0 7h5v2H4z"/>
    <path fill="#ed6487" d="M4 12h3v3H4z"/>
    <path fill="#129782" d="M8 12h3v3H8z"/>
    <g transform="translate(20 1) rotate(35)">
      <path fill="#091333" d="M0 0h5v1h1v16H5v2H4v2H3v2H2v-2H1v-2H0v-2h-1V1H0z"/>
      <path fill="#ffd973" d="M0 5h5v11H0z"/>
      <path fill="#e98e30" d="M3 5h2v11H3z"/>
      <path fill="#ff92b4" d="M0 1h5v3H0z"/>
      <path fill="#ffffd0" d="M1 17h3v2H1z"/>
    </g>
  </>,
  contato: <>
    <path fill="#091333" d="M0 5h24v16H0z"/><path fill="#ffa6b7" d="M1 6h22v14H1z"/>
    <path fill="#fff7e9" d="M1 6h22v1L12 15 1 7zM2 19l8-6 2 2 2-2 8 6z"/>
    <path fill="none" stroke="#603875" d="M1 7l11 8 11-8M1 19l8-6m14 6-8-6"/>
    <path fill="#ff587c" d="M9 11h2v1h2v-1h2v4h-1v1h-1v1h-2v-1h-1v-1H9z"/>
  </>,
}

export function PixelIcon({ name }: { name: string }) {
  return <svg viewBox="0 0 24 24" width="24" height="24" shapeRendering="crispEdges" aria-hidden="true">
    {symbols[name as keyof typeof symbols] || symbols.projetos}
  </svg>
}
