const DB_NAME = "social-studio-db";
const STORE = "workspace";
const KEY = "main";
let state = { characters: [], posts: [] };
let currentView = "feed";
let activeFilter = "all";
let quickImage = "";
let characterAvatar = "";
let characterBanner = "";
let activeProfileId = null;
let activeProfileFilter = "all";
let postImage = "";
let toastTimer;

const $ = (id) => document.getElementById(id);
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : "id-" + Date.now() + "-" + Math.random().toString(16).slice(2));
const escapeHtml = (s="") => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const initials = (name="") => name.trim().split(/\s+/).slice(0,2).map(x=>x[0]||"").join("").toUpperCase() || "?";
const handleValue = (v) => { let s=(v||"").trim().replace(/^@+/,"").replace(/\s+/g,"_"); return s ? "@"+s : "@user"; };
function avatarHtml(person, extra="") {
  return person.avatar ? `<img class="avatar ${extra}" src="${person.avatar}" alt="">` : `<div class="avatar avatar-placeholder ${extra}">${escapeHtml(initials(person.name))}</div>`;
}
function openDb() {
  return new Promise((resolve,reject)=>{
    if (!("indexedDB" in window)) return resolve(null);
    const req=indexedDB.open(DB_NAME,1);
    req.onupgradeneeded=()=>req.result.createObjectStore(STORE);
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>reject(req.error);
  });
}
async function saveState() {
  try {
    const db=await openDb();
    if(db) await new Promise((resolve,reject)=>{const tx=db.transaction(STORE,"readwrite");tx.objectStore(STORE).put(state,KEY);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});
    else localStorage.setItem("social-studio-state",JSON.stringify(state));
  } catch(e) {
    try { localStorage.setItem("social-studio-state",JSON.stringify(state)); }
    catch(_) { showToast("Не удалось сохранить данные: возможно, закончилось место."); }
  }
}
async function loadState() {
  try {
    const db=await openDb();
    if(db) {
      const value=await new Promise((resolve,reject)=>{const tx=db.transaction(STORE,"readonly");const req=tx.objectStore(STORE).get(KEY);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});
      if(value) state=value;
      else { const old=localStorage.getItem("social-studio-state"); if(old) state=JSON.parse(old); }
    } else { const old=localStorage.getItem("social-studio-state"); if(old) state=JSON.parse(old); }
  } catch(e) { console.warn("Storage fallback",e); }
  if(!Array.isArray(state.characters)) state.characters=[];
  if(!Array.isArray(state.posts)) state.posts=[];
}
function showToast(message) {
  const el=$("toast"); el.textContent=message; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove("show"),2600);
}
function formatDate(value) {
  const d=new Date(value); if(Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("ru-RU",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}).format(d).replace(" г.","");
}
function personById(id) { return state.characters.find(c=>c.id===id); }
function setView(view) {
  currentView=view;
  $("feedView").classList.toggle("hidden",view!=="feed");
  $("charactersView").classList.toggle("hidden",view!=="characters");
  $("profileView").classList.toggle("hidden",view!=="profile");
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
  $("pageTitle").textContent=view==="feed"?"Лента":view==="characters"?"Персонажи":(personById(activeProfileId)?.name||"Профиль");
  $("pageEyebrow").textContent=view==="feed"?"YOUR PRIVATE TIMELINE":view==="characters"?"CHARACTER DIRECTORY":"CHARACTER PROFILE";
  $("pageDescription").textContent=view==="feed"?"Публикации, маленькие события и разговоры ваших персонажей.":view==="characters"?"Управляйте профилями авторов вашей личной ленты.":"Публикации и ответы этого персонажа.";
  $("newPostTopBtn").classList.toggle("hidden",view!=="feed");
  if(view==="profile") renderProfile();
  $("sidebar").classList.remove("open");
  if(view==="characters") renderCharacters();
}
function render() {
  renderFeed(); renderMiniCharacters(); renderCharacterOptions(); renderCharacters();
  const first=state.characters[0]; const currentAvatar=$("composerAvatar");
  if(currentAvatar) currentAvatar.outerHTML=first
    ? (first.avatar?`<img id="composerAvatar" class="avatar" src="${first.avatar}" alt="">`:`<div id="composerAvatar" class="avatar avatar-placeholder">${escapeHtml(initials(first.name))}</div>`)
    : `<div class="avatar avatar-placeholder" id="composerAvatar">?</div>`;
  if(currentView==="profile") renderProfile();
}
function renderMiniCharacters() {
  $("miniCharacters").innerHTML=state.characters.slice(0,5).map(c=>`<button class="mini-character mini-character-button" data-open-profile="${c.id}">${avatarHtml(c)}<div style="min-width:0"><strong>${escapeHtml(c.name)}</strong><span>${escapeHtml(handleValue(c.handle))}</span></div></button>`).join("") || `<div class="empty-small" style="font-size:10px;color:#999">Пока никого нет</div>`;
}
function renderCharacterOptions() {
  const select=$("authorFilter"), postAuthor=$("postAuthor");
  const old=select.value||"all";
  select.innerHTML=`<option value="all">Все персонажи</option>`+state.characters.map(c=>`<option value="${c.id}">${escapeHtml(c.name)}</option>`).join("");
  if([...select.options].some(o=>o.value===old)) select.value=old;
  postAuthor.innerHTML=state.characters.map(c=>`<option value="${c.id}">${escapeHtml(c.name)} · ${escapeHtml(handleValue(c.handle))}</option>`).join("");
}
function renderFeed() {
  const author=$("authorFilter").value||"all";
  let posts=[...state.posts].filter(p=>author==="all"||p.authorId===author);
  if(activeFilter==="posts") posts=posts.filter(p=>p.type!=="reply");
  if(activeFilter==="replies") posts=posts.filter(p=>p.type==="reply");
  posts.sort((a,b)=>new Date(b.date)-new Date(a.date));
  if(!posts.length) {
    $("feedList").innerHTML=`<div class="empty-state"><div class="empty-icon">✳</div><strong>${state.posts.length?"Здесь пока пусто":"Ваша лента начинается здесь"}</strong><p>${state.characters.length?"Создайте первую публикацию — она появится в этой ленте.":"Сначала добавьте персонажа, от имени которого можно будет публиковать записи."}</p>${state.characters.length?"":'<button class="primary-button small" id="emptyAddCharacter">＋ Создать персонажа</button>'}</div>`;
    const b=$("emptyAddCharacter"); if(b)b.onclick=()=>openCharacterModal();
    return;
  }
  $("feedList").innerHTML=posts.map(p=>{
    const c=personById(p.authorId)||{name:"Неизвестный автор",handle:"user"};
    return `<article class="post-card" data-post="${p.id}">
      <div class="post-head"><button class="post-avatar-link" data-open-profile="${c.id}">${avatarHtml(c)}</button><div class="post-author"><button class="author-link" data-open-profile="${c.id}"><strong>${escapeHtml(c.name)}</strong></button><span>${escapeHtml(handleValue(c.handle))}</span></div><time class="post-time">${escapeHtml(formatDate(p.date))}</time><button class="more-button" data-edit-post="${p.id}" aria-label="Редактировать">···</button></div>
      <div class="post-text">${p.type==="reply"?'<span class="post-type">ОТВЕТ</span><br>':""}${escapeHtml(p.text).replace(/\n/g,"<br>")}</div>
      ${p.image?`<img class="post-image" src="${p.image}" alt="Изображение к публикации">`:""}
      <div class="post-stats"><span>♡ <b>${Number(p.likes)||0}</b></span><span>↻ <b>${Number(p.reposts)||0}</b></span><span>▢ <b>${Number(p.comments)||0}</b></span><span>◉ <b>${Number(p.views)||0}</b></span><div class="post-actions"><button data-export-post="${p.id}">Скачать PNG</button><button data-delete-post="${p.id}">Удалить</button></div></div>
    </article>`;
  }).join("");
}
function renderCharacters() {
  $("characterGrid").innerHTML=state.characters.map(c=>{
    const count=state.posts.filter(p=>p.authorId===c.id).length;
    return `<article class="character-card">${`<div class="character-card-top"><button class="post-avatar-link" data-open-profile="${c.id}">${avatarHtml(c)}</button><div><h3><button class="author-link" data-open-profile="${c.id}">${escapeHtml(c.name)}</button></h3><span class="handle">${escapeHtml(handleValue(c.handle))}</span></div></div>`}<p class="bio">${escapeHtml(c.bio||"Описание пока не добавлено.")}</p><div class="character-meta">${count} записей · ${Number(c.followers)||0} читателей</div><div class="character-card-actions"><button class="outline-button" data-open-profile="${c.id}">Открыть аккаунт</button><button class="outline-button" data-edit-character="${c.id}">Изменить</button><button class="outline-button" data-write-character="${c.id}">Написать</button></div></article>`;
  }).join("") || `<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">♙</div><strong>Пока нет персонажей</strong><p>Создайте профиль — и он появится в вашей коллекции.</p><button class="primary-button small" id="firstCharacterBtn">＋ Создать персонажа</button></div>`;
  const b=$("firstCharacterBtn"); if(b)b.onclick=()=>openCharacterModal();
}
function openProfile(id){ if(!personById(id))return; activeProfileId=id; activeProfileFilter="all"; setView("profile"); document.querySelectorAll("[data-profile-filter]").forEach(b=>b.classList.toggle("active",b.dataset.profileFilter===activeProfileFilter)); }
function renderProfile(){
  const c=personById(activeProfileId); if(!c){setView("characters");return;}
  $("profileBanner").style.backgroundImage=c.banner?`url("${c.banner}")`:"";
  $("profileAvatar").innerHTML=avatarHtml(c,"profile-avatar");
  $("profileName").textContent=c.name; $("profileHandle").textContent=handleValue(c.handle); $("profileBio").textContent=c.bio||"";
  const posts=state.posts.filter(p=>p.authorId===c.id); $("profilePostsCount").textContent=posts.length;
  $("profileFollowers").textContent=Number(c.followers)||0; $("profileFollowing").textContent=Number(c.following)||0;
  let shown=posts; if(activeProfileFilter==="posts")shown=posts.filter(p=>p.type!=="reply"); if(activeProfileFilter==="replies")shown=posts.filter(p=>p.type==="reply");
  shown.sort((a,b)=>new Date(b.date)-new Date(a.date));
  $("profileFeed").innerHTML=shown.length?shown.map(p=>`<article class="post-card"><div class="post-head">${avatarHtml(c)}<div class="post-author"><strong>${escapeHtml(c.name)}</strong><span>${escapeHtml(handleValue(c.handle))}</span></div><time class="post-time">${escapeHtml(formatDate(p.date))}</time><button class="more-button" data-edit-post="${p.id}">···</button></div><div class="post-text">${p.type==="reply"?'<span class="post-type">ОТВЕТ</span><br>':""}${escapeHtml(p.text).replace(/\n/g,"<br>")}</div>${p.image?`<img class="post-image" src="${p.image}" alt="Изображение к публикации">`:""}<div class="post-stats"><span>♡ <b>${Number(p.likes)||0}</b></span><span>↻ <b>${Number(p.reposts)||0}</b></span><span>▢ <b>${Number(p.comments)||0}</b></span><span>◉ <b>${Number(p.views)||0}</b></span><div class="post-actions"><button data-export-post="${p.id}">Скачать PNG</button><button data-delete-post="${p.id}">Удалить</button></div></div></article>`).join(""):`<div class="empty-state"><strong>Пока нет записей</strong><p>Публикации и ответы ${escapeHtml(c.name)} появятся здесь.</p></div>`;
}

