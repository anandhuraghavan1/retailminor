/** Smart basket illustration with scanner and display. */
export function BasketArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 300" className={className} role="img" aria-label="Smart shopping basket with barcode scanner and display">
      <ellipse cx="180" cy="274" rx="140" ry="12" fill="#18251e" opacity=".12" />
      <path d="M95 120C100 25 260 25 265 120" fill="none" stroke="#18251e" strokeWidth="10" strokeLinecap="round" />
      <g fontSize="62" textAnchor="middle">
        <text x="95" y="128">🥬</text>
        <text x="150" y="112">🥖</text>
        <text x="208" y="122">🥛</text>
        <text x="262" y="130">🍊</text>
      </g>
      <path d="M45 125h270l-28 130a18 18 0 0 1-18 14H91a18 18 0 0 1-18-14Z" fill="#174d36" />
      <rect x="35" y="116" width="290" height="22" rx="11" fill="#0f3827" />
      <g stroke="#a3c585" strokeWidth="5" strokeLinecap="round" opacity=".45">
        <path d="M90 158l12 90M130 158l6 90M230 158l-6 90M270 158l-12 90" />
      </g>
      <rect x="140" y="165" width="80" height="52" rx="8" fill="#f8f9f5" />
      <text x="180" y="187" textAnchor="middle" fontSize="11" fill="#6b7280">SCAN</text>
      <path d="M156 195v14M161 195v14M168 195v14M172 195v14M180 195v14M187 195v14M192 195v14M200 195v14M204 195v14" stroke="#18251e" strokeWidth="2.5" />
      <circle cx="180" cy="236" r="6" fill="#f4b942" />
    </svg>
  );
}
