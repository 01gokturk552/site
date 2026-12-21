const photos=Array.from({length:10},(_,i)=>`images/ani-${i+1}.jpg`);
let current=0;
const hero=document.getElementById('heroImage');
function showNext(){current=(current+1)%photos.length;hero.style.opacity=0;setTimeout(()=>{hero.src=photos[current];hero.style.opacity=1;},300)}
setInterval(showNext,4200);
const gallery=document.getElementById('gallery');
photos.forEach((src,i)=>{const img=document.createElement('img');img.src=src;img.alt=`Anımız ${i+1}`;img.loading='lazy';img.onerror=()=>{img.style.display='none'};gallery.appendChild(img)});
document.getElementById('today').textContent=new Intl.DateTimeFormat('tr-TR',{day:'2-digit',month:'long'}).format(new Date());
function updateCounter(){const start=new Date('2026-05-04T00:00:00');let diff=Math.max(0,Date.now()-start);const days=Math.floor(diff/86400000);diff%=86400000;document.getElementById('days').textContent=days;document.getElementById('hours').textContent=Math.floor(diff/3600000);document.getElementById('minutes').textContent=Math.floor(diff%3600000/60000)}
updateCounter();setInterval(updateCounter,60000);
document.getElementById('messageForm').addEventListener('submit',e=>{e.preventDefault();const value=document.getElementById('visitorMessage').value.trim();if(!value)return;const p=document.createElement('p');p.className='user-note';p.textContent=value;document.getElementById('messageList').prepend(p);e.target.reset()});
document.getElementById('surpriseBtn').addEventListener('click',()=>{document.getElementById('surpriseText').textContent='Eylül, iyi ki hayatıma geldin. ♡'});
document.querySelectorAll('.album-tabs button').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.album-tabs button').forEach(b=>b.classList.remove('active'));btn.classList.add('active')}));
