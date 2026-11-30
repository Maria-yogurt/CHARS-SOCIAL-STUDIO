const DB_NAME = "social-studio-db";
const STORE = "workspace";
const KEY = "main";
const THEME_KEY = "social-studio-theme";
const SETTINGS_KEY = "social-studio-settings";

let state = { characters: [], posts: [], deleted: { characters: [], posts: [] } };
let settings = {
  authorName: "",
  ghOwner: "Maria-yogurt",
  ghRepo: "CHARS-SOCIAL-STUDIO",
  ghBranch: "main",
  ghToken: "",
  autoSync: false,
  dirty: false
};

let currentView = "feed";
let activeFilter = "all";
let activeCharFilter = "all";
let activeProfileId = null;
let activeProfileFilter = "all";

let quickImage = "";
let characterAvatar = "";
let characterBanner = "";
let postImage = "";

let exportPostId = null;
let exportStyle = "twitter-light";
let exportPreviewUrl = "";
let exportBlob = null;

let toastTimer = null;
let autoSyncTimer = null;
let isSyncing = false;
const localImageCache = new Map();

const $ = (id) => document.getElementById(id);
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : "id-" + Date.now() + "-" + Math.random().toString(16).slice(2));
const escapeHtml = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const initials = (name = "") => name.trim().split(/\s+/).slice(0, 2).map((x) => x[0] || "").join("").toUpperCase() || "?";
const handleValue = (v) => {
  const s = (v || "").trim().replace(/^@+/, "").replace(/\s+/g, "_");
  return s ? "@" + s : "@user";
};

/* ---------- Theme ---------- */
function getTheme() {
  return localStorage.getItem(THEME_KEY) === "dim" ? "dim" : "light";
}
function applyTheme(theme) {
  const t = theme === "dim" ? "dim" : "light";
  document.documentElement.setAttribute("data-theme", t);
  localStorage.setItem(THEME_KEY, t);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", t === "dim" ? "#15202b" : "#ffffff");
  $("themeLightBtn").classList.toggle("active", t === "light");
  $("themeDimBtn").classList.toggle("active", t === "dim");
  $("mobileThemeBtn").textContent = t === "dim" ? "☀" : "☾";
}

/* ---------- Settings & Ownership ---------- */
function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null");
    if (saved && typeof saved === "object") settings = { ...settings, ...saved };
  } catch (_) {}
  if (location.hostname.endsWith(".github.io")) {
    const hostOwner = location.hostname.split(".")[0];
    const pathRepo = location.pathname.split("/").filter(Boolean)[0];
    if (!localStorage.getItem(SETTINGS_KEY)) {
      if (hostOwner) settings.ghOwner = hostOwner;
      if (pathRepo) settings.ghRepo = pathRepo;
    }
  }
}
function saveSettings() {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  updateSyncUI();
}
function currentAuthor() {
  return (settings.authorName || "").trim();
}
function canEditCharacter(c) {
  if (!c) return false;
  if (c.shared) return true;
  const me = currentAuthor();
  if (!c.owner || !me) return true;
  return c.owner.toLowerCase() === me.toLowerCase();
}
function myCharacters() {
  return state.characters.filter(canEditCharacter);
}

/* ---------- Images & Fallbacks ---------- */
function rawGithubUrl(path) {
  return `https://raw.githubusercontent.com/${settings.ghOwner}/${settings.ghRepo}/${settings.ghBranch}/${path}`;
}
function displayImgSrc(src) {
  if (!src) return "";
  if (localImageCache.has(src)) return localImageCache.get(src);
  return src;
}
window.__imgFallback = function (el, originalPath) {
  if (!el || el.dataset.fallbackDone) return;
  el.dataset.fallbackDone = "1";
  if (originalPath && originalPath.startsWith("data/")) {
    el.src = rawGithubUrl(originalPath) + "?t=" + Date.now();
  }
};
function avatarHtml(person, extra = "") {
  if (!person || !person.avatar) {
    return `<div class="avatar avatar-placeholder ${extra}">${escapeHtml(initials(person?.name || ""))}</div>`;
  }
  const src = displayImgSrc(person.avatar);
  return `<img class="avatar ${extra}" src="${escapeHtml(src)}" alt="" onerror="window.__imgFallback(this, '${escapeHtml(person.avatar)}')">`;
}
function resizeImageFile(file, maxW, maxH, quality = 0.86) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve("");
    if (!file.type.startsWith("image/")) return reject(new Error("Можно прикреплять только изображения."));
    if (file.size > 15 * 1024 * 1024) return reject(new Error("Файл слишком большой (максимум 15 МБ)."));
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxW / img.width, maxH / img.height);
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        const mime = file.type === "image/png" ? "image/png" : "image/jpeg";
        const out = canvas.toDataURL(mime, quality);
        resolve(out.length < reader.result.length || scale < 1 ? out : reader.result);
      };
      img.onerror = () => resolve(reader.result);
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error("Не удалось прочитать файл."));
    reader.readAsDataURL(file);
  });
}

/* ---------- IndexedDB Storage ---------- */
function openDb() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) return resolve(null);
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
function normalizeState(raw) {
  const s = raw && typeof raw === "object" ? raw : {};
  return {
    characters: Array.isArray(s.characters) ? s.characters : [],
    posts: Array.isArray(s.posts) ? s.posts : [],
    deleted: {
      characters: Array.isArray(s.deleted?.characters) ? s.deleted.characters : [],
      posts: Array.isArray(s.deleted?.posts) ? s.deleted.posts : []
    }
  };
}
async function persistLocal() {
  try {
    const db = await openDb();
    if (db) {
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, "readwrite");
        tx.objectStore(STORE).put(state, KEY);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } else {
      localStorage.setItem("social-studio-state", JSON.stringify(state));
    }
  } catch (e) {
    try {
      localStorage.setItem("social-studio-state", JSON.stringify(state));
    } catch (_) {
      showToast("Не удалось сохранить локально: возможно, закончилось место.");
    }
  }
}
async function markChanged() {
  settings.dirty = true;
  saveSettings();
  await persistLocal();
  scheduleAutoSync();
}
async function loadLocalState() {
  try {
    const db = await openDb();
    if (db) {
      const value = await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, "readonly");
        const req = tx.objectStore(STORE).get(KEY);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
      if (value) state = normalizeState(value);
      else {
        const old = localStorage.getItem("social-studio-state");
        if (old) state = normalizeState(JSON.parse(old));
      }
    } else {
      const old = localStorage.getItem("social-studio-state");
      if (old) state = normalizeState(JSON.parse(old));
    }
  } catch (e) {
    console.warn("Local load fallback", e);
  }
  state = normalizeState(state);
}

