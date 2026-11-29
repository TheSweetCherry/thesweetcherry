/* Supabase connection (the publishable key is meant to be public) */
window.CherryDB = (() => {
  const URL = 'https://sywbeshfbhdnsukuuist.supabase.co';
  const KEY = 'sb_publishable_ivMala0-RfwOhk9JcmtKRw_oHl2fDuU';
  const H = { 'apikey': KEY, 'Authorization': 'Bearer ' + KEY };
  async function get(table, query) {
    const r = await fetch(`${URL}/rest/v1/${table}?${query}`, { headers: H });
    if (!r.ok) throw new Error(r.status + ' ' + (await r.text()).slice(0, 200));
    return r.json();
  }
  async function add(table, row) {
    const r = await fetch(`${URL}/rest/v1/${table}`, { method: 'POST', headers: { ...H, 'Content-Type': 'application/json', 'Prefer': 'return=minimal' }, body: JSON.stringify(row) });
    if (!r.ok) throw new Error(r.status + ' ' + (await r.text()).slice(0, 200));
  }
  return { get, add };
})();
