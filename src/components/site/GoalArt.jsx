// Cartoon pictures for the home page's goal stories, drawn in SVG so they need no image files and stay
// sharp on any screen. A real picture dropped in as public/images/goal-<key>.webp (or .jpg / .png) is
// shown instead (see the home page).

const SKIN = ["#e9b48a", "#d89f74", "#c98b5f"];
const INK = "#2a1f1a";

function Face({ glasses }) {
  return (
    <>
      <circle cx="-4" cy="-67" r="1.5" fill={INK} />
      <circle cx="4" cy="-67" r="1.5" fill={INK} />
      <circle cx="-7.5" cy="-62" r="2.2" fill="#f08b84" opacity="0.45" />
      <circle cx="7.5" cy="-62" r="2.2" fill="#f08b84" opacity="0.45" />
      <path d="M-4 -61.5 Q0 -58 4 -61.5" stroke="#7a3b2e" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {glasses ? (
        <g stroke={INK} strokeWidth="1" fill="none">
          <circle cx="-4" cy="-67" r="3.2" />
          <circle cx="4" cy="-67" r="3.2" />
          <path d="M-0.8 -67 H0.8" />
        </g>
      ) : null}
    </>
  );
}

/**
 * One person, drawn around their feet at (x, y). kind: man | woman | elderMan | elderWoman | boy | girl.
 * armUp raises the right arm (to hold something); hold is drawn at that hand.
 */
function Person({ x, y, s = 1, kind = "man", skin = SKIN[0], top = "#1f7a45", bottom = "#33413a", hair = INK, armUp = false, hat = null, hold = null }) {
  const woman = kind === "woman" || kind === "elderWoman" || kind === "girl";
  const elder = kind === "elderMan" || kind === "elderWoman";
  const hairColor = elder ? "#d7d4cf" : hair;
  const hand = armUp ? [19, -68] : [15, -29];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="1" rx="15" ry="3" fill="#000" opacity="0.1" />
      {woman ? (
        <>
          <path d="M-13 -66 C-14 -83 14 -83 13 -66 L13 -50 L-13 -50 Z" fill={hairColor} />
          <path d="M-10 -55 L10 -55 L15 -4 Q0 1 -15 -4 Z" fill={top} />
          <path d="M-10 -55 L10 -55 L15 -4" fill="none" stroke="#e0b24a" strokeWidth="1.6" opacity="0.8" />
          <ellipse cx="-5" cy="-1" rx="4" ry="2" fill={INK} />
          <ellipse cx="5" cy="-1" rx="4" ry="2" fill={INK} />
        </>
      ) : (
        <>
          <rect x="-8" y="-28" width="6.5" height="27" rx="3" fill={bottom} />
          <rect x="1.5" y="-28" width="6.5" height="27" rx="3" fill={bottom} />
          <ellipse cx="-5" cy="-1" rx="4.5" ry="2.2" fill={INK} />
          <ellipse cx="5" cy="-1" rx="4.5" ry="2.2" fill={INK} />
          <rect x="-11" y="-55" width="22" height="31" rx="8" fill={top} />
        </>
      )}
      <path d="M-9 -51 Q-17 -41 -15 -31" stroke={top} strokeWidth="6.5" fill="none" strokeLinecap="round" />
      <circle cx="-15" cy="-29" r="3.2" fill={skin} />
      <path d={armUp ? "M9 -51 Q17 -57 19 -65" : "M9 -51 Q17 -41 15 -31"} stroke={top} strokeWidth="6.5" fill="none" strokeLinecap="round" />
      <circle cx={hand[0]} cy={hand[1]} r="3.2" fill={skin} />
      <rect x="-3" y="-59" width="6" height="6" fill={skin} />
      <circle cx="0" cy="-67" r="11" fill={skin} />
      {woman ? (
        <>
          <path d="M-11 -68 C-11 -81 11 -81 11 -68 C6 -75 -3 -76 -11 -68 Z" fill={hairColor} />
          <circle cx="0" cy="-72" r="1.1" fill="#c8102e" />
        </>
      ) : (
        <path d="M-11 -67 C-11 -81 11 -81 11 -67 C7 -74 -6 -75 -11 -67 Z" fill={hairColor} />
      )}
      <Face glasses={elder} />
      {hat}
      {hold ? <g transform={`translate(${hand[0]} ${hand[1]})`}>{hold}</g> : null}
    </g>
  );
}

const Ground = ({ fill }) => <path d="M0 128 Q120 118 240 128 V160 H0 Z" fill={fill} />;
const Spark = ({ x, y, r = 4, fill = "#e0b24a" }) => <path d={`M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3} Z`} fill={fill} />;