/* ---------- Merge & GitHub Sync ---------- */
function mergeStates(remoteRaw, localRaw) {
  const remote = normalizeState(remoteRaw);
  const local = normalizeState(localRaw);

  const delChars = new Map();
  for (const d of [...remote.deleted.characters, ...local.deleted.characters]) {
    if (!d?.id) continue;
    const prev = delChars.get(d.id);
    if (!prev || new Date(d.deletedAt || 0) > new Date(prev.deletedAt || 0)) delChars.set(d.id, d);
  }
  const delPosts = new Map();
  for (const d of [...remote.deleted.posts, ...local.deleted.posts]) {
    if (!d?.id) continue;
    const prev = delPosts.get(d.id);
    if (!prev || new Date(d.deletedAt || 0) > new Date(prev.deletedAt || 0)) delPosts.set(d.id, d);
  }

  const mergeList = (remArr, locArr, delMap) => {
    const map = new Map();
    for (const item of [...remArr, ...locArr]) {
      if (!item?.id) continue;
      const del = delMap.get(item.id);
      const itemTime = new Date(item.updatedAt || item.date || 0).getTime();
      if (del && new Date(del.deletedAt || 0).getTime() >= itemTime) continue;
      const prev = map.get(item.id);
      if (!prev) {
        map.set(item.id, item);
      } else {
        const prevTime = new Date(prev.updatedAt || prev.date || 0).getTime();
        if (itemTime >= prevTime) map.set(item.id, item);
      }
    }
    return [...map.values()];
  };

  return {
    characters: mergeList(remote.characters, local.characters, delChars),
    posts: mergeList(remote.posts, local.posts, delPosts),
    deleted: {
      characters: [...delChars.values()].slice(-200),
      posts: [...delPosts.values()].slice(-400)
    }
  };
}

async function ghApi(path, opts = {}) {
  const headers = {
    Accept: "application/vnd.github+json",
    ...(opts.headers || {})
  };
  if (settings.ghToken) headers.Authorization = `Bearer ${settings.ghToken}`;
  const res = await fetch(`https://api.github.com/repos/${settings.ghOwner}/${settings.ghRepo}${path}`, {
    ...opts,
    cache: "no-store",
    headers
  });
  return res;
}

