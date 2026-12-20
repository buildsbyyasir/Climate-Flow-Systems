import type { DiagramName } from '@/content/types';
/* Original technical diagrams, drawn as inline SVG so they stay sharp, light and accessible. */
const T = { fontFamily: 'Inter, sans-serif' } as const;

function TespPorts() {
  return (
    <svg viewBox="0 0 620 190" role="img" aria-label="Return duct with filter, air handler with blower and coil, and supply plenum; static pressure port 1 before the cabinet reads negative, port 2 after the coil reads positive">
      <defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="#1B6B5F" /></marker></defs>
      <rect x="40" y="70" width="190" height="50" fill="#fff" stroke="#0E2A47" strokeWidth="2" />
      <rect x="200" y="66" width="10" height="58" fill="#F4CFA9" stroke="#8A4210" />
      <rect x="230" y="40" width="160" height="110" rx="6" fill="#E8EDF2" stroke="#0E2A47" strokeWidth="2" />
      <rect x="390" y="70" width="190" height="50" fill="#fff" stroke="#0E2A47" strokeWidth="2" />
      <text x="120" y="88" textAnchor="middle" fontSize="13" fill="#1F2937" style={T}>Return duct</text>
      <text x="485" y="88" textAnchor="middle" fontSize="13" fill="#1F2937" style={T}>Supply plenum</text>
      <text x="310" y="90" textAnchor="middle" fontSize="14" fontWeight="600" fill="#0E2A47" style={T}>Air handler</text>
      <text x="310" y="110" textAnchor="middle" fontSize="12" fill="#374151" style={T}>blower + coil</text>
      <path d="M60 106h120M410 106h150" stroke="#1B6B5F" strokeWidth="2" markerEnd="url(#arr)" />
      <circle cx="220" cy="62" r="7" fill="#1E5FB4" /><text x="220" y="30" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1E5FB4" style={T}>Port 1 (−)</text>
      <circle cx="400" cy="62" r="7" fill="#1E5FB4" /><text x="400" y="30" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1E5FB4" style={T}>Port 2 (+)</text>
      <text x="205" y="145" textAnchor="middle" fontSize="11" fill="#8A4210" style={T}>filter</text>
    </svg>
  );
}

function ErvHrv() {
  return (
    <svg viewBox="0 0 620 260" role="img" aria-label="Ventilator core: fresh outdoor air passes through the core to the house while stale indoor air passes through it to outdoors, crossing without mixing; heat moves in both ERV and HRV, moisture moves only in an ERV">
      <defs><marker id="ab" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="#1E5FB4" /></marker><marker id="ao" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="#B4501E" /></marker></defs>
      <rect x="250" y="70" width="120" height="120" fill="#E8EDF2" stroke="#0E2A47" strokeWidth="2" transform="rotate(45 310 130)" />
      <text x="310" y="126" textAnchor="middle" fontSize="14" fontWeight="600" fill="#0E2A47" style={T}>Core</text>
      <text x="310" y="144" textAnchor="middle" fontSize="11" fill="#374151" style={T}>heat (+ moisture in ERV)</text>
      <path d="M40 60 L250 110" stroke="#1E5FB4" strokeWidth="3" fill="none" markerEnd="url(#ab)" />
      <path d="M370 150 L580 200" stroke="#1E5FB4" strokeWidth="3" fill="none" markerEnd="url(#ab)" />
      <path d="M580 60 L370 110" stroke="#B4501E" strokeWidth="3" fill="none" markerEnd="url(#ao)" />
      <path d="M250 150 L40 200" stroke="#B4501E" strokeWidth="3" fill="none" markerEnd="url(#ao)" />
      <text x="40" y="44" fontSize="13" fontWeight="600" fill="#1E5FB4" style={T}>Outdoor air in</text>
      <text x="580" y="226" textAnchor="end" fontSize="13" fontWeight="600" fill="#1E5FB4" style={T}>Fresh air to rooms</text>
      <text x="580" y="44" textAnchor="end" fontSize="13" fontWeight="600" fill="#B4501E" style={T}>Stale air from house</text>
      <text x="40" y="226" fontSize="13" fontWeight="600" fill="#B4501E" style={T}>Exhaust to outdoors</text>
    </svg>
  );
}

function HumidityBand() {
  const x = (rh: number) => 40 + rh * 5.4;
  return (
    <svg viewBox="0 0 620 130" role="img" aria-label="Relative humidity scale from 0 to 100 percent; 30 to 50 percent is the recommended band, above 60 percent mold and dust mites increase, below 30 percent dryness and static">
      <rect x={x(0)} y="40" width={x(100) - x(0)} height="28" rx="4" fill="#E8EDF2" />
      <rect x={x(30)} y="40" width={x(50) - x(30)} height="28" fill="#1B6B5F" />
      <rect x={x(60)} y="40" width={x(100) - x(60)} height="28" fill="#F4CFA9" />
      {[0, 20, 30, 40, 50, 60, 80, 100].map((v) => <text key={v} x={x(v)} y="88" textAnchor="middle" fontSize="12" fill="#374151" style={T}>{v}%</text>)}
      <text x={(x(30) + x(50)) / 2} y="30" textAnchor="middle" fontSize="13" fontWeight="600" fill="#1B6B5F" style={T}>Recommended 30–50%</text>
      <text x={(x(60) + x(100)) / 2} y="30" textAnchor="middle" fontSize="13" fontWeight="600" fill="#8A4210" style={T}>Mold &amp; dust-mite risk</text>
      <text x={x(13)} y="30" textAnchor="middle" fontSize="13" fontWeight="600" fill="#4B5563" style={T}>Too dry</text>
      <text x={x(50)} y="116" textAnchor="middle" fontSize="12" fill="#4B5563" style={T}>EPA: keep indoor RH below 60%</text>
    </svg>
  );
}


