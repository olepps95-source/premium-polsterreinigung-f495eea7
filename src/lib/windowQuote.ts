// Unit prices in cents. null means a manual quote, never a free service.
export const minimum = 4900;
export const packages = [
  ['glas','Nur Glas'],
  ['rahmen','Glas + Rahmen'],
  ['falze','Glas + Rahmen + Falze'],
] as const;
export const windows = [
  ['standard','Standardfenster',500,750,1000],
  ['double','Doppelfenster',900,1300,1700],
  ['triple','Dreiflügeliges Fenster',1300,1800,2400],
  ['balcony','Balkontür',800,1200,1600],
  ['tall','Bodentiefes Fenster',800,1100,1500],
  ['top','Fenster mit Oberlicht',800,1100,1500],
  ['terrace','Terrassentür',1000,1400,1800],
  ['roof','Dachfenster',900,1200,1700],
  ['bars','Sprossenfenster',900,1200,1700],
  ['glass','Große Glasflächen',400,550,null],
] as const;
export type Selection = { counts: Record<string,number>; tier: number; difficult: boolean };
export const initial: Selection = { counts:{}, tier:1, difficult:false };
export const money = (cents:number) => (cents/100).toLocaleString('de-DE',{
  style:'currency',currency:'EUR',minimumFractionDigits:cents % 100 ? 2 : 0
});
export const quantity = (n:number) => n.toLocaleString('de-DE');
export function quote({counts,tier,difficult}:Selection) {
  let sum = 0, pieces = 0, manual = difficult;
  const lines:string[] = [];
  for (const [id,label,...prices] of windows) {
    const n = counts[id] || 0;
    if (!n) continue;
    const rate = prices[tier];
    const area = id === 'glass';
    if (!area) pieces += n;
    if (rate == null) manual = true;
    else sum += Math.round(n * rate);
    lines.push(quantity(n) + (area ? ' m² ' : ' × ') + label);
  }
  const total = !lines.length ? '–' : manual ? 'Auf Anfrage' : money(Math.max(minimum,sum));
  const size = [pieces ? pieces + (pieces === 1 ? ' Element' : ' Elemente') : '',
    counts.glass ? quantity(counts.glass)+' m² Glasfläche' : ''].filter(Boolean).join(' + ');
  const summary = lines.length ? [
    'Fensterreinigung – '+packages[tier][1], ...lines,
    difficult ? 'Erschwerter Zugang' : '',
    manual ? 'Preis auf Anfrage' : 'Geschätzter Gesamtpreis: '+total,
  ].filter(Boolean).join('\n') : '';
  return {size,total,summary};
}