async function fetchRemoteStudioJson() {
  if (settings.ghToken) {
    const res = await ghApi(`/contents/data/studio.json?ref=${encodeURIComponent(settings.ghBranch)}`);
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`GitHub ответил ${res.status}`);
    const meta = await res.json();
    const bytes = Uint8Array.from(atob(meta.content.replace(/\s/g, "")), (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  }
  const res = await fetch(`./data/studio.json?t=${Date.now()}`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) return null;
  return await res.json();
}

async function pullFromGitHub({ silent = false } = {}) {
  try {
    const remote = await fetchRemoteStudioJson();
    if (!remote) {
      if (!silent) showToast("В репозитории пока нет data/studio.json — сохраните его первым коммитом.");
      return false;
    }
    if (!settings.dirty && !state.characters.length && !state.posts.length) {
      state = normalizeState(remote);
    } else {
      state = mergeStates(remote, state);
    }
    await persistLocal();
    render();
    if (!silent) showToast("Данные обновлены из GitHub");
    return true;
  } catch (e) {
    if (!silent) showToast("Не удалось загрузить из GitHub: " + e.message);
    return false;
  }
}

async function pushToGitHub({ silent = false } = {}) {
  if (!settings.ghToken) {
    if (!silent) {
      showToast("Добавьте GitHub-токен в «Доступ / GitHub» для записи в репозиторий.");
      openSyncModal();
    }
    return false;
  }
  if (isSyncing) return false;
  isSyncing = true;
  updateSyncUI("saving");

  try {
    // 1. Сначала пробуем забрать свежий studio.json и слить с нашими изменениями
    let remote = null;
    try { remote = await fetchRemoteStudioJson(); } catch (_) {}
    const merged = remote ? mergeStates(remote, state) : normalizeState(state);

    // 2. Получаем последний коммит ветки
    const refRes = await ghApi(`/git/ref/heads/${encodeURIComponent(settings.ghBranch)}`);
    if (!refRes.ok) throw new Error(`Не найдена ветка ${settings.ghBranch} (${refRes.status})`);
    const refData = await refRes.json();
    const latestCommitSha = refData.object.sha;

    const commitRes = await ghApi(`/git/commits/${latestCommitSha}`);
    if (!commitRes.ok) throw new Error("Не удалось прочитать последний коммит");
    const commitData = await commitRes.json();
    const baseTreeSha = commitData.tree.sha;

    // 3. Выгружаем новые base64 картинки в data/images/
    const treeEntries = [];
    const uploadDataUrl = async (dataUrl, prefix, itemId) => {
      if (!dataUrl || !dataUrl.startsWith("data:image/")) return dataUrl;
      const match = dataUrl.match(/^data:image\/([a-zA-Z0-9+]+);base64,(.+)$/);
      if (!match) return dataUrl;
      const ext = match[1] === "png" ? "png" : "jpg";
      const filePath = `data/images/${prefix}-${itemId.slice(0, 10)}-${Date.now().toString(36)}.${ext}`;
      const blobRes = await ghApi("/git/blobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: match[2], encoding: "base64" })
      });
      if (!blobRes.ok) throw new Error("Ошибка загрузки изображения в GitHub");
      const blob = await blobRes.json();
      treeEntries.push({ path: filePath, mode: "100644", type: "blob", sha: blob.sha });
      localImageCache.set(filePath, dataUrl);
      return filePath;
    };

    for (const c of merged.characters) {
      if (c.avatar?.startsWith("data:image/")) c.avatar = await uploadDataUrl(c.avatar, "av", c.id);
      if (c.banner?.startsWith("data:image/")) c.banner = await uploadDataUrl(c.banner, "bn", c.id);
    }
    for (const p of merged.posts) {
      if (p.image?.startsWith("data:image/")) p.image = await uploadDataUrl(p.image, "pt", p.id);
    }

    // 4. Кладём studio.json
    const jsonPayload = JSON.stringify({ app: "Social Studio", version: 2, updatedAt: new Date().toISOString(), ...merged }, null, 2);
    const jsonBlobRes = await ghApi("/git/blobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: jsonPayload, encoding: "utf-8" })
    });
    if (!jsonBlobRes.ok) throw new Error("Ошибка записи studio.json (проверьте права токена)");
    const jsonBlob = await jsonBlobRes.json();
    treeEntries.push({ path: "data/studio.json", mode: "100644", type: "blob", sha: jsonBlob.sha });

    // 5. Создаём tree + commit + двигаем ветку
    const treeRes = await ghApi("/git/trees", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ base_tree: baseTreeSha, tree: treeEntries })
    });
    if (!treeRes.ok) throw new Error("Не удалось собрать дерево файлов GitHub");
    const treeData = await treeRes.json();

    const who = currentAuthor() ? ` (${currentAuthor()})` : "";
    const newCommitRes = await ghApi("/git/commits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: `Update studio data${who}`,
        tree: treeData.sha,
        parents: [latestCommitSha]
      })
    });
    if (!newCommitRes.ok) throw new Error("Не удалось создать коммит");
    const newCommit = await newCommitRes.json();

    const patchRes = await ghApi(`/git/refs/heads/${encodeURIComponent(settings.ghBranch)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sha: newCommit.sha })
    });
    if (!patchRes.ok) throw new Error("Не удалось обновить ветку GitHub");

    state = merged;
    settings.dirty = false;
    saveSettings();
    await persistLocal();
    render();
    showToast("Сохранено в репозиторий GitHub!");
    return true;
  } catch (e) {
    console.error(e);
    updateSyncUI("error");
    showToast("Ошибка GitHub: " + e.message);
    return false;
  } finally {
    isSyncing = false;
    updateSyncUI();
  }
}

function scheduleAutoSync() {
  clearTimeout(autoSyncTimer);
  if (settings.autoSync && settings.ghToken) {
    autoSyncTimer = setTimeout(() => {
      if (settings.dirty) pushToGitHub({ silent: true });
    }, 8000);
  }
}

function updateSyncUI(mode = "") {
  const dot = $("syncStatusDot");
  const text = $("syncStatusText");
  const btn = $("syncNowBtn");
  const pill = $("currentOwnerBadge");

  pill.textContent = currentAuthor() ? `Автор: ${currentAuthor()}` : "Автор: не задан (все свои)";
  dot.classList.remove("dirty", "error");

  if (mode === "saving") {
    dot.classList.add("dirty");
    text.textContent = "Отправка в GitHub...";
    btn.classList.remove("hidden");
    btn.disabled = true;
    return;
  }
  btn.disabled = false;

  if (mode === "error") {
    dot.classList.add("error");
    text.textContent = "Ошибка сохранения";
    btn.classList.toggle("hidden", !settings.ghToken);
    return;
  }

  if (settings.ghToken) {
    btn.classList.remove("hidden");
    if (settings.dirty) {
      dot.classList.add("dirty");
      text.textContent = "Есть несохранённые правки";
    } else {
      text.textContent = "Синхронизировано с GitHub";
    }
  } else {
    btn.classList.add("hidden");
    text.textContent = settings.dirty ? "Сохранено локально" : "Только чтение / локально";
  }
}

/* ---------- UI Rendering ---------- */
function showToast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3000);
}
function formatDate(value) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(d).replace(" г.", "");
}
function personById(id) {
  return state.characters.find((c) => c.id === id);
}
function setView(view) {
  currentView = view;
  $("feedView").classList.toggle("hidden", view !== "feed");
  $("charactersView").classList.toggle("hidden", view !== "characters");
  $("profileView").classList.toggle("hidden", view !== "profile");
  document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
  $("pageTitle").textContent = view === "feed" ? "Лента" : view === "characters" ? "Персонажи" : (personById(activeProfileId)?.name || "Профиль");
  $("pageEyebrow").textContent = view === "feed" ? "YOUR PRIVATE TIMELINE" : view === "characters" ? "CHARACTER DIRECTORY" : "CHARACTER PROFILE";
  $("pageDescription").textContent =
    view === "feed"
      ? "Публикации, маленькие события и разговоры ваших персонажей."
      : view === "characters"
      ? "Управляйте профилями авторов вашей личной ленты."
      : "Публикации и ответы этого персонажа.";
  $("newPostTopBtn").classList.toggle("hidden", view === "characters");
  $("sidebar").classList.remove("open");
  if (view === "profile") renderProfile();
  if (view === "characters") renderCharacters();
}

function render() {
  renderFeed();
  renderMiniCharacters();
  renderCharacterOptions();
  renderCharacters();
  updateQuickComposerAvatar();
  if (currentView === "profile") renderProfile();
}

function updateQuickComposerAvatar() {
  const selectedId = $("quickAuthorSelect")?.value;
  const p = personById(selectedId) || myCharacters()[0] || state.characters[0];
  const currentAvatar = $("composerAvatar");
  if (!currentAvatar) return;
  if (!p) {
    currentAvatar.outerHTML = `<div class="avatar avatar-placeholder" id="composerAvatar">?</div>`;
    return;
  }
  currentAvatar.outerHTML = p.avatar
    ? `<img id="composerAvatar" class="avatar" src="${escapeHtml(displayImgSrc(p.avatar))}" alt="" onerror="window.__imgFallback(this,'${escapeHtml(p.avatar)}')">`
    : `<div id="composerAvatar" class="avatar avatar-placeholder">${escapeHtml(initials(p.name))}</div>`;
}

function renderMiniCharacters() {
  const list = state.characters.slice(0, 6);
  $("miniCharacters").innerHTML =
    list
      .map(
        (c) => `<button class="mini-character" data-open-profile="${c.id}">${avatarHtml(c)}<div style="min-width:0"><strong>${escapeHtml(c.name)}</strong><span>${escapeHtml(handleValue(c.handle))}${c.owner ? " · " + escapeHtml(c.owner) : ""}</span></div></button>`
      )
      .join("") || `<div style="font-size:11px;color:var(--muted)">Пока никого нет</div>`;
}

function renderCharacterOptions() {
  const select = $("authorFilter");
  const postAuthor = $("postAuthor");
  const quickAuthor = $("quickAuthorSelect");
  const oldFilter = select.value || "all";
  const oldQuick = quickAuthor.value;

  select.innerHTML = `<option value="all">Все персонажи</option>` + state.characters.map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join("");
  if ([...select.options].some((o) => o.value === oldFilter)) select.value = oldFilter;

  const editable = myCharacters();
  const optionsHtml = (arr) => arr.map((c) => `<option value="${c.id}">${escapeHtml(c.name)} · ${escapeHtml(handleValue(c.handle))}</option>`).join("");

  postAuthor.innerHTML = editable.length ? optionsHtml(editable) : optionsHtml(state.characters);
  quickAuthor.innerHTML = editable.length
    ? optionsHtml(editable)
    : `<option value="">Нет доступных персонажей</option>`;
  if (editable.some((c) => c.id === oldQuick)) quickAuthor.value = oldQuick;
}

function renderPostCard(p) {
  const c = personById(p.authorId) || { id: "", name: "Неизвестный автор", handle: "user" };
  const editable = canEditCharacter(c);
  const imgSrc = p.image ? displayImgSrc(p.image) : "";
  return `<article class="post-card" data-post="${p.id}">
    <div class="post-head">
      <button class="post-avatar-link" data-open-profile="${c.id}">${avatarHtml(c)}</button>
      <div class="post-author">
        <button class="author-link" data-open-profile="${c.id}"><strong>${escapeHtml(c.name)}</strong></button>
        <span>${escapeHtml(handleValue(c.handle))}</span>
      </div>
      <time class="post-time">${escapeHtml(formatDate(p.date))}</time>
      ${editable ? `<button class="more-button" data-edit-post="${p.id}" aria-label="Редактировать">···</button>` : ""}
    </div>
    <div class="post-text">${p.type === "reply" ? '<span class="post-type">ОТВЕТ</span><br>' : ""}${escapeHtml(p.text).replace(/\n/g, "<br>")}</div>
    ${p.image ? `<img class="post-image" src="${escapeHtml(imgSrc)}" alt="Изображение к публикации" onerror="window.__imgFallback(this,'${escapeHtml(p.image)}')">` : ""}
    <div class="post-stats">
      <span>♡ <b>${Number(p.likes) || 0}</b></span>
      <span>↻ <b>${Number(p.reposts) || 0}</b></span>
      <span>▢ <b>${Number(p.comments) || 0}</b></span>
      <span>◉ <b>${Number(p.views) || 0}</b></span>
      <div class="post-actions">
        <button data-export-post="${p.id}">Скачать PNG</button>
        ${editable ? `<button class="danger-action" data-delete-post="${p.id}">Удалить</button>` : ""}
      </div>
    </div>
  </article>`;
}

function renderFeed() {
  const author = $("authorFilter").value || "all";
  let posts = [...state.posts].filter((p) => author === "all" || p.authorId === author);
  if (activeFilter === "posts") posts = posts.filter((p) => p.type !== "reply");
  if (activeFilter === "replies") posts = posts.filter((p) => p.type === "reply");
  posts.sort((a, b) => new Date(b.date) - new Date(a.date));

  if (!posts.length) {
    $("feedList").innerHTML = `<div class="empty-state"><div class="empty-icon">✳</div><strong>${state.posts.length ? "Здесь пока пусто" : "Ваша лента начинается здесь"}</strong><p>${
      state.characters.length ? "Создайте первую публикацию — она появится в этой ленте." : "Сначала добавьте персонажа, от имени которого можно будет публиковать записи."
    }</p>${state.characters.length ? "" : '<button class="primary-button small" id="emptyAddCharacter">＋ Создать персонажа</button>'}</div>`;
    const b = $("emptyAddCharacter");
    if (b) b.onclick = () => openCharacterModal();
    return;
  }
  $("feedList").innerHTML = posts.map(renderPostCard).join("");
}

function renderCharacters() {
  let list = [...state.characters];
  const me = currentAuthor().toLowerCase();
  if (activeCharFilter === "mine") {
    list = list.filter((c) => !c.owner || !me || c.owner.toLowerCase() === me);
  } else if (activeCharFilter === "others") {
    list = list.filter((c) => c.owner && me && c.owner.toLowerCase() !== me);
  }

  $("characterGrid").innerHTML =
    list
      .map((c) => {
        const count = state.posts.filter((p) => p.authorId === c.id).length;
        const editable = canEditCharacter(c);
        const ownerLabel = c.shared
          ? "Общий персонаж"
          : c.owner
          ? `Автор: ${c.owner}`
          : "Без автора";
        const isMine = !c.owner || (me && c.owner.toLowerCase() === me);
        return `<article class="character-card">
          <div class="character-card-top">
            <button class="post-avatar-link" data-open-profile="${c.id}">${avatarHtml(c)}</button>
            <div style="min-width:0">
              <h3><button class="author-link" data-open-profile="${c.id}">${escapeHtml(c.name)}</button></h3>
              <span class="handle">${escapeHtml(handleValue(c.handle))}</span>
              <span class="owner-badge ${isMine ? "mine" : ""}">${escapeHtml(ownerLabel)}</span>
            </div>
          </div>
          <p class="bio">${escapeHtml(c.bio || "Описание пока не добавлено.")}</p>
          <div class="character-meta">${count} записей · ${Number(c.followers) || 0} читателей</div>
          <div class="character-card-actions">
            <button class="outline-button" data-open-profile="${c.id}">Аккаунт</button>
            ${editable ? `<button class="outline-button" data-edit-character="${c.id}">Изменить</button>` : ""}
            ${editable ? `<button class="outline-button" data-write-character="${c.id}">Написать</button>` : ""}
          </div>
        </article>`;
      })
      .join("") ||
    `<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">♙</div><strong>Пока нет персонажей</strong><p>Создайте профиль — и он появится в вашей коллекции.</p><button class="primary-button small" id="firstCharacterBtn">＋ Создать персонажа</button></div>`;
  const b = $("firstCharacterBtn");
  if (b) b.onclick = () => openCharacterModal();
}

