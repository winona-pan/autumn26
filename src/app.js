// ===== App =====
const ORDER = ['basic', 'deriv', 'invest', 'law', 'mgmt', 're'];
const store = {
  k: 'rv26autumn',
  get() { try { return JSON.parse(localStorage.getItem(this.k)) || {}; } catch (e) { return {}; } },
  set(v) { try { localStorage.setItem(this.k, JSON.stringify(v)); } catch (e) { } }
};
let ST = Object.assign({ done: {}, wrong2: {}, subj: 'home', tab: {}, best: {} }, store.get());
const save = () => { store.set(ST); if (typeof SYNC !== 'undefined') SYNC.changed(); };
const strip = h => h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&lt;|&gt;|&amp;/g, ' ').replace(/\s+/g, ' ').trim();
function subjCards(s) { return s.sections.reduce((a, x) => a.concat(x.cards), []); }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; }
const speak = t => { try { const u = new SpeechSynthesisUtterance(strip(t)); u.lang = 'en-US'; u.rate = .92; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { } };

const LAWART = [
  ['§1', '民事：法律 → 習慣 → 法理'], ['§2', '習慣不背於公序良俗'], ['§12', '滿 18 歲為成年'], ['§13', '未滿 7 歲無行為能力；7 歲以上未成年人限制行為能力'], ['§15', '受監護宣告之人無行為能力'], ['§15-2', '受輔助宣告：重要行為需輔助人同意'], ['§16', '權利能力、行為能力不得拋棄'], ['§17', '自由不得拋棄；限制不得背公序良俗'],
  ['§68', '從物；主物之處分及於從物'], ['§71–74', '標的合法妥當'], ['§75–85', '行為能力'], ['§86–98', '意思表示'], ['§95', '非對話意思表示：到達時生效'], ['§124 II', '推定 7/1 出生；知月不知日推定 15 日'],
  ['§148', '權利行使不得違反公益、不得以損害他人為主要目的'], ['§149', '正當防衛'], ['§150', '緊急避難'], ['§151–152', '自助行為'],
  ['§153', '意思一致契約成立；必要之點一致推定成立'], ['§154', '要約拘束力；標價陳列視為要約、價目表寄送不視為要約'], ['§155', '要約經拒絕失其拘束力'], ['§156', '對話要約非立時承諾失效'], ['§157', '非對話要約，可期待期間內未承諾失效'], ['§158', '定有承諾期限，逾期失效'], ['§159', '承諾通知遲到 → 應即發遲到通知，怠於通知視為未遲到'], ['§160', '遲到之承諾視為新要約；變更承諾視為拒絕原要約而為新要約'], ['§161', '意思實現'], ['§162', '撤回要約通知遲到'], ['§163', '承諾之撤回準用 §162'],
  ['§172', '無因管理定義'], ['§173', '通知義務；準用 §540–542'], ['§174', '違反本人意思 → 無過失亦應賠償；II 例外'], ['§175', '急迫危險：除惡意重大過失外不負責'], ['§176', '適法無因管理：費用＋利息、清償債務、賠償損害'], ['§177', '不適法管理：以所得利益為限；II 不法管理準用'], ['§178', '本人承認 → 溯及適用委任'],
  ['§179', '不當得利'], ['§180 ④', '不法原因給付不得請求返還'], ['§184 I 前', '故意過失侵害權利'], ['§184 I 後', '故意以背於善良風俗方法加損害'], ['§184 II', '違反保護他人之法律，推定過失'], ['§187', '無/限制行為能力人侵權與法定代理人責任'], ['§190', '動物占有人（推定過失）'], ['§191', '工作物所有人（推定過失）'], ['§191-1', '商品製造人（推定過失、因果）'], ['§191-2', '動力車輛駕駛人（推定過失）'], ['§191-3', '一般危險責任（推定過失、因果）'],
  ['§199', '債權人得請求給付；給付不限財產價格；不作為亦得為給付'], ['§207', '禁止複利（商業習慣例外）'], ['§217', '與有過失'], ['§220', '債務人就故意過失負責；非予債務人以利益者，過失責任從輕酌定'], ['§221', '無/限制行為能力債務人責任依 §187'], ['§222', '故意或重大過失之責任，不得預先免除'], ['§223', '與處理自己事務同一注意者，重大過失仍應負責'], ['§224', '代理人、使用人之故意過失＝債務人自己的（另有訂定除外）'], ['§225', '不可歸責於債務人之給付不能 → 免給付義務；II 代償請求權'], ['§226', '可歸責於債務人之給付不能 → 損害賠償；一部不能其餘無利益得拒絕全部'], ['§227 I', '不完全給付：依給付遲延或給付不能之規定行使權利'], ['§227 II', '加害給付'], ['§227-1', '債務不履行侵害人格權'], ['§229', '遲延時點：確定期限 → 期滿時；無確定期限 → 受催告時'], ['§230', '不可歸責於債務人 → 不負遲延責任'], ['§231', '遲延損害賠償；遲延中不可抗力亦負責'], ['§232', '遲延後給付無利益 → 拒絕受領＋不履行損害賠償'], ['§233', '金錢債務遲延利息：法定利率，約定較高從約定'], ['§234', '受領遲延：拒絕或不能受領，自提出時起'], ['§235', '現實提出；預示拒絕或需債權人行為 → 言詞提出'], ['§236', '一時不能受領，不負遲延責任'], ['§237', '受領遲延中，債務人僅就故意或重大過失負責'], ['§238', '受領遲延中，無須支付利息'], ['§239', '受領遲延中，孳息以已收取者為限返還'], ['§240', '得請求提出及保管給付物之必要費用'], ['§241', '不動產債務人於受領遲延後得拋棄占有'], ['§245-1', '締約過失，2 年時效'], ['§246', '以不能之給付為標的 → 契約無效（可除去之例外）'], ['§247', '自始不能：知或可得而知者賠信賴利益，2 年時效'], ['§254', '非定期行為遲延：定相當期限催告後解除'], ['§255', '定期行為遲延：不須催告即可解除'], ['§256', '給付不能可歸責於債務人 → 得解除契約'], ['§266', '雙方不可歸責之給付不能 → 免對待給付'], ['§267', '可歸責於債權人 → 得請求對待給付，扣除所省利益'], ['§1064', '生父母結婚 → 視為婚生子女'], ['消保 §20', '未經要約寄送商品：不負保管義務；逾 1 個月視為拋棄'], ['法組 §57-1', '無全文判例停止適用（2018/12/7）']
];

const TIPS = {
  learn: ['每張卡先看「白話」和「生活比喻」，懂了再打開完整重點。勾「我懂了」+10 XP！', '看不懂的英文專有名詞，用上面的搜尋框找找看。', '在完整重點裡<b>選取文字</b>就能畫螢光筆；按卡片右上角的「＋筆記」，點任何列點就能寫自己的補充。'],
  formula: ['點公式裡<b>有顏色的符號</b>，我會告訴你它是什麼意思！再拉拉看下面的計算機。', '公式不用死背：先懂「它在回答什麼問題」，再記長相。'],
  case: ['先把題幹的事實一條一條套進要件，再看選項。每題四個選項都有解析，答錯的可以用「答錯的」篩出來重做。', '跨單元的題目最像申論題的思考：同一件事可以打哪幾張牌？'],
  sum: ['每個單元先看最上面的「一句話地圖」，再看對照表。粉紅框是你自己筆記裡要修正的地方喔！'],
  prob: ['先自己算，卡住再按「下一步提示」。小考會從這裡出題或類題喔！'],
  gen: ['每題數字都不一樣，答對 +15 XP。可以用上面切換成英文題目，練英文考試。'],
  game: ['配對：先點左邊、再點右邊。分類：看到卡片就按它屬於哪一組。越快越好！'],
  boss: ['打怪模式：答對就打怪物一下，答錯會掉一顆心。3 顆心用完就輸了，加油！'],
  flash: ['先大聲說出你的答案，再點卡片翻面。講義上的每個問題都在這裡。'],
  essay: ['寫完拍照上傳，我會用老師的眼光幫你改。考試是英文，記得用英文寫！']
};
const tip = k => pick(TIPS[k] || TIPS.learn);

// ---------- Knowledge cards ----------
function cardHTML(c) {
  const done = !!ST.done[c.id];
  let fig = '';
  if (c.fig) fig = c.fig.startsWith('w:') ? `<div class="wmount" data-w="${c.fig.slice(2)}"></div>` : (FIGS[c.fig] ? `<figure>${FIGS[c.fig]()}</figure>` : '');
  return `<article class="card${done ? ' done' : ''}" id="c-${c.id}" data-search="${esc((c.t + ' ' + (c.en || '') + ' ' + c.plain + ' ' + c.life + ' ' + strip(c.body || '') + ' ' + (c.ex || '')).toLowerCase())}">
    <header><h4>${c.t}</h4>${c.en ? `<span class="en">${c.en}</span>` : ''}${c.cfa ? `<span class="cfa" title="CFA 相關">${/^CFA/.test(c.cfa) ? c.cfa : "CFA · " + c.cfa}</span>` : ''}</header>
    <div class="duo"><div class="plain"><span class="lbl">白話</span><p>${c.plain}</p></div><div class="life"><span class="lbl">生活比喻</span><p>${c.life}</p></div></div>
    ${c.pre ? `<div class="pre"><span class="lbl">看不懂？需要先懂這些基礎</span>${c.pre.map(p => { const b = subjCards(DATA.basic).find(x => x.id === p); return b ? `<button type="button" class="prechip" data-pre="${p}">${b.t}</button>` : ''; }).join('')}</div>` : ''}
    ${fig}
    ${c.ex ? `<div class="exam"><span class="lbl">Exam English 考試這樣寫</span><p>${c.ex}</p><button class="mini" type="button" data-say="${esc(c.ex)}">朗讀</button></div>` : ''}
    <details${done ? '' : ' open'}><summary>完整重點</summary><div class="body">${c.body || ''}</div>
    ${c.terms ? `<dl class="terms">${c.terms.map(t => `<dt>${t[0]}</dt><dd>${t[1]}</dd>`).join('')}</dl>` : ''}</details>
    <label class="chk"><input type="checkbox" data-done="${c.id}"${done ? ' checked' : ''}> 我懂了，可以講給別人聽 <span class="xpchip">+10 XP</span></label>
  </article>`;
}
// 依學習順序分組的章節：先列出路線，再依組顯示卡片
function secGroupsHTML(x) {
  const by = Object.fromEntries(x.cards.map(c => [c.id, c]));
  return `<ol class="route">${x.groups.map((g, i) => `<li><a href="#grp-${x.id}-${i + 1}">${g.t}</a></li>`).join('')}</ol>`
    + x.groups.map((g, i) => `<div class="grpbox" id="grp-${x.id}-${i + 1}"><div class="grp"><span class="grpn">${i + 1}</span><div><b>${g.t}</b><p>${g.d}</p></div></div>${g.ids.map(id => cardHTML(by[id])).join('')}</div>`).join('');
}
function renderLearn(key, root) {
  const s = DATA[key];
  root.innerHTML = `<div class="tipbox"></div><div class="learn"><nav class="toc" aria-label="章節">${s.sections.map(x => `<a href="#sec-${x.id}">${x.t}<span class="cnt" data-sec="${x.id}"></span></a>`).join('')}${key === 'lawM' ? '<a href="#sec-art">條文速記表</a>' : ''}</nav>
    <div class="cards"><div class="searchbar"><input type="search" id="q-${key}" placeholder="搜尋名詞或關鍵字（例：basis、要約、BCG）" aria-label="搜尋"></div>
    ${s.sections.map(x => `<section class="sec" id="sec-${x.id}"><h3>${x.t}</h3>${x.groups ? secGroupsHTML(x) : x.cards.map(cardHTML).join('')}</section>`).join('')}
    ${key === 'lawM' ? `<section class="sec" id="sec-art"><h3>條文速記表</h3><p class="sm-p">選擇題常考「第幾條」。按「遮住內容」後，點每一列偷看答案。</p><button class="btn ghost" id="arthide" type="button">遮住內容</button><div class="tblwrap"><table class="tbl arts">${LAWART.map(a => `<tr><td><b>${a[0]}</b></td><td class="artc">${a[1]}</td></tr>`).join('')}</table></div></section>` : ''}
    </div></div>`;
  FUN.say($('.tipbox', root), tip('learn'));
  $$('.wmount', root).forEach(m => WIDGETS[m.dataset.w] && WIDGETS[m.dataset.w](m));
  $$('[data-say]', root).forEach(b => b.onclick = () => speak(b.dataset.say));
  $$('[data-pre]', root).forEach(b => b.onclick = () => jumpCard('basic', b.dataset.pre));
  $$('[data-done]', root).forEach(cb => cb.addEventListener('change', () => {
    const id = cb.dataset.done;
    if (cb.checked) { if (!ST.done[id]) { ST.done[id] = Date.now(); FUN.xp(10, cb); FUN.beep('ok'); UNITS.add(key, UNITS.unitOfCard(key, id), 10); } } else if (ST.done[id]) { UNITS.add(key, UNITS.unitOfCard(key, id), -10); (ST.del = ST.del || {})['done|' + id] = Date.now(); delete ST.done[id]; FUN.xp(-10, cb); }
    save(); cb.closest('.card').classList.toggle('done', cb.checked); updateCounts(); FUN.checkCards();
  }));
  const q = $('#q-' + key, root);
  q.addEventListener('input', () => { const v = q.value.trim().toLowerCase(); $$('.card', root).forEach(c => c.hidden = v && !c.dataset.search.includes(v)); $$('details.deep', root).forEach(d => d.open = !!v && d.textContent.toLowerCase().includes(v)); $$('.grpbox', root).forEach(g => g.hidden = v && !$$('.card', g).some(c => !c.hidden)); $$('.sec', root).forEach(sec => sec.hidden = v && !$$('.card', sec).some(c => !c.hidden)); });
  const ah = $('#arthide', root); if (ah) ah.addEventListener('click', () => { const t = root.querySelector('.arts'); t.classList.toggle('masked'); ah.textContent = t.classList.contains('masked') ? '顯示內容' : '遮住內容'; });
  $$('.arts tr', root).forEach(tr => tr.addEventListener('click', () => tr.classList.toggle('peek')));
  NOTES.mount(key, root);
  updateCounts();
}
function updateCounts() {
  ORDER.concat('cfa', TERM.subj.map(k => k + 'M')).forEach(k => {
    const s = DATA[k]; if (!s) return; const all = subjCards(s); const d = all.filter(c => ST.done[c.id]).length;
    $$(`[data-prog="${k}"]`).forEach(e => { e.style.setProperty('--p', (d / (all.length || 1) * 100).toFixed(1) + '%'); e.title = `${d}/${all.length}`; });
    $$(`[data-progt="${k}"]`).forEach(e => e.textContent = `${d}/${all.length}`);
    s.sections.concat(DATA[k + 'M'] ? DATA[k + 'M'].sections : []).forEach(x => $$(`[data-sec="${x.id}"]`).forEach(e => e.textContent = `${x.cards.filter(c => ST.done[c.id]).length}/${x.cards.length}`));
  });
}

// ---------- 書架：每個學期一層，加上常駐的基礎和 CFA ----------
function renderShelf(root) {
  const pct = ks => { const all = ks.reduce((a, x) => a.concat(DATA[x] ? subjCards(DATA[x]) : []), []); return [all.filter(c => ST.done[c.id]).length, all.length]; };
  const book = k => {
    const s = DATA[k], ks = DATA[k + 'M'] ? [k + 'M', k] : [k], [d, n] = pct(ks);
    const meta = DATA[k + 'M'] ? `期中 ${subjCards(DATA[k + 'M']).length}・期末 ${subjCards(s).length} 張卡` : `${n} 張卡`;
    const ex = TERM.exam[k] ? examChip(k, rngOf(k) === 'mid' ? 'mid' : 'fin') : '';
    return `<button type="button" class="book ${s.hue}" data-go="${k}"><span class="spine">${navIcon(k)}</span><span class="bk"><b>${s.full}</b><small>${meta}</small><span class="bar" style="--p:${(d / (n || 1) * 100).toFixed(1)}%"><i></i></span><small>已掌握 ${d}/${n}</small>${ex}</span></button>`;
  };
  const sems = TERM.sems.slice().sort((a, b) => (b.id === TERM.cur) - (a.id === TERM.cur));
  const shelf = (t, tag, sub, ks) => { const [d, n] = pct(ks.reduce((a, k) => a.concat(DATA[k + 'M'] ? [k + 'M', k] : [k]), [])); return `<section class="shelf"><header><h3>${t}</h3>${tag ? `<span class="pill">${tag}</span>` : ''}<span class="sm-p">${sub ? sub + '・' : ''}${ks.length} 科・已掌握 ${n ? Math.round(d / n * 100) : 0}%</span></header><div class="books">${ks.map(book).join('')}</div><div class="plank" aria-hidden="true"></div></section>`; };
  root.innerHTML = `<div class="pagehead"><h2>書架</h2><p class="intro">每個學期一層。學期結束後整層收在這裡，卡片、打勾、筆記都還在；點進科目可以切換期中、期末範圍。</p></div>
    ${sems.map(x => shelf(x.t, x.id === TERM.cur ? '目前學期' : '', x.sub, x.subj)).join('')}
    ${shelf('常駐', '', '不分學期', TERM.perm)}`;
  $$('[data-go]', root).forEach(b => b.onclick = () => go(b.dataset.go, null, { top: 1 }));
}

// ---------- Formula classroom ----------
function renderFormulas(key, root) {
  const F = DATA[key].formulas;
  root.innerHTML = `<div class="tipbox"></div><div class="fnav">${F.map(f => `<a href="#f-${f.id}" class="fchip">${f.t.replace(/<[^>]+>/g, '')}</a>`).join('')}</div><div class="flist">${F.map(f => `
    <article class="fcardx" id="f-${f.id}"><header><h4>${f.t}</h4><span class="en">${f.en}</span>${f.cfa ? `<span class="cfa">${/^CFA/.test(f.cfa) ? f.cfa : "CFA · " + f.cfa}</span>` : ''}</header>
    <p class="fqq"><span class="lbl">這個公式在回答</span>${f.q}</p>
    <div class="ftex">${f.tex.replace(/<v s="(\w+)">/g, '<button type="button" class="sym" data-k="$1">').replace(/<\/v>/g, '</button>')}</div>
    <div class="sympop" hidden></div>
    <div class="symtable"><span class="lbl">符號小字典（點上面的符號也可以）</span><dl>${Object.entries(f.syms).map(([k, v]) => `<dt><button type="button" class="sym" data-k="${k}">${(f.tex.match(new RegExp('<v s="' + k + '">(.*?)</v>')) || [, k])[1]}</button></dt><dd><b>${v[0]}</b> <i>${v[1]}</i>${v[2] ? '<br>' + v[2] : ''}</dd>`).join('')}</dl></div>
    <div class="why"><span class="lbl">為什麼長這樣？（故事版）</span><p>${f.why}</p></div>
    <div class="stepsbox"><span class="lbl">一步一步算</span><ol>${f.steps.map(s => `<li>${s}</li>`).join('')}</ol></div>
    <div class="calc"><span class="lbl">動手玩：拉拉看數字怎麼變</span><div class="cvars">${f.vars.map(v => `<label><span>${v.s}</span><input type="range" min="${v.min}" max="${v.max}" step="${v.step}" value="${v.v}" data-k="${v.k}"><input type="number" step="${v.step}" value="${v.v}" data-n="${v.k}" aria-label="${strip(v.s)}"></label>`).join('')}</div><p class="cout"></p></div>
    <div class="oops"><span class="lbl">常見錯誤</span><ul>${f.oops.map(o => `<li>${o}</li>`).join('')}</ul></div>
    <div class="exam"><span class="lbl">Exam English 考試這樣寫</span><p>${f.exam}</p><button class="mini" type="button" data-say="${esc(f.exam)}">朗讀</button></div>
    </article>`).join('')}</div>`;
  FUN.say($('.tipbox', root), tip('formula'));
  $$('[data-say]', root).forEach(b => b.onclick = () => speak(b.dataset.say));
  F.forEach(f => {
    const el = $('#f-' + f.id, root); const pop = $('.sympop', el);
    $$('.sym', el).forEach(b => b.onclick = () => { const v = f.syms[b.dataset.k]; $$('.sym', el).forEach(x => x.classList.toggle('on', x.dataset.k === b.dataset.k)); pop.hidden = false; pop.innerHTML = `${PIG('wow', 40)}<div><b>${b.innerHTML}</b> = ${v[0]}<br><i>${v[1]}</i>${v[2] ? '<br>' + v[2] : ''}</div>`; FUN.beep('ok'); });
    const run = () => { const v = {}; f.vars.forEach(x => v[x.k] = +$(`[data-n="${x.k}"]`, el).value); try { $('.cout', el).innerHTML = f.calc(v); } catch (e) { $('.cout', el).textContent = '—'; } };
    $$('input[type=range]', el).forEach(r => r.addEventListener('input', () => { $(`[data-n="${r.dataset.k}"]`, el).value = r.value; run(); touch(); }));
    $$('input[type=number]', el).forEach(n => n.addEventListener('input', () => { const r = $(`input[type=range][data-k="${n.dataset.n}"]`, el); r.value = n.value; run(); touch(); }));
    const touch = () => { if (!ST.calc[f.id]) { ST.calc[f.id] = 1; save(); FUN.xp(3); if (Object.keys(ST.calc).length >= 5) FUN.badge('calc5'); } };
    run();
  });
}

// ---------- MCQ: boss / speed / practice / wrong ----------
function bankFor(key) {
  const b = [];
  if (key === 'deriv') { if (ST.lang !== 'en') DATA.deriv.mcq.forEach((m, i) => b.push(Object.assign({ id: 'z' + i }, m))); if (ST.lang !== 'zh') DATA.deriv.mcqEn.forEach((m, i) => b.push(Object.assign({ id: 'e' + i }, m))); }
  else DATA[key].mcq.forEach((m, i) => b.push(Object.assign({ id: 'z' + i }, m)));
  return b;
}
const unitName = s => s.t.replace(/（[^）]*）\s*$/, '').replace(/\s+[A-Za-z][A-Za-z &]*$/, '');
function renderMCQ(key, root, opts = {}) {
  const all = bankFor(key); const wrong = () => new Set(ST.wrong2[key] || []);
  if (opts.embedded) { // 在「遊戲＆打怪」裡：範圍用上面選好的單元，直接開始指定的模式
    root.innerHTML = '<span class="wc" hidden></span><span class="ucount" hidden></span><div class="arena"></div>';
  }
  const units = DATA[key].sections.map(s => ({ id: s.id, t: unitName(s), n: all.filter(m => m.u === s.id).length })).filter(u => u.n);
  ST.mu = ST.mu || {}; const sel = new Set((ST.mu[key] || []).filter(id => units.some(u => u.id === id)));
  let bank = all;
  const pool = () => { bank = UNITS.byTier(key, sel.size ? all.filter(m => sel.has(m.u)) : all); };
  if (!opts.embedded) root.innerHTML = `<div class="tipbox"></div><div class="modes">
    <button class="mode boss" data-m="boss" type="button"><b>打怪模式</b><span>10 題 · 3 顆心</span></button>
    <button class="mode speed" data-m="speed" type="button"><b>60 秒限時賽</b><span>能答幾題就幾題</span></button>
    <button class="mode prac" data-m="prac" type="button"><b>慢慢練習</b><span>每題都有解釋</span></button>
    <button class="mode wrong" data-m="wrong" type="button"><b>錯題本</b><span class="wc"></span></button></div>
    <div class="ubar"><span class="lbl">出題範圍（可多選，混合幾個單元一起考）</span><div class="uchips"><button class="uchip" data-u="" type="button">全部混合 <i>${all.length}</i></button>${units.map(u => `<button class="uchip" data-u="${u.id}" type="button">${u.t} <i>${u.n}</i></button>`).join('')}</div></div>
    <p class="sm-p ucount"></p><div class="arena"></div>`;
  if (!opts.embedded) FUN.say($('.tipbox', root), tip('boss'));
  const wc = () => $('.wc', root).textContent = `${bank.filter(m => wrong().has(m.id)).length} 題待複習`;
  const scope = () => { pool(); $$('.uchip', root).forEach(b => { const on = b.dataset.u ? sel.has(b.dataset.u) : !sel.size; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $('.ucount', root).textContent = `${sel.size ? `已選 ${sel.size} 個單元，共 ${bank.length} 題（全部 ${all.length} 題）` : `全部單元混合出題，共 ${all.length} 題`}${key === 'deriv' ? '（右上角可切換中文、英文或雙語題目）' : ''}`; wc(); };
  $$('.uchip', root).forEach(b => b.onclick = () => { const u = b.dataset.u; if (!u) sel.clear(); else sel.has(u) ? sel.delete(u) : sel.add(u); ST.mu[key] = [...sel]; save(); scope(); FUN.beep('ok'); arena.innerHTML = `<div class="win">${PIG('happy', 100)}<p>範圍設定好了，選一個模式開始吧！</p></div>`; });
  const arena = $('.arena', root); scope();
  const mark = (m, ok) => { const w = wrong(); ok ? w.delete(m.id) : w.add(m.id); ST.wrong2[key] = [...w]; save(); wc(); };
  let combo = 0;
  const qhtml = (m, meta) => { const ord = shuffle(m.o.map((t, j) => [t, j])); return `<div class="qmeta">${meta}</div><p class="qtext">${m.q}</p><div class="opts">${ord.map((o, n) => `<button class="opt" data-j="${o[1]}" type="button"><span class="key">${'ABCD'[n]}</span>${o[0]}</button>`).join('')}</div>`; };
  const answer = (m, b, then) => {
    const ok = +b.dataset.j === m.a; $$('.opt', arena).forEach(x => { x.disabled = true; if (+x.dataset.j === m.a) x.classList.add('right'); }); if (!ok) b.classList.add('wrongc');
    mark(m, ok); stat(key, 'a'); if (ok) { stat(key, 'c'); UNITS.add(key, m.u, 3); UNITS.markMust(key, m); } if (ok) { combo++; FUN.beep('ok'); FUN.xp(5 + Math.min(combo, 10), b); if (combo === 5) FUN.badge('combo5'); if (combo === 10) FUN.badge('combo10'); if (combo % 3 === 0) FUN.confetti(25); } else { combo = 0; FUN.beep('no'); }
    then(ok);
  };
  const start = mode => {
    combo = 0; if (mode === 'boss' || mode === 'speed') SOUND.play('boss'); else SOUND.stop();
    if (mode === 'boss') {
      const list = shuffle(bank).slice(0, 10); let i = 0, hp = list.length, hearts = 3; const [bn, be] = BOSSES[key];
      const draw = (hurt) => {
        if (hp <= 0) { arena.innerHTML = `<div class="win">${PIG('wow', 110)}<h3>你打倒了${bn}！</h3><p>+50 XP</p><button class="btn big" id="again" type="button">再打一隻</button></div>`; FUN.xp(50); stat(key, 'boss'); FUN.badge('boss' + key); FUN.confetti(140); FUN.beep('up'); $('#again', root).onclick = () => start('boss'); return; }
        if (hearts <= 0 || i >= list.length) { arena.innerHTML = `<div class="win">${PIG('sad', 110)}<h3>${bn}還剩 ${hp} 滴血⋯</h3><p>錯的題目已放進錯題本，練一練再來挑戰！</p><button class="btn big" id="again" type="button">再挑戰</button></div>`; $('#again', root).onclick = () => start('boss'); return; }
        const m = list[i];
        arena.innerHTML = `<div class="battle"><div class="bossbox">${MONSTER(hp / list.length, hurt)}<div><b>${bn}</b> <span class="en">${be}</span><div class="hp"><i style="width:${hp / list.length * 100}%"></i></div><div class="hearts">${'<span class="h on">♥</span>'.repeat(hearts)}${'<span class="h">♥</span>'.repeat(3 - hearts)}</div></div></div><div class="qcard">${qhtml(m, `第 ${i + 1} 題 · combo ${combo}`)}<div class="exp" hidden></div><button class="btn next" type="button" hidden>繼續攻擊</button></div></div>`;
        $$('.opt', arena).forEach(b => b.onclick = () => answer(m, b, ok => { if (ok) { hp--; FUN.beep('hit'); $('.mon', arena).classList.add('hurt'); } else hearts--; const e = $('.exp', arena); e.hidden = false; e.innerHTML = `<b>${ok ? FUN_CHEER() : FUN_COMFORT()}</b> ${m.e || ''}`; const n = $('.next', arena); n.hidden = false; n.focus(); n.onclick = () => { i++; draw(false); }; }));
      };
      draw(false);
    } else if (mode === 'speed') {
      const list = shuffle(bank); let i = 0, score = 0, t = 60; const missed = []; let timer;
      const end = () => { clearInterval(timer); if (score >= 12) FUN.badge('speed'); const best = Math.max(ST.best['sp' + key] || 0, score); ST.best['sp' + key] = best; save();
        arena.innerHTML = `<div class="win">${PIG(score >= 8 ? 'wow' : 'happy', 100)}<h3>答對 ${score} 題！</h3><p>個人最佳：${best} 題</p>${missed.length ? `<div class="missed"><b>答錯的題目</b>${missed.map(m => `<p>${m.q}<br><span class="right-t">✓ ${m.o[m.a]}</span>　${m.e || ''}</p>`).join('')}</div>` : ''}<button class="btn big" id="again" type="button">再跑一次</button></div>`; $('#again', root).onclick = () => start('speed'); };
      const draw = () => { if (i >= list.length) return end(); const m = list[i]; arena.innerHTML = `<div class="speedbar"><span class="clock">${t}s</span><span>答對 ${score}</span></div><div class="qcard">${qhtml(m, `第 ${i + 1} 題 · combo ${combo}`)}</div>`;
        $$('.opt', arena).forEach(b => b.onclick = () => answer(m, b, ok => { if (ok) score++; else missed.push(m); setTimeout(() => { i++; draw(); }, ok ? 350 : 900); })); };
      timer = setInterval(() => { t--; const c = $('.clock', arena); if (c) c.textContent = t + 's'; if (t <= 0) end(); }, 1000);
      draw();
    } else {
      const scoped = sel.size ? all.filter(m => sel.has(m.u)) : all; // 相似題不受必做／有時間再做的分級限制
      let list = mode === 'wrong' ? bank.filter(b => wrong().has(b.id)) : mode === 'similar' ? UNITS.similarAll(scoped, wrong()) : shuffle(bank);
      if (mode !== 'wrong' && UNITS.tier(key) === 'must') list.sort((x, y) => UNITS.mustDone(key, x) - UNITS.mustDone(key, y)); // 還沒完成的必做題排前面
      if (!list.length) { arena.innerHTML = `<div class="win">${PIG('happy', 90)}<p>${mode === 'similar' ? '這個範圍還沒有錯題，先做幾題再回來！' : '錯題本是空的，太棒了！'}</p></div>`; return; }
      let i = 0, score = 0;
      const draw = () => { if (i >= list.length) { arena.innerHTML = `<div class="win">${PIG('wow', 100)}<h3>${score} / ${list.length}</h3><button class="btn big" id="again" type="button">再來一輪</button></div>`; $('#again', root).onclick = () => start(mode); return; }
        const m = list[i]; arena.innerHTML = `<div class="qcard">${qhtml(m, `第 ${i + 1} / ${list.length} 題 · 答對 ${score} · combo ${combo}`)}<div class="exp" hidden></div><button class="btn next" type="button" hidden>下一題</button></div>`;
        $$('.opt', arena).forEach(b => b.onclick = () => answer(m, b, ok => { if (ok) score++; const e = $('.exp', arena); e.hidden = false; e.innerHTML = `<b>${ok ? FUN_CHEER() : FUN_COMFORT()}</b> ${m.e || ''}`; const n = $('.next', arena); n.hidden = false; n.focus(); n.onclick = () => { i++; draw(); }; if (!ok) { const done = new Set(list.slice(0, i + 1).map(x => x.id)), sim = UNITS.similar(scoped, m, done)[0]; if (sim) { n.insertAdjacentHTML('beforebegin', '<button class="btn ghost simq" type="button">再練一題類似的</button> '); $('.simq', arena).onclick = () => { list = list.filter((x, j) => j <= i || x.id !== sim.id); list.splice(i + 1, 0, sim); i++; draw(); }; } } })); };
      draw();
    }
  };
  $$('[data-m]', root).forEach(b => b.onclick = () => start(b.dataset.m));
  if (opts.embedded) { if (opts.mode === 'wrong' && !bank.some(b => wrong().has(b.id))) arena.innerHTML = `<div class="win">${PIG('happy', 90)}<p>這個範圍的錯題本是空的，太棒了！</p></div>`; else start(opts.mode); return; }
  arena.innerHTML = `<div class="win">${PIG('happy', 100)}<p>選一個模式開始吧！</p></div>`;
}
const FUN_CHEER = () => pick(CHEERS), FUN_COMFORT = () => pick(COMFORT);

// ---------- Games：遊戲大廳在 arcade.js ----------
function renderGames(key, root) { ARCADE.render(key, root); }

// ---------- 衍金 textbook problems ----------
function renderProblems(root) {
  const ALL = DATA.deriv.problems, P = UNITS.filter('deriv', ALL);
  root.innerHTML = `<div class="tipbox"></div><div class="punits"></div><div class="quizbar"><button class="btn on" data-f="all" type="button">全部</button><button class="btn ghost" data-f="課本" type="button">老師勾選（11版）</button><button class="btn ghost" data-f="類題" type="button">課本類似題</button><button class="btn ghost" data-f="考古" type="button">考古題</button><button class="btn ghost" data-f="考古變化" type="button">考古變化題</button></div><div class="plist">${P.map(p => `<div class="prob" id="c-prob-${p.id}" data-t="習題 ${p.src}" data-l="${p.lvl}"><div class="psrc"><span class="pill ${p.lvl === '課本' ? 'good' : p.lvl === '考古' ? 'hotp' : ''}">${p.lvl}</span> ${p.src}</div><div class="qtext">${ST.lang === 'zh' || !p.qEn ? `<p>${p.q}</p>` : ST.lang === 'en' ? `<p>${p.qEn}</p>` : `<p>${p.qEn}</p><p class="zhsub">${p.q}</p>`}</div>${p.fm ? DATA.deriv.fmBox(p.fm) : ''}<ol class="steps">${p.steps.map(s => `<li hidden>${s}</li>`).join('')}</ol>${p.ba ? `<div class="ba" hidden><b>BA II Plus 按法</b><ul>${p.ba.map(b => `<li>${b}</li>`).join('')}</ul></div>` : ''}<div class="ans" hidden><p><b>答：</b>${p.ans}</p>${p.ansEn && ST.lang !== 'zh' ? `<p class="en-ans"><b>English answer:</b> ${p.ansEn} <button class="mini" type="button" data-say="${esc(p.ansEn)}">朗讀</button></p>` : ''}</div><div class="pbtn"><button class="btn ghost hint" type="button">下一步提示</button><button class="btn ghost reveal" type="button">看完整解答</button><label class="chk"><input type="checkbox" data-pd="${p.id}"${ST.done['P' + p.id] ? ' checked' : ''}> 我會了</label></div></div>`).join('')}</div>`;
  FUN.say($('.tipbox', root), tip('prob'));
  UNITS.picker('deriv', $('.punits', root), { count: u => ALL.filter(p => p.u === u).length, total: ALL.length, label: '選單元（可多選）', onChange: () => renderProblems(root) });
  $$('[data-say]', root).forEach(b => b.onclick = () => speak(b.dataset.say));
  $$('.prob', root).forEach(pb => {
    const steps = $$('.steps li', pb);
    $('.hint', pb).onclick = () => { const h = steps.find(s => s.hidden); if (h) h.hidden = false; else { $('.ans', pb).hidden = false; const ba = $('.ba', pb); if (ba) ba.hidden = false; } };
    $('.reveal', pb).onclick = () => { steps.forEach(s => s.hidden = false); $('.ans', pb).hidden = false; const ba = $('.ba', pb); if (ba) ba.hidden = false; };
  });
  $$('[data-pd]', root).forEach(cb => cb.onchange = () => { const k = 'P' + cb.dataset.pd, pu = (ALL.find(x => String(x.id) === cb.dataset.pd) || {}).u; if (cb.checked && !ST.done[k]) { ST.done[k] = Date.now(); FUN.xp(10, cb); UNITS.add('deriv', pu, 10); } else if (!cb.checked && ST.done[k]) { UNITS.add('deriv', pu, -10); (ST.del = ST.del || {})['done|' + k] = Date.now(); delete ST.done[k]; FUN.xp(-10, cb); } save(); });
  $$('[data-f]', root).forEach(b => b.onclick = () => { $$('[data-f]', root).forEach(x => { x.classList.toggle('on', x === b); x.classList.toggle('ghost', x !== b); }); $$('.prob', root).forEach(p => p.hidden = b.dataset.f !== 'all' && p.dataset.l !== b.dataset.f); });
  NOTES.mount('deriv', $('.plist', root)); NOTES.bmPill();
}

// ---------- 衍金 generators ----------
function renderGens(root) {
  const ALL = DATA.deriv.gens, G = UNITS.filter('deriv', ALL).length ? UNITS.filter('deriv', ALL) : ALL;
  root.innerHTML = `<div class="tipbox"></div><div class="punits"></div><div class="quizbar"><label>題型 <select id="gsel"><option value="rand">隨機題型</option>${G.map(g => `<option value="${g.id}">${g.t}（${g.base}）</option>`).join('')}</select></label><button class="btn" id="gnew" type="button">出一題</button><span class="sm-p" id="gscore"></span></div><div id="gbox"></div>`;
  FUN.say($('.tipbox', root), tip('gen'));
  UNITS.picker('deriv', $('.punits', root), { count: u => ALL.filter(g => g.u === u).length, total: ALL.length, label: '選單元（可多選）', onChange: () => renderGens(root) });
  let ok = 0, tot = 0;
  const make = () => {
    const sel = $('#gsel', root).value; const g = sel === 'rand' ? pick(G) : G.find(x => x.id === sel); const p = g.make();
    const qt = ST.lang === 'zh' || !p.qe ? p.q : ST.lang === 'en' ? p.qe : `<p>${p.qe}</p><p class="zhsub">${p.q}</p>`;
    $('#gbox', root).innerHTML = `<div class="qcard"><div class="qmeta">${g.t}　<span class="pill">對應 ${g.base}</span></div><div class="qtext">${qt}</div><div class="ansrow"><input type="text" inputmode="decimal" id="gin" placeholder="輸入數字" aria-label="你的答案"><span class="unit">${p.unit || ''}</span><button class="btn" id="gchk" type="button">對答案</button><button class="btn ghost" id="gshow" type="button">直接看解法</button></div><div class="exp" hidden></div></div>`;
    const showSol = (msg) => { const e = $('.exp', root); e.hidden = false; e.innerHTML = (msg || '') + `<ol class="steps">${p.sol.map(s => `<li>${s}</li>`).join('')}</ol><p>正解：<b>${f2(p.ans, 4)}</b></p><button class="btn" id="gnext" type="button">下一題</button>`; $('#gnext', root).onclick = make; };
    $('#gchk', root).onclick = () => { const v = parseFloat($('#gin', root).value.replace(/,/g, '')); if (isNaN(v)) return; tot++; const good = Math.abs(v - p.ans) <= Math.max(p.tol, Math.abs(p.ans) * 0.002); if (good) { ok++; ST.genOk++; UNITS.add('deriv', g.u, 5); save(); FUN.xp(15, $('#gchk', root)); FUN.beep('ok'); FUN.confetti(30); if (ST.genOk >= 10) FUN.badge('gen10'); } else FUN.beep('no'); $('#gscore', root).textContent = `本次答對 ${ok}/${tot}`; $('#gchk', root).disabled = true; showSol(`<b>${good ? pick(CHEERS) : '再檢查一下，看看下面的步驟'}</b>`); };
    $('#gin', root).addEventListener('keydown', e => { if (e.key === 'Enter') $('#gchk', root).click(); });
    $('#gshow', root).onclick = () => showSol('');
  };
  $('#gnew', root).onclick = make; make();
}

// ---------- 投資學 flashcards ----------
function renderFlash(root) {
  const ALL = DATA.invest.flash, F = UNITS.filter('invest', ALL);
  root.innerHTML = `<div class="tipbox"></div><div class="punits"></div><div class="quizbar"><button class="btn" id="fshuf" type="button">打亂順序</button><button class="btn ghost" id="fall" type="button">全部翻開</button><span class="sm-p" id="fcnt"></span></div><div class="flashlist"></div>`;
  FUN.say($('.tipbox', root), tip('flash'));
  UNITS.picker('invest', $('.punits', root), { count: u => ALL.filter(f => f.u === u).length, total: ALL.length, label: '選單元（可多選）', onChange: () => renderFlash(root) });
  const cnt = () => $('#fcnt', root).textContent = `已翻開 ${$$('.fcard.on', root).length} / ${F.length}`;
  const draw = list => { $('.flashlist', root).innerHTML = list.map((f, i) => `<button class="fcard" type="button" data-fi="${ALL.indexOf(f)}"><span class="fq"><span class="num">${i + 1}</span>${f.q}</span><span class="fa">${f.a}</span></button>`).join(''); $$('.fcard', root).forEach(c => c.onclick = () => { c.classList.toggle('on'); if (c.classList.contains('on')) { ST.flip = ST.flip || {}; const fk = c.querySelector('.fq').textContent.slice(0, 30); if (!ST.flip[fk]) { ST.flip[fk] = 1; FUN.xp(2); UNITS.add('invest', (ALL[+c.dataset.fi] || {}).u, 2); } } cnt(); }); cnt(); };
  draw(F); $('#fshuf', root).onclick = () => draw(shuffle(F)); $('#fall', root).onclick = () => { $$('.fcard', root).forEach(c => c.classList.add('on')); cnt(); };
}

// ---------- 管理學 essay grading ----------
function renderEssay(root) {
  const E = DATA.mgmt.essays;
  root.innerHTML = `<div class="tipbox"></div><div class="essay"><div class="estep"><span class="n">1</span><div><label for="esel" class="lblb">選題目</label><select id="esel">${E.map((e, i) => `<option value="${i}">[${e.ch}] ${(e.qEn || e.q).slice(0, 60)}…</option>`).join('')}<option value="custom">自訂題目（例如老師上課出的題）</option></select><div class="qtext" id="eq"></div><textarea id="ecustom" rows="3" placeholder="貼上題目" hidden></textarea><details class="rub"><summary>看評分要點（寫完再看）</summary><ul id="epts"></ul></details></div></div>
    <div class="estep"><span class="n">2</span><div><span class="lblb">用英文手寫作答，拍照上傳</span><label class="drop" id="edrop"><input type="file" id="efile" accept="image/jpeg,image/png,image/webp,image/gif" multiple>${PIG('happy', 48)}<span>點這裡選照片，或把照片拖進來（可多張）</span></label><div class="thumbs" id="ethumbs"></div><details><summary>沒有手寫？也可以直接打字</summary><textarea id="etext" rows="6" placeholder="Type your answer in English"></textarea></details></div></div>
    <div class="estep"><span class="n">3</span><div><button class="btn big" id="ego" type="button">請豬豬老師（Claude）批改</button><button class="btn ghost" id="estop" type="button" hidden>停止</button><p class="sm-p" id="enote"></p><div class="feedback" id="eout"></div></div></div></div>`;
  FUN.say($('.tipbox', root), tip('essay'));
  let files = [];
  const sel = $('#esel', root);
  const syncQ = () => { const c = sel.value === 'custom'; $('#ecustom', root).hidden = !c; const e = E[+sel.value]; $('#eq', root).innerHTML = c ? '' : `<p>${e.qEn}</p><p class="zhsub">${e.q}</p>`; $('#epts', root).innerHTML = c ? '<li>自訂題目沒有預設要點，會依課本內容判斷。</li>' : e.pts.map(p => `<li>${p}</li>`).join(''); };
  sel.onchange = syncQ; syncQ();
  const addFiles = fl => { [...fl].forEach(f => { if (/^image\//.test(f.type)) files.push(f); }); drawThumbs(); };
  const drawThumbs = () => { $('#ethumbs', root).innerHTML = files.map((f, i) => `<figure class="th"><img alt="作答照片 ${i + 1}" src="${URL.createObjectURL(f)}"><button type="button" data-x="${i}" aria-label="移除">×</button></figure>`).join(''); $$('[data-x]', root).forEach(b => b.onclick = () => { files.splice(+b.dataset.x, 1); drawThumbs(); }); };
  $('#efile', root).onchange = e => addFiles(e.target.files);
  const dz = $('#edrop', root); dz.addEventListener('dragover', e => { e.preventDefault(); dz.classList.add('over'); }); dz.addEventListener('dragleave', () => dz.classList.remove('over')); dz.addEventListener('drop', e => { e.preventDefault(); dz.classList.remove('over'); addFiles(e.dataTransfer.files); });
  const note = $('#enote', root), out = $('#eout', root), go = $('#ego', root), stop = $('#estop', root);
  let sample = null, lim = null, ctl = null;
  note.textContent = '連線中…';
  (async () => {
    try { sample = window.claude ? await window.claude.use('sample') : null; } catch (e) { sample = null; }
    if (!sample) { note.innerHTML = '這個檢視無法使用 AI 批改（需要在 claude.ai 登入後開啟）。也可以把手寫照片直接傳到對話裡請 Claude 批改。'; go.disabled = true; return; }
    try { lim = await sample.limits(); } catch (e) { lim = null; }
    note.textContent = lim && lim.images ? `可上傳最多 ${lim.images.maxCount} 張照片。第一次使用會詢問你是否允許。` : '此檢視只能批改打字作答（無法傳送圖片）。';
    if (!(lim && lim.images)) $('#edrop', root).hidden = true;
  })();
  stop.onclick = () => ctl && ctl.abort();
  go.onclick = async () => {
    if (!sample) return;
    const cust = sel.value === 'custom'; const e = E[+sel.value];
    const q = cust ? $('#ecustom', root).value.trim() : `${e.qEn}\n（中文題意：${e.q}）`;
    const pts = cust ? [] : e.pts; const typed = $('#etext', root).value.trim();
    if (!q) { note.textContent = '請先輸入題目。'; return; }
    if (!files.length && !typed) { note.textContent = '請上傳作答照片或打字作答。'; return; }
    const ch = cust ? null : e.ch;
    const ref = DATA.mgmt.sections.filter(s => !ch || s.t.startsWith(ch)).map(s => s.t + '\n' + s.cards.map(c => c.t + '：' + c.plain + ' ' + strip(c.body) + (c.ex ? ' | ' + c.ex : '')).join('\n')).join('\n\n').slice(0, 14000);
    const imgs = lim && lim.images ? files.slice(0, lim.images.maxCount) : [];
    const prompt = `You are a friendly but rigorous TA for a university Management course (Robbins & Coulter, Management). The exam is written in English. The student is a native Mandarin speaker; write your feedback in Traditional Chinese (繁體中文), but quote English terms and write the model answer in English. Use a warm, encouraging tone like a kind tutor.\n\n[Question]\n${q}\n\n${pts.length ? '[Rubric points]\n' + pts.map((p, i) => (i + 1) + '. ' + p).join('\n') + '\n\n' : ''}[Course notes for checking accuracy]\n${ref}\n\n[Student answer]\n${imgs.length ? `${imgs.length} photo(s) of a handwritten answer are attached. Transcribe them first.` : ''}${typed ? '\nTyped answer:\n' + typed : ''}\n\nReply in Markdown with these sections:\n## 辨識出的作答內容\n(brief transcription; mark unclear words as (難辨識))\n## 分數\nScore out of 10 with a one-line overall comment.\n## 逐項評分\nFor each rubric point: 有寫到／部分／缺漏, and point out any conceptual errors.\n## 英文用字與文法\nList up to 5 English wording or grammar fixes as "原句 → 建議".\n## 漏掉的關鍵字\nKey English terms that should appear, with Chinese meaning.\n## Model answer outline (English)\nA high-scoring answer skeleton in English bullet points.\n## 下次怎麼寫更好\n2–3 concrete tips.`;
    out.innerHTML = `<div class="mascot">${PIG('wow', 56)}<p class="bubble thinking">豬豬老師批改中…（看照片與思考可能要 30–90 秒）</p></div>`; go.disabled = true; stop.hidden = false; ctl = new AbortController();
    try {
      const opt = { signal: ctl.signal, cache: false, onText: ({ text }) => { out.innerHTML = md(text); } };
      if (imgs.length) opt.images = imgs;
      const r = await sample(prompt, opt); out.innerHTML = md(r.text); FUN.xp(30); FUN.badge('essay'); FUN.confetti(60);
      if (r.truncated) note.textContent = '回覆被截斷，可以縮短作答或分段再試。';
    } catch (err) {
      out.innerHTML = err && err.text ? md(err.text) : '';
      note.textContent = { not_granted: '你沒有允許這個頁面使用 Claude，所以無法批改。', rate_limited: '用量太頻繁，請稍後再試。', image_rejected: '照片格式或大小不符，請換一張（JPG/PNG）。', images_unavailable: '這個檢視無法傳送圖片，請改用打字作答。', cancelled: '已停止。', session_expired: '登入已過期，請重新登入 claude.ai。', refused: '這次無法批改，請調整內容後再試。' }[err && err.code] || '批改時發生錯誤，可以再按一次。';
    } finally { go.disabled = false; stop.hidden = true; }
  };
}
function md(t) {
  const Ls = esc(t).split('\n'); let o = '', inl = false; const close = () => { if (inl) { o += '</ul>'; inl = false; } };
  for (const raw of Ls) {
    const l = raw.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    if (/^#{1,4}\s/.test(l)) { close(); o += '<h4>' + l.replace(/^#+\s/, '') + '</h4>'; }
    else if (/^\s*([-*•]|\d+[.)])\s/.test(l)) { if (!inl) { o += '<ul>'; inl = true; } o += '<li>' + l.replace(/^\s*([-*•]|\d+[.)])\s/, '') + '</li>'; }
    else if (!l.trim()) close();
    else { close(); o += '<p>' + l + '</p>'; }
  }
  close(); return o;
}

// ---------- Home ----------
function renderHome(root) {
  const hello = new Date().getHours() < 12 ? '早安' : new Date().getHours() < 18 ? '午安' : '晚安';
  root.innerHTML = `<div class="home"><div class="hero">${PIG('happy', 120)}<div><h2>${hello}！我是豬豬老師</h2><p>今天也一起存一點知識吧。看卡片、玩遊戲、打怪物都會得到 XP，升級後會換新稱號。你已經連續 <b>${FUN.streak()}</b> 天來複習了！</p><p class="stats"><span>Lv.${FUN.level()}</span><span>${ST.xp} XP</span><span>${Object.keys(ST.badges).length}/${BADGES.length} 徽章</span></p></div></div>
    <div class="subjgrid">${TERM.nav().map(k => { const s = DATA[k]; const n = subjCards(s).length; const lang = k === 'basic' ? '<span class="pill en-pill">先備知識</span>' : k === 'deriv' || k === 'mgmt' ? '<span class="pill en-pill">英文考試</span>' : k === 're' ? '<span class="pill en-pill">影片課</span>' : ''; return `<button class="sg ${s.hue}" data-go="${k}" type="button"><span class="sgn">${s.full} ${lang}</span><span class="sgm">${n} 個知識點${s.formulas ? ` · ${s.formulas.length} 個公式` : ''}</span><span class="bar" data-prog="${k}"><i></i></span><span class="sgp" data-progt="${k}"></span><span class="sgi">${examChip(k, 'fin')}</span></button>`; }).join('')}</div>
    ${planTodayHTML()}
    <div class="homelinks"><button class="btn big" type="button" id="tomile">看我的里程碑（徽章 ${Object.keys(ST.badges).length}/${BADGES.length}）</button><button class="btn big ghost" type="button" id="toset">設定與備份</button></div>
    <button type="button" class="cfahome shelfhome" id="tocfa"><span class="cfahi">${navIcon('shelf')}</span><span><b>書架</b><span>基礎補給站、CFA 特區，還有以前學期的科目</span></span><span class="cfago">→</span></button>
    <div class="dates"><h3>期末考日程（依課程大綱）</h3><ul><li><b>不動產財管</b>（清大磨課師）：12/17 · 單元 7–9</li><li><b>衍金</b>：12/21 · Ch10–13 · A4 手抄小抄＋計算機 · <b>英文作答</b></li><li><b>投資學</b>：12/22</li><li><b>民商法、管理學</b>：12/23 · 管理學<b>英文作答</b></li><li><b>GMAT</b>：12/30</li></ul></div></div>`;
  $$('[data-go]', root).forEach(b => b.onclick = () => go(b.dataset.go));
  $('#tomile', root).onclick = () => go('milestones'); $('#toset', root).onclick = () => go('settings');
  $('#tocfa', root).onclick = () => go('shelf'); $('#toplan', root).onclick = () => go('plan');
  updateCounts();
}

function jumpFormula(k, id) { TERM.focus(k, id); go(k, 'formula', { top: 1 }); setTimeout(() => { const el = $('#f-' + id); if (el) { window.scrollTo(0, Math.max(0, scrollY + el.getBoundingClientRect().top - topGap())); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1600); } }, 60); }
function jumpCard(k, id) { TERM.focus(k, id); go(k, 'learn', { top: 1 }); setTimeout(() => { const el = $('#c-' + id); if (el) { const d = el.querySelector('details'); if (d) d.open = true; window.scrollTo(0, Math.max(0, scrollY + el.getBoundingClientRect().top - topGap())); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1600); } }, 60); }

// ---------- 記住每一頁讀到哪裡 ----------
// 以「畫面最上方那張卡片／區塊」當錨點（版面寬度、展開收合改變也找得回來），找不到才用捲動距離。
const POS_SEL = '.card[id], .fcardx[id], .grpbox[id], .sec[id], .prob, .ntcard, .flashcard, article, section';
const posKey = () => CUR[1] ? CUR[0] + (CUR[2] === 'mid' ? 'M' : '') + ':' + CUR[1] : CUR[0];
const topGap = () => { const h = $('.top'); return (h ? h.getBoundingClientRect().bottom : 0) + 8; };
function savePos() {
  if (!CUR[0]) return; ST.pos = ST.pos || {};
  const y = Math.round(scrollY); if (y < 80) { delete ST.pos[posKey()]; save(); return; }
  const gap = topGap(), list = $$(POS_SEL, $('#main'));
  const line = gap + 40, hit = list.filter(e => { const r = e.getBoundingClientRect(); return r.height && r.top <= line && r.bottom > line; });
  const el = hit.length ? hit[hit.length - 1] : list.find(e => { const r = e.getBoundingClientRect(); return r.height && r.bottom > line; });
  let a = null;
  if (el) { const all = $$(POS_SEL, $('#main')); a = el.id ? { id: el.id } : { i: all.indexOf(el) }; a.off = Math.round(el.getBoundingClientRect().top - gap); a.t = (el.querySelector('h3, h4, header b, b') || el).textContent.trim().slice(0, 40); }
  ST.pos[posKey()] = Object.assign({ y }, a || {}); save();
}
function restorePos() {
  const p = (ST.pos || {})[posKey()];
  if (!p) { window.scrollTo(0, 0); return; }
  const go2 = () => { let el = p.id ? document.getElementById(p.id) : (p.i != null ? $$(POS_SEL, $('#main'))[p.i] : null);
    if (el) { const d = el.matches('.card') && el.querySelector('details'); if (d) d.open = true; window.scrollTo(0, scrollY + el.getBoundingClientRect().top - topGap() - (p.off || 0)); } else window.scrollTo(0, p.y); };
  posTimers.forEach(clearTimeout); posTimers = [0, 300, 900].map(ms => setTimeout(go2, ms));
  if (p.y > 300) posToast(p);
}
function posToast(p) {
  let t = $('#postoast'); if (!t) { t = document.createElement('div'); t.id = 'postoast'; t.className = 'postoast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.innerHTML = `<span>已回到上次讀到的地方${p.t ? `：<b>${esc(p.t)}</b>` : ''}</span><button type="button" class="ntbtn ghost">回到頂端</button>`;
  t.hidden = false; t.querySelector('button').onclick = () => { delete ST.pos[posKey()]; save(); window.scrollTo({ top: 0, behavior: 'smooth' }); t.hidden = true; };
  clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 5000);
}
let posTimers = [];
['wheel', 'touchstart', 'keydown'].forEach(ev => window.addEventListener(ev, () => { posTimers.forEach(clearTimeout); posTimers = []; }, { passive: true }));
{ let tm; window.addEventListener('scroll', () => { clearTimeout(tm); tm = setTimeout(savePos, 400); }, { passive: true }); }
// 讀到下面時右下角出現「回到頂端」：一鍵回到這頁最上面（題目、公式、知識點都適用）
{ const b = document.createElement('button'); b.type = 'button'; b.id = 'totop'; b.className = 'totop'; b.hidden = true; b.setAttribute('aria-label', '回到頂端'); b.title = '回到頂端';
  b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19 V6 M6 11 L12 5 L18 11"/></svg><span>頂端</span>';
  b.onclick = () => { window.scrollTo({ top: 0, behavior: 'smooth' }); const t = $('#postoast'); if (t) t.hidden = true; };
  document.body.appendChild(b);
  let raf = 0; const upd = () => { raf = 0; const on = window.scrollY > Math.max(500, innerHeight * 0.8); if (b.hidden === on) { b.hidden = !on; document.body.classList.toggle('hastop', on); } };
  window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true }); }
document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && savePos());
window.addEventListener('pagehide', savePos);

// ---------- Routing ----------
const PANES = {
  basic: [['learn', '基礎卡片'], ['formula', '公式教室'], ['play', '遊戲＆打怪'], ['notes', '我的筆記']],
  // 期末範圍的分頁；期中範圍用頂端的「期中｜期末」切換（panesFor）。沒有資料的公式、大抄分頁不顯示
  deriv: [['learn', '知識點'], ['formula', '公式教室'], ['prob', '習題詳解'], ['cheat', '期末大抄'], ['play', '遊戲＆打怪'], ['notes', '我的筆記']],
  invest: [['learn', '知識點'], ['formula', '公式教室'], ['play', '遊戲＆打怪'], ['notes', '我的筆記']],
  law: [['learn', '知識點'], ['play', '遊戲＆打怪'], ['notes', '我的筆記']],
  mgmt: [['learn', '知識點'], ['formula', '公式教室'], ['play', '遊戲＆打怪'], ['notes', '我的筆記']],
  re: [['learn', '知識點'], ['play', '遊戲＆打怪'], ['notes', '我的筆記']],
  cfa: [['intro', '考試指南'], ['learn', 'Level I 完整筆記'], ['play', '遊戲＆打怪'], ['notes', '我的筆記']]
};
TERM.subj.forEach(k => PANES[k] = PANES[k].filter(p => (p[0] !== 'formula' || (DATA[k].formulas || []).length) && (p[0] !== 'cheat' || DATA[k].cheat)));
// 期中範圍的分頁：期中的題目沒有保留，所以沒有遊戲
function panesFor(k, rng) {
  if (rng !== 'mid') return PANES[k];
  const M = DATA[k + 'M'];
  return [['learn', k === 'law' ? '知識點＋條文' : '知識點'], (M.formulas || []).length && ['formula', '公式教室'], M.cheat && ['cheat', '期中大抄'], (M.sums || []).length && ['sum', '統整筆記'], ['notes', '我的筆記']].filter(Boolean);
}
const rngOf = k => DATA[k + 'M'] && (ST.rng || {})[k] === 'mid' ? 'mid' : 'fin';
// 考試倒數：「期末考 12/21・還有 33 天」
function examChip(k, rng) {
  const d = (TERM.exam[k] || {})[rng]; if (!d) return '';
  const t = new Date(d + 'T00:00:00'), now = new Date(); now.setHours(0, 0, 0, 0);
  const n = Math.round((t - now) / 864e5), md = `${t.getMonth() + 1}/${t.getDate()}`, nm = rng === 'mid' ? '期中考' : '期末考';
  return `<span class="examchip${n >= 0 && n <= 14 ? ' soon' : ''}">${nm} ${md}・${n > 0 ? `還有 ${n} 天` : n === 0 ? '就是今天' : '已考完'}</span>`;
}
let CUR = [];
function go(k, tab, opt) {
  if (DATA[k] && DATA[k].archived) { k = k.slice(0, -1); (ST.rng = ST.rng || {})[k] = 'mid'; } // 期中範圍的書籤（derivM → 衍金的期中）
  NOTES.hide(); ARCADE.stop(); SOUND.stop();
  if (CUR[0]) savePos();
  const t0 = $('#postoast'); if (t0) t0.hidden = true;
  ST.subj = k; save(); CUR = [k, tab];
  const onNav = $$('.stab').some(b => b.dataset.s === k), shelfy = !onNav && (DATA[k] || k === 'shelf');
  $$('.stab').forEach(b => b.setAttribute('aria-current', b.dataset.s === k || (shelfy && b.dataset.s === 'shelf') ? 'page' : 'false'));
  document.body.dataset.subj = k;
  const main = $('#main');
  if (k === 'home') { renderHome(main); NOTES.bmPill(); opt && opt.top ? window.scrollTo(0, 0) : restorePos(); return; }
  if (k === 'settings') { renderSettings(main); NOTES.bmPill(); opt && opt.top ? window.scrollTo(0, 0) : restorePos(); return; }
  if (k === 'milestones') { renderMilestones(main); NOTES.bmPill(); opt && opt.top ? window.scrollTo(0, 0) : restorePos(); return; }
  if (k === 'plan') { renderPlan(main); NOTES.bmPill(); opt && opt.top ? window.scrollTo(0, 0) : restorePos(); return; }
  if (k === 'shelf') { renderShelf(main); NOTES.bmPill(); opt && opt.top ? window.scrollTo(0, 0) : restorePos(); return; }
  const s = DATA[k], rng = rngOf(k), D = rng === 'mid' ? k + 'M' : k, P = panesFor(k, rng), M = DATA[k + 'M'];
  if (ST.tab[k] === 'mid') ST.tab[k] = 'learn'; // 舊版的「期中（收起來）」分頁
  tab = tab || ST.tab[D] || P[0][0];
  if (tab === 'game' || tab === 'mcq') tab = 'play'; // 舊分頁名稱（讀書計畫的連結、上次停留的分頁）
  if (!P.some(p => p[0] === tab)) tab = P[0][0]; CUR = [k, tab, rng];
  const nCards = x => subjCards(DATA[x]).length;
  main.innerHTML = `<div class="shead"><div><h2>${s.full}</h2>${examChip(k, rng)}<p class="intro">${DATA[D].intro}</p></div><div class="prog"><span class="bar" data-prog="${D}"><i></i></span><span data-progt="${D}"></span> 已掌握</div></div>${M ? `<div class="rng" role="group" aria-label="考試範圍">${[['mid', '期中', k + 'M'], ['fin', '期末', k]].map(r => `<button type="button" data-rng="${r[0]}" aria-pressed="${rng === r[0]}"><b>${r[1]}</b><small>${nCards(r[2])} 張卡</small></button>`).join('')}</div>` : ''}<div class="ptabs" role="tablist">${P.map(p => `<button role="tab" class="ptab" data-p="${p[0]}" aria-selected="${p[0] === tab}" type="button">${p[1]}</button>`).join('')}</div><div id="pane"></div>`;
  $$('.ptab', main).forEach(b => b.onclick = () => go(k, b.dataset.p));
  $$('[data-rng]', main).forEach(b => b.onclick = () => { if (b.dataset.rng === rng) return; savePos(); (ST.rng = ST.rng || {})[k] = b.dataset.rng; save(); go(k); });
  ST.tab[D] = tab; save();
  const pane = $('#pane');
  ({ intro: () => renderCFA(pane), learn: () => renderLearn(D, pane), formula: () => renderFormulas(D, pane), mcq: () => renderMCQ(k, pane), prob: () => renderProblems(pane), gen: () => renderGens(pane), cheat: () => { pane.innerHTML = DATA[D].cheat || ''; }, flash: () => renderFlash(pane), essay: () => renderEssay(pane), case: () => LAWCASE.renderCases(pane), sum: () => LAWCASE.renderSums(pane, DATA[D]), game: () => renderGames(k, pane), play: () => renderGames(k, pane), notes: () => NOTES.page(k, pane) })[tab]();
  updateCounts();
  opt && opt.top ? window.scrollTo(0, 0) : restorePos();
  NOTES.bmPill();
}
window.rerender = () => go(CUR[0], CUR[1]);
const NAVI = {
  home: '<path d="M4 11 L12 4 L20 11 V20 H14 V14 H10 V20 H4 Z"/>',
  basic: '<rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/><rect x="8.5" y="4" width="7" height="7" rx="1.5"/>',
  deriv: '<path d="M3 19 L9 12 L13 15 L21 6"/><path d="M16 6 H21 V11"/>',
  invest: '<rect x="4" y="12" width="4" height="8" rx="1"/><rect x="10" y="8" width="4" height="12" rx="1"/><rect x="16" y="4" width="4" height="16" rx="1"/>',
  law: '<path d="M12 4 V20 M7 20 H17 M5 7 H19"/><path d="M5 7 L2.5 13 H7.5 Z M19 7 L16.5 13 H21.5 Z"/>',
  re: '<path d="M3 11 L12 4 L21 11"/><path d="M5 10 V20 H19 V10"/><rect x="10" y="14" width="4" height="6"/>',
  plan: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10 H20 M9 3 V7 M15 3 V7 M8 14 L10.5 16.5 L16 12"/>',
  shelf: '<rect x="3" y="4" width="4.5" height="16" rx="1"/><rect x="9.5" y="7" width="4.5" height="13" rx="1"/><path d="M16 8.4 L19.6 7.4 L22 19 L18.4 20 Z"/>',
  cfa: '<circle cx="12" cy="9" r="5"/><path d="M9 13.5 L7 21 L12 18.5 L17 21 L15 13.5"/>',
  mgmt: '<circle cx="9" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M3 20 C3 15 15 15 15 20 M14 15.5 C17 14.5 21 15.5 21 19"/>'
};
const navIcon = k => `<svg class="navi" viewBox="0 0 24 24" aria-hidden="true">${NAVI[k]}</svg>`;
function boot() {
  FUN.init(); applyPrefs();
  // 導覽列：首頁＋目前學期的科目＋書架（基礎、CFA、以前的學期都在書架）
  const nav = TERM.nav();
  $('#stabs').style.setProperty('--n', nav.length + 2);
  $('#stabs').innerHTML = `<button class="stab home" data-s="home" type="button">${navIcon('home')}<span>首頁</span></button>` + nav.map(k => `<button class="stab ${DATA[k].hue}" data-s="${k}" type="button">${navIcon(k)}<span>${DATA[k].name}</span><span class="bar mini" data-prog="${k}"><i></i></span></button>`).join('') + `<button class="stab shelf" data-s="shelf" type="button">${navIcon('shelf')}<span>書架</span></button>`;
  $$('.stab').forEach(b => b.onclick = () => go(b.dataset.s));
  FUN.hud();
  const h = (location.hash || '').slice(1);
  go(ORDER.includes(h) || ['home', 'cfa', 'shelf'].includes(h) ? h : (ST.subj || 'home'));
}
boot();
