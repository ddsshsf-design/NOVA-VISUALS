const cards=[...document.querySelectorAll(".product-card")];let activeFilter="all";
const search=document.getElementById("searchInput"), sort=document.getElementById("sortSelect"), grid=document.getElementById("productGrid"), empty=document.getElementById("emptyState");
function render(){const q=search.value.trim().toLowerCase();let visible=cards.filter(c=>(activeFilter==="all"||c.dataset.type===activeFilter)&&c.dataset.name.toLowerCase().includes(q));const mode=sort.value;visible.sort((a,b)=>mode==="low"?Number(a.dataset.price)-Number(b.dataset.price):mode==="new"?Number(b.dataset.date)-Number(a.dataset.date):Number(b.dataset.pop)-Number(a.dataset.pop));cards.forEach(c=>c.hidden=true);visible.forEach(c=>{c.hidden=false;grid.appendChild(c)});empty.hidden=visible.length!==0;}
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render()});
search.addEventListener("input",render);sort.addEventListener("change",render);
document.getElementById("searchFocus").addEventListener("click",()=>{document.getElementById("market").scrollIntoView({behavior:"smooth"});setTimeout(()=>search.focus(),350)});
const backdrop=document.getElementById("modalBackdrop"),title=document.getElementById("modalTitle"),body=document.getElementById("modalText");
function openModal(t,m){title.textContent=t;body.textContent=m;backdrop.hidden=false}
function closeModal(){backdrop.hidden=true}
document.getElementById("loginBtn").onclick=()=>openModal("Вход в NOVA","В этой версии показан дизайн будущего личного кабинета. Для настоящего входа потребуется сервер, безопасная авторизация и политика конфиденциальности.");
document.getElementById("publishBtn").onclick=()=>openModal("Публикация для авторов","В полной версии автор сможет загрузить превью и безопасный файл темы, пресета или конфига, указать совместимость, цену и описание. Сейчас загрузка отключена — это демонстрационный макет.");
document.getElementById("modalClose").onclick=closeModal;document.getElementById("modalOk").onclick=closeModal;backdrop.addEventListener("click",e=>{if(e.target===backdrop)closeModal()});
document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("newsletterMsg").textContent="Спасибо! Это демо — адрес никуда не отправлен.";});
document.getElementById("showAll").onclick=()=>{activeFilter="all";search.value="";document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter==="all"));sort.value="popular";render();};
document.getElementById("mobileMenu").onclick=()=>openModal("Навигация","Маркетплейс · Как это работает · Авторам");
render();