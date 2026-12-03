document.addEventListener('DOMContentLoaded',()=>{
  const y=document.getElementById('year'); if(y)y.textContent=new Date().getFullYear();
  const toggle=document.getElementById('languageToggle');
  if(toggle){
    let ar=false;
    toggle.addEventListener('click',()=>{
      ar=!ar; document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr';
      toggle.textContent=ar?'English':'العربية';
      document.querySelectorAll('[data-i18n]').forEach(el=>{
        const key=el.dataset.i18n; const dict={
          navTools:['Tools','الأدوات'],navAbout:['About','من نحن'],navContact:['Contact','اتصل بنا'],explore:['Explore tools','استكشف الأدوات'],
          eyebrow:['A little toolkit for everyday work','مجموعة أدوات صغيرة للمهام اليومية'],
          heroTitle:['Free online tools.<br><span class="gradient-text">Less work, more flow.</span>','أدوات مجانية عبر الإنترنت.<br><span class="gradient-text">عمل أقل، إنجاز أكثر.</span>'],
          heroCopy:['Useful browser tools for text, developers and everyday calculations. No account. No installation. Just open and use.','أدوات مفيدة للنصوص والمطورين والحسابات اليومية. دون حساب أو تثبيت. افتح واستخدم مباشرة.'],
          allTools:['Explore all tools','استكشف جميع الأدوات'],toolSub:['Small utilities that solve real tasks.','أدوات صغيرة تحل مهاماً حقيقية.']
        };
        if(dict[key])el.innerHTML=dict[key][ar?1:0];
      });
      const search=document.getElementById('toolSearch');if(search)search.placeholder=ar?'ابحث عن أداة مثل JSON Formatter':'Search a tool — e.g. JSON formatter';
    });
  }
});
