const toggle=document.querySelector('.menu-toggle');
if(toggle){toggle.addEventListener('click',()=>{const nav=document.querySelector('#main-nav');const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
const dropdowns=[...document.querySelectorAll('.nav-dropdown')];
const closeDropdowns=except=>dropdowns.forEach(item=>{if(item!==except){item.classList.remove('open');item.querySelector('.nav-dropdown-toggle')?.setAttribute('aria-expanded','false');}});
dropdowns.forEach(item=>{const button=item.querySelector('.nav-dropdown-toggle');button?.addEventListener('click',()=>{const open=!item.classList.contains('open');closeDropdowns(item);item.classList.toggle('open',open);button.setAttribute('aria-expanded',String(open));});});
document.addEventListener('click',event=>{if(!event.target.closest('.nav-dropdown'))closeDropdowns();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){const active=dropdowns.find(item=>item.classList.contains('open'));closeDropdowns();active?.querySelector('.nav-dropdown-toggle')?.focus();}});
const search=document.querySelector('#blog-search');
document.querySelectorAll('[data-open-demo]').forEach(button=>button.addEventListener('click',()=>document.querySelector('.free-demo-dialog')?.showModal()));
document.querySelectorAll('.free-demo-dialog').forEach(dialog=>{dialog.querySelectorAll('[data-close-demo]').forEach(button=>button.addEventListener('click',()=>dialog.close()));dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});});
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
    const context=[
      values.message?.trim(),
      values.kind==='demo'?'Free demo request':'',
      values.preferredDate?`Preferred date: ${values.preferredDate}`:'',
      values.preferredTime?`Preferred time: ${values.preferredTime}`:'',
      values.experience?`Experience level: ${values.experience}`:'',
      values.mode?`Training mode: ${values.mode}`:''
    ].filter(Boolean).join('\n').slice(0,2000);
    const payload={
      name:values.fullName,
      email:values.email,
      contact:values.mobile,
      course:values.course,
      message:context||(values.kind==='demo'?'Free demo request':'Course enquiry'),
      source:values.kind==='demo'?'Free demo request':'Course enquiry',
      page:location.pathname.slice(0,200)
    };
    const result=await fetch(target,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8','Accept':'application/json'},body:JSON.stringify(payload)});
    if(!result.ok)throw Error('The form provider could not accept your request. No success was recorded. Please try again or contact the institute.');
    let response;
    try{response=await result.json();}catch{throw Error('The form provider returned an unreadable response. Your request was not confirmed. Please try again or contact the institute.');}
    if(response.status!=='success')throw Error(response.message||'The form provider could not confirm your request. Please try again or contact the institute.');
    location.assign('/thanks/');
  }catch(err){
    if(feedback)feedback.textContent=err.message||'Your request could not be sent. Please try again.';
    else alert(err.message||'Your request could not be sent. Please try again.');
    button.disabled=false;
    button.innerHTML=form.querySelector('input[name="kind"]')?.value==='demo'?'Book My Free Demo':'Send course enquiry <span>→</span>';
  }
}));

