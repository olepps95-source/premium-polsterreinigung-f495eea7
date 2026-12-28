import {expect, it} from 'vitest';
import {initial,quote,windows} from './windowQuote';
const counts = {standard:4,double:2,balcony:1,tall:1};
it('compares all packages for the same eight elements',()=>{
  expect([0,1,2].map(tier=>quote({...initial,counts,tier}).total.replace(/\s/g,''))).toEqual(['54€','79€','105€']);
});
it('handles minimum, decimal area and manual estimates',()=>{
  expect(quote(initial).summary).toBe('');
  expect(quote({...initial,counts:{standard:1}}).total).toContain('49');
  expect(quote({...initial,counts:{glass:10.5}}).total).toContain('57,75');
  expect(quote({...initial,counts:{glass:12},tier:2}).total).toBe('Auf Anfrage');
  expect(quote({...initial,counts,difficult:true}).total).toBe('Auf Anfrage');
  expect(windows).toHaveLength(10);
});
