'use strict';
document.addEventListener('DOMContentLoaded',()=>{
  const ids=['search','kind','audience','theme'];
  const els=ids.map(id=>document.getElementById(id));
  const cards=[...document.querySelectorAll('#catalog .tile')];
  const keys=['q','kind','audience','theme'];
  function amount(n){
    if(n===1)return '1 materiał';
    if(n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14))return n+' materiały';
    return n+' materiałów';
  }
  function render(){
    const query=BD.normalize(els[0].value.trim());
    let n=0;
    for(const c of cards){
      const show=BD.normalize(c.textContent+' '+c.dataset.audience).includes(query)&&
        (!els[1].value||c.dataset.kind===els[1].value)&&
        (!els[2].value||c.dataset.audience.split('|').includes(els[2].value))&&
        (!els[3].value||c.dataset.theme===els[3].value);
      c.hidden=!show;
      n+=Number(show);
    }
    BD.text('count',amount(n));
    document.getElementById('none').hidden=n>0;
  }
  // Read old shared filter URLs, but never write free-form input back to the URL.
  const params=new URLSearchParams(location.hash.slice(1)||location.search);
  function syncFilters(){
    const p=new URLSearchParams();
    els.slice(1).forEach((el,j)=>{if(el.value)p.set(keys[j+1],el.value)});
    try{history.replaceState(null,'',location.pathname+(p.size?'#'+p.toString():''))}catch{}
  }
  els.forEach((e,i)=>{
    const value=params.get(keys[i]);
    if(value!==null)e.value=value;
    e.addEventListener('input',()=>{render();if(i!==0)syncFilters()});
  });
  if(params.has('q'))syncFilters();
  document.getElementById('clear').onclick=()=>{els.forEach(e=>e.value='');render();syncFilters();els[0].focus()};
  render();
});
