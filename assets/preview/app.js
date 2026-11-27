/* Small, dependency-free behavior reference. Use production primitives in an app. */
'use strict';
const $ = (id) => document.getElementById(id);
const people = [
  ['Alex Morgan','North','Coordinator','Active'], ['Sam Rivera','South','Member','Active'],
  ['Jordan Lee','East','Member','Pending'], ['Taylor Quinn','West','Coordinator','Active'],
  ['Casey Park','North','Member','Active'], ['Riley Stone','South','Member','Pending'],
  ['Avery Brooks','East','Member','Active'], ['Jamie Reed','West','Member','Active'],
  ['Robin Ellis','North','Member','Active'], ['Drew Lane','South','Member','Active'],
  ['Skylar Wells','East','Member','Pending'], ['Morgan Hayes','West','Member','Active'],
].map(([name,group,role,status],i) => ({id:i+1,name,group,role,status}));
let page = 1, pageSize = 10, status = '', search = '', toastTimer, openPopup = null, popupTrigger = null;
const selectedGroups = new Set();
const popupTimers = new WeakMap(), dialogTimers = new WeakMap(), dialogOpeners = new WeakMap();
const escapeText = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const motionTime = element => Math.max(...getComputedStyle(element).animationDuration.split(',').map(s => parseFloat(s) * (s.trim().endsWith('ms') ? 1 : 1000)), 0);

