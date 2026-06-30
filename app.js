const products=[
 {type:'Агенты',icon:'S',title:'Sales Hunter',desc:'Ищет лиды, изучает компании и готовит персональные сообщения.',author:'Илья Воронцов',rating:'4.9',reviews:48,price:'2 990 ₽ / мес',bg:'#dfff00',av:'#7856ff'},
 {type:'Автоматизация',icon:'↗',title:'Content Flow',desc:'Превращает одну идею в контент-план для всех социальных сетей.',author:'Студия NEURON',rating:'5.0',reviews:31,price:'1 490 ₽ / мес',bg:'#ff9e80',av:'#111'},
 {type:'Чат-бот',icon:'ТГ',title:'Support Hero',desc:'Отвечает клиентам в Telegram 24/7 и знает всё о вашем продукте.',author:'Анна Рэй',rating:'4.8',reviews:76,price:'от 4 500 ₽',bg:'#7bc6f6',av:'#ed5a93'},
 {type:'Промпты',icon:'✦',title:'Brand Voice Kit',desc:'Создаёт тексты в вашем ToV: от писем до лендингов.',author:'Миша Лайт',rating:'4.9',reviews:112,price:'990 ₽',bg:'#c9b9ff',av:'#f28b30'},
 {type:'Агенты',icon:'₽',title:'Finance Copilot',desc:'Сводит расходы, строит прогнозы и находит точки роста.',author:'FinAI Lab',rating:'4.7',reviews:29,price:'3 900 ₽ / мес',bg:'#bce9ce',av:'#19875b'},
 {type:'Автоматизация',icon:'24',title:'Meeting Mind',desc:'Записывает созвоны, делает саммари и распределяет задачи.',author:'Kinetics',rating:'4.8',reviews:54,price:'1 990 ₽ / мес',bg:'#ffdc7a',av:'#444'}
];
const themeToggle=document.querySelector('#themeToggle');
const savedTheme=localStorage.getItem('sloy-theme');
const initialTheme=savedTheme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
function setTheme(theme){document.documentElement.dataset.theme=theme;themeToggle.querySelector('.theme-icon').textContent=theme==='dark'?'☀':'☾';themeToggle.setAttribute('aria-label',theme==='dark'?'Включить светлую тему':'Включить тёмную тему')}
setTheme(initialTheme);
themeToggle.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';setTheme(next);localStorage.setItem('sloy-theme',next)});
const grid=document.querySelector('#productGrid');
function render(filter='all',query=''){const q=query.toLowerCase();const shown=products.filter(p=>(filter==='all'||p.type===filter)&&(!q||`${p.title} ${p.desc} ${p.type}`.toLowerCase().includes(q)));grid.innerHTML=shown.map((p,i)=>`<article class="card"><div class="card-visual" style="--card-bg:${p.bg}"><span class="tag">${p.type.toUpperCase()}</span><div class="art">${p.icon}</div></div><div class="card-body"><div class="author"><span class="avatar" style="--avatar:${p.av}">${p.author[0]}</span>${p.author} ✓</div><h3>${p.title}</h3><p>${p.desc}</p><div class="meta"><span>★ ${p.rating} <small>(${p.reviews})</small></span><b>${p.price}</b></div></div><div class="card-actions"><button>Подробнее</button><button class="try" data-demo="${i}">Попробовать</button></div></article>`).join('')||'<p>Ничего не нашли. Попробуйте другой запрос.</p>'}
render();
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.classList.remove('active'));b.classList.add('active');render(b.dataset.filter,document.querySelector('#search').value)});
document.querySelector('#search').addEventListener('input',e=>render(document.querySelector('[data-filter].active').dataset.filter,e.target.value));
document.querySelectorAll('[data-search]').forEach(b=>b.onclick=()=>{document.querySelector('#search').value=b.dataset.search;render('all',b.dataset.search);document.querySelector('#catalog').scrollIntoView()});
const dialog=document.querySelector('#demo'),chat=document.querySelector('#demoChat');
grid.addEventListener('click',e=>{if(!e.target.matches('[data-demo]'))return;const p=products[e.target.dataset.demo];document.querySelector('#demoTitle').textContent=p.title;chat.innerHTML=`<div class="demo-msg">Привет! Я ${p.title}. ${p.desc}<br><br>Какую задачу попробуем решить?</div>`;dialog.showModal()});
document.querySelector('.close').onclick=()=>dialog.close();
document.querySelector('#demoForm').onsubmit=e=>{e.preventDefault();const input=document.querySelector('#demoInput');if(!input.value.trim())return;chat.insertAdjacentHTML('beforeend',`<div class="demo-msg user">${input.value.replace(/[<>]/g,'')}</div>`);input.value='';setTimeout(()=>{chat.insertAdjacentHTML('beforeend','<div class="demo-msg">Задача принята. Я уже собираю данные — первый результат будет готов через минуту ⚡</div>');chat.scrollTop=chat.scrollHeight},500)};