function openProfile(id) {
  if (!personById(id)) return;
  activeProfileId = id;
  activeProfileFilter = "all";
  setView("profile");
  document.querySelectorAll("[data-profile-filter]").forEach((b) => b.classList.toggle("active", b.dataset.profileFilter === activeProfileFilter));
}

function renderProfile() {
  const c = personById(activeProfileId);
  if (!c) {
    setView("characters");
    return;
  }
  const editable = canEditCharacter(c);
  $("profileEditBtn").classList.toggle("hidden", !editable);
  $("profileWriteBtn").classList.toggle("hidden", !editable);

  const badge = $("profileOwnerBadge");
  if (c.shared || c.owner) {
    badge.textContent = c.shared ? "Общий персонаж" : `Автор: ${c.owner}`;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }

  $("profileBanner").style.backgroundImage = c.banner ? `url("${displayImgSrc(c.banner)}")` : "";
  $("profileAvatar").innerHTML = avatarHtml(c, "profile-avatar");
  $("profileName").textContent = c.name;
  $("profileHandle").textContent = handleValue(c.handle);
  $("profileBio").textContent = c.bio || "";
  const posts = state.posts.filter((p) => p.authorId === c.id);
  $("profilePostsCount").textContent = posts.length;
  $("profileFollowers").textContent = Number(c.followers) || 0;
  $("profileFollowing").textContent = Number(c.following) || 0;

  let shown = posts;
  if (activeProfileFilter === "posts") shown = posts.filter((p) => p.type !== "reply");
  if (activeProfileFilter === "replies") shown = posts.filter((p) => p.type === "reply");
  shown.sort((a, b) => new Date(b.date) - new Date(a.date));

  $("profileFeed").innerHTML = shown.length
    ? shown.map(renderPostCard).join("")
    : `<div class="empty-state" style="margin:16px"><strong>Пока нет записей</strong><p>Публикации и ответы ${escapeHtml(c.name)} появятся здесь.</p></div>`;
}

