/* Gioco della Mutualità — motore completo (punto 2 del piano di lavoro)
 *
 * Un solo file. Nel browser espone window.Mutualita; in Node: const M = require('./motore.js').
 * «node motore.js» gioca le partite simulate e scrive rapporto.json.
 *
 * Etichette delle fonti, come nel documento di progetto:
 *   [SAGGIO] concetto del saggio · [APP] struttura dell'app Terra Libera
 *   [REALTÀ: fonte] vincolo o fatto documentato · [MODELLO] scelta di gioco, tarabile
 *
 * Uso:
 *   const g = Mutualita.nuovaPartita({ durata: 20, citta: 'media', mag: false, quota: 24, seme: 1 });
 *   g.inizioMese();                      // quote, costi, segnalini di tempo
 *   g.azioni();                          // azioni con disponibilità, motivo del rifiuto, scelte
 *   g.esegui('porta');                   // oppure g.esegui('avvia:conto', 'bcc')
 *   let r = g.fineMese();                // progetti, crescita, evento, ostacolo, abbandoni, livello
 *   while (r.attesa) r = g.decidi(0);    // un evento o un ostacolo chiede una scelta
 *   const testo = g.salva();             // JSON con il seme: Mutualita.carica(testo) riprende identica
 */
(function (radice, fabbrica) {
  if (typeof module === 'object' && module.exports) module.exports = fabbrica();
  else radice.Mutualita = fabbrica();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const VERSIONE = 1;

/* ---------- caso: generatore con stato serializzabile (s.rng) ---------- */
function caso(s) {
  let a = (s.rng = (s.rng + 0x6D2B79F5) | 0);
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const d6 = s => 1 + Math.floor(caso(s) * 6);
function gauss(s) { let u = 0; while (!u) u = caso(s); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * caso(s)); }
function poisson(s, l) {
  if (!(l > 0)) return 0;
  if (l > 20) return Math.max(0, Math.round(l + Math.sqrt(l) * gauss(s)));
  const L = Math.exp(-l); let k = 0, p = caso(s); while (p > L) { k++; p *= caso(s); } return k;
}
function binomiale(s, n, p) {
  if (n <= 0 || p <= 0) return 0; if (p >= 1) return n;
  if (n < 25) { let k = 0; for (let i = 0; i < n; i++) if (caso(s) < p) k++; return k; }
  const m = n * p, sd = Math.sqrt(m * (1 - p));
  return Math.min(n, Math.max(0, Math.round(m + sd * gauss(s))));
}
const mensile = a => 1 - Math.pow(1 - Math.min(.45, Math.max(.04, a)), 1 / 12);   // tasso annuo → mensile

/* ---------- parametri [MODELLO]: tarabili, non dati di realtà ---------- */
const P = {
  lam0: .16, lamN: .016, bacino: .04, gemma: 30,
  abbNuovi: .16, abbAnziani: .09, abbAderenti: .15,        // 16% e 9% vengono dalla v1: fonte da trovare
  quotaBase: 24, cassaIniziale: 200, fissi: 10, formale: 150, personale: 1400, locale: 400,
  bollettino: 15, festa: 80, salaPagamento: 60, credito: .5,
  conversione: .005, conversioneCerchio: .02, pEvento: 1 / 3, pOstacolo: 1 / 3, crescitaRapida: .08,
};
const CITTA = {   // [MODELLO, dalla v1]; le soglie dal L3 scalano con gli abitanti [APP: fasi in % della popolazione]
  piccola: { nome: 'piccola (50.000 abitanti)', abitanti: 50000, lam: .9, ostacoli: 1, abb: -.01 },
  media: { nome: 'media (250.000 abitanti)', abitanti: 250000, lam: 1, ostacoli: 0, abb: 0 },
  grande: { nome: 'grande: il gioco si svolge in un’area di 250.000 abitanti', abitanti: 250000, lam: 1, ostacoli: 0, abb: 0, portaSenzaNucleo: -1, cer: 1.2 },
};
const QUARTIERI = 6, SOGLIE = { 3: 300, 4: 1500, 5: 3000, 6: 5000 };
// Riferimenti per il punteggio normalizzato e per «che cosa sarebbe servito» (calcolati da «node motore.js»)
const BENCH = { 3: { punteggio: 91.4, persone: 70 }, 5: { punteggio: 99.6, persone: 181 }, 10: { punteggio: 110.7, persone: 1055 }, 20: { punteggio: 162.7, persone: 6037 } };
const FATTORI = { 3: null, 5: null, 10: 2, 20: 1 };   // null: nessun fattore fino a ×30 basta

/* ---------- utilità ---------- */
const membri = s => s.nuclei.reduce((a, x) => a + x.n, 0);
const aderenti = s => s.ader.cer + s.ader.contratto + s.ader.cura + s.ader.credito;
const persone = s => membri(s) + aderenti(s);
const modifica = (s, k) => s.mod.reduce((a, x) => a + (x.fino >= s.m ? (x[k] || 0) : 0), 0);
const soglia = (s, L) => Math.round(SOGLIE[L] * CITTA[s.imp.citta].abitanti / 250000);
const costiFissi = s => P.fissi + (s.fatti.forma ? P.formale : 0) + (s.personale ? P.personale : 0) + (s.locale ? P.locale : 0);
const riserva = s => 3 * costiFissi(s);
const entrateMese = s => s.imp.quota / 12 * persone(s) * .9;
const nota = (s, testo, fonte) => { if (testo) s.registro.push({ m: s.m, testo, fonte: fonte || '' }); };
function abbandoni12(s) {
  const p = s.persi.slice(-12), b = s.base.slice(-12); if (!b.length) return 0;
  return p.reduce((a, x) => a + x, 0) / Math.max(1, b.reduce((a, x) => a + x, 0) / b.length);
}
function aggiungi(s, k, anziani) {
  if (k <= 0) return; let x = s.nuclei[0]; for (const y of s.nuclei) if (y.n < x.n) x = y;
  x.n += k; if (!anziani) x.w += k;
}
function togli(s, f) {      // perde la quota f di nuclei e aderenti (almeno una persona)
  let t = 0;
  for (const x of s.nuclei) { const k = Math.round(x.n * f); x.n -= k; x.w = Math.min(x.w, x.n); t += k; }
  for (const k in s.ader) { const a = Math.round(s.ader[k] * f); s.ader[k] -= a; t += a; }
  if (!t) { let b = s.nuclei[0]; for (const y of s.nuclei) if (y.n > b.n) b = y; if (b.n > 0) { b.n--; b.w = Math.min(b.w, b.n); t = 1; } }
  return t;
}
const oltre30 = s => s.nuclei.filter(x => x.n > 30).length;

/* ---------- progetti: si avviano con un'azione e avanzano da soli ---------- */
const PROGETTI = {
  cassa: { nome: 'Aprire la cassa comune', liv: 1, mesi: 1, p: 1, fonte: '[APP: A18]', rif: ['T2.3', 'T5.6'] },
  produttore: { nome: 'Trovare il primo produttore', liv: 1, mesi: 1, p: 2 / 3, fonte: '[APP: A10]', rif: ['E1.2', 'T5.12'],
    fallito: 'ordine minimo troppo alto, si cerca un altro produttore' },
  distribuzione: { nome: 'Prima distribuzione, con il risparmio registrato', liv: 1, mesi: 1, p: 1, costo: 20, req: 'produttore', traguardo: true,
    fonte: '[APP: A10]', rif: ['T2.1', 'T5.2', 'E1.1'] },
  conto: { nome: 'Spostare il conto (A16)', liv: 3, fid: 4, mesi: 2, p: 1, fonte: '[APP: A16; REALTÀ: TUB]', rif: ['E2.1', 'E2.4', 'E2.2'],
    scelte: [{ id: 'etica', nome: 'Banca Etica: banca nazionale di finanza etica' },
      { id: 'bcc', nome: 'BCC del territorio: per legge lavora soprattutto con i soci e nella sua zona' },
      { id: 'mag', nome: 'MAG: una persona della rete diventa socia', costo: 100, ok: s => s.imp.mag ? null : 'Nella vostra regione non opera una MAG.' }] },
  aiuto: { nome: 'Primo aiuto o prestito', liv: 3, fid: 4, req: 'conto', traguardo: true, fonte: '[APP: A18; REALTÀ: TUB art. 106]', rif: ['T2.3', 'T5.3', 'E2.3'],
    scelte: [{ id: 'aiuto', nome: 'Aiuto dalla cassa comune: un contributo di 300 €, non un prestito', mesi: 1, p: 1,
      ok: s => s.cassaComune >= 300 ? null : 'La cassa comune non arriva a 300 €.' },
      { id: 'prestito', nome: 'Prestito accompagnato da una banca o da una MAG', mesi: 3, p: .5 }],
    fallito: 'la richiesta torna indietro per documentazione incompleta' },
  forma: { nome: 'Forma giuridica', liv: 4, fid: 4, mesi: 3, p: .5, traguardo: true, fonte: '[APP; REALTÀ: art. 35 CTS, L. 3818/1886, art. 2522 c.c.]',
    rif: ['T1.4', 'T5.3', 'E3.3', 'E3.2', 'E3.4'], fallito: 'servono integrazioni ai documenti',
    scelte: [{ id: 'aps', nome: 'Associazione di promozione sociale (almeno 7 soci, iscrizione al RUNTS)', costo: 500 },
      { id: 'sms', nome: 'Società di mutuo soccorso', costo: 800 },
      { id: 'coop', nome: 'Cooperativa, con il notaio', costo: 2000 }] },
  federazione: { nome: 'Federazione cittadina con delegati revocabili', liv: 4, fid: 4, mesi: 2, p: 1, fonte: '[APP: «La federazione»]', rif: ['T1.4', 'T5.5', 'T5.3', 'T5.10'],
    ok: s => s.nuclei.length >= 12 ? null : 'Servono almeno 12 nuclei.' },
  legacoop: { nome: 'Aderire a Legacoop', liv: 4, fid: 4, mesi: 1, p: .5, costo: 200, req: 'forma', fonte: '[REALTÀ: Legacoop]', rif: ['E3.1'],
    ok: s => s.fatti.forma === 'coop' ? null : 'Legacoop accoglie solo cooperative: prima costituite la cooperativa.',
    fallito: 'Legacoop chiede documenti aggiuntivi' },
  cer: { nome: 'Comunità energetica rinnovabile (A24)', liv: 5, fid: 4, req: 'forma', traguardo: true, fonte: '[APP: A24; REALTÀ: MASE e GSE]', rif: ['T5.6', 'T5.2', 'E4.1', 'E4.2'],
    fallito: 'superfici insufficienti sotto la stessa cabina primaria, si cerca un’altra area',
    scelte: [{ id: 'condominio', nome: 'Con un condominio (piccola: 3 aderenti al mese)', mesi: 4, p: .7, costo: 3000 },
      { id: 'quartiere', nome: 'Con parrocchia e piccole imprese del quartiere (6 al mese)', mesi: 6, p: .6, costo: 4500 },
      { id: 'comune', nome: 'Con il Comune (9 al mese, +1 fiducia)', mesi: 8, p: .6, costo: 4500, ok: s => s.fiducia >= 6 ? null : 'Serve fiducia 6.' }] },
  patto: { nome: 'Patto con soglia per un contratto energia collettivo', liv: 5, fid: 4, req: 'forma', costo: 200, mesi: 4, soglia: true, traguardo: true,
    fonte: '[APP: «Il patto con soglia»]', rif: ['T5.1', 'T5.2'],
    scelte: [{ id: '5', nome: 'Soglia: 5% delle persone' }, { id: '10', nome: 'Soglia: 10% delle persone' }, { id: '15', nome: 'Soglia: 15% delle persone' }] },
  sciopero: { nome: 'Sciopero della spesa con soglia (A14)', liv: 5, fid: 4, costo: 100, mesi: 3, soglia: true, fonte: '[APP: A14]', rif: ['T5.1', 'T5.11'],
    scelte: [{ id: '5', nome: 'Soglia: 5% delle persone' }, { id: '10', nome: 'Soglia: 10% delle persone' }] },
  cura: { nome: 'Sportello o cura (A23)', liv: 5, fid: 4, req: 'forma', fonte: '[APP: A23; REALTÀ: L. 381/1991, art. 55 CTS]', rif: ['E5.1', 'E5.2', 'T3.6'],
    scelte: [{ id: 'privato', nome: 'Accordo con una cooperativa sociale', mesi: 2, p: 2 / 3 },
      { id: 'pubblico', nome: 'Co-progettazione con il Comune (+1 fiducia)', mesi: 4, p: .5, ok: s => s.avviso >= s.m ? null : 'Serve un avviso pubblico di co-progettazione aperto.' }] },
  comune: { nome: 'Patto con il Comune (A35, A36)', liv: 6, fid: 6, req: 'federazione', mesi: 4, p: .5, costo: 500, traguardo: true,
    fonte: '[APP: A35, A36]', rif: ['T1.6', 'T5.5', 'T5.7', 'E6.1'], fallito: 'il Comune chiede tempo e modifiche' },
  fondazione: { nome: 'Fondazione', liv: 6, fid: 6, fonte: '[REALTÀ: art. 22 CTS]', rif: ['T3.5', 'E7.1'],
    fallito: 'la fondazione chiede un piano dettagliato e una verifica dei conti',
    scelte: [{ id: 'collaborare', nome: 'Collaborare con una fondazione esistente', mesi: 3, p: .5, costo: 300 },
      { id: 'costituire', nome: 'Costituirne una: patrimonio di almeno 30.000 €', mesi: 6, p: .8, costo: 30000 }] },
};

/* ---------- azioni ---------- */
const AZIONI = {};
const azione = d => { AZIONI[d.id] = d; };
azione({ id: 'porta', nome: 'Porta a porta o incontro di condominio', tempo: 1, max: 2, fonte: '[MODELLO]', rif: ['T4.1', 'T5.8'],
  ok: s => s.consolidaMese === s.m ? 'Mese di consolidamento: niente porta a porta.' : null,
  fai(s) {
    let v = d6(s); const c = CITTA[s.imp.citta];
    if (c.portaSenzaNucleo && s.nuclei.length < QUARTIERI) v += c.portaSenzaNucleo;
    const k = Math.round((v <= 2 ? 1 : v <= 4 ? 2 : 3) * s.imp.fattore); aggiungi(s, k);
    return `Porta a porta: dado ${v}, ${k} ${k === 1 ? 'persona nuova' : 'persone nuove'}.`;
  } });
azione({ id: 'rendiconto', nome: 'Rendiconto semestrale: cassa, misure, decisioni', tempo: 1, fonte: '[APP: Strumenti, il nucleo]', rif: ['T4.2', 'T5.6'],
  ok: s => s.m - s.ultimoRendiconto >= 6 ? null : `Il prossimo rendiconto è tra ${6 - (s.m - s.ultimoRendiconto)} mesi.`,
  fai(s) { s.ultimoRendiconto = s.m; s.fiducia++; return 'Rendiconto fatto: +1 fiducia.'; } });
azione({ id: 'bollettino', nome: 'Bollettino del mese (200 copie)', tempo: 1, costo: P.bollettino, livello: 2, fonte: '[MODELLO, dalla v1]', rif: ['T2.1', 'T5.7'],
  fai(s) { s.bollettini++; return `Esce il bollettino n. ${s.bollettini}.`; } });
azione({ id: 'festa', nome: 'Festa della terra libera', tempo: 1, costo: P.festa, livello: 2, fonte: '[APP: calendario dell’anno]', rif: ['T4.2', 'T5.7', 'E6.3'],
  scelte: [{ id: 'gratuita', nome: 'Sala gratuita: parrocchia, circolo o biblioteca (a volte non è libera)' },
    { id: 'pagamento', nome: 'Sala a pagamento (+60 €), sempre disponibile', costo: P.salaPagamento }],
  ok: s => s.m - s.ultimaFesta < 3 ? 'Una festa ogni tre mesi al massimo.' : null,
  fai(s, sc) {
    if (sc === 'gratuita' && d6(s) === 1) { s.cassa += P.festa; return 'La sala non è libera questo mese: festa rinviata, nessuna spesa.'; }
    s.ultimaFesta = s.m; const part = d6(s) + 2 + Math.floor(persone(s) / 8);
    if (part < 15) return `Festa con ${part} persone: meno di 15.`;
    const k = 1 + Math.floor(caso(s) * 3); aggiungi(s, k); let t = `Festa con ${part} persone, ${k} nuove.`;
    if (!s.fatti.festa) { s.fatti.festa = true; s.fiducia++; s.ultimaFestaRiuscita = s.m; t += ' Prima festa riuscita: +1 fiducia.'; }
    else if (s.m - s.ultimaFestaRiuscita >= 12) { s.fiducia++; s.ultimaFestaRiuscita = s.m; t += ' Festa dell’anno: +1 fiducia.'; }
    return t;
  } });
azione({ id: 'scuola', nome: 'Scuola dei facilitatori: attiva o sospendi (1 tempo al mese)', tempo: 0, livello: 2, fonte: '[MODELLO]', rif: ['T4.4'],
  fai(s) { s.scuola = !s.scuola; return s.scuola ? 'Scuola dei facilitatori attiva da questo mese.' : 'Scuola dei facilitatori sospesa.'; } });
azione({ id: 'facilitatore', nome: 'Formare un facilitatore', tempo: 2, livello: 2, fonte: '[APP: i ruoli girano; MODELLO]', rif: ['T4.4'],
  fai(s) { s.facilitatori++; return 'Un facilitatore in più.'; } });
azione({ id: 'gemmazione', nome: 'Quando gemmare', tempo: 0, livello: 2, fonte: '[APP: il nucleo, da 5 a 30 persone]', rif: ['T4.4', 'T5.9'],
  scelte: [{ id: '24', nome: 'Presto: sopra le 24 persone' }, { id: '30', nome: 'Al limite: sopra le 30 persone' }],
  fai(s, sc) { s.sogliaGemma = +sc; return `I nuclei gemmano sopra le ${sc} persone.`; } });
azione({ id: 'cerchio', nome: 'Cerchio aperto agli aderenti dei servizi', tempo: 1, fonte: '[APP: A30]', rif: ['T4.3', 'T5.11'],
  ok: s => aderenti(s) < 1 ? 'Non ci sono ancora aderenti ai servizi.' : null,
  fai(s) { s.cerchio = true; return 'Cerchio aperto: questo mese il 2% degli aderenti entra in un nucleo.'; } });
azione({ id: 'campagna', nome: 'Campagna per la cassa comune', tempo: 1, livello: 3, fonte: '[APP: A18]', rif: ['T2.3'],
  ok: s => s.m - s.ultimaCampagna < 3 ? 'Una campagna ogni tre mesi al massimo.' : null,
  fai(s) { const e = 3 * membri(s); s.cassaComune += e; s.ultimaCampagna = s.m; return `Campagna: ${e} € nella cassa comune.`; } });
azione({ id: 'personale', nome: 'Personale part-time: assumere o lasciare (1.400 € al mese, +2 tempo)', tempo: 0, livello: 4, fonte: '[MODELLO]', rif: ['T2.1'],
  ok: s => (!s.personale && entrateMese(s) < 1.3 * (costiFissi(s) + P.personale)) ? 'Le quote non coprono 1,3 volte i costi con il personale.' : null,
  fai(s) { s.personale = !s.personale; return s.personale ? 'Personale assunto.' : 'Il contratto del personale non è rinnovato.'; } });
for (const [id, pr] of Object.entries(PROGETTI)) azione({ id: 'avvia:' + id, nome: pr.nome, progetto: id, livello: pr.liv, fiducia: pr.fid || 0,
  tempo: pr.liv <= 1 ? 1 : 2, costo: pr.costo || 0, scelte: pr.scelte, ok: pr.ok, fonte: pr.fonte, rif: pr.rif });

/* ---------- azioni impossibili: il gioco le rifiuta e spiega perché ---------- */
const IMPOSSIBILI = [
  { id: 'banca', nome: 'Fondare una banca', perche: 'Servono un capitale minimo di milioni di euro e l’autorizzazione della BCE.', fonte: '[REALTÀ: TUB; vigilanza BCE]', rif: ['E2.4'] },
  { id: 'prestiti_cassa', nome: 'Far prestare denaro alla cassa comune in modo sistematico',
    perche: 'Aiuti e contributi sì. I prestiti passano da una MAG o da un microcredito bancario accompagnato: prestare in modo professionale è un’attività riservata.',
    fonte: '[REALTÀ: TUB art. 106; confine da verificare con un legale]', rif: ['T2.3'] },
  { id: 'mag_nuova', nome: 'Creare una MAG', perche: 'Una MAG non nasce da un quartiere: si entra in una MAG che esiste già, se nella regione ne opera una.', fonte: '[REALTÀ]', rif: ['E2.2'] },
  { id: 'cer_cabine', nome: 'Chiedere gli incentivi CER con utenze sotto cabine primarie diverse',
    perche: 'Requisito non soddisfatto: utenze e impianti devono stare sotto la stessa cabina primaria.', fonte: '[REALTÀ: MASE e GSE]', rif: ['E4.1'] },
  { id: 'sportello_comune', nome: 'Aprire uno sportello per conto del Comune senza avviso pubblico',
    perche: 'Serve la co-progettazione. Uno sportello dell’associazione, con una cooperativa sociale, invece si può aprire.', fonte: '[REALTÀ: art. 55 CTS]', rif: ['T3.6'] },
  { id: 'nascoste', nome: 'Azioni nascoste o ingannevoli', perche: 'Il programma lavora a viso aperto: statuti pubblici, nessun inganno.', fonte: '[APP: regole]', rif: ['T1.0'] },
];

/* ---------- carte evento: esterne, si subiscono (a volte con una scelta) ---------- */
const niente = () => {};
const EVENTI = [
  { id: 'giornalista', testo: 'Un giornalista locale chiede un’intervista.', fasi: [1, 2], peso: 10, rif: ['T4.2'],
    scelte: [{ nome: 'Accettare (1 tempo il mese prossimo): +1 fiducia', fai: s => { s.debitoTempo++; s.fiducia++; } }, { nome: 'Rifiutare', fai: niente }] },
  { id: 'associazione', testo: 'Un’associazione del quartiere vi presenta persone interessate: +3 persone.', fasi: [1, 2], peso: 8, fai: s => aggiungi(s, 3) },
  { id: 'collaborazione', testo: 'Un’altra associazione propone di collaborare: +1 tempo il mese prossimo.', fasi: [1, 2], peso: 6, fai: s => { s.bonusTempo++; } },
  { id: 'critica', testo: 'Una lettera di critica arriva al bollettino.', fasi: [1, 2], liv: 2, peso: 6,
    scelte: [{ nome: 'Rispondere (1 tempo il mese prossimo)', fai: s => { s.debitoTempo++; } }, { nome: 'Ignorarla: −1 fiducia', fai: s => { s.fiducia--; } }] },
  { id: 'costi', testo: 'Il fornitore aumenta i costi di gestione: −2 € per persona, al massimo 100 €.', fasi: [1, 2], peso: 6,
    fai: s => { s.cassa -= Math.min(100, 2 * persone(s)); } },
  { id: 'difficolta', testo: 'Un socio perde il lavoro e chiede aiuto.', fasi: [1, 2], peso: 6, fonte: '[APP: A18]', rif: ['T2.3', 'T5.4'],
    scelte: [{ nome: 'Aiuto dalla cassa comune (100 €): +1 fiducia', ok: s => s.cassaComune >= 100 ? null : 'La cassa comune non ha 100 €.',
      fai: s => { s.cassaComune -= 100; s.fiducia++; } }, { nome: 'Non si riesce ad aiutarlo', fai: niente }] },
  { id: 'consegne', testo: 'Un produttore ha problemi di consegna: −1% delle persone.', fasi: [1, 2], peso: 5, fai: s => togli(s, .01) },
  { id: 'esclusiva', testo: 'Un produttore propone un’esclusiva con un ordine minimo.', fasi: [1], peso: 4,
    scelte: [{ nome: 'Accettare: −50 €, +2 persone', fai: s => { s.cassa -= 50; aggiungi(s, 2); } }, { nome: 'Rifiutare', fai: niente }] },
  { id: 'nuovo_quartiere', testo: 'Una persona propone di aprire un nucleo in un altro quartiere.', fasi: [1, 2], liv: 2, peso: 5, fonte: '[APP: il nucleo]', rif: ['T4.4'],
    scelte: [{ nome: 'Sì: parte un nucleo di 5 persone con un facilitatore (1 tempo il mese prossimo)', ok: s => s.facilitatori > 0 ? null : 'Non c’è un facilitatore disponibile.',
      fai: s => { s.facilitatori--; s.debitoTempo++; s.nuclei.push({ n: 5, w: 5 }); s.gemmazioni++; } }, { nome: 'Non ora', fai: niente }] },
  { id: 'avviso', testo: 'Il Comune pubblica un avviso di co-progettazione: per 6 mesi si può avviare lo sportello pubblico.', fasi: [1, 2], liv: 3, peso: 4,
    fonte: '[REALTÀ: art. 55 CTS]', rif: ['T3.6'], fai: s => { s.avviso = s.m + 6; } },
  { id: 'consigliere', testo: 'Un consigliere comunale chiede un incontro.', fasi: [1, 2], liv: 4, peso: 4, rif: ['E6.1'],
    scelte: [{ nome: 'Incontrarlo (1 tempo il mese prossimo): +10% di riuscita del patto con il Comune per un anno', fai: s => { s.debitoTempo++; s.aperturaComune = s.m + 12; } },
      { nome: 'Rimandare', fai: niente }] },
  { id: 'digitale', testo: 'Un giovane propone di passare tutto al digitale.', fasi: [1, 2], peso: 3,
    scelte: [{ nome: 'Sì: +1 tempo per 6 mesi, −1 fiducia per le resistenze', fai: s => { s.fiducia--; s.mod.push({ fino: s.m + 6, tempo: 1 }); } }, { nome: 'No', fai: niente }] },
  { id: 'malattia', testo: 'Un socio anziano si ammala.', fasi: [1, 2], peso: 3, fonte: '[APP: A23]', rif: ['T4.2', 'T5.4'],
    scelte: [{ nome: 'Organizzare visite e aiuto (1 tempo il mese prossimo): +1 fiducia', fai: s => { s.debitoTempo++; s.fiducia++; } },
      { nome: 'Non ce la facciamo: il socio si allontana', fai: s => togli(s, 0) }] },
  { id: 'locale', testo: 'Un socio propone di prendere in affitto un locale (400 € al mese).', fasi: [1, 2], liv: 3, peso: 2,
    scelte: [{ nome: 'Prenderlo: +1 tempo al mese e reclutamento +10%', ok: s => s.locale ? 'Il locale c’è già.' : null, fai: s => { s.locale = true; } },
      { nome: 'Non ora', fai: niente }] },
  { id: 'banca', testo: 'Una banca fa un’offerta mirata ai vostri soci: −1 fiducia.', fasi: [1, 2], liv: 3, peso: 4, rif: ['E2.4'], fai: s => { s.fiducia--; } },
  { id: 'elezioni', testo: 'Elezioni comunali: una trattativa in corso con il Comune slitta di 3 mesi.', fasi: [1, 2], liv: 4, peso: 3, rif: ['E6.1'],
    fai: s => { if (s.progetti.comune) s.progetti.comune.mesi += 3; } },
  { id: 'energia', testo: 'Il prezzo dell’energia sale: con la CER o il contratto collettivo il risparmio si vede (+1 fiducia).', fasi: [2], peso: 6, rif: ['E4.1'],
    fai: s => { if (s.fatti.cer || s.fatti.patto) s.fiducia++; } },
  { id: 'km_zero', testo: 'Il supermercato lancia una linea «chilometro zero».', fasi: [2], peso: 6, fonte: '[APP: fase 2, il capitale «recupera»]', rif: ['T1.6'],
    scelte: [{ nome: 'Rispondere con visite ai produttori (2 tempo il mese prossimo): reclutamento ×0,85 per 6 mesi', fai: s => { s.debitoTempo += 2; s.mod.push({ fino: s.m + 6, recl: -.15 }); } },
      { nome: 'Lasciar perdere: reclutamento ×0,7 per 6 mesi', fai: s => { s.mod.push({ fino: s.m + 6, recl: -.3 }); } }] },
  { id: 'offerta_verde', testo: 'Un fornitore fa un’«offerta verde» ai vostri aderenti.', fasi: [2], peso: 5, fonte: '[APP: fase 2]', rif: ['T1.6'],
    scelte: [{ nome: 'Spiegare la differenza (1 tempo il mese prossimo): abbandoni degli aderenti +2 punti per 6 mesi', fai: s => { s.debitoTempo++; s.mod.push({ fino: s.m + 6, ader: .02 }); } },
      { nome: 'Niente: abbandoni degli aderenti +5 punti per 6 mesi', fai: s => { s.mod.push({ fino: s.m + 6, ader: .05 }); } }] },
  { id: 'piattaforma', testo: 'Arriva una piattaforma di «condivisione» a pagamento: reclutamento ×0,85 per 6 mesi.', fasi: [2], peso: 4, fonte: '[APP: fase 2]',
    fai: s => { s.mod.push({ fino: s.m + 6, recl: -.15 }); } },
  { id: 'stampa', testo: 'Un giornale nazionale racconta la vostra rete: +1 fiducia.', fasi: [2], peso: 3, rif: ['T5.7'], fai: s => { s.fiducia++; } },
];

/* ---------- carte ostacolo: interne, si possono risolvere (1d6 + modificatori ≥ 4) ---------- */
const OSTACOLI = [
  { id: 'vicino', testo: 'Un vicino diffidente parla male della rete.', liv: 1, tipo: 'fiducia' },
  { id: 'lite', testo: 'Due soci litigano.', liv: 1, tipo: 'fiducia' },
  { id: 'consegna', testo: 'Il produttore non consegna.', liv: 1, tipo: 'persone' },
  { id: 'rimborso', testo: 'Un socio esce e chiede indietro la quota.', liv: 1, tipo: 'cassa', euro: 50 },
  { id: 'bollettino', testo: 'Il bollettino non esce.', liv: 2, tipo: 'fiducia' },
  { id: 'sala', testo: 'La sala non è disponibile.', liv: 2, tipo: 'abbandoni' },
  { id: 'stanchezza', testo: 'Chi organizza è stanco.', liv: 2, tipo: 'tempo' },
  { id: 'insolvenza', testo: 'Chi ha ricevuto un prestito non riesce a restituirlo.', liv: 3, tipo: 'cassaComune', euro: 200, req: s => s.fatti.aiuto === 'prestito' },
  { id: 'contesta', testo: 'Un socio contesta: «perché la mia quota aiuta altri?».', liv: 3, tipo: 'abbandoni', rif: ['T5.4'] },
  { id: 'trasferimento', testo: 'Un facilitatore si trasferisce.', liv: 3, tipo: 'facilitatore' },
  { id: 'mag_respinge', testo: 'Il consiglio della MAG respinge la richiesta.', liv: 3, tipo: 'ritardo', progetto: 'aiuto', mesi: 2, req: s => s.fatti.conto === 'mag' && !!s.progetti.aiuto },
  { id: 'notaio', testo: 'I costi di costituzione superano il preventivo.', liv: 4, tipo: 'cassa', euro: 500, req: s => !!s.progetti.forma },
  { id: 'autonomia', testo: 'Un nucleo vuole restare per conto suo.', liv: 4, tipo: 'persone' },
  { id: 'registro', testo: 'L’iscrizione al registro (RUNTS o Camera di commercio) ritarda.', liv: 4, tipo: 'ritardo', progetto: 'forma', mesi: 1, req: s => !!s.progetti.forma },
  { id: 'burocrazia', testo: 'Critiche: «siete diventati troppo burocratici».', liv: 4, tipo: 'fiducia', rif: ['T5.10'] },
  { id: 'gse', testo: 'Il GSE ritarda la registrazione della CER.', liv: 5, tipo: 'ritardo', progetto: 'cer', mesi: 2, req: s => !!s.progetti.cer },
  { id: 'cabina', testo: 'La cabina primaria non ha capacità per nuovi impianti.', liv: 5, tipo: 'ritardo', progetto: 'cer', mesi: 3, req: s => !!s.progetti.cer },
  { id: 'ripartizione', testo: 'Divisioni sulla ripartizione dei benefici della CER.', liv: 5, tipo: 'fiducia', req: s => !!s.fatti.cer, rif: ['T5.6'] },
  { id: 'stampa_ostile', testo: 'Un articolo ostile sulla stampa locale.', liv: 5, tipo: 'persone' },
  { id: 'governance', testo: 'La fondazione chiede di cambiare la governance.', liv: 6, tipo: 'ritardo', progetto: 'fondazione', mesi: 1, req: s => !!s.progetti.fondazione },
  { id: 'divisione', testo: 'Divisione interna: «dobbiamo collaborare con il Comune?».', liv: 6, tipo: 'fiducia' },
];
const EFFETTO = {
  fiducia: () => '−1 fiducia', persone: () => '−3% delle persone', abbandoni: () => 'abbandoni +2 punti per 3 mesi',
  cassa: o => `−${o.euro} € di cassa`, cassaComune: o => `−${o.euro} € di cassa comune e −1 fiducia`, tempo: () => 'tempo dimezzato il mese prossimo',
  facilitatore: () => '−1 facilitatore', ritardo: o => `${PROGETTI[o.progetto].nome.toLowerCase()} +${o.mesi} ${o.mesi === 1 ? 'mese' : 'mesi'}`,
};
function applicaOstacolo(s, o) {
  switch (o.tipo) {
    case 'fiducia': s.fiducia--; break;
    case 'persone': togli(s, .03); break;
    case 'abbandoni': s.mod.push({ fino: s.m + 3, abb: .02 }); break;
    case 'cassa': s.cassa -= o.euro; break;
    case 'cassaComune': s.cassaComune = Math.max(0, s.cassaComune - o.euro); s.fiducia--; break;
    case 'tempo': s.tempoDimezzato = true; break;
    case 'facilitatore': if (s.facilitatori > 0) s.facilitatori--; else togli(s, .01); break;
    case 'ritardo': if (s.progetti[o.progetto]) s.progetti[o.progetto].mesi += o.mesi; break;
  }
  nota(s, `→ ${EFFETTO[o.tipo](o)}.`);
}
const tiroOstacolo = s => d6(s) + (s.fiducia >= 7 ? 1 : 0) + (s.facilitatori > 0 ? 1 : 0)
  - (oltre30(s) > .3 * s.nuclei.length ? 1 : 0) + CITTA[s.imp.citta].ostacoli;

/* ---------- livelli ---------- */
function condizioni(s) {
  const N = persone(s), f = s.fatti, c = (testo, ok) => ({ testo, ok: !!ok });
  switch (s.livello) {
    case 1: return [c('Cassa comune aperta', f.cassa), c('Primo produttore', f.produttore), c('Prima distribuzione con il risparmio registrato', f.distribuzione),
      c('Almeno 3 mesi', s.m >= 3), c('Fiducia almeno 3', s.fiducia >= 3)];
    case 2: return [c('Almeno 3 nuclei', s.nuclei.length >= 3), c('Almeno 1 gemmazione', s.gemmazioni >= 1), c('Almeno 40 persone', N >= 40),
      c('Una festa con almeno 15 persone', f.festa), c('3 numeri del bollettino', s.bollettini >= 3), c('Fiducia almeno 5', s.fiducia >= 5)];
    case 3: return [c(`Almeno ${soglia(s, 3)} persone`, N >= soglia(s, 3)), c('Cassa comune di almeno 1.500 €', s.cassaComune >= 1500),
      c('Conto spostato', f.conto), c('Primo aiuto o prestito concluso', f.aiuto), c('Fiducia almeno 6', s.fiducia >= 6)];
    case 4: return [c(`Almeno ${soglia(s, 4)} persone`, N >= soglia(s, 4)), c('Federazione cittadina', f.federazione), c('Forma giuridica', f.forma), c('Fiducia almeno 7', s.fiducia >= 7)];
    case 5: return [c(`Almeno ${soglia(s, 5)} persone`, N >= soglia(s, 5)), c('CER attiva', f.cer), c('Patto con soglia riuscito: contratto energia', f.patto),
      c('Sportello o cura', f.cura), c('Fiducia almeno 8', s.fiducia >= 8)];
    case 6: return [c(`Almeno ${soglia(s, 6)} persone`, N >= soglia(s, 6)), c('Patto con il Comune', f.comune), c('Fondazione', f.fondazione), c('Fiducia almeno 8', s.fiducia >= 8),
      c('Abbandoni non oltre il 12% negli ultimi 12 mesi', abbandoni12(s) <= .12), c('Membri dei nuclei almeno il 40% del totale', N && membri(s) / N >= .4)];
    default: return [];
  }
}
const NOMI_LIVELLO = { 1: 'Il nucleo', 2: 'I nuclei del quartiere', 3: 'La cassa e il credito', 4: 'La rete cittadina', 5: 'I servizi', 6: 'Il riconoscimento' };
const MESSAGGI_LIVELLO = {
  2: 'Livello 1 completato: il nucleo funziona. Ora i nuclei del quartiere: gemmare, fare festa, scrivere il bollettino.',
  3: 'Livello 2 completato. Ora la cassa comune e il credito.',
  4: 'Livello 3 completato. Ora la rete cittadina: federazione e forma giuridica.',
  5: 'Livello 4 completato. Inizia la fase «Rete»: il capitale non ignora più, «recupera». Arrivano le carte di recupero. [APP: fasi]',
  6: 'Livello 5 completato. Ultimo livello. Il programma colloca la soglia tra il 10 e il 25% in molte comunità; una sola città arriva realisticamente intorno al 2%: la fase 3 richiede molte città insieme (A39). [APP: fasi]',
  7: 'Livello 6 completato: vittoria piena. La rete è riconosciuta, sostenibile e si replica.',
};

/* ---------- il mese ---------- */
function inizioMese(s) {
  if (s.finita) return { finita: true };
  if (s.fase !== 'inizio') return { errore: 'Il mese in corso non è ancora chiuso.' };
  s.m++; s.personeInizio = persone(s); s.fattiMese = {}; s.cerchio = false; s.ritirato = false;
  if (s.personale && s.cassa < P.personale) { s.personale = false; nota(s, 'Senza cassa il personale non si può tenere: contratto sospeso.'); }
  const lordo = s.imp.quota / 12 * s.personeInizio, uscite = costiFissi(s);
  s.cassa += lordo * .9 - uscite; s.cassaComune += lordo * .1; s.conti = { entrate: lordo, uscite };
  let t = 3 + Math.min(5, Math.floor(s.nuclei.length / 5)) + (s.personale ? 2 : 0) + (s.locale ? 1 : 0) + s.bonusTempo + modifica(s, 'tempo') - s.debitoTempo;
  if (s.tempoDimezzato) { t = Math.floor(t / 2); s.tempoDimezzato = false; }
  s.scuolaMese = s.scuola && t >= 1; if (s.scuolaMese) t--;
  s.tempo = Math.max(0, t); s.bonusTempo = 0; s.debitoTempo = 0; s.fase = 'azioni';
  return { mese: s.m, tempo: s.tempo };
}
function motivo(s, a, sc, elenco) {
  if (s.finita) return 'La partita è finita.';
  if (s.fase !== 'azioni') return 'Prima inizia il mese.';
  if (a.livello && s.livello < a.livello) return `Disponibile dal livello ${a.livello}.`;
  if (a.fiducia && s.fiducia < a.fiducia) return `Serve fiducia ${a.fiducia}.`;
  if ((s.fattiMese[a.id] || 0) >= (a.max || 1)) return 'Già fatto questo mese.';
  if (a.progetto) {
    const id = a.progetto, pr = PROGETTI[id];
    if (s.progetti[id]) return 'In corso.';
    if (s.fatti[id] && id !== 'sciopero') return 'Già fatto.';
    if (pr.req && !s.fatti[pr.req]) return `Prima serve: ${PROGETTI[pr.req].nome.toLowerCase()}.`;
  }
  if (s.tempo < (a.tempo || 0)) return `Servono ${a.tempo} segnalini di tempo (ne restano ${s.tempo}).`;
  const r = a.ok && a.ok(s); if (r) return r;
  if (elenco) return null;
  let costo = a.costo || 0;
  if (a.scelte) {
    const x = a.scelte.find(y => y.id === sc); if (!x) return 'Scegli un’opzione.';
    const r2 = x.ok && x.ok(s); if (r2) return r2; costo += x.costo || 0;
  }
  if (costo > 0 && s.cassa - costo < riserva(s)) return `Cassa insufficiente: dopo una spesa di ${costo} € devono restare ${Math.ceil(riserva(s))} € (tre mesi di costi fissi).`;
  return null;
}
function esegui(s, id, sc) {
  const imp = IMPOSSIBILI.find(x => x.id === id); if (imp) return { ok: false, motivo: imp.perche, fonte: imp.fonte };
  const a = AZIONI[id]; if (!a) return { ok: false, motivo: 'Azione sconosciuta.' };
  sc = sc == null ? sc : String(sc);
  const m = motivo(s, a, sc, false); if (m) return { ok: false, motivo: m };
  const x = a.scelte ? a.scelte.find(y => y.id === sc) : null;
  s.tempo -= a.tempo || 0; s.cassa -= (a.costo || 0) + ((x && x.costo) || 0);
  s.fattiMese[id] = (s.fattiMese[id] || 0) + 1;
  const testo = a.progetto ? avvia(s, a.progetto, sc) : a.fai(s, sc);
  nota(s, testo, a.fonte); return { ok: true, testo };
}
function avvia(s, id, sc) {
  const pr = PROGETTI[id], x = (pr.scelte && pr.scelte.find(y => y.id === sc)) || {}, mesi = x.mesi || pr.mesi;
  s.progetti[id] = { mesi, durata: mesi, scelta: sc || null };
  if (pr.soglia) Object.assign(s.progetti[id], { soglia: Math.max(1, Math.ceil(+sc / 100 * persone(s))), adesioni: 0 });
  if (id === 'aiuto' && sc === 'aiuto') s.cassaComune -= 300;
  return `Avviato: ${pr.nome}${x.nome ? ' — ' + x.nome : ''} (${mesi} ${mesi === 1 ? 'mese' : 'mesi'}).`;
}
function riuscito(s, id, st) {
  const pr = PROGETTI[id], sc = st.scelta; s.fatti[id] = sc || true; let t = `Fatto: ${pr.nome}.`;
  if (pr.traguardo) { s.fiducia++; t += ' Traguardo verificabile: +1 fiducia.'; }
  switch (id) {
    case 'cer': s.afflusso.cer = { condominio: 3, quartiere: 6, comune: 9 }[sc] * (CITTA[s.imp.citta].cer || 1);
      if (sc === 'comune') { s.fiducia++; t += ' CER con il Comune: +1 fiducia.'; } break;
    case 'patto': { s.afflusso.contratto = 3 * (+sc) / 10; const k = Math.round(st.adesioni * .5 * s.imp.fattore); s.ader.contratto += k;
      t += ` ${st.adesioni} adesioni su ${st.soglia}: si parte tutti insieme. ${k} aderenti nuovi.`; break; }
    case 'sciopero': s.fiducia++; s.mod.push({ fino: s.m + 6, recl: .15 }); s.prossimoEvento = 'km_zero';
      t += ` ${st.adesioni} adesioni su ${st.soglia}: +1 fiducia e reclutamento +15% per 6 mesi. Il supermercato risponderà.`; break;
    case 'cura': s.afflusso.cura = sc === 'pubblico' ? 2 : 1; if (sc === 'pubblico') { s.fiducia++; t += ' Servizio in co-progettazione: +1 fiducia.'; } break;
    case 'aiuto': s.afflusso.credito = P.credito; break;
    case 'fondazione': if (sc === 'collaborare') { const c = Math.round(s.cassaComune * .5); s.cassaComune += c; t += ` Cofinanziamento: ${c} € nella cassa comune.`; } break;
    case 'forma': t += ' Da ora 150 € al mese di costi in più (commercialista, conto, assicurazione dei volontari).'; break;
  }
  return t;
}
const PASSI = ['progetti', 'crescita', 'gemmazione', 'evento', 'ostacolo', 'abbandoni', 'controllo', 'chiusura'];
const PASSO = {
  progetti(s) {
    for (const id of Object.keys(s.progetti)) {
      const st = s.progetti[id], pr = PROGETTI[id];
      if (pr.soglia) st.adesioni += poisson(s, persone(s) * (.01 + .004 * s.fiducia));
      if (--st.mesi > 0) continue;
      if (pr.soglia) {
        delete s.progetti[id];
        if (st.adesioni >= st.soglia) nota(s, riuscito(s, id, st), pr.fonte);
        else nota(s, `${pr.nome}: ${st.adesioni} adesioni su ${st.soglia}. Soglia non raggiunta: nessuno ci rimette. Si può rilanciare.`, pr.fonte);
        continue;
      }
      const x = (pr.scelte && pr.scelte.find(y => y.id === st.scelta)) || {};
      let p = x.p != null ? x.p : pr.p;
      if (id === 'cer' && s.fatti.legacoop) p += .1;
      if (id === 'comune' && s.aperturaComune >= s.m) p += .1;
      if (caso(s) < p) { delete s.progetti[id]; nota(s, riuscito(s, id, st), pr.fonte); }
      else { st.mesi = Math.ceil(st.durata / 2); nota(s, `${pr.nome}: ${pr.fallito || 'non riesce al primo tentativo'}. Si riprova (${st.mesi} ${st.mesi === 1 ? 'mese' : 'mesi'}).`, pr.fonte); }
    }
  },
  crescita(s) {
    const c = CITTA[s.imp.citta], S = Math.max(0, 1 - persone(s) / (P.bacino * c.abitanti));
    const R = Math.max(0, 1 + modifica(s, 'recl')) * (s.locale ? 1.1 : 1), F = s.fiducia >= 5 ? 1.2 : s.fiducia < 4 ? .6 : 1, f = s.imp.fattore;
    for (const x of s.nuclei) {
      const k = poisson(s, (P.lam0 + P.lamN * Math.min(x.n, 30)) * S * F * R * f * c.lam * (x.n > 30 ? .5 : 1)); x.n += k; x.w += k;
    }
    for (const k of ['cer', 'contratto', 'cura', 'credito']) s.ader[k] += poisson(s, s.afflusso[k] * S * R * f);
    if (s.scuolaMese) for (const x of s.nuclei) if (x.n >= 15 && caso(s) < .05) s.facilitatori++;
  },
  gemmazione(s) {
    for (const x of [...s.nuclei]) if (x.n > s.sogliaGemma && s.facilitatori > 0) {
      const h = Math.floor(x.n / 2), hw = Math.floor(x.w / 2); x.n -= h; x.w -= hw; s.nuclei.push({ n: h, w: hw }); s.facilitatori--; s.gemmazioni++;
      nota(s, `Un nucleo gemma: nasce un nucleo di ${h} persone.`, '[APP: il nucleo]');
    }
  },
  evento(s) {
    let e = null;
    if (s.prossimoEvento) { e = EVENTI.find(x => x.id === s.prossimoEvento); s.prossimoEvento = null; }
    else if (caso(s) < P.pEvento) {
      const fase = s.livello <= 4 ? 1 : 2, el = EVENTI.filter(x => x.fasi.includes(fase) && (!x.liv || s.livello >= x.liv));
      let r = caso(s) * el.reduce((a, x) => a + x.peso, 0); for (const x of el) { r -= x.peso; if (r <= 0) { e = x; break; } } e = e || el[el.length - 1];
    }
    if (!e) return;
    nota(s, 'Evento: ' + e.testo, e.fonte);
    if (!e.scelte) { e.fai(s); return; }
    s.attesa = { tipo: 'evento', id: e.id, testo: e.testo, opzioni: e.scelte.map(o => { const p = o.ok && o.ok(s); return { nome: o.nome, ok: !p, perche: p || null }; }) };
    return 'attesa';
  },
  ostacolo(s) {
    if (caso(s) >= P.pOstacolo) return;
    const el = OSTACOLI.filter(o => o.liv <= s.livello && (!o.req || o.req(s))), o = el[Math.floor(caso(s) * el.length)], v = tiroOstacolo(s);
    if (v >= 4) { nota(s, `Ostacolo: ${o.testo} Risolto (dado ${v}).`); return; }
    nota(s, `Ostacolo: ${o.testo} Non risolto (dado ${v}).`);
    if (s.fiducia < 2) { applicaOstacolo(s, o); return; }
    s.attesa = { tipo: 'ostacolo', id: o.id, testo: o.testo, tiro: v,
      opzioni: [{ nome: 'Ritirare il dado: −1 fiducia', ok: true, perche: null }, { nome: `Accettare: ${EFFETTO[o.tipo](o)}`, ok: true, perche: null }] };
    return 'attesa';
  },
  abbandoni(s) {
    const c = CITTA[s.imp.citta];
    const cm = modifica(s, 'abb') + (s.fiducia < 4 ? .06 : 0) + (s.fiducia < 2 ? .10 : 0) + (s.fiducia >= 8 ? -.02 : 0)
      + Math.max(0, (s.imp.quota - 24) / 10 * .01) + c.abb;
    const sms = s.fatti.forma === 'sms' ? -.01 : 0;   // [MODELLO] la mutualità tiene un poco di più
    let persi = 0;
    for (const x of s.nuclei) {
      const g = x.n > 30 ? .04 : 0, o = x.n - x.w;
      const a = binomiale(s, x.w, mensile(P.abbNuovi + cm + g + sms)), b = binomiale(s, o, mensile(P.abbAnziani + cm + g + sms));
      x.w -= a; x.n -= a + b; persi += a + b; x.w -= binomiale(s, x.w, 1 / 12);
    }
    const pa = mensile(P.abbAderenti + cm + modifica(s, 'ader')), pc = s.cerchio ? P.conversioneCerchio : P.conversione;
    for (const k in s.ader) { const l = binomiale(s, s.ader[k], pa); s.ader[k] -= l; persi += l; const v = binomiale(s, s.ader[k], pc); s.ader[k] -= v; aggiungi(s, v, true); }
    s.nuclei.sort((a, b) => a.n - b.n);
    while (s.nuclei.length > 1 && s.nuclei[0].n < 4) { const x = s.nuclei.shift(); s.nuclei[0].n += x.n; s.nuclei[0].w += x.w; }
    s.persi.push(persi); s.base.push(s.personeInizio);
  },
  controllo(s) {
    const N = persone(s), g = (N - s.personePrima) / Math.max(1, s.personePrima); s.personePrima = N;
    if (N > 50 && g > P.crescitaRapida) {
      if (++s.serie >= 3) {
        s.consolidaMese = s.m + 1; s.fiducia--; s.mod.push({ fino: s.m + 3, abb: .03 }); s.serie = 0; s.consolidamenti++;
        nota(s, 'Crescita troppo rapida per tre mesi: consolidamento. Il mese prossimo niente porta a porta, −1 fiducia, abbandoni +3 punti per tre mesi.', '[MODELLO]');
      }
    } else s.serie = 0;
  },
  chiusura(s) {
    if (s.m - s.ultimoRendiconto >= 6) { s.fiducia--; s.ultimoRendiconto = s.m; nota(s, 'Il rendiconto semestrale è saltato: −1 fiducia.'); }
    s.fiducia = Math.max(0, Math.min(10, s.fiducia));
    s.cassaNegativa = s.cassa < 0 ? s.cassaNegativa + 1 : 0;
    const N = persone(s);
    if (s.fiducia <= 0) s.sconfitta = 'La fiducia è a zero: la rete si scioglie.';
    else if (s.cassaNegativa >= 3) s.sconfitta = 'La cassa è sotto zero da tre mesi: la rete non regge i costi.';
    else if (N < 5) s.sconfitta = 'Restano meno di 5 persone.';
    if (!s.sconfitta) while (s.livello <= 6 && condizioni(s).every(c => c.ok)) {
      s.livello++; s.livelloMese[s.livello] = s.m; nota(s, MESSAGGI_LIVELLO[s.livello], '[APP: fasi]');
      if (s.livello === 7) s.vittoria = s.m;
    }
    s.storia.push({ m: s.m, livello: s.livello, persone: N, membri: membri(s), aderenti: aderenti(s), nuclei: s.nuclei.length, facilitatori: s.facilitatori,
      cassa: Math.round(s.cassa), cassaComune: Math.round(s.cassaComune), entrate: Math.round(s.conti.entrate), uscite: Math.round(s.conti.uscite),
      fiducia: s.fiducia, abbandoni: +abbandoni12(s).toFixed(3),
      servizi: { cibo: s.fatti.distribuzione ? membri(s) : 0, energia: s.ader.cer + s.ader.contratto, credito: s.ader.credito, cura: s.ader.cura } });
    if (s.sconfitta) { s.finita = true; nota(s, 'Sconfitta. ' + s.sconfitta); }
    else if (s.m >= s.imp.durata * 12) { s.finita = true; nota(s, 'Fine della partita.'); }
  },
};
function avanza(s) {
  while (s.passo < PASSI.length) { if (PASSO[PASSI[s.passo]](s) === 'attesa') return { attesa: s.attesa }; s.passo++; }
  s.fase = s.finita ? 'fine' : 'inizio'; return { fatto: true, finita: s.finita };
}
function fineMese(s) {
  if (s.fase !== 'azioni') return { errore: 'Prima inizia il mese.' };
  s.fase = 'risoluzione'; s.passo = 0; return avanza(s);
}
function decidi(s, i) {
  const a = s.attesa; if (!a) return { errore: 'Non c’è niente da decidere.' };
  const o = a.opzioni[i]; if (!o) return { errore: 'Opzione inesistente.' }; if (!o.ok) return { errore: o.perche };
  s.attesa = null;
  if (a.tipo === 'evento') { EVENTI.find(x => x.id === a.id).scelte[i].fai(s); nota(s, '→ ' + o.nome); }
  else {
    const ob = OSTACOLI.find(x => x.id === a.id);
    if (i === 0) { s.fiducia--; const v = tiroOstacolo(s); if (v >= 4) nota(s, `Dado ritirato: ${v}. Ostacolo risolto.`); else { nota(s, `Dado ritirato: ${v}. Non basta.`); applicaOstacolo(s, ob); } }
    else applicaOstacolo(s, ob);
  }
  s.passo++; return avanza(s);
}

/* ---------- fine partita ---------- */
function punteggio(N, membriN, fiducia, abb) { return N / 100 + fiducia * 10 - abb * 200 + (N && membriN / N >= .4 ? 20 : 0); }
function riepilogo(s) {
  const N = persone(s), ab = abbandoni12(s), p = punteggio(N, membri(s), s.fiducia, ab);
  const ultimi = s.storia.slice(-12), sost = s.fiducia >= 7 && ab <= .12 && s.gemmazioni >= 2 && ultimi.every(x => x.cassa >= 0);
  const b = BENCH[s.imp.durata], fat = FATTORI[s.imp.durata];
  return {
    mesi: s.m, livelloCompletato: Math.min(6, s.livello - 1), persone: N, nuclei: s.nuclei.length, fiducia: s.fiducia,
    abbandoni: +ab.toFixed(3), quotaNuclei: N ? +(membri(s) / N).toFixed(2) : 0, gemmazioni: s.gemmazioni, consolidamenti: s.consolidamenti,
    punteggio: +p.toFixed(1), normalizzato: b && b.punteggio ? Math.round(100 * p / b.punteggio) : null,
    esito: s.sconfitta ? 'sconfitta' : s.vittoria ? 'vittoria piena' : sost ? 'vittoria di sostenibilità' : 'partita conclusa',
    motivoSconfitta: s.sconfitta, vittoriaMese: s.vittoria,
    riferimento: b ? `Il giocatore attento simulato, in ${s.imp.durata} anni, arriva in mediana a ${b.persone} persone.` : null,
    perIlL6: fat === null ? 'Per completare il L6 in questa durata non basta nessun fattore fino a ×30.' : fat === 1 ? 'In questa durata il L6 si completa giocando bene, senza moltiplicatori.' : `Per completare il L6 in questa durata servirebbe un reclutamento ×${fat}.`,
  };
}

/* ---------- giocatori-automa: usano le stesse azioni del giocatore ---------- */
const BOT = {
  attento: { porta: 2, rend: 1, festa: 12, ritardo: 0, scuola: true, cerchio: true, personale: true, gemma: '24', formazione: 'anticipa', bollettino: true, eventi: 'cura',
    scelte: { conto: 'bcc', aiuto: s => s.cassaComune >= 300 + 1 ? 'aiuto' : 'prestito', forma: 'aps', cer: s => s.fiducia >= 6 ? 'comune' : 'quartiere', patto: '10',
      cura: s => s.avviso >= s.m ? 'pubblico' : 'privato', fondazione: s => s.cassa > 40000 ? 'costituire' : 'collaborare' },
    ritira: (s, a) => OSTACOLI.find(o => o.id === a.id).tipo !== 'fiducia' && s.fiducia >= 7 },
  medio: { porta: 1, rend: .8, festa: 24, ritardo: 6, scuola: false, cerchio: false, personale: false, gemma: '30', formazione: 'quando-serve', bollettino: true, eventi: 'a metà',
    scelte: { conto: 'etica', aiuto: 'prestito', forma: 'coop', cer: 'quartiere', patto: '10', cura: 'privato', fondazione: 'collaborare' }, ritira: () => false },
  frettoloso: { porta: 2, rend: 0, festa: 0, ritardo: 0, scuola: false, cerchio: false, personale: false, gemma: '30', formazione: 'minimo', bollettino: false, eventi: 'niente',
    scelte: { conto: 'etica', aiuto: s => s.cassaComune >= 300 ? 'aiuto' : 'prestito', forma: 'aps', cer: 'condominio', patto: '5', cura: 'privato', fondazione: 'collaborare' },
    ritira: () => false },
};
const ORDINE = ['cassa', 'produttore', 'distribuzione', 'conto', 'aiuto', 'forma', 'federazione', 'legacoop', 'cer', 'patto', 'cura', 'comune', 'fondazione'];
function casoBot(seme) { const st = { rng: seme | 0 }; return () => caso(st); }
function giocaMeseBot(g, b, rb, mem) {
  const s = g.stato; g.inizioMese(); if (s.finita) return;
  const fai = (id, sc) => g.esegui(id, sc).ok;
  if (b.rend && rb() < b.rend) fai('rendiconto');
  if (s.livello >= 2 && String(s.sogliaGemma) !== b.gemma) fai('gemmazione', b.gemma);
  for (const id of ORDINE) {
    if (id === 'legacoop' && s.fatti.forma !== 'coop') continue;
    const a = AZIONI['avvia:' + id]; if (motivo(s, a, null, true)) continue;
    mem[id] = mem[id] == null ? s.m : mem[id]; if (s.m - mem[id] < b.ritardo) continue;
    let sc = b.scelte[id]; if (typeof sc === 'function') sc = sc(s);
    if (a.scelte && sc == null) sc = a.scelte[0].id;
    fai('avvia:' + id, sc);
  }
  if (s.livello >= 2 && (b.bollettino || s.bollettini < 3)) fai('bollettino');
  if (s.livello >= 2 && ((s.livello === 2 && !s.fatti.festa) || (b.festa && s.m - s.ultimaFesta >= b.festa))) fai('festa', 'gratuita');
  if (s.livello === 3 && s.cassaComune < 1500) fai('campagna');
  if (b.scuola && s.livello >= 2 && !s.scuola) fai('scuola');
  if (s.livello >= 2) {
    const piu = t => s.nuclei.filter(x => x.n >= t).length;
    if (b.formazione === 'anticipa' && s.facilitatori < piu(+b.gemma) + 1) fai('facilitatore');
    if (b.formazione === 'quando-serve' && s.facilitatori < piu(28)) fai('facilitatore');
    if (b.formazione === 'minimo' && s.gemmazioni === 0 && s.facilitatori === 0 && piu(31) > 0) fai('facilitatore');
  }
  if (b.cerchio && aderenti(s) > 20) fai('cerchio');
  if (b.personale && !s.personale) fai('personale');
  for (let i = 0; i < b.porta; i++) fai('porta');
  let r = g.fineMese();
  while (r.attesa) {
    const a = r.attesa; let i;
    if (a.tipo === 'ostacolo') i = b.ritira(s, a) ? 0 : 1;
    else {
      const attiva = a.opzioni[0].ok && !['esclusiva', 'digitale', 'locale'].includes(a.id);
      i = b.eventi === 'cura' ? (attiva ? 0 : a.opzioni.length - 1)
        : b.eventi === 'a metà' ? (attiva && rb() < .5 ? 0 : a.opzioni.length - 1) : a.opzioni.length - 1;
    }
    r = g.decidi(i);
  }
}

/* ---------- interfaccia pubblica ---------- */
function statoIniziale(o) {
  o = o || {};
  const durata = [3, 5, 10, 20].includes(+o.durata) ? +o.durata : 20, citta = CITTA[o.citta] ? o.citta : 'media', contro = o.modalita === 'controfattuale';
  const seme = (o.seme == null ? Math.floor(Math.random() * 4294967296) : +o.seme) >>> 0;
  return {
    v: VERSIONE, seme, rng: seme | 0,
    imp: { durata, citta, mag: !!o.mag, quota: Math.max(10, Math.min(60, +o.quota || P.quotaBase)),
      modalita: contro ? 'controfattuale' : 'realistica', fattore: contro ? Math.max(1, +o.fattore || 2) : 1 },
    m: 0, fase: 'inizio', passo: 0, livello: 1, livelloMese: { 1: 0 },
    nuclei: [{ n: 10, w: 10 }], ader: { cer: 0, contratto: 0, cura: 0, credito: 0 }, afflusso: { cer: 0, contratto: 0, cura: 0, credito: 0 },
    facilitatori: 0, fiducia: 4, cassa: P.cassaIniziale, cassaComune: 0, conti: { entrate: 0, uscite: 0 },
    tempo: 0, debitoTempo: 0, bonusTempo: 0, tempoDimezzato: false, scuola: false, scuolaMese: false,
    fatti: {}, progetti: {}, fattiMese: {}, gemmazioni: 0, mod: [], bollettini: 0, sogliaGemma: P.gemma,
    ultimoRendiconto: 0, ultimaFesta: -99, ultimaFestaRiuscita: -99, ultimaCampagna: -99,
    personale: false, locale: false, cerchio: false, avviso: -1, aperturaComune: -1, prossimoEvento: null, consolidaMese: -1,
    serie: 0, consolidamenti: 0, cassaNegativa: 0, personeInizio: 10, personePrima: 10, ritirato: false,
    persi: [], base: [], storia: [], registro: [], attesa: null, finita: false, sconfitta: null, vittoria: null,
  };
}
function gioco(s) {
  return {
    stato: s,
    inizioMese: () => inizioMese(s),
    azioni: () => Object.values(AZIONI).map(a => ({ id: a.id, nome: a.nome, tempo: a.tempo || 0, costo: a.costo || 0, fonte: a.fonte || '[MODELLO]', rif: a.rif || [],
      progetto: !!a.progetto, motivo: motivo(s, a, null, true),
      scelte: a.scelte ? a.scelte.map(x => ({ id: x.id, nome: x.nome, costo: x.costo || 0, motivo: (x.ok && x.ok(s)) || null })) : null })),
    puo: (id, sc) => { const a = AZIONI[id]; return a ? motivo(s, a, sc == null ? sc : String(sc), sc == null && !!a.scelte) : 'Azione sconosciuta.'; },
    esegui: (id, sc) => esegui(s, id, sc),
    fineMese: () => fineMese(s),
    decidi: i => decidi(s, i),
    condizioni: () => condizioni(s),
    riepilogo: () => riepilogo(s),
    persone: () => persone(s), membri: () => membri(s), aderenti: () => aderenti(s), abbandoni12: () => abbandoni12(s),
    salva: () => JSON.stringify(s),
  };
}
const nuovaPartita = o => gioco(statoIniziale(o));
function carica(testo) { const s = JSON.parse(testo); if (s.v !== VERSIONE) throw new Error('Salvataggio di un’altra versione del motore.'); return gioco(s); }
function riferimenti() {   // tutte le voci di Teoria (T…) ed Enti (E…) richiamate dal gioco: servono al punto 4
  const r = new Set(); const add = x => (x.rif || []).forEach(v => r.add(v));
  Object.values(AZIONI).forEach(add); EVENTI.forEach(add); OSTACOLI.forEach(add); IMPOSSIBILI.forEach(add); return [...r].sort();
}
return { VERSIONE, P, CITTA, SOGLIE, BENCH, FATTORI, PROGETTI, AZIONI, EVENTI, OSTACOLI, IMPOSSIBILI, NOMI_LIVELLO, BOT,
  nuovaPartita, carica, riferimenti, casoBot, giocaMeseBot, punteggio };
});

