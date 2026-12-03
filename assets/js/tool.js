const $=id=>document.getElementById(id);
const val=id=>$(id)?.value??'';
const set=(id,v)=>{if($(id))$(id).textContent=v};
const copy=async text=>{try{await navigator.clipboard.writeText(text);set('status','Copied to clipboard.')}catch{set('status','Copy failed. Select and copy the result manually.')}};
const download=(name,text,type='text/plain')=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();URL.revokeObjectURL(a.href)};
function runTool(){
 const type=document.body.dataset.tool;
 if(type==='word-counter'){const t=val('inputText'),words=t.trim()?t.trim().split(/\s+/u).length:0;set('words',words);set('characters',t.length);set('noSpaces',t.replace(/\s/g,'').length);set('sentences',t.trim()?(t.match(/[.!?؟]+(?=\s|$)/g)||[]).length:0);set('reading',Math.ceil(words/200)+' min');}
 if(type==='case-converter'){const t=val('inputText'),mode=val('caseMode');let out=t;if(mode==='upper')out=t.toUpperCase();if(mode==='lower')out=t.toLowerCase();if(mode==='title')out=t.toLowerCase().replace(/\b[\p{L}\p{N}]/gu,m=>m.toUpperCase());if(mode==='sentence')out=t.toLowerCase().replace(/(^\s*|[.!?]\s+)([\p{L}])/gu,(m,a,b)=>a+b.toUpperCase());$('outputText').value=out;}
 if(type==='duplicate-lines'){const lines=val('inputText').split(/\r?\n/),seen=new Set(),out=lines.filter(line=>{const k=line.trim();if(!k)return true;if(seen.has(k))return false;seen.add(k);return true});$('outputText').value=out.join('\n');set('status',`${lines.length-out.length} duplicate line(s) removed.`);}
 if(type==='json'){try{const parsed=JSON.parse(val('inputText'));const out=val('mode')==='minify'?JSON.stringify(parsed):JSON.stringify(parsed,null,2);$('outputText').value=out;set('status','Valid JSON.')}catch(e){$('outputText').value='';set('status','Invalid JSON: '+e.message)}}
 if(type==='base64'){try{const t=val('inputText');let out;if(val('mode')==='encode'){const bytes=new TextEncoder().encode(t);let bin='';bytes.forEach(b=>bin+=String.fromCharCode(b));out=btoa(bin)}else{const bin=atob(t.trim()),bytes=Uint8Array.from(bin,c=>c.charCodeAt(0));out=new TextDecoder('utf-8',{fatal:true}).decode(bytes)}$('outputText').value=out;set('status','Done.')}catch(e){set('status','Could not process input. Check the text and selected mode.');}}
 if(type==='url'){try{$('outputText').value=val('mode')==='encode'?encodeURIComponent(val('inputText')):decodeURIComponent(val('inputText'));set('status','Done.')}catch(e){set('status','Invalid encoded URL component.')}}
 if(type==='slug'){const out=val('inputText').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');$('outputText').value=out;set('status','Slug generated.')}
 if(type==='password'){const length=Math.min(128,Math.max(8,Number(val('length'))||20));const sets=[];if($('lower').checked)sets.push('abcdefghijkmnopqrstuvwxyz');if($('upper').checked)sets.push('ABCDEFGHJKLMNPQRSTUVWXYZ');if($('numbers').checked)sets.push('23456789');if($('symbols').checked)sets.push('!@#$%^&*()-_=+');if(!sets.length){set('status','Choose at least one character set.');return}const all=sets.join('');const bytes=new Uint32Array(length);crypto.getRandomValues(bytes);let out='';for(let i=0;i<length;i++)out+=all[bytes[i]%all.length];$('outputText').value=out;set('status','Generated locally with Web Crypto.')}
 if(type==='percentage'){const p=Number(val('percent')),n=Number(val('number'));if(val('percent')===''||val('number')===''||!Number.isFinite(p)||!Number.isFinite(n)){set('result','Enter valid numbers.');return}set('result',String(n*p/100));}
 if(type==='age'){const d=new Date(val('birthDate')+'T00:00:00'),now=new Date();if(!val('birthDate')||Number.isNaN(d.getTime())||d>now){set('result','Enter a valid date in the past.');return}let y=now.getFullYear()-d.getFullYear(),m=now.getMonth()-d.getMonth(),day=now.getDate()-d.getDate();if(day<0){m--;day+=new Date(now.getFullYear(),now.getMonth(),0).getDate()}if(m<0){y--;m+=12}set('result',`${y} years, ${m} months, ${day} days`);}
}
document.addEventListener('DOMContentLoaded',()=>{
 const run=$('runTool');run?.addEventListener('click',runTool);
 $('copyOutput')?.addEventListener('click',()=>copy($('outputText')?.value||$('result')?.textContent||''));
 $('downloadOutput')?.addEventListener('click',()=>download('bytebreeze-result.txt',$('outputText')?.value||$('result')?.textContent||''));
 $('clearTool')?.addEventListener('click',()=>{document.querySelectorAll('textarea,input').forEach(x=>{if(x.type!=='checkbox')x.value=''});set('status','');set('result','');set('outputText','')});
 if(document.body.dataset.tool==='word-counter')$('inputText')?.addEventListener('input',runTool);
});