/* ---------- Modals: Character & Post ---------- */
function openCharacterModal(id = null) {
  const c = id ? personById(id) : null;
  if (c && !canEditCharacter(c)) {
    showToast(`Этот персонаж принадлежит автору ${c.owner}.`);
    return;
  }
  $("characterForm").reset();
  $("characterId").value = c?.id || "";
  $("characterName").value = c?.name || "";
  $("characterHandle").value = c?.handle || "";
  $("characterBio").value = c?.bio || "";
  $("characterFollowers").value = c?.followers ?? 0;
  $("characterFollowing").value = c?.following ?? 0;
  $("characterShared").checked = !!c?.shared;

  characterAvatar = c?.avatar || "";
  characterBanner = c?.banner || "";
  updateAvatarPreview();
  updateBannerPreview();

  $("deleteCharacterModalBtn").classList.toggle("hidden", !c);
  $("characterModalTitle").textContent = c ? "Редактировать персонажа" : "Новый персонаж";
  $("characterModal").classList.remove("hidden");
  $("characterName").focus();
}

function updateAvatarPreview() {
  $("clearAvatarBtn").classList.toggle("hidden", !characterAvatar);
  $("avatarPreview").outerHTML = characterAvatar
    ? `<img id="avatarPreview" class="avatar avatar-large" src="${escapeHtml(displayImgSrc(characterAvatar))}" alt="">`
    : `<div id="avatarPreview" class="avatar avatar-large avatar-placeholder">${escapeHtml(initials($("characterName").value))}</div>`;
}

function updateBannerPreview() {
  $("clearBannerBtn").classList.toggle("hidden", !characterBanner);
  $("bannerPreview").style.backgroundImage = characterBanner ? `url("${displayImgSrc(characterBanner)}")` : "none";
}

function openPostModal(id = null, authorId = null) {
  const editable = myCharacters();
  if (!editable.length) {
    showToast("Сначала создайте своего персонажа.");
    openCharacterModal();
    return;
  }
  const p = id ? state.posts.find((x) => x.id === id) : null;
  if (p && !canEditCharacter(personById(p.authorId))) {
    showToast("Редактировать можно только публикации своих или общих персонажей.");
    return;
  }
  $("postForm").reset();
  $("postId").value = p?.id || "";
  renderCharacterOptions();
  $("postAuthor").value = p?.authorId || authorId || editable[0].id;
  $("postText").value = p?.text || "";
  $("postDate").value = p ? toLocalInput(p.date) : toLocalInput(new Date());
  $("postType").value = p?.type || "post";
  $("postLikes").value = p?.likes ?? 0;
  $("postReposts").value = p?.reposts ?? 0;
  $("postViews").value = p?.views ?? 0;
  $("postComments").value = p?.comments ?? 0;
  postImage = p?.image || "";
  updatePostImageUI();
  $("postModalTitle").textContent = p ? "Редактировать публикацию" : "Новая публикация";
  $("postModal").classList.remove("hidden");
  $("postText").focus();
}

function updatePostImageUI() {
  $("postImageLabel").textContent = postImage ? "Изображение прикреплено — выбрать другое" : "Прикрепить изображение";
  $("clearPostImageBtn").classList.toggle("hidden", !postImage);
}

