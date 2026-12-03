document.addEventListener('DOMContentLoaded',()=>{
 const search=document.getElementById('toolSearch'),cards=[...document.querySelectorAll('.tool-card')],chips=[...document.querySelectorAll('.filter-chip')],empty=document.getElementById('emptyState');
 let category='all';
 function apply(){const q=(search?.value||'').toLowerCase().trim();let shown=0;cards.forEach(c=>{const okCat=category==='all'||c.dataset.category===category;const okQ=!q||(c.innerText+' '+c.dataset.search).toLowerCase().includes(q);c.classList.toggle('hidden',!(okCat&&okQ));if(okCat&&okQ)shown++});empty?.classList.toggle('hidden',shown!==0)}
 search?.addEventListener('input',apply);chips.forEach(b=>b.addEventListener('click',()=>{category=b.dataset.filter;chips.forEach(x=>x.classList.toggle('active',x===b));apply()}));
 document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search?.focus()}});
});
