(() => {
  const esc = v => String(v ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const root = document.body.dataset.root || './';
  const cuisines = window.KS_CUISINES;
  const recipes = Object.entries(cuisines).flatMap(([key,c]) => c.recipes.map(r=>({...r,cuisine:c.name,cuisineKey:key})));
  const nutrition = window.KS_NUTRITION || {};
  const slug = r => r.href?.split('/').pop().replace('.html','');
  const picture = r => r.image ? '<img loading="lazy" src="'+esc(/^https?:/.test(r.image)?r.image:root+r.image)+'" alt="'+esc(r.name)+'">' : '';
  const card = r => {
    const n=nutrition[slug(r)];
    const content='<div class="card-image">'+picture(r)+'</div><div class="card-info"><p class="eyebrow">'+esc(r.cuisine)+' · '+esc(r.method)+'</p><h3>'+esc(r.name)+'</h3><p class="card-desc">'+esc(r.description)+'</p>'+(n?'<div class="card-meta"><span>~'+n.n[1]+' g protein</span><span>~'+n.n[4]+' g fiber</span></div>':'<span class="coming-soon">Recipe coming soon</span>')+'</div>';
    return r.href?'<a class="recipe-card" href="'+esc(root+r.href)+'">'+content+'</a>':'<article class="recipe-card unavailable">'+content+'</article>';
  };
  const imgFallback = rootEl => rootEl.querySelectorAll('img').forEach(img => {img.addEventListener('error',()=>{img.style.visibility='hidden';img.parentElement.classList.add('image-unavailable')}); if(img.complete && !img.naturalWidth){img.style.visibility='hidden';img.parentElement.classList.add('image-unavailable')}});
  const header = document.querySelector('.site-header');
  const search = header.querySelector('input[type=search]');
  const suggestions = header.querySelector('.suggestions');
  let hits=[], active=-1;
  const match = (r,q) => [r.name,r.description,r.cuisine,r.category,r.protein,r.method,window.KS_INGREDIENTS?.[r.href]||'',...(r.tags||[]),...(r.diet||[])].join(' ').toLowerCase().includes(q.toLowerCase());
  const dismiss=()=>{suggestions.hidden=true;search.setAttribute('aria-expanded','false');search.removeAttribute('aria-activedescendant');active=-1};
  const show=()=>{const q=search.value.trim();hits=q?recipes.filter(r=>match(r,q)).sort((a,b)=>Number(b.name.toLowerCase().startsWith(q.toLowerCase()))-Number(a.name.toLowerCase().startsWith(q.toLowerCase()))).slice(0,7):[];active=-1;suggestions.innerHTML=hits.map((r,i)=>'<a role="option" aria-selected="false" id="suggestion-'+i+'" href="'+esc(r.href?root+r.href:root+'index.html?search='+encodeURIComponent(r.name))+'">'+esc(r.name)+'<small>'+esc(r.cuisine)+'</small></a>').join('');suggestions.hidden=!hits.length;search.setAttribute('aria-expanded',String(!!hits.length));};
  search.addEventListener('input',show);search.addEventListener('focus',show);
  search.addEventListener('keydown',e=>{if(e.key==='Escape')dismiss();if(hits.length&&!suggestions.hidden&&['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();active=active<0?(e.key==='ArrowDown'?0:hits.length-1):(active+(e.key==='ArrowDown'?1:-1)+hits.length)%hits.length;[...suggestions.children].forEach((a,i)=>{a.setAttribute('aria-selected',String(i===active))});search.setAttribute('aria-activedescendant','suggestion-'+active)}else if(e.key==='Enter'&&active>=0){e.preventDefault();location.href=suggestions.children[active].href}});
  document.addEventListener('click',e=>{if(!header.querySelector('.search-wrap').contains(e.target))dismiss();header.querySelectorAll('details[open]').forEach(d=>{if(!d.contains(e.target))d.open=false})});header.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)header.querySelectorAll('details').forEach(other=>{if(other!==d)other.open=false})}));
  const menu=header.querySelector('.menu-toggle'), nav=header.querySelector('nav');
  menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))};
  document.querySelectorAll('.recipe-header img').forEach(i=>imgFallback(i.parentElement));
  if(document.body.dataset.page==='recipe'){
    const name=document.body.dataset.recipe;const r=recipes.find(r=>slug(r)===name);
    const related=document.querySelector('#related-grid');
    if(related){related.innerHTML=recipes.filter(x=>x.href&&slug(x)!==name).sort((a,b)=>Number(b.cuisineKey===r?.cuisineKey)-Number(a.cuisineKey===r?.cuisineKey)).slice(0,3).map(card).join('');imgFallback(related)}
    return;
  }
  const params=new URLSearchParams(location.search), query=params.get('search')||'', cuisine=params.get('cuisine'),meal=params.get('meal');
  const mealKeys=['breakfast','lunch','dinner','desserts'];
  const home=!query&&!cuisines[cuisine]&&!mealKeys.includes(meal)&&!params.has('browse');
  const selected=cuisines[cuisine];
  document.querySelector('#home-hero').hidden=!home;
  const collection=document.querySelector('#collection-banner');collection.hidden=home;
  if(!home){
    const title=query?'Search results for “'+query+'”':selected?selected.name:meal?meal[0].toUpperCase()+meal.slice(1):'All recipes';
    collection.querySelector('h1').textContent=title+'.';
    collection.querySelector('p').textContent=query?'Explore your matching K’s Kitchen recipes.':(meal==='desserts'?cuisines.desserts.description:selected?.description)||'Find something delicious to make.';
    document.title=title+" | K’s Kitchen";
  }
  const catalog=recipes.filter(r=>(!cuisine||!selected||r.cuisineKey===cuisine)&&(!query||match(r,query))&&(!mealKeys.includes(meal)||(meal==='desserts'?r.cuisineKey==='desserts':meal==='dinner'?r.cuisineKey!=='desserts':(r.tags||[]).some(t=>t.toLowerCase()===meal)||r.category?.toLowerCase()===meal)));
  const grid=document.getElementById('recipe-grid'), results=document.getElementById('filter-results'), liveSearch=document.getElementById('catalog-search');
  const filters=['cuisine','category','protein','method','diet'];
  const select={};filters.forEach(k=>{const el=document.getElementById(k+'-filter');select[k]=el;const vals=[...new Set(catalog.filter(r=>k!=='cuisine'||r.cuisineKey!=='desserts').flatMap(r=>Array.isArray(r[k])?r[k]:[r[k]]).filter(Boolean))].sort();el.innerHTML='<option value="">All '+({cuisine:'cuisines',category:'categories',protein:'proteins',method:'methods',diet:'diets'}[k])+'</option>'+vals.map(v=>'<option value="'+esc(v)+'">'+esc(v)+'</option>').join('');if(vals.length<2)el.closest('label').hidden=true;el.addEventListener('change',render)});
  function render(){
    const q=liveSearch.value.trim(), items=catalog.filter(r=>(!q||match(r,q))&&filters.every(k=>!select[k].value||(Array.isArray(r[k])?r[k].includes(select[k].value):r[k]===select[k].value)));
    results.textContent=items.length+' '+(items.length===1?'recipe':'recipes')+' · '+items.filter(r=>r.href).length+' ready to cook. Nutrition figures are estimates per serving or item.';
    grid.innerHTML=items.length?items.sort((a,b)=>Number(!!b.href)-Number(!!a.href)).map(card).join(''):'<p class="empty">No recipes match these filters. Try another search or clear the filters.</p>';imgFallback(grid);
  }
  liveSearch.oninput=render;document.getElementById('clear-filters').onclick=()=>{filters.forEach(k=>select[k].value='');liveSearch.value='';render()};
  const featured=recipes.find(r=>slug(r)==='Thai-Basil-Beef');document.querySelector('#hero-feature').href=root+featured.href;
  document.querySelector('#cuisine-grid').innerHTML=Object.entries(cuisines).filter(([k])=>k!=='desserts').sort((a,b)=>a[1].name.localeCompare(b[1].name)).map(([k,c])=>'<a href="'+root+'index.html?cuisine='+k+'">'+esc(c.name)+'</a>').join('');
  render();imgFallback(document);
})();