function openCharacterModal(id=null) {
  const c=id?personById(id):null;
  $("characterForm").reset(); $("characterId").value=c?.id||"";
  $("characterName").value=c?.name||""; $("characterHandle").value=c?.handle||"";
  $("characterBio").value=c?.bio||""; characterAvatar=c?.avatar||""; characterBanner=c?.banner||"";
  $("characterFollowers").value=c?.followers??0; $("characterFollowing").value=c?.following??0;
  updateAvatarPreview(); updateBannerPreview(); $("characterModalTitle").textContent=c?"Редактировать персонажа":"Новый персонаж";
  $("characterModal").classList.remove("hidden"); $("characterName").focus();
}
function updateAvatarPreview() {
  $("avatarPreview").outerHTML=characterAvatar?`<img id="avatarPreview" class="avatar avatar-large" src="${characterAvatar}" alt="">`:`<div id="avatarPreview" class="avatar avatar-large avatar-placeholder">${escapeHtml(initials($("characterName").value))}</div>`;
}
function updateBannerPreview(){ $("bannerPreview").style.backgroundImage=characterBanner?`url("${characterBanner}")`:"none"; $("bannerPreview").classList.toggle("has-banner",!!characterBanner); }
function openPostModal(id=null, authorId=null) {
  if(!state.characters.length){showToast("Сначала создайте персонажа.");openCharacterModal();return;}
  const p=id?state.posts.find(x=>x.id===id):null;
  $("postForm").reset(); $("postId").value=p?.id||"";
  renderCharacterOptions(); $("postAuthor").value=p?.authorId||authorId||state.characters[0].id;
  $("postText").value=p?.text||""; $("postDate").value=p?toLocalInput(p.date):toLocalInput(new Date());
  $("postType").value=p?.type||"post"; $("postLikes").value=p?.likes??0; $("postReposts").value=p?.reposts??0;
  $("postViews").value=p?.views??0; $("postComments").value=p?.comments??0;
  postImage=p?.image||""; $("postImageLabel").textContent=postImage?"Изображение прикреплено — выбрать другое":"Прикрепить изображение";
  $("postModalTitle").textContent=p?"Редактировать публикацию":"Новая публикация";
  $("postModal").classList.remove("hidden"); $("postText").focus();
}
function toLocalInput(value) {
  const d=new Date(value); const pad=n=>String(n).padStart(2,"0");
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function readImage(file) {
  return new Promise((resolve,reject)=>{
    if(!file)return resolve("");
    if(!file.type.startsWith("image/"))return reject(new Error("Можно прикреплять только изображения."));
    if(file.size>8*1024*1024)return reject(new Error("Изображение должно быть меньше 8 МБ."));
    const reader=new FileReader(); reader.onload=()=>resolve(reader.result); reader.onerror=()=>reject(new Error("Не удалось прочитать файл.")); reader.readAsDataURL(file);
  });
}
async function saveCharacter(e) {
  e.preventDefault();
  const id=$("characterId").value;
  const data={id:id||uid(),name:$("characterName").value.trim(),handle:handleValue($("characterHandle").value),bio:$("characterBio").value.trim(),avatar:characterAvatar,banner:characterBanner,followers:Math.max(0,Number($("characterFollowers").value)||0),following:Math.max(0,Number($("characterFollowing").value)||0)};
  if(!data.name)return;
  if(id) state.characters=state.characters.map(c=>c.id===id?data:c); else state.characters.push(data);
  await saveState(); $("characterModal").classList.add("hidden"); render(); if(activeProfileId===data.id)renderProfile(); showToast(id?"Профиль обновлён":"Персонаж создан");
}
async function savePost(e) {
  e.preventDefault();
  const id=$("postId").value;
  const data={id:id||uid(),authorId:$("postAuthor").value,text:$("postText").value.trim(),date:new Date($("postDate").value||Date.now()).toISOString(),type:$("postType").value,likes:Math.max(0,Number($("postLikes").value)||0),reposts:Math.max(0,Number($("postReposts").value)||0),views:Math.max(0,Number($("postViews").value)||0),comments:Math.max(0,Number($("postComments").value)||0),image:postImage};
  if(!data.text){showToast("Добавьте текст публикации.");return;}
  if(id) state.posts=state.posts.map(p=>p.id===id?data:p); else state.posts.push(data);
  await saveState(); $("postModal").classList.add("hidden"); render(); showToast(id?"Публикация обновлена":"Опубликовано");
}
async function quickPublish() {
  if(!state.characters.length){showToast("Сначала создайте персонажа.");openCharacterModal();return;}
  const text=$("quickPostText").value.trim(); if(!text){showToast("Напишите текст публикации.");return;}
  state.posts.push({id:uid(),authorId:state.characters[0].id,text,date:new Date().toISOString(),type:"post",likes:0,reposts:0,views:0,comments:0,image:quickImage});
  $("quickPostText").value="";quickImage="";$("quickImageName").textContent="";
  await saveState();render();showToast("Публикация добавлена в ленту");
}
async function deletePost(id) {
  if(!confirm("Удалить эту публикацию?"))return;
  state.posts=state.posts.filter(p=>p.id!==id);await saveState();render();showToast("Публикация удалена");
}
async function deleteCharacter(id) {
  const c=personById(id); if(!c)return;
  if(!confirm(`Удалить персонажа «${c.name}»? Его публикации тоже будут удалены.`))return;
  state.characters=state.characters.filter(x=>x.id!==id);state.posts=state.posts.filter(p=>p.authorId!==id);
  await saveState();render();showToast("Персонаж удалён");
}
function downloadBlob(blob,name) { const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000); }
function loadImg(src) { return new Promise((resolve)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>resolve(null);img.src=src;}); }
async function exportPostImage(id) {
  const p=state.posts.find(x=>x.id===id);if(!p)return;const c=personById(p.authorId)||{name:"Unknown",handle:"user"};
  const width=900,pad=54;const canvas=document.createElement("canvas");const ctx=canvas.getContext("2d");
  const lines=wrapText(ctx,p.text,790,"24px Arial");const image=p.image?await loadImg(p.image):null;
  const textHeight=Math.max(1,lines.length)*38;const imgHeight=image?Math.min(470,image.height*(790/image.width)):0;
  const height=pad+68+30+textHeight+(image?25+imgHeight:0)+70+pad;canvas.width=width;canvas.height=height;
  ctx.fillStyle="#f4f1ec";ctx.fillRect(0,0,width,height);roundRect(ctx,24,24,width-48,height-48,22,"#fffdfa");
  const avatar= c.avatar?await loadImg(c.avatar):null;
  ctx.save();ctx.beginPath();ctx.arc(100,104,25,0,Math.PI*2);ctx.fillStyle="#e7e1d9";ctx.fill();ctx.clip();
  if(avatar)ctx.drawImage(avatar,75,79,50,50);else{ctx.fillStyle="#837c72";ctx.font="bold 18px Arial";ctx.textAlign="center";ctx.fillText(initials(c.name),100,111);}ctx.restore();
  ctx.textAlign="left";ctx.fillStyle="#282925";ctx.font="bold 22px Arial";ctx.fillText(c.name,140,99);ctx.fillStyle="#898980";ctx.font="17px Arial";ctx.fillText(handleValue(c.handle)+" · "+formatDate(p.date),140,127);
  ctx.fillStyle="#8d5d67";ctx.font="bold 12px Arial";ctx.fillText(p.type==="reply"?"ОТВЕТ":"ПУБЛИКАЦИЯ",pad+2,175);
  ctx.fillStyle="#282925";ctx.font="24px Arial";let y=220;for(const line of lines){ctx.fillText(line,pad,y);y+=38;}
  if(image){const w=790,h=imgHeight;roundRect(ctx,pad,y+12,w,h,14,"#eee");ctx.save();roundedClip(ctx,pad,y+12,w,h,14);ctx.drawImage(image,pad,y+12,w,h);ctx.restore();y+=h+32;}
  ctx.strokeStyle="#e9e5dd";ctx.beginPath();ctx.moveTo(pad,y+20);ctx.lineTo(width-pad,y+20);ctx.stroke();
  ctx.fillStyle="#898980";ctx.font="16px Arial";ctx.fillText(`♡  ${p.likes||0}     ↻  ${p.reposts||0}     ▢  ${p.comments||0}     ◉  ${p.views||0}`,pad,y+55);
  ctx.fillStyle="#b1ada4";ctx.font="11px Arial";ctx.fillText("SOCIAL STUDIO · PERSONAL ARCHIVE",pad,height-43);
  canvas.toBlob(blob=>{if(blob)downloadBlob(blob,`post-${id.slice(0,8)}.png`);else showToast("Не удалось создать изображение.");},"image/png");
}
function wrapText(ctx,text,maxWidth,font){ctx.font=font;const result=[];for(const paragraph of String(text).split("\n")){const words=paragraph.split(/\s+/);let line="";for(const word of words){const test=line?line+" "+word:word;if(ctx.measureText(test).width>maxWidth&&line){result.push(line);line=word;}else line=test;}result.push(line);}return result;}
function roundRect(ctx,x,y,w,h,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();}
function roundedClip(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.clip();}
async function exportProject() {
  await saveState();downloadBlob(new Blob([JSON.stringify({app:"Social Studio",version:1,exportedAt:new Date().toISOString(),...state},null,2)],{type:"application/json"}),"social-studio-backup.json");showToast("Резервная копия подготовлена");
}
async function importProject(file) {
  try {
    const data=JSON.parse(await file.text());
    if(!Array.isArray(data.characters)||!Array.isArray(data.posts))throw new Error("Неверный формат файла");
    if(!confirm("Импорт заменит текущих персонажей и публикации. Продолжить?"))return;
    state={characters:data.characters,posts:data.posts};await saveState();render();showToast("Проект импортирован");
  } catch(e){showToast("Не удалось импортировать файл: "+e.message);}
}

