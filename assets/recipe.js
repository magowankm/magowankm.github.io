(() => {
 const e = id=>document.getElementById(id);
 const entry=window.KS_NUTRITION[document.body.dataset.recipe];
 const all=Object.values(window.KS_CUISINES).flatMap(c=>c.recipes);
 const recipe=all.find(r=>r.href?.split('/').pop()===document.body.dataset.recipe+'.html');
 if(recipe?.method){e('recipe-method').hidden=false;e('recipe-method').textContent=recipe.method}
 const sidebar=document.querySelector('.recipe-sidebar'), instructions=document.querySelector('.recipe-instructions');
 let servings=entry?.serv||4, checkedCount=0;
 const controls=document.createElement('div'); controls.className='servings-block';
 controls.innerHTML='<div class="servings"><div><b id="serving-label">Servings</b><p class="small">Scale the batch</p></div><div class="counter"><button type="button" id="minus" aria-label="Decrease servings">−</button><strong id="serve-count"></strong><button type="button" id="plus" aria-label="Increase servings">+</button></div></div><p class="progress-note" id="progress-note"></p>';
 sidebar.prepend(controls);
 const sectionTitle=document.createElement('h2');sectionTitle.className='section-title';sectionTitle.textContent='Ingredients';
 const first=sidebar.querySelector('h2');if(first&&first.textContent.trim()==='Ingredients'){first.remove()}
 sidebar.prepend(sectionTitle);
 const labels=[...sidebar.querySelectorAll('label')].filter(x=>x.querySelector('input[type=checkbox]'));
 const items=labels.map(label=>({span:label.querySelector('span'),input:label.querySelector('input'),original:label.querySelector('span')?.textContent||''})).filter(i=>i.span);
 let factor=1;
 const fractions={'½':.5,'¼':.25,'¾':.75,'⅓':1/3,'⅔':2/3,'⅛':.125,'⅜':.375,'⅝':.625,'⅞':.875};
 const words={one:1,two:2,three:3,four:4};
 function parseAmount(s){s=s.trim().toLowerCase();if(words[s])return words[s];let n=0;for(const [f,v] of Object.entries(fractions))if(s.includes(f)){n+=v;s=s.replace(f,'')};if(s.includes('/')){const m=s.match(/^(?:(\d+)\s+)?(\d+)\/(\d+)$/);if(m)return n+Number(m[1]||0)+Number(m[2])/Number(m[3])};return n+Number(s||0)}
 function fmt(n){const integer=Math.floor(n),f=n-integer;const match=Object.entries(fractions).find(([_,v])=>Math.abs(f-v)<.0005);return match?(integer||'')+match[0]:String(Math.round(n*100)/100)}
 const amount='(?:\\d+\\s+\\d+/\\d+|\\d+/\\d+|\\d+(?:\\.\\d+)?[½¼¾⅓⅔⅛⅜⅝⅞]?|[½¼¾⅓⅔⅛⅜⅝⅞]|one|two|three|four)';
 const pattern=new RegExp('^(Optional:\\s*|Juice(?: and zest)? (?:of|from) |)('+amount+')(?:([–-]|\\s+to\\s+)('+amount+'))?(?=\\s|$)','i');
 function scale(s){if(factor===1)return s;if(/per skillet batch/i.test(s))return s;return s.replace(pattern,(m,p,a,sep,b)=>p+fmt(parseAmount(a)*factor)+(b?sep+fmt(parseAmount(b)*factor):''))}
 function refresh(){factor=servings/(entry?.serv||4);e('serve-count').textContent=servings;e('serving-banner').textContent=(entry?.unit?'Makes ':'Serves ')+servings+(entry?.unit?' '+entry.unit+(servings===1?'':'s'):'')+(entry?.exact?'':' (est.)');e('serving-label').textContent=entry?.unit?'Yield ('+entry.unit+'s)':'Servings';items.forEach(i=>i.span.textContent=scale(i.original));e('minus').disabled=servings<=1;e('plus').disabled=servings>=72;progress()}
 function progress(){checkedCount=items.filter(i=>i.input.checked).length;e('progress-note').textContent=checkedCount+' of '+items.length+' ingredients checked'}
 e('minus').onclick=()=>{if(servings>1){servings--;refresh()}};e('plus').onclick=()=>{if(servings<72){servings++;refresh()}};
 items.forEach(i=>i.input.addEventListener('change',progress));
 const tools=document.createElement('div');tools.className='ingredient-tools';tools.innerHTML='<button class="outline" id="copy-ingredients">Copy ingredients</button><button class="outline" id="clear-checks">Clear checks</button><p class="estimate">Quantified ingredients scale with the batch. Unmeasured items, package weights, alternative quantities and instructions may need manual adjustment. Cooking times and temperatures are unchanged.</p>';sidebar.append(tools);
 e('clear-checks').onclick=()=>{items.forEach(i=>i.input.checked=false);progress()};
 e('copy-ingredients').onclick=async()=>{const button=e('copy-ingredients');try{await navigator.clipboard.writeText(items.map(i=>i.span.textContent).join('\n'));button.textContent='Copied!';setTimeout(()=>button.textContent='Copy ingredients',1600)}catch{button.textContent='Copy unavailable'}};
 if(entry){
  const facts=[['Calories','kcal'],['Protein','g'],['Carbohydrates','g'],['Total fat','g'],['Fiber','g'],['Total sugar','g']];
  e('nutrition-grid').innerHTML=facts.map(([n,u],i)=>'<div class="nut-card '+([1,4].includes(i)?'highlight':'')+'"><span>'+n+'</span><strong>~'+entry.n[i]+' <small>'+u+'</small></strong></div>').join('');
  e('nutrition-note').textContent='Approximate, unverified nutrition for design review. '+entry.note+' Based on '+entry.serv+' original '+(entry.unit?entry.unit+'s':'servings')+(entry.exact?'.':' (inferred).')+' Scaling the batch keeps per-serving estimates unchanged.';
  if(entry.unit)document.querySelector('.nutrition-head span').textContent='Estimated · per '+entry.unit;
 }else{e('nutrition-note').textContent='Nutrition estimates are not yet available for this recipe.'}
 const steps=[...instructions.querySelectorAll(':scope > ol > li')];let step=0;
 const dialog=e('cook-dialog'),show=()=>{e('cook-body').replaceChildren();const progress=document.createElement('div');progress.className='cook-progress';steps.forEach((_,i)=>{const part=document.createElement('span');if(i<=step)part.classList.add('current');progress.append(part)});const h=document.createElement('h2');h.textContent='Step '+(step+1)+' of '+steps.length;const p=document.createElement('p');p.textContent=steps[step].querySelector('.step-content').textContent.trim();const row=document.createElement('div');row.className='cook-actions';row.innerHTML='<button class="outline" id="prev-step">Previous</button><button class="button" id="next-step">'+(step===steps.length-1?'Finish cooking':'Next step')+'</button>';e('cook-body').append(progress,h,p,row);e('prev-step').disabled=step===0;e('prev-step').onclick=()=>{if(step>0){step--;show()}};e('next-step').onclick=()=>{if(step<steps.length-1){step++;show()}else dialog.close()}};
 function open(i){step=i;show();dialog.showModal()}
 steps.forEach((li,i)=>{const button=document.createElement('button');button.type='button';button.className='step-number';button.textContent=i+1;button.setAttribute('aria-label','Open step '+(i+1)+' in cooking mode');button.onclick=()=>open(i);const content=document.createElement('div');content.className='step-content';while(li.firstChild)content.append(li.firstChild);li.append(button,content)});
 e('start-cooking').onclick=()=>open(0);e('close-cook').onclick=()=>dialog.close();e('print-recipe').onclick=()=>window.print();refresh();
})();
