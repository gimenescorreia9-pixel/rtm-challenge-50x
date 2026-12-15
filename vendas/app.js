const $=s=>document.querySelector(s),c=config
for(let a of document.querySelectorAll('.portal,.community,.channel')){a.href=a.matches('.portal')?c.portal:a.matches('.community')?c.comunidade:c.canal;a.target='_blank';a.rel='noopener'}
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
for(let p of c.planos){
let el=document.createElement('article')
el.innerHTML='<strong>'+p.nome+'</strong><h3>R$ '+p.preco+'</h3><p>'+p.tempo+'</p><button class="btn">Escolher plano →</button>'
el.querySelector('button').onclick=()=>{
if(p.pagamento){location.href=p.pagamento;return}
$('dialog h2').textContent=p.nome+' · R$ '+p.preco
$('dialog p').textContent=p.tempo+'. No Telegram, toque em Iniciar, abra os planos e selecione '+p.nome+' para consultar as opções de pagamento.'
modal.showModal()}
$('.grid').append(el)}
$('#close').onclick=()=>modal.close()
for(let q of c.depoimentos)$('#quotes').innerHTML+='<blockquote>“'+q.texto+'” — '+q.nome+'</blockquote>'
if(!c.depoimentos.length)$('#quotes').innerHTML='<p>Já usou o robô? Compartilhe sua experiência ou tire dúvidas com outros usuários.</p>'
for(let [q,a] of c.perguntas)$('#faq').innerHTML+='<details><summary>'+q+'</summary><p>'+a+'</p></details>'