document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
document.querySelectorAll(".close-modal").forEach(b=>b.addEventListener("click",()=>b.closest(".modal-backdrop").classList.add("hidden")));
["characterModal","postModal"].forEach(id=>$(id).addEventListener("click",e=>{if(e.target.id===id)e.target.classList.add("hidden");}));
$("newPostTopBtn").onclick=()=>openPostModal();
$("addCharacterBtn").onclick=()=>openCharacterModal();
$("addCharacterRail").onclick=()=>openCharacterModal();
$("quickPostBtn").onclick=quickPublish;
$("characterForm").addEventListener("submit",saveCharacter);
$("postForm").addEventListener("submit",savePost);
$("characterName").addEventListener("input",updateAvatarPreview);
$("bannerInput").addEventListener("change",async e=>{try{characterBanner=await readImage(e.target.files[0]);updateBannerPreview();}catch(err){showToast(err.message);}});
$("profileEditBtn").onclick=()=>openCharacterModal(activeProfileId);
$("profileWriteBtn").onclick=()=>openPostModal(null,activeProfileId);
$("profileView").addEventListener("click",e=>{const b=e.target.closest("[data-profile-filter]");if(!b)return;activeProfileFilter=b.dataset.profileFilter;document.querySelectorAll("[data-profile-filter]").forEach(x=>x.classList.toggle("active",x===b));renderProfile();});
$("avatarInput").addEventListener("change",async e=>{try{characterAvatar=await readImage(e.target.files[0]);updateAvatarPreview();}catch(err){showToast(err.message);}});
$("postImage").addEventListener("change",async e=>{try{postImage=await readImage(e.target.files[0]);$("postImageLabel").textContent=e.target.files[0]?.name||"Прикрепить изображение";}catch(err){showToast(err.message);}});
$("quickPostImage").addEventListener("change",async e=>{try{quickImage=await readImage(e.target.files[0]);$("quickImageName").textContent=e.target.files[0]?.name||"";}catch(err){showToast(err.message);}});
$("authorFilter").addEventListener("change",renderFeed);
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.filter;document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===b));renderFeed();}));
function handlePostActions(e){
  const edit=e.target.closest("[data-edit-post]");if(edit)openPostModal(edit.dataset.editPost);
  const del=e.target.closest("[data-delete-post]");if(del)deletePost(del.dataset.deletePost);
  const exp=e.target.closest("[data-export-post]");if(exp)exportPostImage(exp.dataset.exportPost);
}
$("feedList").addEventListener("click",e=>{const profile=e.target.closest("[data-open-profile]");if(profile){openProfile(profile.dataset.openProfile);return;}handlePostActions(e);});
$("profileFeed").addEventListener("click",handlePostActions);
$("miniCharacters").addEventListener("click",e=>{const b=e.target.closest("[data-open-profile]");if(b)openProfile(b.dataset.openProfile);});
$("characterGrid").addEventListener("click",e=>{
  const profile=e.target.closest("[data-open-profile]");if(profile){openProfile(profile.dataset.openProfile);return;}
  const edit=e.target.closest("[data-edit-character]");if(edit)openCharacterModal(edit.dataset.editCharacter);
  const write=e.target.closest("[data-write-character]");if(write)openPostModal(null,write.dataset.writeCharacter);
  const del=e.target.closest("[data-delete-character]");if(del)deleteCharacter(del.dataset.deleteCharacter);
});
$("characterGrid").addEventListener("contextmenu",e=>{const card=e.target.closest(".character-card");if(!card)return;});
$("exportAllBtn").onclick=exportProject;
$("importBtn").onclick=()=>$("importFile").click();
$("importFile").addEventListener("change",e=>{if(e.target.files[0])importProject(e.target.files[0]);e.target.value="";});
$("mobileMenuBtn").onclick=()=>$("sidebar").classList.toggle("open");
$("sidebar").id="sidebar";
(async()=>{await loadState();render();setView("feed");})();
