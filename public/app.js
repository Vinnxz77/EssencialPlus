const $ = id => document.getElementById(id);
let categorias = [];
const marcasBase = {
  Nacionais: ['O Boticário','Natura','Hinode','In the Box','Eudora','Granado'],
  'Árabes': ['Lattafa','Maison Alhambra','Armaf','Afnan','Al Haramain'],
  Importados: ['Dior','Chanel','Paco Rabanne','Carolina Herrera','Versace','Jean Paul Gaultier']
};
let produtos = [], origem = categorias[0], marca = '', carregado = false, falhou = false;
const normalizar = s => String(s ?? '').trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function el(tag,text='',cls='') { const n=document.createElement(tag); n.textContent=text; if(cls)n.className=cls; return n; }
function botao(text, ativo, acao) { const b=el('button',text,ativo?'active':''); b.type='button'; b.setAttribute('aria-pressed',String(ativo)); b.onclick=acao; return b; }
function marcas() {
  const mapa=new Map();
  for(const m of [...produtos.filter(p=>p.origem===origem).map(p=>p.marca)]) {
    const chave=normalizar(m); if(chave&&!mapa.has(chave))mapa.set(chave,m.trim());
  }
  return [...mapa.entries()];
}
function render() {
  $('tabs').replaceChildren(...categorias.map(c=>botao(c,c===origem,()=>{origem=c;marca='';render()})));
  $('marca').replaceChildren(botao('Todos',!marca,()=>{marca='';render()}),...marcas().map(([k,m])=>botao(m,marca===k,()=>{marca=k;render()})));
  if(!carregado){$('status').textContent=falhou?'Não foi possível carregar o catálogo. Atualize a página.':'Carregando catálogo...';return;}
  const busca=normalizar($('busca').value);
  const lista=produtos.filter(p=>p.origem===origem&&(!marca||normalizar(p.marca)===marca)&&normalizar(`${p.nome} ${p.marca}`).includes(busca));
  $('status').textContent=lista.length===1?'1 perfume encontrado':`${lista.length} perfumes encontrados`;
  $('cards').replaceChildren(...lista.map(p=>{
    const c=el('article','','card'); const placeholder=el('div','✧','placeholder'); placeholder.setAttribute('aria-label','Foto não disponível');
    if(p.imagem&&/^https:\/\//i.test(p.imagem)){const i=document.createElement('img');i.src=p.imagem;i.alt=p.nome;i.loading='lazy';i.onerror=()=>i.replaceWith(placeholder);c.append(i);}else c.append(placeholder);
    const info=el('div','','card-info');
    info.append(el('small',p.marca),el('h3',p.nome),el('p',/^\d+$/.test(p.volume||'')?p.volume+' ml':p.volume||''),el('p',Number(p.preco).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}),'price'),el('p',p.disponivel?'Disponível na loja':'Indisponível',p.disponivel?'available':'unavailable'),el('p',p.descricao||'','description'));
    c.append(info);return c;
  }));
  if(!lista.length)$('cards').append(el('p','Nenhum perfume encontrado nesta seleção.','empty'));
}
$('busca').oninput=render;
render();
fetch('/api/catalogo').then(r=>{if(!r.ok)throw Error();return r.json()}).then(p=>{if(!Array.isArray(p))throw Error();produtos=p;categorias=[...new Set(p.map(x=>x.origem))].sort((a,b)=>{const ordem=['Nacionais','Árabes','Importados'];return (ordem.includes(a)?ordem.indexOf(a):3)-(ordem.includes(b)?ordem.indexOf(b):3)||a.localeCompare(b)});origem=categorias[0];carregado=true;render()}).catch(()=>{falhou=true;render()});