function RefrigerationCycle() {
  const box = (x: number, y: number, w: number, h: number, t: string, sub: string, fill: string) => (
    <g><rect x={x} y={y} width={w} height={h} rx="6" fill={fill} stroke="#0E2A47" strokeWidth="2" />
      <text x={x + w / 2} y={y + h / 2 - 2} textAnchor="middle" fontSize="14" fontWeight="600" fill="#0E2A47" style={T}>{t}</text>
      <text x={x + w / 2} y={y + h / 2 + 16} textAnchor="middle" fontSize="11" fill="#374151" style={T}>{sub}</text></g>
  );
  return (
    <svg viewBox="0 0 620 300" role="img" aria-label="Refrigeration cycle: compressor sends hot high-pressure vapor to the condenser, which releases heat; liquid passes through the metering device into the evaporator, which absorbs heat, and vapor returns to the compressor">
      <defs><marker id="rc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="#0E2A47" /></marker></defs>
      {box(210, 20, 200, 64, 'Condenser', 'releases heat · vapor → liquid', '#FCE9D6')}
      {box(210, 216, 200, 64, 'Evaporator', 'absorbs heat · liquid → vapor', '#E3F0FA')}
      {box(470, 118, 130, 64, 'Compressor', 'raises pressure', '#E8EDF2')}
      {box(20, 118, 140, 64, 'Metering device', 'drops pressure', '#E8EDF2')}
      <path d="M535 118 V52 H414" stroke="#B4501E" strokeWidth="3" fill="none" markerEnd="url(#rc)" />
      <path d="M206 52 H90 V114" stroke="#B4501E" strokeWidth="3" fill="none" markerEnd="url(#rc)" />
      <path d="M90 182 V248 H206" stroke="#1E5FB4" strokeWidth="3" fill="none" markerEnd="url(#rc)" />
      <path d="M414 248 H535 V186" stroke="#1E5FB4" strokeWidth="3" fill="none" markerEnd="url(#rc)" />
      <text x="474" y="44" fontSize="11" fill="#8A4210" style={T}>hot vapor</text>
      <text x="96" y="44" fontSize="11" fill="#8A4210" style={T}>warm liquid</text>
      <text x="96" y="270" fontSize="11" fill="#12345a" style={T}>cold liquid-vapor</text>
      <text x="440" y="270" fontSize="11" fill="#12345a" style={T}>cool vapor</text>
      <text x="310" y="152" textAnchor="middle" fontSize="12" fill="#4B5563" style={T}>Heat out at the condenser = heat absorbed + compressor work</text>
    </svg>
  );
}

function Crawlspace() {
  return (
    <svg viewBox="0 0 620 230" role="img" aria-label="Sealed crawl space cross-section: house floor above, foundation walls insulated, vents sealed, ground vapor retarder lapped up the walls, and a dehumidifier keeping humidity below 60 percent">
      <rect x="20" y="30" width="580" height="18" fill="#C9D2DC" />
      <text x="310" y="24" textAnchor="middle" fontSize="12" fill="#374151" style={T}>Floor framing above (house)</text>
      <rect x="20" y="48" width="26" height="150" fill="#9CA3AF" /><rect x="574" y="48" width="26" height="150" fill="#9CA3AF" />
      <rect x="46" y="60" width="8" height="130" fill="#F4CFA9" /><rect x="566" y="60" width="8" height="130" fill="#F4CFA9" />
      <rect x="20" y="198" width="580" height="22" fill="#B08968" />
      <path d="M54 186 H566" stroke="#1E5FB4" strokeWidth="4" /><path d="M54 186 V150 M566 186 V150" stroke="#1E5FB4" strokeWidth="4" />
      <rect x="22" y="82" width="22" height="16" fill="#0E2A47" /><text x="60" y="94" fontSize="11" fill="#0E2A47" style={T}>vent sealed</text>
      <rect x="400" y="140" width="80" height="44" rx="4" fill="#E8EDF2" stroke="#0E2A47" strokeWidth="2" />
      <text x="440" y="166" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0E2A47" style={T}>Dehumidifier</text>
      <text x="180" y="176" fontSize="12" fill="#1E5FB4" fontWeight="600" style={T}>Class I vapor retarder, seams lapped 6 in</text>
      <text x="70" y="130" fontSize="11" fill="#8A4210" style={T}>wall insulation</text>
      <text x="310" y="120" textAnchor="middle" fontSize="13" fontWeight="600" fill="#1B6B5F" style={T}>Target: below 60% RH</text>
    </svg>
  );
}

export function Diagram({ name }: { name: DiagramName }) {
  if (name === 'refrigeration-cycle') return <RefrigerationCycle />;
  if (name === 'crawlspace') return <Crawlspace />;
  if (name === 'tesp-ports') return <TespPorts />;
  if (name === 'erv-hrv') return <ErvHrv />;
  return <HumidityBand />;
}
