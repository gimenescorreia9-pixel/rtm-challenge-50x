const $=s=>document.querySelector(s),c=config
for(let a of document.querySelectorAll('header .channel')){a.href=c.canal;a.target='_blank';a.rel='noopener'}
$('h1').innerHTML=c.titulo+'<br><b>'+c.destaque+'</b>'
$('#desc').textContent=c.descricao
if(c.banner)$('small').textContent=c.banner
let v=$('video');v.src=c.video;v.poster=c.capa
$('#watch').onclick=()=>{v.scrollIntoView({block:'center'});v.play().catch(()=>{})}
$('#menu').onclick=e=>e.target.setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)}
for(let [path,title,body] of [
['M13 2 4 14h7l-1 8 10-13h-8Z','Execução automática','O RTM analisa os pares e executa uma operação por vez.'],
['M12 2 21 6v6Q20 19 12 22 4 19 3 12V6Z M8 12l3 3 5-6','Gestão de risco','Defina limites de ganho e perda para a sessão.'],
['M3 20V4M3 20h19M8 16v-5m5 5V5m5 11V8','Estatísticas em tempo real','Confira as entradas, o histórico e o resultado do dia.']])
$('#beneficios').innerHTML+='<article><svg viewBox="0 0 24 24"><path d="'+path+'"/></svg><div><strong>'+title+'</strong><p>'+body+'</p></div></article>'
let modal=$('dialog')
// RTM central catalog and independent checkout preparation
const central='https://rtm-telegram.gimenescorreia9.workers.dev';
const grid=$('.grid');
function renderPlans(items,online){
 grid.replaceChildren();
 for(const p of items){
  const el=document.createElement('article');
  const name=document.createElement('strong');name.textContent=p.nome;
  const price=document.createElement('h3');price.textContent=Number(p.preco).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
  const duration=document.createElement('p');duration.textContent=p.tempo;
  const button=document.createElement('button');button.className='btn';button.textContent='Comprar agora →';
  button.onclick=()=>{
   $('dialog h2').textContent=p.nome+' · '+price.textContent;
   $('dialog p').textContent='Informe o e-mail da sua conta IQ Option. Checkout em preparação; nenhuma cobrança será realizada.';
   const old=document.getElementById('rtm-order-form');if(old)old.remove();
   const form=document.createElement('form');form.id='rtm-order-form';
   form.innerHTML='<label>E-mail IQ Option<input type="email" name="email" required autocomplete="email" maxlength="254"></label><label>Confirme o e-mail<input type="email" name="confirm" required maxlength="254"></label><p role="status"></p><button class="btn" type="submit">Verificar cadastro</button>';
   form.style.cssText='display:grid;gap:12px;margin:16px 0';
   for(const input of form.querySelectorAll('input'))input.style.cssText='display:block;width:100%;padding:12px;margin-top:6px;background:#101b2b;color:white;border:1px solid #43536a;border-radius:8px';
   form.onsubmit=e=>{e.preventDefault();const f=new FormData(form);const a=String(f.get('email')).trim().toLowerCase(),b=String(f.get('confirm')).trim().toLowerCase();form.querySelector('[role=status]').textContent=a!==b?'Os e-mails precisam ser iguais.':'E-mails conferidos. A validação da conta e o pagamento ainda não estão disponíveis. Nenhum dado foi enviado.'};
   $('dialog p').after(form);modal.showModal();
  };
  el.append(name,price,duration,button);grid.append(el);
 }
 const note=document.createElement('p');note.className='note';note.textContent=online?'Preços consultados na central RTM. Pagamentos em preparação.':'Preços de referência. Central indisponível; pagamentos desabilitados.';grid.append(note);
}
renderPlans(c.planos,false);
fetch(central+'/api/plans',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('catalog');return r.json()}).then(data=>{
 if(data.currency!=='BRL'||!Array.isArray(data.plans)||data.plans.length!==4)throw Error('catalog');
 const ids=new Set(['semanal','quinzenal','mensal','vitalicio']);
 for(const p of data.plans){if(!ids.delete(p.id)||!Number.isSafeInteger(p.price_cents)||p.price_cents<=0||typeof p.name!=='string'||!(p.days===null||Number.isSafeInteger(p.days)&&p.days>0))throw Error('catalog')}
 renderPlans(data.plans.map(p=>({nome:p.name,preco:p.price_cents/100,tempo:p.days===null?'Sem vencimento':p.days+' dias'})),true);
}).catch(()=>{});
$('#close').onclick=()=>modal.close()
for(let q of c.depoimentos)$('#quotes').innerHTML+='<blockquote>“'+q.texto+'” — '+q.nome+'</blockquote>'
if(!c.depoimentos.length)$('#quotes').innerHTML='<p>Já usou o robô? Compartilhe sua experiência ou tire dúvidas com outros usuários.</p>'
for(let [q,a] of c.perguntas)$('#faq').innerHTML+='<details><summary>'+q+'</summary><p>'+a+'</p></details>'