function toLocalInput(value) {
  const d = new Date(value);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

async function saveCharacter(e) {
  e.preventDefault();
  const id = $("characterId").value;
  const existing = id ? personById(id) : null;
  const data = {
    id: id || uid(),
    name: $("characterName").value.trim(),
    handle: handleValue($("characterHandle").value),
    bio: $("characterBio").value.trim(),
    avatar: characterAvatar,
    banner: characterBanner,
    followers: Math.max(0, Number($("characterFollowers").value) || 0),
    following: Math.max(0, Number($("characterFollowing").value) || 0),
    shared: $("characterShared").checked,
    owner: existing?.owner || currentAuthor(),
    updatedAt: new Date().toISOString()
  };
  if (!data.name) return;
  if (id) state.characters = state.characters.map((c) => (c.id === id ? data : c));
  else state.characters.push(data);
  await markChanged();
  $("characterModal").classList.add("hidden");
  render();
  if (activeProfileId === data.id) renderProfile();
  showToast(id ? "Профиль обновлён" : "Персонаж создан");
}

async function savePost(e) {
  e.preventDefault();
  const id = $("postId").value;
  const data = {
    id: id || uid(),
    authorId: $("postAuthor").value,
    text: $("postText").value.trim(),
    date: new Date($("postDate").value || Date.now()).toISOString(),
    type: $("postType").value,
    likes: Math.max(0, Number($("postLikes").value) || 0),
    reposts: Math.max(0, Number($("postReposts").value) || 0),
    views: Math.max(0, Number($("postViews").value) || 0),
    comments: Math.max(0, Number($("postComments").value) || 0),
    image: postImage,
    updatedAt: new Date().toISOString()
  };
  if (!data.text) {
    showToast("Добавьте текст публикации.");
    return;
  }
  if (id) state.posts = state.posts.map((p) => (p.id === id ? data : p));
  else state.posts.push(data);
  await markChanged();
  $("postModal").classList.add("hidden");
  render();
  showToast(id ? "Публикация обновлена" : "Опубликовано");
}

async function quickPublish() {
  const editable = myCharacters();
  if (!editable.length) {
    showToast("Сначала создайте персонажа.");
    openCharacterModal();
    return;
  }
  const authorId = $("quickAuthorSelect").value || editable[0].id;
  const text = $("quickPostText").value.trim();
  if (!text) {
    showToast("Напишите текст публикации.");
    return;
  }
  const now = new Date().toISOString();
  state.posts.push({
    id: uid(),
    authorId,
    text,
    date: now,
    updatedAt: now,
    type: "post",
    likes: 0,
    reposts: 0,
    views: 0,
    comments: 0,
    image: quickImage
  });
  $("quickPostText").value = "";
  quickImage = "";
  $("quickImageName").textContent = "";
  $("quickClearImage").classList.add("hidden");
  await markChanged();
  render();
  showToast("Публикация добавлена в ленту");
}

async function deletePost(id) {
  const p = state.posts.find((x) => x.id === id);
  if (!p || !canEditCharacter(personById(p.authorId))) return;
  if (!confirm("Удалить эту публикацию?")) return;
  state.posts = state.posts.filter((x) => x.id !== id);
  state.deleted.posts.push({ id, deletedAt: new Date().toISOString() });
  await markChanged();
  render();
  showToast("Публикация удалена");
}

async function deleteCharacter(id) {
  const c = personById(id);
  if (!c || !canEditCharacter(c)) return;
  if (!confirm(`Удалить персонажа «${c.name}»? Его публикации тоже будут удалены.`)) return;
  const now = new Date().toISOString();
  const removedPostIds = state.posts.filter((p) => p.authorId === id).map((p) => p.id);
  state.characters = state.characters.filter((x) => x.id !== id);
  state.posts = state.posts.filter((p) => p.authorId !== id);
  state.deleted.characters.push({ id, deletedAt: now });
  removedPostIds.forEach((pid) => state.deleted.posts.push({ id: pid, deletedAt: now }));
  await markChanged();
  $("characterModal").classList.add("hidden");
  if (activeProfileId === id) setView("characters");
  render();
  showToast("Персонаж удалён");
}

/* ---------- PNG Export Modal + Multi-style Canvas ---------- */
function downloadBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function loadImgForCanvas(src) {
  return new Promise((resolve) => {
    if (!src) return resolve(null);
    const actual = displayImgSrc(src);
    const attempt = (url, allowFallback) => {
      const img = new Image();
      if (!url.startsWith("data:")) img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => {
        if (allowFallback && src.startsWith("data/")) {
          attempt(rawGithubUrl(src) + "?t=" + Date.now(), false);
        } else {
          resolve(null);
        }
      };
      img.src = url;
    };
    attempt(actual, true);
  });
}

const EXPORT_PALETTES = {
  "twitter-light": {
    outerBg: "#f7f9fa",
    cardBg: "#ffffff",
    cardBorder: "#eff3f4",
    ink: "#0f1419",
    muted: "#536471",
    accent: "#1d9bf0",
    pillBg: "#e8f5fd",
    line: "#eff3f4",
    avatarBg: "#e8f5fd",
    avatarInk: "#1d9bf0",
    font: "Arial, sans-serif",
    radius: 16
  },
  "twitter-dim": {
    outerBg: "#10171e",
    cardBg: "#15202b",
    cardBorder: "#38444d",
    ink: "#f7f9f9",
    muted: "#8b98a5",
    accent: "#1d9bf0",
    pillBg: "rgba(29, 155, 240, 0.16)",
    line: "#38444d",
    avatarBg: "#1e2732",
    avatarInk: "#1d9bf0",
    font: "Arial, sans-serif",
    radius: 16
  },
  "studio-beige": {
    outerBg: "#f4f1ec",
    cardBg: "#fffdfa",
    cardBorder: "#e9e5dd",
    ink: "#282925",
    muted: "#898980",
    accent: "#8d5d67",
    pillBg: "#f1e7e8",
    line: "#e9e5dd",
    avatarBg: "#e7e1d9",
    avatarInk: "#837c72",
    font: "Arial, sans-serif",
    radius: 22
  }
};

function drawRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  if (ctx.roundRect) {
    ctx.roundRect(x, y, w, h, r);
  } else {
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
}

function wrapText(ctx, text, maxWidth, font) {
  ctx.font = font;
  const result = [];
  for (const paragraph of String(text).split("\n")) {
    if (!paragraph) {
      result.push("");
      continue;
    }
    const words = paragraph.split(/\s+/);
    let line = "";
    for (const word of words) {
      if (ctx.measureText(word).width > maxWidth) {
        if (line) {
          result.push(line);
          line = "";
        }
        let chunk = "";
        for (const ch of word) {
          if (ctx.measureText(chunk + ch).width > maxWidth && chunk) {
            result.push(chunk);
            chunk = ch;
          } else {
            chunk += ch;
          }
        }
        line = chunk;
      } else {
        const test = line ? line + " " + word : word;
        if (ctx.measureText(test).width > maxWidth && line) {
          result.push(line);
          line = word;
        } else {
          line = test;
        }
      }
    }
    result.push(line);
  }
  return result;
}

async function renderPostToBlob(id, styleKey) {
  const p = state.posts.find((x) => x.id === id);
  if (!p) return null;
  const c = personById(p.authorId) || { name: "Unknown", handle: "user" };
  const pal = EXPORT_PALETTES[styleKey] || EXPORT_PALETTES["twitter-light"];

  const width = 900;
  const outerPad = 28;
  const innerPad = 56;
  const contentW = width - innerPad * 2;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  const textFont = `25px ${pal.font}`;
  const lines = wrapText(ctx, p.text, contentW, textFont);
  const image = p.image ? await loadImgForCanvas(p.image) : null;
  const avatar = c.avatar ? await loadImgForCanvas(c.avatar) : null;

  const isReply = p.type === "reply";
  const lineH = 38;
  const textHeight = Math.max(1, lines.length) * lineH;
  const imgHeight = image ? Math.min(480, Math.round(image.height * (contentW / image.width))) : 0;

  const headerH = 74;
  const replyBadgeH = isReply ? 36 : 12;
  const imgBlockH = image ? imgHeight + 24 : 0;
  const footerH = 104;
  const height = innerPad + headerH + replyBadgeH + textHeight + imgBlockH + footerH + outerPad;

  canvas.width = width;
  canvas.height = height;

  // Фон
  ctx.fillStyle = pal.outerBg;
  ctx.fillRect(0, 0, width, height);

  // Карточка
  drawRoundRect(ctx, outerPad, outerPad, width - outerPad * 2, height - outerPad * 2, pal.radius);
  ctx.fillStyle = pal.cardBg;
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = pal.cardBorder;
  ctx.stroke();

  // Аватар
  const avX = innerPad + 28;
  const avY = innerPad + 28;
  ctx.save();
  ctx.beginPath();
  ctx.arc(avX, avY, 28, 0, Math.PI * 2);
  ctx.fillStyle = pal.avatarBg;
  ctx.fill();
  ctx.clip();
  if (avatar) {
    const scale = Math.max(56 / avatar.width, 56 / avatar.height);
    const dw = avatar.width * scale;
    const dh = avatar.height * scale;
    ctx.drawImage(avatar, avX - dw / 2, avY - dh / 2, dw, dh);
  } else {
    ctx.fillStyle = pal.avatarInk;
    ctx.font = `bold 20px ${pal.font}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(initials(c.name), avX, avY + 1);
  }
  ctx.restore();

  // Имя и @ник
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = pal.ink;
  ctx.font = `bold 22px ${pal.font}`;
  ctx.fillText(c.name, innerPad + 72, innerPad + 23);

  ctx.fillStyle = pal.muted;
  ctx.font = `17px ${pal.font}`;
  ctx.fillText(handleValue(c.handle), innerPad + 72, innerPad + 49);

  // Метка ответа (если ответ)
  let y = innerPad + headerH;
  if (isReply) {
    drawRoundRect(ctx, innerPad, y - 4, 82, 24, 999);
    ctx.fillStyle = pal.pillBg;
    ctx.fill();
    ctx.fillStyle = pal.accent;
    ctx.font = `bold 12px ${pal.font}`;
    ctx.fillText("ОТВЕТ", innerPad + 16, y + 12);
    y += 36;
  } else {
    y += 12;
  }

  // Текст поста
  ctx.fillStyle = pal.ink;
  ctx.font = textFont;
  for (const line of lines) {
    ctx.fillText(line, innerPad, y + 24);
    y += lineH;
  }

  // Картинка поста
  if (image) {
    const imgY = y + 14;
    ctx.save();
    drawRoundRect(ctx, innerPad, imgY, contentW, imgHeight, 16);
    ctx.clip();
    const scale = Math.max(contentW / image.width, imgHeight / image.height);
    const dw = image.width * scale;
    const dh = image.height * scale;
    ctx.drawImage(image, innerPad + (contentW - dw) / 2, imgY + (imgHeight - dh) / 2, dw, dh);
    ctx.restore();

    drawRoundRect(ctx, innerPad, imgY, contentW, imgHeight, 16);
    ctx.lineWidth = 1;
    ctx.strokeStyle = pal.cardBorder;
    ctx.stroke();
    y = imgY + imgHeight + 10;
  }

  // Дата и разделитель
  ctx.fillStyle = pal.muted;
  ctx.font = `16px ${pal.font}`;
  ctx.fillText(formatDate(p.date), innerPad, y + 26);

  ctx.strokeStyle = pal.line;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(innerPad, y + 42);
  ctx.lineTo(width - innerPad, y + 42);
  ctx.stroke();

  // Статистика
  ctx.fillStyle = pal.muted;
  ctx.font = `17px ${pal.font}`;
  ctx.fillText(
    `♡ ${Number(p.likes) || 0}     ↻ ${Number(p.reposts) || 0}     ▢ ${Number(p.comments) || 0}     ◉ ${Number(p.views) || 0}`,
    innerPad,
    y + 76
  );

  return await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
}

async function refreshExportPreview() {
  if (!exportPostId) return;
  document.querySelectorAll("[data-export-style]").forEach((b) => {
    b.classList.toggle("active", b.dataset.exportStyle === exportStyle);
  });
  const blob = await renderPostToBlob(exportPostId, exportStyle);
  if (!blob) return;
  exportBlob = blob;
  if (exportPreviewUrl) URL.revokeObjectURL(exportPreviewUrl);
  exportPreviewUrl = URL.createObjectURL(blob);
  $("exportPreviewImg").src = exportPreviewUrl;
}

async function openExportModal(id) {
  exportPostId = id;
  exportStyle = getTheme() === "dim" ? "twitter-dim" : "twitter-light";
  $("exportPreviewImg").removeAttribute("src");
  $("exportModal").classList.remove("hidden");
  await refreshExportPreview();
}

/* ---------- Sync Modal ---------- */
function openSyncModal() {
  $("authorNameInput").value = settings.authorName || "";
  $("ghOwnerInput").value = settings.ghOwner || "Maria-yogurt";
  $("ghRepoInput").value = settings.ghRepo || "CHARS-SOCIAL-STUDIO";
  $("ghBranchInput").value = settings.ghBranch || "main";
  $("ghTokenInput").value = settings.ghToken || "";
  $("autoSyncInput").checked = !!settings.autoSync;
  $("syncModal").classList.remove("hidden");
}

async function saveSyncForm(e) {
  e.preventDefault();
  settings.authorName = $("authorNameInput").value.trim();
  settings.ghOwner = $("ghOwnerInput").value.trim() || "Maria-yogurt";
  settings.ghRepo = $("ghRepoInput").value.trim() || "CHARS-SOCIAL-STUDIO";
  settings.ghBranch = $("ghBranchInput").value.trim() || "main";
  settings.ghToken = $("ghTokenInput").value.trim();
  settings.autoSync = $("autoSyncInput").checked;
  saveSettings();
  $("syncModal").classList.add("hidden");
  render();
  showToast("Настройки сохранены");
}

async function testSyncConnection() {
  const owner = $("ghOwnerInput").value.trim() || settings.ghOwner;
  const repo = $("ghRepoInput").value.trim() || settings.ghRepo;
  const token = $("ghTokenInput").value.trim();
  try {
    const headers = { Accept: "application/vnd.github+json" };
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, { headers, cache: "no-store" });
    if (!res.ok) throw new Error(`Код ${res.status}`);
    const data = await res.json();
    const canPush = data.permissions?.push;
    if (token && canPush) showToast("Подключение OK! Есть права на запись.");
    else if (token) showToast("Репозиторий найден, но у токена нет прав Contents Write.");
    else showToast("Репозиторий доступен только для чтения (нет токена).");
  } catch (e) {
    showToast("Проверка не удалась: " + e.message);
  }
}

/* ---------- Backup JSON ---------- */
async function exportProject() {
  await persistLocal();
  downloadBlob(
    new Blob([JSON.stringify({ app: "Social Studio", version: 2, exportedAt: new Date().toISOString(), ...state }, null, 2)], { type: "application/json" }),
    "social-studio-backup.json"
  );
  showToast("Резервная копия подготовлена");
}

async function importProject(file) {
  try {
    const data = JSON.parse(await file.text());
    if (!Array.isArray(data.characters) || !Array.isArray(data.posts)) throw new Error("Неверный формат файла");
    if (!confirm("Импорт заменит текущие локальные данные. Продолжить?")) return;
    state = normalizeState(data);
    await markChanged();
    render();
    showToast("Проект импортирован");
  } catch (e) {
    showToast("Не удалось импортировать файл: " + e.message);
  }
}

/* ---------- Events ---------- */
document.querySelectorAll("[data-view]").forEach((b) => b.addEventListener("click", () => setView(b.dataset.view)));
document.querySelectorAll("[data-set-theme]").forEach((b) => b.addEventListener("click", () => applyTheme(b.dataset.setTheme)));
$("mobileThemeBtn").onclick = () => applyTheme(getTheme() === "dim" ? "light" : "dim");

document.querySelectorAll(".close-modal").forEach((b) => b.addEventListener("click", () => b.closest(".modal-backdrop").classList.add("hidden")));
["characterModal", "postModal", "exportModal", "syncModal"].forEach((id) =>
  $(id).addEventListener("click", (e) => {
    if (e.target.id === id) e.target.classList.add("hidden");
  })
);

$("newPostTopBtn").onclick = () => openPostModal(null, currentView === "profile" ? activeProfileId : null);
$("addCharacterBtn").onclick = () => openCharacterModal();
$("addCharacterRail").onclick = () => openCharacterModal();
$("quickPostBtn").onclick = quickPublish;
$("quickAuthorSelect").addEventListener("change", updateQuickComposerAvatar);

$("characterForm").addEventListener("submit", saveCharacter);
$("postForm").addEventListener("submit", savePost);
$("syncForm").addEventListener("submit", saveSyncForm);

$("characterName").addEventListener("input", updateAvatarPreview);
$("deleteCharacterModalBtn").onclick = () => deleteCharacter($("characterId").value);

$("avatarInput").addEventListener("change", async (e) => {
  try {
    characterAvatar = await resizeImageFile(e.target.files[0], 512, 512, 0.88);
    updateAvatarPreview();
  } catch (err) {
    showToast(err.message);
  }
});
$("clearAvatarBtn").onclick = () => {
  characterAvatar = "";
  $("avatarInput").value = "";
  updateAvatarPreview();
};

$("bannerInput").addEventListener("change", async (e) => {
  try {
    characterBanner = await resizeImageFile(e.target.files[0], 1500, 600, 0.85);
    updateBannerPreview();
  } catch (err) {
    showToast(err.message);
  }
});
$("clearBannerBtn").onclick = () => {
  characterBanner = "";
  $("bannerInput").value = "";
  updateBannerPreview();
};

$("postImage").addEventListener("change", async (e) => {
  try {
    postImage = await resizeImageFile(e.target.files[0], 1400, 1400, 0.86);
    updatePostImageUI();
  } catch (err) {
    showToast(err.message);
  }
});
$("clearPostImageBtn").onclick = () => {
  postImage = "";
  $("postImage").value = "";
  updatePostImageUI();
};

$("quickPostImage").addEventListener("change", async (e) => {
  try {
    quickImage = await resizeImageFile(e.target.files[0], 1400, 1400, 0.86);
    $("quickImageName").textContent = e.target.files[0]?.name || "";
    $("quickClearImage").classList.toggle("hidden", !quickImage);
  } catch (err) {
    showToast(err.message);
  }
});
$("quickClearImage").onclick = () => {
  quickImage = "";
  $("quickPostImage").value = "";
  $("quickImageName").textContent = "";
  $("quickClearImage").classList.add("hidden");
};

$("profileBackBtn").onclick = () => setView("feed");
$("profileEditBtn").onclick = () => openCharacterModal(activeProfileId);
$("profileWriteBtn").onclick = () => openPostModal(null, activeProfileId);
$("profileView").addEventListener("click", (e) => {
  const b = e.target.closest("[data-profile-filter]");
  if (!b) return;
  activeProfileFilter = b.dataset.profileFilter;
  document.querySelectorAll("[data-profile-filter]").forEach((x) => x.classList.toggle("active", x === b));
  renderProfile();
});

$("authorFilter").addEventListener("change", renderFeed);
document.querySelectorAll(".tab").forEach((b) =>
  b.addEventListener("click", () => {
    activeFilter = b.dataset.filter;
    document.querySelectorAll(".tab").forEach((x) => x.classList.toggle("active", x === b));
    renderFeed();
  })
);
document.querySelectorAll("[data-char-filter]").forEach((b) =>
  b.addEventListener("click", () => {
    activeCharFilter = b.dataset.charFilter;
    document.querySelectorAll("[data-char-filter]").forEach((x) => x.classList.toggle("active", x === b));
    renderCharacters();
  })
);

function handlePostActions(e) {
  const edit = e.target.closest("[data-edit-post]");
  if (edit) openPostModal(edit.dataset.editPost);
  const del = e.target.closest("[data-delete-post]");
  if (del) deletePost(del.dataset.deletePost);
  const exp = e.target.closest("[data-export-post]");
  if (exp) openExportModal(exp.dataset.exportPost);
}
$("feedList").addEventListener("click", (e) => {
  const profile = e.target.closest("[data-open-profile]");
  if (profile) {
    openProfile(profile.dataset.openProfile);
    return;
  }
  handlePostActions(e);
});
$("profileFeed").addEventListener("click", handlePostActions);
$("miniCharacters").addEventListener("click", (e) => {
  const b = e.target.closest("[data-open-profile]");
  if (b) openProfile(b.dataset.openProfile);
});
$("characterGrid").addEventListener("click", (e) => {
  const profile = e.target.closest("[data-open-profile]");
  if (profile) {
    openProfile(profile.dataset.openProfile);
    return;
  }
  const edit = e.target.closest("[data-edit-character]");
  if (edit) openCharacterModal(edit.dataset.editCharacter);
  const write = e.target.closest("[data-write-character]");
  if (write) openPostModal(null, write.dataset.writeCharacter);
});

$("exportModal").addEventListener("click", async (e) => {
  const pill = e.target.closest("[data-export-style]");
  if (!pill) return;
  exportStyle = pill.dataset.exportStyle;
  await refreshExportPreview();
});
$("exportDownloadBtn").onclick = () => {
  if (!exportBlob || !exportPostId) return;
  downloadBlob(exportBlob, `post-${exportPostId.slice(0, 8)}-${exportStyle}.png`);
  showToast("Скриншот скачан!");
};

$("openSyncModalBtn").onclick = openSyncModal;
$("syncNowBtn").onclick = () => pushToGitHub();
$("refreshRemoteBtn").onclick = () => pullFromGitHub();
$("testSyncBtn").onclick = testSyncConnection;
$("clearTokenBtn").onclick = () => {
  settings.ghToken = "";
  $("ghTokenInput").value = "";
  saveSettings();
  showToast("Токен удалён из браузера");
};

$("exportAllBtn").onclick = exportProject;
$("importBtn").onclick = () => $("importFile").click();
$("importFile").addEventListener("change", (e) => {
  if (e.target.files[0]) importProject(e.target.files[0]);
  e.target.value = "";
});
$("mobileMenuBtn").onclick = () => $("sidebar").classList.toggle("open");

/* ---------- Init ---------- */
(async () => {
  applyTheme(getTheme());
  loadSettings();
  updateSyncUI();
  await loadLocalState();
  render();
  setView("feed");
  await pullFromGitHub({ silent: true });
})();
