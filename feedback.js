// Блок отзыва. Сервера нет: ответы открываются в Google Форме, человек сам нажимает Submit.
// form = адрес формы (…/viewform), f = номера её полей entry.NNN. Пока form пустой, блок посетителям не виден.
const FEEDBACK={form:'https://docs.google.com/forms/d/e/1FAIpQLSeA8cSn27qSNXWbG_gDuROYmwEYSZRcOmc7ZSrXCjYtD_JbIA/viewform',f:{tool:1427322229,use:734270666,change:321824897,pay:1497784758,contact:1646018031}};
(()=>{
  const preview=location.hash==='#feedback-preview',out=document.getElementById('out');
  if(!out||(!FEEDBACK.form&&!preview))return;
  const tool=/profit/.test(location.pathname)?'Profit':'Pins';
  const css=document.createElement('style');
  css.textContent='.fb{background:#fff;border:1px solid #d9e3de;border-radius:18px;padding:26px;margin:44px 0}.fb h2{margin:0 0 4px}.fb fieldset{border:0;padding:0;margin:20px 0 0}.fb legend,.fb .q{font-weight:700;font-size:16px;padding:0;margin-bottom:8px;display:block}.fb .o{display:flex;flex-wrap:wrap;gap:10px}.fb .o label{display:flex;align-items:center;gap:8px;min-height:46px;padding:8px 16px;border:1px solid #a9bab1;border-radius:10px;font-size:16px;font-weight:600;cursor:pointer}.fb .o input{width:18px;height:18px;margin:0;accent-color:#0a6a4a}.fb .o label:has(:checked){border-color:#0a6a4a;background:#dff1e8}.fb textarea,.fb input[type=text]{font:inherit;width:100%;border:1px solid #a9bab1;border-radius:9px;padding:11px;color:#12231c;background:#fff}.fb .t{display:block;margin-top:20px}.fb .btn{margin-top:20px}.fb .e{color:#b93a26;font-weight:600;margin:14px 0 0}.fb .e:empty{display:none}';
  document.head.append(css);
  const s=document.createElement('form');s.className='fb';s.noValidate=true;
  const radios=(n,a)=>'<div class="o">'+a.map(x=>`<label><input type="radio" name="${n}" value="${x}">${x}</label>`).join('')+'</div>';
  s.innerHTML='<h2>Was this useful?</h2><p class="hint">I run a small Etsy shop and made this tool. “No” helps me as much as “yes”.</p>'
   +`<fieldset><legend>${tool==='Pins'?'Would you post these pins?':'Would you use this for your shop?'}</legend>${radios('use',['Yes','Some','No'])}</fieldset>`
   +'<label class="t"><span class="q">What should I change?</span><textarea name="change" rows="3" maxlength="600"></textarea></label>'
   +`<fieldset><legend>If it also tracked your profit and scheduled your pins, would you pay $9 a month?</legend>${radios('pay',['Yes','Maybe','No'])}</fieldset>`
   +'<label class="t"><span class="q">Email or shop link, if you want a reply (optional)</span><input type="text" name="contact" maxlength="120" autocomplete="off"></label>'
   +'<button class="btn" type="submit">Review and send</button><p class="e" role="alert"></p>'
   +'<p class="hint">Opens a Google Form with your answers filled in. Press Submit there. Your photos and statement are not included.</p>';
  s.onsubmit=e=>{e.preventDefault();const d=new FormData(s),err=s.querySelector('.e'),v=n=>(d.get(n)||'').trim();
    if(!v('use')&&!v('change')&&!v('pay')){err.textContent='Answer at least one question.';return}
    err.textContent='';const q=new URLSearchParams({usp:'pp_url'}),a={tool,use:v('use'),change:v('change'),pay:v('pay'),contact:v('contact')};
    for(const k in a)if(a[k])q.set('entry.'+(FEEDBACK.f[k]||k),a[k]);
    const url=(FEEDBACK.form||'https://docs.google.com/forms/d/e/FORM/viewform')+'?'+q;
    if(!FEEDBACK.form){err.textContent='Draft. This link would open: '+url;return}
    window.open(url,'_blank','noopener')};
  out.append(s);
})();