/* ---------- prove: node motore.js [partite] ---------- */
if (typeof module === 'object' && typeof require === 'function' && require.main === module) {
  const M = module.exports, N = +process.argv[2] || 300, MS = [36, 60, 120, 240];
  const med = a => { if (!a.length) return null; const b = [...a].sort((x, y) => x - y); return b[Math.floor(b.length / 2)]; };
  const partita = (bot, seme, o) => { const g = M.nuovaPartita(Object.assign({ seme }, o)), b = M.BOT[bot], rb = M.casoBot(seme * 7 + 1), mem = {};
    while (!g.stato.finita) M.giocaMeseBot(g, b, rb, mem); return g; };
  const rap = { partite: N, giocatori: {} };
  for (const bot of Object.keys(M.BOT)) {
    const R = []; for (let i = 0; i < N; i++) R.push(partita(bot, 1000 + i, { durata: 20 }).stato);
    const pct = k => Math.round(100 * k / R.length), o = {};
    for (const m of MS) {
      const viv = R.filter(s => s.storia.length >= m), sn = viv.map(s => s.storia[m - 1]);
      o['a' + m / 12] = { sconfitte: pct(R.length - viv.length), persone: med(sn.map(x => x.persone)),
        completati: Object.fromEntries([1, 2, 3, 4, 5, 6].map(L => ['L' + L, pct(sn.filter(x => x.livello > L).length)])),
        punteggio: med(sn.map(x => M.punteggio(x.persone, x.membri, x.fiducia, x.abbandoni))) };
    }
    o.anni = Object.fromEntries([1, 2, 3, 4, 5, 6].map(L => { const a = R.filter(s => s.livelloMese[L + 1] != null).map(s => s.livelloMese[L + 1]);
      return ['L' + L, [a.length ? +(med(a) / 12).toFixed(1) : null, pct(a.length)]]; }));
    o.consolidamenti = med(R.map(s => s.consolidamenti));
    rap.giocatori[bot] = o;
  }
  rap.riferimenti = Object.fromEntries([3, 5, 10, 20].map(a => [a, { punteggio: +rap.giocatori.attento['a' + a].punteggio.toFixed(1), persone: rap.giocatori.attento['a' + a].persone }]));
  rap.fattori = {};
  for (const D of [3, 5, 10, 20]) {
    rap.fattori[D] = null;
    for (const f of [1, 1.5, 2, 3, 4, 6, 8, 12, 20, 30]) {
      let w = 0; const n = 120;
      for (let i = 0; i < n; i++) if (partita('attento', 5000 + i, { durata: D, modalita: f > 1 ? 'controfattuale' : 'realistica', fattore: f }).stato.vittoria) w++;
      if (w >= n / 2) { rap.fattori[D] = { fattore: f, vittorie: Math.round(100 * w / n) }; break; }
    }
  }
  rap.citta = {};
  for (const c of ['piccola', 'grande']) {
    const R = []; for (let i = 0; i < 100; i++) R.push(partita('attento', 3000 + i, { durata: 20, citta: c }).stato);
    const v = R.filter(s => s.vittoria);
    rap.citta[c] = { vittorie: v.length, annoMediano: v.length ? +(med(v.map(s => s.vittoria)) / 12).toFixed(1) : null, sconfitte: R.filter(s => s.sconfitta).length };
  }
  // controlli
  const c = {};
  { const g1 = M.nuovaPartita({ seme: 77 }), b = M.BOT.attento, rb = M.casoBot(1), mem = {};
    for (let i = 0; i < 60; i++) M.giocaMeseBot(g1, b, rb, mem);
    const g2 = M.carica(g1.salva()), mem2 = JSON.parse(JSON.stringify(mem)), rb1 = M.casoBot(9), rb2 = M.casoBot(9);
    for (let i = 0; i < 60; i++) { M.giocaMeseBot(g1, b, rb1, mem); M.giocaMeseBot(g2, b, rb2, mem2); }
    c.salvataggioRipresaIdentica = g1.salva() === g2.salva(); }
  { const g = M.nuovaPartita({ seme: 5 }); g.inizioMese(); c.rifiutoBanca = g.esegui('banca').motivo; const s = g.stato; s.livello = 4; s.fiducia = 6; s.fatti.forma = 'aps'; c.rifiutoLegacoop = g.puo('avvia:legacoop'); c.rifiutoMag = g.puo('avvia:conto', 'mag'); }
  c.senzaFonte = [...Object.values(M.AZIONI).filter(a => !a.fonte).map(a => a.id)];
  c.riferimenti = M.riferimenti();
  rap.controlli = c;
  require('fs').writeFileSync(require('path').join(__dirname, 'rapporto.json'), JSON.stringify(rap, null, 1));
  console.log(JSON.stringify(rap));
}
