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

function PhChart() {
  return (
    <svg viewBox="0 0 620 340" role="img" aria-label="Pressure-enthalpy diagram for R-410A with the saturation dome and a cooling cycle: compression from point 1 to 2, condensing at 115 degrees F from 2 to 3, expansion from 3 to 4 and evaporation at 40 degrees F from 4 back to 1">
      <rect x="70" y="24" width="530" height="272" fill="#FFFFFF" stroke="#9CA3AF" />
      <line x1="138.4" y1="296" x2="138.4" y2="24" stroke="#E5E7EB" /><text x="138.4" y="312" textAnchor="middle" fontSize="11" fill="#4B5563" style={T}>80</text><line x1="206.8" y1="296" x2="206.8" y2="24" stroke="#E5E7EB" /><text x="206.8" y="312" textAnchor="middle" fontSize="11" fill="#4B5563" style={T}>100</text><line x1="275.2" y1="296" x2="275.2" y2="24" stroke="#E5E7EB" /><text x="275.2" y="312" textAnchor="middle" fontSize="11" fill="#4B5563" style={T}>120</text><line x1="343.5" y1="296" x2="343.5" y2="24" stroke="#E5E7EB" /><text x="343.5" y="312" textAnchor="middle" fontSize="11" fill="#4B5563" style={T}>140</text><line x1="411.9" y1="296" x2="411.9" y2="24" stroke="#E5E7EB" /><text x="411.9" y="312" textAnchor="middle" fontSize="11" fill="#4B5563" style={T}>160</text><line x1="480.3" y1="296" x2="480.3" y2="24" stroke="#E5E7EB" /><text x="480.3" y="312" textAnchor="middle" fontSize="11" fill="#4B5563" style={T}>180</text><line x1="548.7" y1="296" x2="548.7" y2="24" stroke="#E5E7EB" /><text x="548.7" y="312" textAnchor="middle" fontSize="11" fill="#4B5563" style={T}>200</text>
      <line x1="70" y1="275.7" x2="600" y2="275.7" stroke="#E5E7EB" /><text x="64" y="279.7" textAnchor="end" fontSize="11" fill="#4B5563" style={T}>50</text><line x1="70" y1="212.8" x2="600" y2="212.8" stroke="#E5E7EB" /><text x="64" y="216.8" textAnchor="end" fontSize="11" fill="#4B5563" style={T}>100</text><line x1="70" y1="149.9" x2="600" y2="149.9" stroke="#E5E7EB" /><text x="64" y="153.9" textAnchor="end" fontSize="11" fill="#4B5563" style={T}>200</text><line x1="70" y1="86.9" x2="600" y2="86.9" stroke="#E5E7EB" /><text x="64" y="90.9" textAnchor="end" fontSize="11" fill="#4B5563" style={T}>400</text><line x1="70" y1="36.1" x2="600" y2="36.1" stroke="#E5E7EB" /><text x="64" y="40.1" textAnchor="end" fontSize="11" fill="#4B5563" style={T}>700</text>
      <defs><clipPath id="phclip"><rect x="70" y="24" width="530" height="272" /></clipPath></defs>
      <path d="M85.3 314.8 L89.0 307.9 L92.7 301.1 L96.4 294.4 L100.1 287.8 L103.9 281.4 L107.6 275.0 L111.4 268.7 L115.2 262.6 L118.9 256.5 L122.8 250.5 L126.6 244.6 L130.4 238.8 L134.3 233.1 L138.1 227.5 L142.0 222.0 L145.9 216.5 L149.9 211.1 L153.8 205.8 L157.8 200.6 L161.8 195.4 L165.8 190.4 L169.9 185.3 L173.9 180.4 L178.0 175.5 L182.1 170.7 L186.3 165.9 L190.5 161.2 L194.7 156.6 L199.0 152.0 L203.2 147.5 L207.6 143.0 L211.9 138.6 L216.3 134.2 L220.8 129.9 L225.2 125.7 L229.8 121.5 L234.4 117.3 L239.0 113.2 L243.7 109.1 L248.4 105.1 L253.2 101.1 L258.1 97.2 L263.1 93.3 L268.1 89.4 L273.3 85.6 L278.5 81.8 L283.9 78.0 L289.3 74.3 L295.0 70.6 L300.7 67.0 L306.7 63.3 L313.0 59.8 L319.5 56.2 L326.4 52.7 L333.9 49.1 L342.2 45.7 L351.7 42.2 L364.0 38.7 L389.2 35.3 L420.9 35.3 L441.9 38.7 L452.0 42.2 L459.0 45.7 L464.4 49.1 L468.8 52.7 L472.4 56.2 L475.5 59.8 L478.1 63.3 L480.3 67.0 L482.3 70.6 L483.9 74.3 L485.4 78.0 L486.7 81.8 L487.7 85.6 L488.6 89.4 L489.4 93.3 L490.1 97.2 L490.6 101.1 L491.0 105.1 L491.3 109.1 L491.6 113.2 L491.7 117.3 L491.8 121.5 L491.7 125.7 L491.7 129.9 L491.5 134.2 L491.3 138.6 L491.0 143.0 L490.7 147.5 L490.3 152.0 L489.9 156.6 L489.4 161.2 L488.9 165.9 L488.3 170.7 L487.7 175.5 L487.0 180.4 L486.4 185.3 L485.6 190.4 L484.9 195.4 L484.1 200.6 L483.3 205.8 L482.4 211.1 L481.5 216.5 L480.6 222.0 L479.7 227.5 L478.7 233.1 L477.7 238.8 L476.7 244.6 L475.7 250.5 L474.6 256.5 L473.6 262.6 L472.5 268.7 L471.3 275.0 L470.2 281.4 L469.1 287.8 L467.9 294.4 L466.7 301.1 L465.5 307.9 L464.2 314.8" fill="#EAF2FB" stroke="#1E5FB4" strokeWidth="2.5" clipPath="url(#phclip)" />
      <path d="M561.8 85.4 H257.2 V186.9 H495.5" fill="none" stroke="#B4501E" strokeWidth="3" />
      <path d="M495.5 186.9 L501.3 177.6 L507.1 168.4 L513.0 159.2 L519.0 150.0 L525.0 140.7 L531.1 131.5 L537.1 122.3 L543.3 113.0 L549.4 103.8 L555.6 94.6 L561.8 85.4" fill="none" stroke="#B4501E" strokeWidth="3" strokeDasharray="7 4" />
      <circle cx="495.5" cy="186.9" r="4.5" fill="#B4501E" /><text x="503.5" y="202.9" fontSize="13" fontWeight="700" fill="#B4501E" style={T}>1</text><circle cx="561.8" cy="85.4" r="4.5" fill="#B4501E" /><text x="569.8" y="79.4" fontSize="13" fontWeight="700" fill="#B4501E" style={T}>2</text><circle cx="257.2" cy="85.4" r="4.5" fill="#B4501E" /><text x="243.2" y="79.4" fontSize="13" fontWeight="700" fill="#B4501E" style={T}>3</text><circle cx="257.2" cy="186.9" r="4.5" fill="#B4501E" /><text x="243.2" y="202.9" fontSize="13" fontWeight="700" fill="#B4501E" style={T}>4</text>
      <text x="83.7" y="56.4" fontSize="11" fill="#12345a" style={T}>subcooled</text>
      <text x="83.7" y="69.4" fontSize="11" fill="#12345a" style={T}>liquid</text>
      <text x="343.5" y="164.6" textAnchor="middle" fontSize="12" fontWeight="600" fill="#12345a" style={T}>liquid + vapor</text>
      <text x="548.7" y="245.2" textAnchor="middle" fontSize="11" fill="#12345a" style={T}>superheated</text>
      <text x="548.7" y="258.2" textAnchor="middle" fontSize="11" fill="#12345a" style={T}>vapor</text>
      <text x="377.7" y="77.4" textAnchor="middle" fontSize="11" fill="#8A4210" style={T}>condensing 115°F</text>
      <text x="377.7" y="202.9" textAnchor="middle" fontSize="11" fill="#12345a" style={T}>evaporating 40°F</text>
      <text x="335" y="334" textAnchor="middle" fontSize="12" fill="#374151" style={T}>Enthalpy, Btu/lb (IIR reference)</text>
      <text x="16" y="160" textAnchor="middle" fontSize="12" fill="#374151" transform="rotate(-90 16 160)" style={T}>Pressure, psia (log)</text>
    </svg>
  );
}

export function Diagram({ name }: { name: DiagramName }) {
  if (name === 'refrigeration-cycle') return <RefrigerationCycle />;
  if (name === 'crawlspace') return <Crawlspace />;
  if (name === 'ph-chart') return <PhChart />;
  if (name === 'tesp-ports') return <TespPorts />;
  if (name === 'erv-hrv') return <ErvHrv />;
  return <HumidityBand />;
}
