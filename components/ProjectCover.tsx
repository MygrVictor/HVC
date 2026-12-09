import type { CoverKind } from "@/data/projects";

const NAVY = "#18265a";
const TEAL = "#0f6088";
const MIST = "#eaf1f7";
const SKY = "#cfe3f3";

/** Boîte avec un libellé, utilisée dans les schémas. */
function Box({
  x,
  y,
  w,
  h,
  label,
  fill = "#fff",
  color = NAVY,
  size = 26,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  fill?: string;
  color?: string;
  size?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={fill} />
      <text
        x={x + w / 2}
        y={y + h / 2 + size * 0.35}
        textAnchor="middle"
        fontSize={size}
        fontWeight={700}
        fill={color}
      >
        {label}
      </text>
    </g>
  );
}

/** Flèche horizontale. */
function Arrow({ x1, x2, y, color = "#fff" }: { x1: number; x2: number; y: number; color?: string }) {
  return (
    <g stroke={color} strokeWidth={4} strokeLinecap="round" fill="none">
      <line x1={x1} y1={y} x2={x2 - 4} y2={y} />
      <path d={`M${x2 - 18} ${y - 12}L${x2} ${y}L${x2 - 18} ${y + 12}`} />
    </g>
  );
}

/** Fenêtre de navigateur vide. */
function Browser({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: React.ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill="#fff" />
      <path d={`M${x} ${y + 14}a14 14 0 0 1 14-14h${w - 28}a14 14 0 0 1 14 14v34H${x}z`} fill={SKY} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 26 + i * 20} cy={y + 24} r={6} fill="#fff" />
      ))}
      {children}
    </g>
  );
}