function renderPeople() {
  const matches = people.filter(p => (!status || p.status === status) && (!selectedGroups.size || selectedGroups.has(p.group)) && (p.name+' '+p.group+' '+p.role).toLowerCase().includes(search.toLowerCase()));
  const size = pageSize === 'all' ? Math.max(1,matches.length) : pageSize;
  const pages = Math.max(1,Math.ceil(matches.length/size)); page = Math.min(page,pages);
  const offset = (page-1)*size, rows = matches.slice(offset,offset+size);
  $('people-rows').innerHTML = rows.map(p => `<tr><td><div class="cd-person"><span class="cd-avatar">${escapeText(p.name.split(' ').map(w=>w[0]).slice(0,2).join(''))}</span><div><strong>${escapeText(p.name)}</strong><small>Member ${String(p.id).padStart(3,'0')}</small></div></div></td><td>${escapeText(p.group)}</td><td>${escapeText(p.role)}</td><td><span class="cd-status" data-tone="${p.status==='Active'?'success':'warning'}"><i aria-hidden="true"></i>${p.status}</span></td><td class="preview-actions-cell"><button type="button" class="cd-btn" data-view="${p.id}" aria-label="View ${escapeText(p.name)}">View</button></td></tr>`).join('');
  $('empty-results').hidden = !!matches.length;
  $('result-count').textContent = matches.length ? `${offset+1}–${offset+rows.length} of ${matches.length} people` : '0 people';
  $('page-count').textContent = `${page} / ${pages}`;
  $('previous-page').disabled = page <= 1; $('next-page').disabled = page >= pages;
  $('metric-total').textContent = people.length;
  $('metric-active').textContent = people.filter(p=>p.status==='Active').length;
  $('metric-pending').textContent = people.filter(p=>p.status==='Pending').length;
}
function toast(message) { clearTimeout(toastTimer); $('toast').textContent=message; $('toast').hidden=false; toastTimer=setTimeout(()=>$('toast').hidden=true,3000); }
function placePopup(menu, trigger) {
  const rect = trigger.getBoundingClientRect(), gutter=12;
  menu.style.minWidth = Math.min(rect.width,innerWidth-gutter*2)+'px';
  menu.style.maxHeight = Math.max(100,Math.min(320,innerHeight-gutter*2))+'px';
  const bounds = menu.getBoundingClientRect();
  const below = innerHeight-rect.bottom-6-gutter, above = rect.top-6-gutter;
  const useAbove = bounds.height > below && above > below;
  menu.style.maxHeight = Math.max(80,Math.min(320,useAbove?above:below))+'px';
  const height = menu.getBoundingClientRect().height;
  menu.style.left = Math.max(gutter,Math.min(rect.left,innerWidth-bounds.width-gutter))+'px';
  menu.style.top = (useAbove?Math.max(gutter,rect.top-height-6):Math.min(rect.bottom+6,innerHeight-height-gutter))+'px';
}
function finishPopup(menu) { clearTimeout(popupTimers.get(menu)); if(menu.matches(':popover-open'))menu.hidePopover(); menu.dataset.state='closed'; }
function closePopup(restore=true, immediate=false) {
  if(!openPopup)return;
  const menu=openPopup,trigger=popupTrigger; openPopup=null; popupTrigger=null;
  trigger?.setAttribute('aria-expanded','false'); menu.dataset.state='closed'; menu.inert=true;
  if(immediate)finishPopup(menu); else popupTimers.set(menu,setTimeout(()=>finishPopup(menu),motionTime(menu)+50));
  if(restore && trigger?.isConnected)trigger.focus({preventScroll:true});
}
function showPopup(trigger) {
  const menu=$(trigger.dataset.popup);
  if(openPopup===menu){closePopup();return;}
  closePopup(false,true); clearTimeout(popupTimers.get(menu));
  menu.inert=false; menu.style.visibility='hidden'; menu.dataset.state='open';
  if(!menu.matches(':popover-open'))menu.showPopover();
  placePopup(menu,trigger); menu.style.visibility='';
  openPopup=menu; popupTrigger=trigger; trigger.setAttribute('aria-expanded','true');
  (menu.querySelector('[aria-selected="true"]')||menu.querySelector('input,button'))?.focus({preventScroll:true});
}
function finishDialog(dialog) {
  if(dialog.dataset.state!=='closed')return;
  clearTimeout(dialogTimers.get(dialog)); dialog.inert=false; dialog.removeAttribute('aria-hidden'); dialog.close();
  document.body.style.overflow=document.querySelector('dialog[open]')?'hidden':'';
  const opener=dialogOpeners.get(dialog); if(opener?.isConnected)opener.focus({preventScroll:true});
}
function showDialog(dialog, opener) {
  closePopup(false,true); clearTimeout(dialogTimers.get(dialog));
  dialogOpeners.set(dialog,opener||document.activeElement); dialog.inert=false; dialog.removeAttribute('aria-hidden'); dialog.dataset.state='open';
  if(!dialog.open)dialog.showModal(); document.body.style.overflow='hidden';
  (dialog.querySelector('input:not([type="hidden"])')||dialog.querySelector('button'))?.focus({preventScroll:true});
}
function closeDialog(dialog) {
  if(!dialog?.open)return;
  closePopup(false,true); dialog.dataset.state='closed'; dialog.inert=true; dialog.setAttribute('aria-hidden','true');
  clearTimeout(dialogTimers.get(dialog)); dialogTimers.set(dialog,setTimeout(()=>finishDialog(dialog),motionTime(dialog)+50));
}
document.querySelectorAll('.cd-popup').forEach(menu=>menu.addEventListener('animationend',e=>{if(e.target===menu&&menu.dataset.state==='closed')finishPopup(menu);}));
document.querySelectorAll('dialog').forEach(dialog=>{
  dialog.addEventListener('cancel',event=>{event.preventDefault();if(openPopup)closePopup();else closeDialog(dialog);});
  dialog.addEventListener('animationend',event=>{if(event.target===dialog&&event.pseudoElement!=='::backdrop')finishDialog(dialog);});
  dialog.addEventListener('click',event=>{const r=dialog.getBoundingClientRect();if(event.target===dialog&&(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom))closeDialog(dialog);});
});
document.addEventListener('click',event=>{
  const trigger=event.target.closest('[data-popup]'); if(trigger){showPopup(trigger);return;}
  const option=event.target.closest('[role="option"]');
  if(option){
    const menu=option.closest('.cd-popup'),value=option.dataset.value;
    menu.querySelectorAll('[role="option"]').forEach(el=>el.setAttribute('aria-selected',String(el===option)));
    const owner=popupTrigger; if(owner)owner.querySelector('span').textContent=option.textContent.trim();
    if(menu.dataset.kind==='status'){status=value;page=1;renderPeople();}
    if(menu.dataset.kind==='size'){pageSize=value==='all'?'all':Number(value);page=1;renderPeople();}
    if(menu.dataset.kind==='member-group')$('member-group').value=value;
    closePopup();return;
  }
  const opener=event.target.closest('[data-open]'); if(opener){showDialog($(opener.dataset.open),opener);return;}
  const closer=event.target.closest('[data-close]'); if(closer){closeDialog(closer.closest('dialog'));return;}
  const view=event.target.closest('[data-view]'); if(view){const p=people.find(p=>p.id===Number(view.dataset.view));toast(`${p.name} · ${p.group} · ${p.role}`);}
  const nav=event.target.closest('.cd-nav-link');if(nav){document.querySelectorAll('.cd-sidebar .cd-nav-link').forEach(link=>link.toggleAttribute('aria-current',false));const active=document.querySelector(`.cd-sidebar .cd-nav-link[href="${nav.getAttribute('href')}"]`);active?.setAttribute('aria-current','page');if(nav.closest('dialog'))closeDialog(nav.closest('dialog'));}
});
document.addEventListener('pointerdown',event=>{if(openPopup&&!openPopup.contains(event.target)&&!popupTrigger.contains(event.target))closePopup(false);});
document.addEventListener('keydown',event=>{
  if(!openPopup)return;
  if(event.key==='Escape'){event.preventDefault();event.stopPropagation();closePopup();return;}
  if(openPopup.getAttribute('role')!=='listbox')return;
  const options=[...openPopup.querySelectorAll('[role="option"]')],index=options.indexOf(document.activeElement);
  if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?options.length-1:event.key==='ArrowDown'?(index+1)%options.length:(index-1+options.length)%options.length;options[next]?.focus({preventScroll:true});}
  if(event.key==='Tab'){event.preventDefault();closePopup();}
});
addEventListener('resize',()=>{if(openPopup)placePopup(openPopup,popupTrigger);if(innerWidth>760&&$('navigation-drawer').open)closeDialog($('navigation-drawer'));});
addEventListener('scroll',()=>{if(openPopup)placePopup(openPopup,popupTrigger);},true);
$('groups-menu').addEventListener('change',event=>{if(event.target.checked)selectedGroups.add(event.target.value);else selectedGroups.delete(event.target.value);$('groups-trigger').querySelector('span').textContent=selectedGroups.size?`${selectedGroups.size} Groups`:'All Groups';page=1;renderPeople();});
$('search').addEventListener('input',event=>{search=event.target.value;page=1;renderPeople();});
$('clear-filters').addEventListener('click',()=>{status='';search='';selectedGroups.clear();$('search').value='';$('status-trigger').querySelector('span').textContent='All Statuses';$('groups-trigger').querySelector('span').textContent='All Groups';$('groups-menu').querySelectorAll('input').forEach(el=>el.checked=false);$('status-menu').querySelectorAll('[role="option"]').forEach(el=>el.setAttribute('aria-selected',String(el.dataset.value==='')));page=1;renderPeople();});
$('previous-page').addEventListener('click',()=>{page--;renderPeople();}); $('next-page').addEventListener('click',()=>{page++;renderPeople();});
$('collapse-sidebar').addEventListener('click',()=>{const collapsed=$('app').dataset.collapsed!=='true';$('app').dataset.collapsed=String(collapsed);$('collapse-sidebar').setAttribute('aria-label',collapsed?'Expand sidebar':'Collapse sidebar');$('collapse-sidebar').setAttribute('aria-expanded',String(!collapsed));});
$('theme-toggle').addEventListener('click',()=>{const root=document.documentElement,nowDark=root.dataset.theme==='dark'||(!root.dataset.theme&&matchMedia('(prefers-color-scheme:dark)').matches);root.dataset.theme=nowDark?'light':'dark';try{localStorage.setItem('calm-dashboard-preview-theme',root.dataset.theme);}catch{}});
const tabs=[...document.querySelectorAll('.cd-tab')];
function activateTab(tab){tabs.forEach(t=>{const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;const panel=$(t.getAttribute('aria-controls'));panel.hidden=!active;panel.dataset.enter=String(active);});}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>activateTab(tab));tab.addEventListener('keydown',event=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();const next=event.key==='Home'?tabs[0]:event.key==='End'?tabs.at(-1):tabs[(i+(event.key==='ArrowRight'?1:tabs.length-1))%tabs.length];activateTab(next);next.focus();}});});
$('member-form').addEventListener('submit',event=>{event.preventDefault();const form=new FormData(event.target),name=String(form.get('name')).trim(),role=String(form.get('role')).trim();if(!name||!role)return;people.push({id:Math.max(...people.map(p=>p.id))+1,name,role,group:String(form.get('group')),status:'Active'});renderPeople();closeDialog($('member-dialog'));event.target.reset();$('member-group').value='North';$('member-group-value').textContent='North';$('member-group-menu').querySelectorAll('[role="option"]').forEach(el=>el.setAttribute('aria-selected',String(el.dataset.value==='North')));toast(`${name} added to the preview.`);});
$('open-confirmation').addEventListener('click',event=>showDialog($('confirmation-dialog'),event.currentTarget));
$('confirm-example').addEventListener('click',()=>{closeDialog($('confirmation-dialog'));toast('Confirmation preview complete. No message was sent.');});
renderPeople();