const trialButton=document.getElementById('trial-start');if(trialButton)trialButton.onclick=()=>{document.getElementById('rtm-order-form')?.remove();$('dialog h2').textContent='48 horas grátis';$('dialog p').textContent='Você já possui conta IQ Option?';const form=document.createElement('form');form.id='rtm-order-form';form.style.cssText='display:grid;gap:12px;margin:16px 0';form.innerHTML='<label><input type="radio" name="account" value="yes" required> Sim, já tenho conta</label><label><input type="radio" name="account" value="no"> Não, preciso criar uma conta</label><div id="trial-fields"></div>';const fields=form.querySelector('#trial-fields');form.onchange=()=>{const choice=new FormData(form).get('account');if(choice==='no'){fields.innerHTML='<a class="btn" target="_blank" rel="noopener noreferrer" href="https://affiliate.iqoption.net/redir/?aff=332498&aff_model=revenue&afftrack=rtm">Criar conta IQ Option</a><p>Link de afiliado: podemos receber comissão.</p>'}else if(!fields.querySelector('input')){fields.innerHTML='<label>E-mail IQ Option<input type="email" name="email" required maxlength="254"></label><label>Confirme seu e-mail<input type="email" name="confirm" required maxlength="254"></label><button class="btn" type="submit">Ativar 48 horas</button><p role="status"></p>';for(const input of fields.querySelectorAll('input'))input.style.cssText='display:block;width:100%;padding:12px;margin:6px 0;background:#101b2b;color:white;border:1px solid #43536a;border-radius:8px'}};form.onsubmit=async e=>{e.preventDefault();const f=new FormData(form),email=String(f.get('email')).trim().toLowerCase(),confirm=String(f.get('confirm')).trim().toLowerCase(),status=fields.querySelector('[role=status]'),button=fields.querySelector('button');if(email!==confirm){status.textContent='Os e-mails precisam ser iguais.';return}button.disabled=true;status.textContent='Solicitando licença ao servidor...';try{const response=await fetch(central+'/api/trial',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,confirm,account:true})});const data=await response.json();if(response.ok&&data.status==='activated'){status.textContent='Licença de 48 horas ativada! Válida até '+new Date(data.expires_at).toLocaleString('pt-BR');const a=document.createElement('a');a.className='btn';a.href='https://github.com/gimenescorreia9-pixel/rtm-updates/releases/download/v1.0.3/RTM_Oficial_Premium_Setup.exe';a.textContent='Baixar RTM';fields.append(a)}else if(data.status==='registered'){status.textContent='Este e-mail já foi registrado. Consulte sua licença no RTM.'}else if(data.status==='rate_limited'){status.textContent='Limite diário de solicitações atingido.'}else{status.textContent='Não foi possível liberar um novo teste. Consulte o suporte.'}}catch{status.textContent='Servidor indisponível. Tente novamente mais tarde.'}finally{button.disabled=false}};$('dialog p').after(form);modal.showModal()};
