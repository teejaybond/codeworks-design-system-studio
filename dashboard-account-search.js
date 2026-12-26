const searchDialog = document.getElementById('search-dialog');
const searchQuery = document.getElementById('search-query');
const searchResults = document.getElementById('search-results');
let searchOptions = [], activeResult = 0;
function updateSearchResults() {
  const query=searchQuery.value.trim().toLowerCase();
  const options=[];
  Object.entries(templates).forEach(([key,config])=>{
    options.push({label:config.title, detail:'Dashboard', keywords:config.description, select:()=>{
      el('template').value=key;el('template').dispatchEvent(new Event('change'));
      document.getElementById('dashboard-main').scrollIntoView({block:'start'});
    }});
    config.rows.forEach(row=>options.push({label:row[0],detail:config.title+' · '+row[2],keywords:row.join(' '),select:()=>{
      el('template').value=key;el('template').dispatchEvent(new Event('change'));openRecord(row);
    }}));
  });
  searchOptions=query ? options.filter(o=>(o.label+' '+o.detail+' '+o.keywords).toLowerCase().includes(query)).slice(0,12)
    : options.filter(o=>o.detail==='Dashboard');
  activeResult=0;searchResults.replaceChildren();
  document.getElementById('search-caption').textContent=query?'Search results':'Dashboards';
  if(!searchOptions.length) {
    const empty=document.createElement('p');empty.className='dash-search-empty';empty.textContent='No matching dashboards or records.';searchResults.append(empty);
  }
  searchOptions.forEach((option,i)=>{
    const item=document.createElement('div');item.className='dash-search-option';item.id='search-option-'+i;item.setAttribute('role','option');
    const title=document.createElement('strong'), detail=document.createElement('small');title.textContent=option.label;detail.textContent=option.detail;
    item.append(title,detail);item.addEventListener('mousedown',e=>e.preventDefault());
    item.addEventListener('click',()=>selectSearchResult(i));item.addEventListener('pointermove',()=>setActiveResult(i,false));searchResults.append(item);
  });
  setActiveResult(0,false);
}
function setActiveResult(index, scroll=true) {
  activeResult=index;
  [...searchResults.querySelectorAll('[role=option]')].forEach((item,i)=>item.setAttribute('aria-selected',String(i===index)));
  if(searchOptions.length) {
    searchQuery.setAttribute('aria-activedescendant','search-option-'+index);
    if(scroll) document.getElementById('search-option-'+index)?.scrollIntoView({block:'nearest'});
  } else searchQuery.removeAttribute('aria-activedescendant');
}
function selectSearchResult(index) {
  const option=searchOptions[index];if(!option)return;
  searchDialog.close();option.select();
}
function openDashboardSearch() {
  if(document.querySelector('dialog[open]')) { if(searchDialog.open)searchQuery.focus(); return; }
  document.getElementById('account-menu').open=false;
  searchQuery.value='';updateSearchResults();searchDialog.showModal();searchQuery.focus();
}
document.getElementById('open-search').addEventListener('click',openDashboardSearch);
document.getElementById('close-search').addEventListener('click',()=>searchDialog.close());
searchQuery.addEventListener('input',updateSearchResults);
searchQuery.addEventListener('keydown',event=>{
  if(event.key==='ArrowDown' || event.key==='ArrowUp') {
    event.preventDefault();if(!searchOptions.length)return;
    setActiveResult((activeResult+(event.key==='ArrowDown'?1:-1)+searchOptions.length)%searchOptions.length);
  } else if(event.key==='Enter') {event.preventDefault();selectSearchResult(activeResult);}
});

const accountMenu=document.getElementById('account-menu');
const accountDialog=document.getElementById('account-dialog');
const accountContent=document.getElementById('account-dialog-content');
const confirmAccount=document.getElementById('account-confirm');
const cancelAccount=document.getElementById('account-cancel');
let accountAction='', displayName='Alex Morgan', accountTrigger=null;
function readPreference(key) { try { return localStorage.getItem(key); } catch { return null; } }
function savePreference(key,value) { try { localStorage.setItem(key,value); } catch {} }
function updateAccountName() {
  const initials=displayName.split(/\s+/).filter(Boolean).slice(0,2).map(s=>s[0].toUpperCase()).join('');
  document.getElementById('account-name').textContent=displayName;
  document.getElementById('account-avatar').textContent=initials;
  const top=document.getElementById('open-profile');top.textContent=initials;top.setAttribute('aria-label','Open profile for '+displayName);
}
displayName=readPreference('dashboard-display-name') || displayName;updateAccountName();
function showAccount(action, trigger = document.getElementById('open-profile')) {
  accountTrigger=trigger;
  accountAction=action;accountMenu.open=false;accountContent.replaceChildren();
  const title=document.getElementById('account-dialog-title');
  title.textContent=action==='profile'?'Profile':action==='settings'?'Settings':'Log out';
  confirmAccount.textContent=action==='logout'?'Log out':'Save changes';
  confirmAccount.className='dash-primary'+(action==='logout'?' dash-danger':'');
  if(action==='profile') {
    const label=document.createElement('label');label.className='dash-dialog-field';label.textContent='Display name';
    const input=document.createElement('input');input.id='profile-name';input.value=displayName;input.maxLength=60;input.required=true;label.append(input);accountContent.append(label);
    const role=document.createElement('p');role.textContent='Workspace admin';accountContent.append(role);
  } else if(action==='settings') {
    const label=document.createElement('label');label.className='dash-theme-option';
    const input=document.createElement('input');input.type='checkbox';input.id='settings-dark';input.checked=document.body.dataset.theme==='dark';
    label.append(input,document.createTextNode(' Use dark theme'));accountContent.append(label);
  } else {
    const p=document.createElement('p');p.textContent='Log out of this dashboard preview?';accountContent.append(p);
  }
  accountDialog.showModal();
  if(action==='profile')document.getElementById('profile-name').focus();
  else cancelAccount.focus();
}
document.querySelectorAll('[data-account-action]').forEach(button=>button.addEventListener('click',()=>showAccount(button.dataset.accountAction,accountMenu.querySelector('summary'))));
document.getElementById('open-profile').addEventListener('click',()=>showAccount('profile'));
cancelAccount.addEventListener('click',()=>accountDialog.close());
accountDialog.addEventListener('close',()=>{ if(!document.querySelector('dialog[open]')) accountTrigger?.focus(); });
confirmAccount.addEventListener('click',()=>{
  if(accountAction==='profile') {
    const input=document.getElementById('profile-name');if(!input.reportValidity() || !input.value.trim())return;
    displayName=input.value.trim();savePreference('dashboard-display-name',displayName);updateAccountName();
  } else if(accountAction==='settings') {
    const dark=document.getElementById('settings-dark').checked;setTheme(dark);savePreference('studio-theme',dark?'dark':'light');
  }
  accountDialog.close();
  if(accountAction==='logout')document.getElementById('signed-out-dialog').showModal();
});
accountContent.addEventListener('keydown',event=>{if(event.key==='Enter' && event.target.id==='profile-name'){event.preventDefault();confirmAccount.click();}});
document.getElementById('signed-out-dialog').addEventListener('cancel',event=>event.preventDefault());
document.getElementById('return-preview').addEventListener('click',()=>document.getElementById('signed-out-dialog').close());
document.addEventListener('pointerdown',event=>{if(accountMenu.open && !accountMenu.contains(event.target))accountMenu.open=false;});
accountMenu.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();accountMenu.open=false;accountMenu.querySelector('summary').focus();}});
