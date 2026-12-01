const menu=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav-links');menu.addEventListener('click',()=>{const open=nav.classList.toggle('show');menu.setAttribute('aria-expanded',open)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('show')));
document.getElementById('year').textContent=new Date().getFullYear();
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;document.querySelectorAll('.project').forEach(card=>card.hidden=!(f==='all'||card.dataset.category===f))}));
const modal=document.getElementById('videoModal'),frame=document.getElementById('videoFrame');document.querySelectorAll('.video-thumb').forEach(btn=>btn.addEventListener('click',()=>{frame.src=`https://drive.google.com/file/d/${btn.dataset.video}/preview`;modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}));function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');frame.src='';document.body.style.overflow=''}document.querySelector('.modal-close').addEventListener('click',closeModal);modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
const leadForm=document.getElementById('leadForm');
const formStatus=document.getElementById('formStatus');
leadForm.addEventListener('submit',async e=>{
  e.preventDefault();
  const submit=leadForm.querySelector('button[type="submit"]');
  const original=submit.innerHTML;
  submit.disabled=true;
  submit.textContent='Sending…';
  formStatus.textContent='';
  formStatus.className='form-status';
  try{
    const response=await fetch(leadForm.action,{method:'POST',body:new FormData(leadForm),headers:{'Accept':'application/json'}});
    const result=await response.json();
    if(!response.ok || result.success===false) throw new Error(result.message||'Unable to send your enquiry.');
    leadForm.reset();
    formStatus.textContent='Thanks! Your enquiry has been sent. We’ll get back to you soon.';
    formStatus.classList.add('success');
  }catch(error){
    formStatus.textContent='We couldn’t send your enquiry right now. Please email contentantra@gmail.com directly.';
    formStatus.classList.add('error');
  }finally{
    submit.disabled=false;
    submit.innerHTML=original;
  }
});

// Preselect the subscription plan when a visitor chooses a pricing card.
const planSelect=document.getElementById('planSelect');
document.querySelectorAll('.plan-cta').forEach(link=>link.addEventListener('click',()=>{
  const selected=link.dataset.plan;
  if(planSelect && selected){
    const option=[...planSelect.options].find(item=>item.textContent.trim()===selected);
    if(option) planSelect.value=option.value;
  }
}));