const scenes: Record<CoverKind, React.ReactNode> = {
  // Site <-> Kaze <-> transport
  api: (
    <>
      <rect width={800} height={600} fill={NAVY} />
      <Box x={60} y={250} w={190} h={100} label="Le site" />
      <circle cx={400} cy={300} r={78} fill={TEAL} />
      <text x={400} y={296} textAnchor="middle" fontSize={34} fontWeight={800} fill="#fff">Kaze</text>
      <text x={400} y={328} textAnchor="middle" fontSize={20} fill="#fff" opacity={0.85}>API de transport</text>
      <Box x={550} y={250} w={190} h={100} label="Transport" />
      <Arrow x1={256} x2={316} y={300} />
      <Arrow x1={484} x2={544} y={300} />
    </>
  ),
  // logiciel métier : trois espaces reliés à Kaze
  metier: (
    <>
      <rect width={800} height={600} fill={NAVY} />
      {["Espace client", "Back-office", "Convoyeurs"].map((label, i) => (
        <g key={label}>
          <Box x={60} y={120 + i * 135} w={250} h={90} label={label} size={24} />
          <path
            d={`M316 ${165 + i * 135}C410 ${165 + i * 135} 420 300 494 300`}
            stroke="#fff"
            strokeWidth={4}
            fill="none"
            opacity={0.85}
          />
        </g>
      ))}
      <circle cx={590} cy={300} r={96} fill={TEAL} />
      <text x={590} y={296} textAnchor="middle" fontSize={34} fontWeight={800} fill="#fff">Kaze</text>
      <text x={590} y={328} textAnchor="middle" fontSize={20} fill="#fff" opacity={0.85}>API de transport</text>
    </>
  ),
  // réservation et paiement en ligne
  reservation: (
    <>
      <rect width={800} height={600} fill={MIST} />
      <Browser x={110} y={90} w={580} h={420}>
        <text x={150} y={184} fontSize={26} fontWeight={700} fill={NAVY}>Réserver</text>
        {Array.from({ length: 21 }, (_, i) => {
          const picked = i === 9 || i === 10 || i === 11;
          return (
            <rect
              key={i}
              x={150 + (i % 7) * 44}
              y={210 + Math.floor(i / 7) * 44}
              width={36}
              height={36}
              rx={6}
              fill={picked ? TEAL : SKY}
            />
          );
        })}
        <rect x={490} y={170} width={170} height={210} rx={10} fill={MIST} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={510} y={196 + i * 34} width={130 - i * 30} height={12} rx={6} fill={NAVY} opacity={0.45} />
        ))}
        <rect x={510} y={320} width={130} height={40} rx={20} fill={NAVY} />
        <text x={575} y={347} textAnchor="middle" fontSize={20} fontWeight={700} fill="#fff">Payer</text>
        <rect x={150} y={360} width={290} height={12} rx={6} fill={NAVY} opacity={0.3} />
        <rect x={150} y={384} width={220} height={12} rx={6} fill={NAVY} opacity={0.3} />
        <rect x={150} y={430} width={510} height={52} rx={8} fill={SKY} />
      </Browser>
    </>
  ),
  // Ankorstore -> caisse
  sync: (
    <>
      <rect width={800} height={600} fill={TEAL} />
      <Box x={50} y={230} w={230} h={140} label="Ankorstore" size={30} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={70} y={250 + i * 30} width={190 - i * 40} height={10} rx={5} fill={SKY} opacity={0.9} />
      ))}
      <Arrow x1={300} x2={500} y={300} />
      <text x={400} y={270} textAnchor="middle" fontSize={22} fontWeight={600} fill="#fff">Commandes</text>
      <Box x={520} y={230} w={230} h={140} label="Caisse" size={30} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={540} y={250 + i * 30} width={190 - i * 40} height={10} rx={5} fill={SKY} opacity={0.9} />
      ))}
    </>
  ),
  // fichier Excel -> boutique
  import: (
    <>
      <rect width={800} height={600} fill={MIST} />
      <rect x={50} y={150} width={280} height={300} rx={12} fill="#fff" stroke={TEAL} strokeWidth={3} />
      <rect x={50} y={150} width={280} height={48} rx={12} fill={TEAL} />
      <text x={190} y={183} textAnchor="middle" fontSize={24} fontWeight={700} fill="#fff">catalogue.xlsx</text>
      {[0, 1, 2, 3, 4].map((r) => (
        <g key={r}>
          <line x1={50} y1={198 + r * 50} x2={330} y2={198 + r * 50} stroke={SKY} strokeWidth={2} />
          <rect x={66} y={214 + r * 50} width={80} height={12} rx={6} fill={NAVY} opacity={0.7} />
          <rect x={170} y={214 + r * 50} width={50} height={12} rx={6} fill={NAVY} opacity={0.35} />
        </g>
      ))}
      <Arrow x1={350} x2={440} y={300} color={TEAL} />
      <Browser x={460} y={130} w={290} h={340}>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x={480 + (i % 2) * 130} y={200 + Math.floor(i / 2) * 130} width={115} height={80} rx={8} fill={SKY} />
            <rect x={480 + (i % 2) * 130} y={288 + Math.floor(i / 2) * 130} width={80} height={10} rx={5} fill={NAVY} opacity={0.7} />
          </g>
        ))}
      </Browser>
    </>
  ),
  // site vitrine
  site: (
    <>
      <rect width={800} height={600} fill={SKY} />
      <Browser x={110} y={90} w={580} h={420}>
        <rect x={134} y={160} width={532} height={130} rx={8} fill={TEAL} />
        <rect x={160} y={190} width={230} height={22} rx={11} fill="#fff" />
        <rect x={160} y={226} width={150} height={12} rx={6} fill="#fff" opacity={0.7} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={134 + i * 182} y={316} width={168} height={160} rx={8} fill={MIST} />
        ))}
      </Browser>
    </>
  ),
  // caisse du magasin -> boutique en ligne
  boutique: (
    <>
      <rect width={800} height={600} fill={MIST} />
      <Box x={40} y={240} w={200} h={120} label="Caisse" size={30} fill={NAVY} color="#fff" />
      <text x={140} y={392} textAnchor="middle" fontSize={20} fontWeight={600} fill={NAVY}>du magasin</text>
      <Arrow x1={256} x2={330} y={300} color={TEAL} />
      <Browser x={350} y={110} w={410} h={380}>
        <rect x={650} y={128} width={90} height={32} rx={16} fill={TEAL} />
        <text x={695} y={150} textAnchor="middle" fontSize={17} fontWeight={700} fill="#fff">Panier</text>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <rect x={372 + (i % 3) * 126} y={182 + Math.floor(i / 3) * 150} width={112} height={92} rx={8} fill={SKY} />
            <rect x={372 + (i % 3) * 126} y={284 + Math.floor(i / 3) * 150} width={84} height={10} rx={5} fill={NAVY} opacity={0.7} />
            <rect x={372 + (i % 3) * 126} y={302 + Math.floor(i / 3) * 150} width={44} height={10} rx={5} fill={TEAL} />
          </g>
        ))}
      </Browser>
    </>
  ),
  // site bilingue
  bilingue: (
    <>
      <rect width={800} height={600} fill={NAVY} />
      <Browser x={110} y={90} w={580} h={420}>
        <rect x={134} y={160} width={532} height={190} rx={8} fill={MIST} />
        <rect x={160} y={196} width={260} height={24} rx={12} fill={NAVY} />
        <rect x={160} y={236} width={190} height={12} rx={6} fill={NAVY} opacity={0.4} />
        <rect x={160} y={260} width={230} height={12} rx={6} fill={NAVY} opacity={0.4} />
        <rect x={560} y={176} width={88} height={40} rx={20} fill="#fff" />
        <rect x={560} y={176} width={44} height={40} rx={20} fill={TEAL} />
        <text x={582} y={203} textAnchor="middle" fontSize={20} fontWeight={700} fill="#fff">FR</text>
        <text x={626} y={203} textAnchor="middle" fontSize={20} fontWeight={700} fill={NAVY}>EN</text>
        {[0, 1].map((i) => (
          <rect key={i} x={134 + i * 272} y={376} width={260} height={100} rx={8} fill={SKY} />
        ))}
      </Browser>
    </>
  ),
};

/** Visuel d'un projet : schéma dessiné de ce qu'il fait, au format 4/3. */
export default function ProjectCover({
  kind,
  title,
  className = "",
}: {
  kind: CoverKind;
  title: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 800 600"
      role="img"
      aria-label={`Schéma du projet ${title}`}
      className={`block h-full w-full ${className}`}
      fontFamily="inherit"
      preserveAspectRatio="xMidYMid slice"
    >
      {scenes[kind]}
    </svg>
  );
}
