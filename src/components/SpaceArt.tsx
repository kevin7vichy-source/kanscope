type Kind = "virtual" | "cowork" | "serviced";

type Props = {
  kind: Kind;
  label: string;
  badge: string;
};

export function SpaceArt({ kind, label, badge }: Props) {
  return (
    <div className="space-art-wrap">
      <span className="badge-demo">{badge}</span>
      {kind === "virtual" ? (
        <svg viewBox="0 0 800 544" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={label}>
          <rect width="800" height="544" fill="#e8eaed" />
          <rect x="0" y="0" width="800" height="360" fill="#f4f5f7" />
          <rect x="0" y="360" width="800" height="184" fill="#dde0e4" />
          <rect x="72" y="88" width="420" height="272" fill="#ffffff" stroke="#d4d7dc" strokeWidth="1" />
          <rect x="104" y="120" width="356" height="200" fill="#f4f5f7" />
          <line x1="104" y1="186" x2="460" y2="186" stroke="#d4d7dc" strokeWidth="1" />
          <line x1="104" y1="252" x2="460" y2="252" stroke="#d4d7dc" strokeWidth="1" />
          <rect x="540" y="200" width="188" height="248" fill="#ffffff" stroke="#d4d7dc" strokeWidth="1" />
          <rect x="564" y="224" width="140" height="88" fill="#e8eaed" />
          <rect x="564" y="328" width="140" height="16" fill="#d4d7dc" />
          <rect x="564" y="356" width="96" height="8" fill="#c8ccd3" />
        </svg>
      ) : kind === "cowork" ? (
        <svg viewBox="0 0 800 544" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={label}>
          <rect width="800" height="544" fill="#e6e8ec" />
          <rect x="0" y="0" width="800" height="300" fill="#f4f5f7" />
          <g fill="none" stroke="#d0d3d8" strokeWidth="2">
            <line x1="560" y1="36" x2="560" y2="300" />
            <line x1="620" y1="36" x2="620" y2="300" />
            <line x1="680" y1="36" x2="680" y2="300" />
            <line x1="740" y1="36" x2="740" y2="300" />
          </g>
          <rect x="0" y="300" width="800" height="244" fill="#d8dbe0" />
          <rect x="48" y="348" width="280" height="16" fill="#ffffff" />
          <rect x="48" y="364" width="280" height="88" fill="#f7f8f9" stroke="#cdd0d5" strokeWidth="1" />
          <rect x="360" y="348" width="280" height="16" fill="#ffffff" />
          <rect x="360" y="364" width="280" height="88" fill="#f7f8f9" stroke="#cdd0d5" strokeWidth="1" />
          <rect x="48" y="472" width="72" height="44" fill="#ffffff" />
          <rect x="360" y="472" width="72" height="44" fill="#ffffff" />
          <rect x="688" y="348" width="64" height="136" fill="#eef0f3" stroke="#cdd0d5" strokeWidth="1" />
        </svg>
      ) : (
        <svg viewBox="0 0 800 544" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={label}>
          <rect width="800" height="544" fill="#e4e6ea" />
          <polygon points="0,80 800,40 800,544 0,544" fill="#f0f1f4" />
          <polygon points="80,140 520,110 520,430 80,470" fill="#ffffff" stroke="#d0d3d8" strokeWidth="1" />
          <polygon points="140,190 340,174 340,330 140,348" fill="#f4f5f7" stroke="#d8dbe0" strokeWidth="1" />
          <line x1="240" y1="182" x2="240" y2="339" stroke="#e2e4e8" strokeWidth="1" />
          <line x1="140" y1="268" x2="340" y2="252" stroke="#e2e4e8" strokeWidth="1" />
          <rect x="560" y="160" width="160" height="320" fill="#ffffff" stroke="#c8ccd3" strokeWidth="1.5" />
          <rect x="610" y="300" width="14" height="14" fill="#d0d3d8" />
          <rect x="580" y="180" width="120" height="90" fill="#eef0f3" />
          <rect x="80" y="488" width="640" height="56" fill="#d8dbe0" />
        </svg>
      )}
    </div>
  );
}