function Education() {
  return (
    <>
      <rect width="240" height="160" fill="#f8edd2" />
      <circle cx="190" cy="40" r="46" fill="#fff" opacity="0.5" />
      <Ground fill="#ead9ad" />
      <g>
        <path d="M140 62 L182 38 L224 62 Z" fill="#8a6414" />
        <rect x="144" y="62" width="76" height="62" fill="#fffaf0" />
        {[150, 166, 182, 198].map((cx) => <rect key={cx} x={cx} y="68" width="8" height="50" rx="2" fill="#e8d6a8" />)}
        <rect x="140" y="120" width="84" height="6" fill="#8a6414" />
        <circle cx="182" cy="52" r="5" fill="#f8edd2" />
      </g>
      <g>
        <rect x="18" y="114" width="44" height="9" rx="2" fill="#1f7a45" />
        <rect x="22" y="105" width="38" height="9" rx="2" fill="#c8102e" />
        <rect x="16" y="96" width="42" height="9" rx="2" fill="#2f6fb0" />
      </g>
      <Person
        x={98}
        y={130}
        kind="girl"
        skin={SKIN[1]}
        top="#0d3a23"
        armUp
        hat={
          <g>
            <path d="M-16 -79 L0 -86 L16 -79 L0 -72 Z" fill="#0d3a23" />
            <rect x="-8" y="-79" width="16" height="6" fill="#0d3a23" />
            <path d="M12 -80 V-70" stroke="#e0b24a" strokeWidth="1.6" />
            <circle cx="12" cy="-69" r="2" fill="#e0b24a" />
          </g>
        }
        hold={
          <g transform="rotate(-30)">
            <rect x="-4" y="-16" width="8" height="22" rx="3" fill="#fffaf0" stroke="#c99a2e" strokeWidth="1" />
            <rect x="-4.5" y="-7" width="9" height="3" fill="#c8102e" />
          </g>
        }
      />
      <Spark x={128} y={30} />
      <Spark x={60} y={40} r={3} />
      <Spark x={140} y={14} r={2.5} />
    </>
  );
}

function Marriage() {
  const marigold = (d) => <path d={d} fill="none" stroke="#f39c12" strokeWidth="5" strokeLinecap="round" strokeDasharray="0.1 6" />;
  return (
    <>
      <rect width="240" height="160" fill="#fde9e2" />
      <Ground fill="#f4cfc2" />
      <rect x="38" y="34" width="9" height="94" rx="2" fill="#c8102e" />
      <rect x="193" y="34" width="9" height="94" rx="2" fill="#c8102e" />
      <path d="M30 34 Q120 6 210 34 Q120 22 30 34 Z" fill="#e0b24a" />
      <path d="M30 34 Q50 46 70 36 Q95 48 120 36 Q145 48 170 36 Q190 46 210 34" fill="none" stroke="#c8102e" strokeWidth="3" />
      {marigold("M42 40 Q120 70 198 40")}
      {marigold("M42 40 V120")}
      {marigold("M198 40 V120")}
      <Person
        x={102}
        y={130}
        kind="man"
        skin={SKIN[0]}
        top="#f3e2b3"
        bottom="#f3e2b3"
        hat={
          <g>
            <ellipse cx="0" cy="-77" rx="13" ry="7" fill="#e4572e" />
            <path d="M-12 -76 Q0 -70 12 -76" stroke="#e0b24a" strokeWidth="1.5" fill="none" />
            <path d="M6 -82 Q12 -94 8 -98" stroke="#e0b24a" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          </g>
        }
      />
      <Person
        x={138}
        y={130}
        kind="woman"
        skin={SKIN[1]}
        top="#c8102e"
        hat={<path d="M-15 -66 C-15 -88 15 -88 15 -66 L16 -50 L-16 -50 Z" fill="#e4572e" opacity="0.55" />}
      />
      <path d="M120 54 C114 46 104 52 112 60 L120 67 L128 60 C136 52 126 46 120 54 Z" fill="#c8102e" />
      <Spark x={70} y={70} r={3} />
      <Spark x={170} y={66} r={3} />
    </>
  );
}

