const t=document.querySelector('.nav-toggle'),n=document.getElementById('site-nav');
if(t){t.addEventListener('click',()=>{const o=n.classList.toggle('open');t.setAttribute('aria-expanded',o);t.setAttribute('aria-label',o?'Close menu':'Open menu');});
n.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{n.classList.remove('open');t.setAttribute('aria-expanded','false');}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');t.setAttribute('aria-expanded','false');t.focus();}});}
(function(){const s=document.getElementById('enquiry_type');if(!s)return;const v=new URLSearchParams(location.search).get('type');if(v&&s.querySelector('option[value="'+v+'"]'))s.value=v;})();
(function(){const items=[...document.querySelectorAll('.gallery-item')];if(!items.length)return;const lb=document.createElement('div');lb.className='lightbox';lb.setAttribute('hidden','');lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Image preview');
lb.innerHTML='<button type="button" class="lightbox-close" aria-label="Close">&times;</button><figure><img alt=""><figcaption></figcaption></figure>';document.body.appendChild(lb);
const img=lb.querySelector('img'),cap=lb.querySelector('figcaption'),c=lb.querySelector('.lightbox-close');let last=null;
function close(){lb.setAttribute('hidden','');document.body.style.overflow='';if(last)last.focus();}
function open(a){last=a;img.src=a.getAttribute('href');img.alt=a.querySelector('img').alt;cap.textContent=a.getAttribute('data-caption')||'';lb.removeAttribute('hidden');document.body.style.overflow='hidden';c.focus();}
items.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();open(a);}));lb.addEventListener('click',e=>{if(e.target===lb||e.target===c)close();});
document.addEventListener('keydown',e=>{if(!lb.hasAttribute('hidden')&&e.key==='Escape')close();});})();
