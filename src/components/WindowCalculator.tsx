import { useState } from 'react';
import { minimum, money, packages, quantity, quote, windows, type Selection } from '../lib/windowQuote';
import './WindowCalculator.css';

type Props = {
  value: Selection;
  change: (next:Selection) => void;
  request: () => void;
  whatsapp: string;
};

export function WindowCalculator({value,change,request,whatsapp}:Props) {
  const [more,setMore] = useState(false);
  const [areaDraft,setAreaDraft] = useState<string | null>(null);
  const {counts,tier,difficult} = value;
  const {size,total,summary} = quote(value);
  const update = (id:string,n:number) => change({...value,counts:{...counts,[id]:Math.max(0,Math.round(n*100)/100)}});
  const step = (id:string,delta:number) => {
    if (id === 'glass') setAreaDraft(null);
    update(id,(counts[id] || 0) + delta);
  };
  const hidden = windows.slice(5).some(([id])=>counts[id]);
  const message = summary
    ? 'Guten Tag ReinWerk, ich möchte ein unverbindliches Angebot erhalten.\n\n'+summary+'\n\nWann wäre ein Termin möglich? Vielen Dank!'
    : 'Guten Tag ReinWerk, ich interessiere mich für eine Fensterreinigung. Welche Angaben benötigen Sie für ein unverbindliches Angebot? Vielen Dank!';
  return <div className="rwcalc">
    <div className="rwgrid">
      <section>
        <h3><span>1</span> Fenster auswählen</h3>
        <p>Einzelpreise für „{packages[tier][1]}“</p>
        {windows.slice(0,more ? windows.length : 5).map(([id,label,...rates])=>{
          const n = counts[id] || 0;
          const area = id === 'glass';
          const price = rates[tier];
          return <div className={area ? "rwrow rwarea" : "rwrow"} key={id}>
            <img src={'/fenster/'+id+'.webp'} alt="" loading="lazy" />
            <div>{label}<small>{price == null ? 'Auf Anfrage' : money(price)+(area ? ' / m²' : ' / Stück')}</small></div>
            <div className="rwsteps">
              <button type="button" aria-label={label+' verringern'} disabled={!n} onClick={()=>step(id,-1)}>−</button>
              {area ? <><input type="text" inputMode="decimal" aria-label="Glasfläche in Quadratmetern"
                value={areaDraft ?? String(n).replace('.',',')}
                onFocus={e=>e.target.select()}
                onChange={e=>{
                  const raw=e.target.value.replace('.',',');
                  if (/^\d{0,5}(,\d{0,2})?$/.test(raw)) {
                    setAreaDraft(raw);
                    update(id,Number(raw.replace(',','.')) || 0);
                  }
                }}
                onBlur={()=>setAreaDraft(null)}
                onKeyDown={e=>{if(e.key==='Enter') e.currentTarget.blur();}}/><span>m²</span></> : <b>{n}</b>}
              <button type="button" aria-label={label+' erhöhen'} onClick={()=>step(id,1)}>+</button>
            </div>
            {area && <div className="rwareasum" aria-live="polite">
              <strong>{quantity(n)} m²</strong>
              <span>{price == null || difficult ? 'Auf Anfrage' : money(Math.round(n*price))}</span>
            </div>}
          </div>;
        })}
        <button type="button" className="rwlink" aria-expanded={more} onClick={()=>setMore(!more)}>
          {more ? 'Weniger anzeigen −' : 'Weitere Fensterarten anzeigen +'}
        </button>
        {!more && hidden && <small>Weitere Positionen sind in der Auswahl enthalten.</small>}
      </section>
      <section>
        <h3><span>2</span> Reinigung wählen</h3>
        <p>{size ? 'Gesamtpreise für '+size : 'Glasreinigung innen und außen'}</p>
        {packages.map(([id,label],i)=><label className="rwpkg" key={id}>
          <img alt="" src={'/fenster/'+id+'.webp'} loading="lazy" />
          <span>{label}</span>
          <strong>{quote({...value,tier:i}).total}</strong>
          <input type="radio" name="window-package" checked={tier===i} onChange={()=>change({...value,tier:i})}/>
        </label>)}
        <details><summary className="rwlink">Was sind Falze?</summary>
          <p>Das sind die innen liegenden Bereiche zwischen Rahmen und Fensterflügel, die beim Öffnen sichtbar werden.</p>
        </details>
        <label className="rwaccess"><input type="checkbox" checked={difficult} onChange={e=>change({...value,difficult:e.target.checked})}/> Fenster schwer erreichbar</label>
        <p>Mindestauftragswert {money(minimum)}. Bei erschwertem Zugang erstellen wir ein individuelles Angebot.</p>
      </section>
    </div>
    <div className="rwbar">
      <div aria-live="polite"><small>Geschätzter Gesamtpreis</small><strong>{total}</strong></div>
      <button type="button" onClick={request}>{summary?'Angebot anfragen →':'Ohne Berechnung anfragen →'}</button>
    </div>
    <a className="rwlink" target="_blank" rel="noopener noreferrer" href={whatsapp+'?text='+encodeURIComponent(message)}>Per WhatsApp anfragen ↗</a>
    <p>Unverbindliche Schätzung. Den Festpreis bestätigen wir vorab.</p>
  </div>;
}