function Retirement() {
  return (
    <>
      <rect width="240" height="160" fill="#ffe6c7" />
      <circle cx="178" cy="98" r="34" fill="#f6a33b" />
      <circle cx="178" cy="98" r="46" fill="#f6a33b" opacity="0.25" />
      <path d="M0 108 Q60 86 120 104 Q180 90 240 106 V160 H0 Z" fill="#c9a36a" />
      <Ground fill="#b88d55" />
      <rect x="26" y="70" width="8" height="58" rx="3" fill="#7a5230" />
      <circle cx="30" cy="62" r="22" fill="#1f7a45" />
      <circle cx="16" cy="74" r="14" fill="#17633a" />
      <circle cx="44" cy="74" r="14" fill="#17633a" />
      <Person x={96} y={130} kind="elderMan" skin={SKIN[0]} top="#2f6fb0" bottom="#5a5f63" hold={<path d="M0 0 L2 36" stroke="#7a5230" strokeWidth="3" strokeLinecap="round" />} />
      <Person x={130} y={130} kind="elderWoman" skin={SKIN[1]} top="#17633a" />
      <path d="M150 40 q4 -4 8 0 q4 -4 8 0" stroke="#7a5230" strokeWidth="1.6" fill="none" />
      <path d="M190 26 q3 -3 6 0 q3 -3 6 0" stroke="#7a5230" strokeWidth="1.4" fill="none" />
    </>
  );
}

function Health() {
  return (
    <>
      <rect width="240" height="160" fill="#eef7f1" />
      <path d="M0 40 H60 L70 24 L82 58 L92 40 H240" stroke="#9fd0b1" strokeWidth="3" fill="none" strokeLinejoin="round" />
      <Ground fill="#d6ecdd" />
      <path d="M62 52 L98 40 L134 52 V82 C134 104 116 118 98 124 C80 118 62 104 62 82 Z" fill="#17633a" />
      <path d="M62 52 L98 40 L134 52 V82 C134 104 116 118 98 124 C80 118 62 104 62 82 Z" fill="none" stroke="#e0b24a" strokeWidth="3" />
      <rect x="91" y="60" width="14" height="40" rx="3" fill="#fff" />
      <rect x="78" y="73" width="40" height="14" rx="3" fill="#fff" />
      <Person x={160} y={130} kind="man" skin={SKIN[1]} top="#2f6fb0" s={0.95} />
      <Person x={208} y={130} kind="woman" skin={SKIN[0]} top="#8e44ad" s={0.95} />
      <Person x={184} y={130} kind="boy" skin={SKIN[0]} top="#e4572e" s={0.6} />
      <Person x={40} y={130} kind="girl" skin={SKIN[1]} top="#e0b24a" s={0.6} />
    </>
  );
}

function Life() {
  const drop = (x, y) => <path key={`${x}-${y}`} d={`M${x} ${y} q-3 6 0 8 q3 -2 0 -8 Z`} fill="#6aa7d8" />;
  return (
    <>
      <rect width="240" height="160" fill="#e6f0fb" />
      {[[20, 20], [40, 50], [16, 80], [212, 30], [224, 64], [200, 90], [60, 14], [182, 10]].map(([x, y]) => drop(x, y))}
      <Ground fill="#cfe0f2" />
      <path d="M50 64 Q120 -4 190 64 Z" fill="#17633a" />
      <path d="M85 64 Q120 6 155 64 Z" fill="#e0b24a" />
      <path d="M50 64 q8.75 8 17.5 0 q8.75 8 17.5 0 q8.75 8 17.5 0 q8.75 8 17.5 0 q8.75 8 17.5 0 q8.75 8 17.5 0 q8.75 8 17.5 0 q8.75 8 17.5 0 Z" fill="#e6f0fb" />
      <path d="M120 22 V64" stroke="#0d3a23" strokeWidth="2.5" />
      <path d="M120 18 V12" stroke="#0d3a23" strokeWidth="3" strokeLinecap="round" />
      <Person x={101} y={130} kind="man" skin={SKIN[0]} top="#2f6fb0" armUp />
      <Person x={142} y={130} kind="woman" skin={SKIN[1]} top="#c8102e" />
      <Person x={121} y={130} kind="girl" skin={SKIN[0]} top="#e0b24a" s={0.6} />
    </>
  );
}

function Home() {
  return (
    <>
      <rect width="240" height="160" fill="#eef7f1" />
      <circle cx="40" cy="34" r="16" fill="#f6c453" />
      <Ground fill="#cfe7d6" />
      <rect x="130" y="66" width="80" height="60" fill="#fffaf0" />
      <path d="M122 70 L170 32 L218 70 Z" fill="#a0442a" />
      <rect x="196" y="38" width="10" height="20" fill="#7a3b2e" />
      <rect x="160" y="92" width="20" height="34" rx="2" fill="#17633a" />
      <circle cx="176" cy="110" r="1.6" fill="#e0b24a" />
      <rect x="138" y="78" width="16" height="14" rx="2" fill="#9fd0e8" stroke="#7a5230" strokeWidth="1.5" />
      <rect x="186" y="78" width="16" height="14" rx="2" fill="#9fd0e8" stroke="#7a5230" strokeWidth="1.5" />
      <Person
        x={64}
        y={130}
        kind="man"
        skin={SKIN[1]}
        top="#1f7a45"
        armUp
        hold={
          <g transform="rotate(20)">
            <circle cx="0" cy="-8" r="5" fill="none" stroke="#e0b24a" strokeWidth="2.5" />
            <path d="M0 -3 V10 M0 6 H4 M0 9 H3" stroke="#e0b24a" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        }
      />
      <Person x={98} y={130} kind="woman" skin={SKIN[0]} top="#e4572e" />
      <Spark x={86} y={44} r={3.5} />
      <Spark x={108} y={30} r={2.5} />
    </>
  );
}

