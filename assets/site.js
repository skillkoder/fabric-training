const toggle=document.querySelector('.menu-toggle');
if(toggle){toggle.addEventListener('click',()=>{const nav=document.querySelector('#main-nav');const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
const dropdowns=[...document.querySelectorAll('.nav-dropdown')];
const closeDropdowns=except=>dropdowns.forEach(item=>{if(item!==except){item.classList.remove('open');item.querySelector('.nav-dropdown-toggle')?.setAttribute('aria-expanded','false');}});
dropdowns.forEach(item=>{const button=item.querySelector('.nav-dropdown-toggle');button?.addEventListener('click',()=>{const open=!item.classList.contains('open');closeDropdowns(item);item.classList.toggle('open',open);button.setAttribute('aria-expanded',String(open));});});
document.addEventListener('click',event=>{if(!event.target.closest('.nav-dropdown'))closeDropdowns();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){const active=dropdowns.find(item=>item.classList.contains('open'));closeDropdowns();active?.querySelector('.nav-dropdown-toggle')?.focus();}});
const search=document.querySelector('#blog-search');
document.querySelectorAll('[data-open-demo]').forEach(button=>button.addEventListener('click',()=>document.querySelector('.free-demo-dialog')?.showModal()));
document.querySelectorAll('.free-demo-dialog').forEach(dialog=>{dialog.querySelectorAll('[data-close-demo],[data-close-resource]').forEach(button=>button.addEventListener('click',()=>dialog.close()));dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});});
const autoDialog=document.querySelector('[data-auto-open-delay]');
if(autoDialog&&typeof setTimeout==='function'){
  const popupKey=`sk_enquiry_popup_${location.pathname}`;
  let seen=false;
  try{seen=sessionStorage.getItem(popupKey)==='1';}catch{}
  const markSeen=()=>{try{sessionStorage.setItem(popupKey,'1');}catch{}};
  autoDialog.addEventListener('close',markSeen);
  autoDialog.querySelector('form')?.addEventListener('submit',markSeen);
  if(!seen){
    const delay=Number(autoDialog.getAttribute('data-auto-open-delay'))||5000;
    setTimeout(()=>{
      try{
        const active=document.activeElement;
        const typing=active&&['INPUT','SELECT','TEXTAREA'].includes(active.tagName)&&active.closest?.('form');
        if(typing||document.querySelector('dialog[open]')||autoDialog.open)return;
        markSeen();
        autoDialog.showModal?.();
      }catch{}
    },delay);
  }
}
document.querySelectorAll('[data-open-resource]').forEach(button=>button.addEventListener('click',()=>{
  const dialog=document.querySelector('.resource-dialog');
  if(!dialog)return;
  const form=dialog.querySelector('.resource-lead-form');
  const title=button.getAttribute('data-resource-title')||'Free Study Kit';
  const fileUrl=button.getAttribute('data-resource-url')||'';
  const fileName=button.getAttribute('data-resource-file')||'';
  const course=button.getAttribute('data-resource-course')||'';
  const heading=dialog.querySelector('#resource-dialog-title');
  const ready=dialog.querySelector('.resource-download-ready');
  const feedback=dialog.querySelector('.form-feedback');
  const wa=dialog.querySelector('.resource-wa-link');
  const select=form?.querySelector('select[name="course"]');
  if(heading)heading.textContent=`Unlock: ${title}`;
  if(form){
    form.setAttribute('data-download-url',fileUrl);
    form.setAttribute('data-download-label',title);
    form.setAttribute('data-download-file',fileName);
  }
  if(select&&course)select.value=course;
  if(ready){ready.hidden=true;ready.innerHTML='';}
  if(feedback)feedback.textContent='';
  if(wa)wa.href=`https://wa.me/919951599922?text=${encodeURIComponent(`Hi SkillKoder, please send me the free ${title}.`)}`;
  dialog.showModal();
}));
if(search){search.addEventListener('input',()=>{const q=search.value.trim().toLowerCase();document.querySelectorAll('.article-list .blog-card').forEach(card=>{card.hidden=q&&!card.textContent.toLowerCase().includes(q);});});}
document.querySelectorAll('.lead-form').forEach(form=>form.addEventListener('submit',async e=>{
  e.preventDefault();
  const feedback=form.querySelector('.form-feedback');
  const button=form.querySelector('button[type="submit"]');
  if(!form.reportValidity())return;
  button.disabled=true;
  button.textContent='Sending…';
  if(feedback)feedback.textContent='';
  try{
    const endpoint=window.INSTITUTE_CONFIG?.formEndpoint?.trim();
    if(!endpoint)throw Error('Online form delivery is not configured yet. No details were sent. Please contact the institute directly.');
    const target=new URL(endpoint,location.href);
    if(target.protocol!=='https:')throw Error('The form provider must use a secure HTTPS endpoint. No details were sent.');
    const values=Object.fromEntries(new FormData(form).entries());
    if(values.website)throw Error('This request could not be submitted.');
    const downloadUrl=form.getAttribute?.('data-download-url')||'';
    const downloadLabel=form.getAttribute?.('data-download-label')||'';
    const downloadFile=form.getAttribute?.('data-download-file')||'';
    const isResource=values.kind==='resource'&&downloadUrl;
    const isWorkshop=values.kind==='workshop';
    const sourceLabel=isResource?`Resource download: ${downloadLabel}`:isWorkshop?'Free weekend workshop':values.kind==='demo'?'Free demo request':'Course enquiry';
    const context=[
      values.message?.trim(),
      sourceLabel,
      values.preferredDate?`Preferred date: ${values.preferredDate}`:'',
      values.preferredTime?`Preferred time: ${values.preferredTime}`:'',
      values.experience?`Experience level: ${values.experience}`:'',
      values.mode?`Training mode: ${values.mode}`:''
    ].filter(Boolean).join('\n').slice(0,2000);
    const payload={
      site:'fabric.skillkoder.in',
      name:values.fullName,
      email:values.email,
      contact:values.mobile,
      course:values.course,
      mode:values.mode||'',
      message:context||sourceLabel,
      source:sourceLabel,
      page:location.pathname.slice(0,200)
    };
    const result=await fetch(target,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8','Accept':'application/json'},body:JSON.stringify(payload)});
    if(!result.ok)throw Error('The form provider could not accept your request. No success was recorded. Please try again or contact the institute.');
    let response;
    try{response=await result.json();}catch{throw Error('The form provider returned an unreadable response. Your request was not confirmed. Please try again or contact the institute.');}
    if(response.status!=='success')throw Error(response.message||'The form provider could not confirm your request. Please try again or contact the institute.');
    if(isResource){
      const ready=form.querySelector('.resource-download-ready');
      if(ready){
        ready.hidden=false;
        ready.innerHTML=`<strong>Unlocked!</strong> <a href="${downloadUrl}" download="${downloadFile}">Download ${downloadLabel} →</a>`;
      }
      if(feedback)feedback.textContent='Your download is unlocked below.';
      button.disabled=false;
      button.textContent='Unlock & Download →';
      const link=document.createElement?.('a');
      if(link){
        link.href=downloadUrl;
        link.download=downloadFile;
        document.body?.appendChild?.(link);
        link.click?.();
        link.remove?.();
      }
      return;
    }
    location.assign('/thanks/');
  }catch(err){
    if(feedback)feedback.textContent=err.message||'Your request could not be sent. Please try again.';
    else alert(err.message||'Your request could not be sent. Please try again.');
    button.disabled=false;
    const kind=form.querySelector('input[name="kind"]')?.value;
    button.innerHTML=kind==='resource'?'Unlock &amp; Download →':kind==='demo'?'Book My Free Demo':'Send course enquiry <span>→</span>';
  }
}));