function Emergency() {
  return (
    <>
      <rect width="240" height="160" fill="#f8edd2" />
      <Ground fill="#ead9ad" />
      <rect x="138" y="62" width="62" height="64" rx="12" fill="#ffffff" opacity="0.7" stroke="#8a6414" strokeWidth="2" />
      <rect x="144" y="52" width="50" height="12" rx="3" fill="#8a6414" />
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse key={i} cx={169} cy={118 - i * 7} rx="20" ry="5" fill={i % 2 ? "#c99a2e" : "#e0b24a"} stroke="#8a6414" strokeWidth="0.8" />
      ))}
      <text x="169" y="94" textAnchor="middle" fontSize="18" fontWeight="800" fill="#8a6414">₹</text>
      <Person
        x={92}
        y={130}
        kind="man"
        skin={SKIN[2]}
        top="#e4572e"
        bottom="#2f6fb0"
        armUp
        hold={
          <g>
            <circle cx="4" cy="-6" r="6" fill="#e0b24a" stroke="#8a6414" strokeWidth="1" />
          </g>
        }
      />
      <circle cx="140" cy="36" r="5" fill="#e0b24a" stroke="#8a6414" strokeWidth="1" />
      <circle cx="156" cy="22" r="4" fill="#e0b24a" stroke="#8a6414" strokeWidth="1" />
      <path d="M118 46 q8 -10 18 -8" stroke="#c99a2e" strokeWidth="1.5" strokeDasharray="3 3" fill="none" />
      <Spark x={40} y={40} r={3} />
    </>
  );
}

function Business() {
  return (
    <>
      <rect width="240" height="160" fill="#eef3e6" />
      <Ground fill="#d8e4c8" />
      <rect x="96" y="50" width="128" height="76" fill="#fffaf0" />
      <rect x="96" y="30" width="128" height="16" rx="2" fill="#0d3a23" />
      <rect x="140" y="34" width="40" height="8" rx="2" fill="#e0b24a" />
      <path d="M92 46 H228 V56 q-8.5 8 -17 0 q-8.5 8 -17 0 q-8.5 8 -17 0 q-8.5 8 -17 0 q-8.5 8 -17 0 q-8.5 8 -17 0 q-8.5 8 -17 0 q-8.5 8 -17 0 Z" fill="#1f7a45" />
      {[110, 144, 178].map((x) => <rect key={x} x={x - 4} y="46" width="17" height="10" fill="#fff" opacity="0.85" />)}
      <rect x="104" y="72" width="70" height="44" rx="2" fill="#e8d6a8" />
      <path d="M104 88 H174 M104 102 H174" stroke="#8a6414" strokeWidth="2" />
      {[[110, 80, "#c8102e"], [124, 80, "#2f6fb0"], [140, 94, "#e4572e"], [154, 80, "#1f7a45"], [116, 94, "#e0b24a"], [158, 108, "#2f6fb0"], [122, 108, "#c8102e"]].map(([x, y, c]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="10" height="7" rx="1" fill={c} />
      ))}
      <rect x="184" y="76" width="30" height="50" rx="2" fill="#7a5230" />
<g transform="translate(-4 14) scale(0.85)">
      <path d="M22 26 L46 18 L70 26 V44 C70 58 58 66 46 70 C34 66 22 58 22 44 Z" fill="#e0b24a" />
      <path d="M35 43 L43 51 L58 34" stroke="#0d3a23" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <Person x={60} y={130} kind="man" skin={SKIN[0]} top="#f3e2b3" bottom="#8a6414" />
    </>
  );
}

const SCENES = { education: Education, marriage: Marriage, retirement: Retirement, health: Health, life: Life, home: Home, emergency: Emergency, business: Business };

export default function GoalArt({ kind, className = "" }) {
  const Scene = SCENES[kind];
  if (!Scene) return null;
  return (
    <svg viewBox="0 0 240 160" className={className} role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <Scene />
    </svg>
  );
}
