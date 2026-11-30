const DB_NAME = "social-studio-db";
const STORE = "workspace";
const KEY = "main";
const THEME_KEY = "social-studio-theme";
const SETTINGS_KEY = "social-studio-settings";

const FIXED_REPO = {
  owner: "Maria-yogurt",
  repo: "CHARS-SOCIAL-STUDIO",
  branch: "main",
  url: "https://github.com/Maria-yogurt/CHARS-SOCIAL-STUDIO"
};

const SVG_PATHS = {
  reply: "M1.751 10c0-4.42 3.584-8 8.005-8h4.366c4.49 0 8.129 3.64 8.129 8.13 0 2.96-1.607 5.68-4.196 7.11l-8.054 4.46v-3.69h-.067c-4.49.1-8.183-3.51-8.183-8.01zm8.005-6c-3.317 0-6.005 2.69-6.005 6 0 3.37 2.77 6.08 6.138 6.01l.351-.01h1.761v2.3l5.087-2.81c1.951-1.08 3.163-3.13 3.163-5.36 0-3.39-2.744-6.13-6.129-6.13H9.756z",
  repost: "M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.79-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.79 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z",
  like: "M16.697 5.5c-1.222-.06-2.679.51-3.89 2.16l-.805 1.09-.806-1.09C9.984 6.01 8.526 5.44 7.304 5.5c-1.243.07-2.349.78-2.91 1.91-.552 1.12-.633 2.78.479 4.82 1.074 1.97 3.257 4.27 7.129 6.61 3.87-2.34 6.052-4.64 7.126-6.61 1.111-2.04 1.03-3.7.477-4.82-.561-1.13-1.666-1.84-2.908-1.91zm4.187 7.69c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z",
  views: "M8.75 21V3h2v18h-2zM18 21V8.5h2V21h-2zM4 21l.004-10h2L6 21H4zm9.248 0v-7h2v7h-2z"
};

const iconSvg = (key) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${SVG_PATHS[key]}"/></svg>`;

let state = { characters: [], posts: [], deleted: { characters: [], posts: [] } };
let settings = { authorName: "", ghToken: "", autoSync: false, dirty: false };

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
    if (saved && typeof saved === "object") {
      settings.authorName = saved.authorName || "";
      settings.ghToken = saved.ghToken || "";
      settings.autoSync = !!saved.autoSync;
      settings.dirty = !!saved.dirty;
    }
  } catch (_) {}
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
  return `https://raw.githubusercontent.com/${FIXED_REPO.owner}/${FIXED_REPO.repo}/${FIXED_REPO.branch}/${path}`;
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
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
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
      if (!prev) map.set(item.id, item);
      else {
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
  const headers = { Accept: "application/vnd.github+json", ...(opts.headers || {}) };
  if (settings.ghToken) headers.Authorization = `Bearer ${settings.ghToken}`;
  return fetch(`https://api.github.com/repos/${FIXED_REPO.owner}/${FIXED_REPO.repo}${path}`, {
    ...opts,
    cache: "no-store",
    headers
  });
}

async function fetchRemoteStudioJson() {
  if (settings.ghToken) {
    const res = await ghApi(`/contents/data/studio.json?ref=${encodeURIComponent(FIXED_REPO.branch)}`);
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`GitHub ответил ${res.status}`);
    const meta = await res.json();
    const bytes = Uint8Array.from(atob(meta.content.replace(/\s/g, "")), (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  }
  const res = await fetch(`./data/studio.json?t=${Date.now()}`, { cache: "no-store" });
  if (res.status === 404 || !res.ok) return null;
  return await res.json();
}

async function pullFromGitHub({ silent = false } = {}) {
  try {
    const remote = await fetchRemoteStudioJson();
    if (!remote) {
      if (!silent) showToast("В репозитории пока нет data/studio.json — сохраните его первым коммитом.");
      return false;
    }
    state = !settings.dirty && !state.characters.length && !state.posts.length ? normalizeState(remote) : mergeStates(remote, state);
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
    let remote = null;
    try { remote = await fetchRemoteStudioJson(); } catch (_) {}
    const merged = remote ? mergeStates(remote, state) : normalizeState(state);

    const refRes = await ghApi(`/git/ref/heads/${encodeURIComponent(FIXED_REPO.branch)}`);
    if (!refRes.ok) throw new Error(`Не найдена ветка ${FIXED_REPO.branch} (${refRes.status})`);
    const latestCommitSha = (await refRes.json()).object.sha;

    const commitRes = await ghApi(`/git/commits/${latestCommitSha}`);
    if (!commitRes.ok) throw new Error("Не удалось прочитать последний коммит");
    const baseTreeSha = (await commitRes.json()).tree.sha;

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

    const jsonPayload = JSON.stringify({ app: "Social Studio", version: 3, updatedAt: new Date().toISOString(), ...merged }, null, 2);
    const jsonBlobRes = await ghApi("/git/blobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: jsonPayload, encoding: "utf-8" })
    });
    if (!jsonBlobRes.ok) throw new Error("Ошибка записи studio.json (проверьте права Contents: Read & Write)");
    treeEntries.push({ path: "data/studio.json", mode: "100644", type: "blob", sha: (await jsonBlobRes.json()).sha });

    const treeRes = await ghApi("/git/trees", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ base_tree: baseTreeSha, tree: treeEntries })
    });
    if (!treeRes.ok) throw new Error("Не удалось собрать дерево файлов GitHub");

    const who = currentAuthor() ? ` (${currentAuthor()})` : "";
    const newCommitRes = await ghApi("/git/commits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: `Update studio data${who}`,
        tree: (await treeRes.json()).sha,
        parents: [latestCommitSha]
      })
    });
    if (!newCommitRes.ok) throw new Error("Не удалось создать коммит");

    const patchRes = await ghApi(`/git/refs/heads/${encodeURIComponent(FIXED_REPO.branch)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sha: (await newCommitRes.json()).sha })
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
  $("currentOwnerBadge").textContent = currentAuthor() ? `Автор: ${currentAuthor()}` : "Автор: не задан (все свои)";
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

/* ---------- UI Helpers & Threads ---------- */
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
function postById(id) {
  return state.posts.find((p) => p.id === id);
}
function countRealReplies(id) {
  return state.posts.filter((p) => p.replyToId === id).length;
}
function countRealReposts(id) {
  return state.posts.filter((p) => (p.type === "repost" && p.repostOfId === id) || (p.type === "quote" && p.quoteOfId === id)).length;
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
      ? "Публикации, ветки, ретвиты и разговоры ваших персонажей."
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
  $("miniCharacters").innerHTML =
    state.characters
      .slice(0, 6)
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
  quickAuthor.innerHTML = editable.length ? optionsHtml(editable) : `<option value="">Нет доступных персонажей</option>`;
  if (editable.some((c) => c.id === oldQuick)) quickAuthor.value = oldQuick;
}

function renderQuotedCard(quoteId) {
  const q = postById(quoteId);
  if (!q) return `<div class="quoted-card"><div class="quoted-missing">Цитируемая публикация была удалена.</div></div>`;
  const qc = personById(q.authorId) || { id: "", name: "Неизвестный", handle: "user" };
  return `<div class="quoted-card">
    <div class="quoted-head">
      ${avatarHtml(qc, "avatar-sm")}
      <strong>${escapeHtml(qc.name)}</strong>
      <span>${escapeHtml(handleValue(qc.handle))} · ${escapeHtml(formatDate(q.date))}</span>
    </div>
    <div class="quoted-text">${escapeHtml(q.text).replace(/\n/g, "<br>")}</div>
    ${q.image ? `<img class="quoted-image" src="${escapeHtml(displayImgSrc(q.image))}" alt="" onerror="window.__imgFallback(this,'${escapeHtml(q.image)}')">` : ""}
  </div>`;
}

function renderPostCard(entry, { isChild = false, hasNextInThread = false, showReplyContext = true } = {}) {
  const isPureRepost = entry.type === "repost" && entry.repostOfId;
  const reposter = isPureRepost ? personById(entry.authorId) || { id: "", name: "Неизвестный", handle: "user" } : null;
  const p = isPureRepost ? postById(entry.repostOfId) : entry;

  if (isPureRepost && !p) {
    return `<article class="post-card" data-post="${entry.id}">
      <div class="repost-banner">${iconSvg("repost")}<span>${escapeHtml(reposter.name)} ретвитнул(а)</span></div>
      <div class="quoted-missing">Исходная публикация была удалена.</div>
      ${canEditCharacter(reposter) ? `<div class="post-actions" style="margin-top:8px"><button class="danger-action" data-delete-post="${entry.id}">Убрать ретвит</button></div>` : ""}
    </article>`;
  }

  const c = personById(p.authorId) || { id: "", name: "Неизвестный автор", handle: "user" };
  const editable = canEditCharacter(isPureRepost ? reposter : c);
  const imgSrc = p.image ? displayImgSrc(p.image) : "";
  const parentPost = p.replyToId ? postById(p.replyToId) : null;
  const parentAuthor = parentPost ? personById(parentPost.authorId) : null;

  const replyTotal = Math.max(Number(p.comments) || 0, countRealReplies(p.id));
  const repostTotal = Math.max(Number(p.reposts) || 0, countRealReposts(p.id));
  const likeTotal = Number(p.likes) || 0;
  const viewTotal = Number(p.views) || 0;

  const classes = ["post-card"];
  if (hasNextInThread) classes.push("in-thread-parent");
  if (isChild) classes.push("in-thread-child");

  return `<article class="${classes.join(" ")}" data-post="${entry.id}">
    ${isPureRepost ? `<div class="repost-banner">${iconSvg("repost")}<span>${escapeHtml(reposter.name)} ретвитнул(а)</span></div>` : ""}
    <div class="post-grid">
      <div class="post-gutter">
        <button class="post-avatar-link" data-open-profile="${c.id}">${avatarHtml(c)}</button>
        ${hasNextInThread ? `<div class="thread-line"></div>` : ""}
      </div>
      <div class="post-body">
        <div class="post-head">
          <div class="post-author-inline">
            <button class="author-link" data-open-profile="${c.id}"><strong>${escapeHtml(c.name)}</strong></button>
            <span>${escapeHtml(handleValue(c.handle))}</span>
          </div>
          <time class="post-time">${escapeHtml(formatDate(p.date))}</time>
          ${!isPureRepost && canEditCharacter(c) ? `<button class="more-button" data-edit-post="${p.id}" aria-label="Редактировать">···</button>` : ""}
        </div>
        ${showReplyContext && !isChild && parentAuthor ? `<div class="replying-to">В ответ <b>${escapeHtml(handleValue(parentAuthor.handle))}</b></div>` : ""}
        ${p.type === "reply" && !parentAuthor ? `<span class="post-type">ОТВЕТ</span>` : ""}
        <div class="post-text">${escapeHtml(p.text).replace(/\n/g, "<br>")}</div>
        ${p.image ? `<img class="post-image" src="${escapeHtml(imgSrc)}" alt="Изображение к публикации" onerror="window.__imgFallback(this,'${escapeHtml(p.image)}')">` : ""}
        ${p.quoteOfId ? renderQuotedCard(p.quoteOfId) : ""}
        <div class="post-stats">
          <button type="button" class="stat-btn reply-btn" data-reply-post="${p.id}" title="Ответить в ветку">${iconSvg("reply")}<span>${replyTotal}</span></button>
          <button type="button" class="stat-btn repost-btn" data-repost-post="${p.id}" title="Ретвитнуть или цитировать">${iconSvg("repost")}<span>${repostTotal}</span></button>
          <button type="button" class="stat-btn like-btn" data-like-post="${p.id}" title="Лайк (+1)">${iconSvg("like")}<span>${likeTotal}</span></button>
          <span class="stat-btn views-stat" title="Просмотры">${iconSvg("views")}<span>${viewTotal}</span></span>
          <div class="post-actions">
            <button data-export-post="${entry.id}">PNG</button>
            ${editable ? `<button class="danger-action" data-delete-post="${entry.id}">Удалить</button>` : ""}
          </div>
        </div>
      </div>
    </div>
  </article>`;
}

function buildThreadBlocks(posts) {
  const byId = new Map(posts.map((p) => [p.id, p]));
  const childrenMap = new Map();
  const roots = [];

  for (const p of posts) {
    if (p.replyToId && byId.has(p.replyToId) && p.type !== "repost") {
      if (!childrenMap.has(p.replyToId)) childrenMap.set(p.replyToId, []);
      childrenMap.get(p.replyToId).push(p);
    } else {
      roots.push(p);
    }
  }

  roots.sort((a, b) => new Date(b.date) - new Date(a.date));

  const flattenBranch = (root) => {
    const chain = [];
    const walk = (node, depth) => {
      chain.push({ post: node, isChild: depth > 0 });
      const kids = (childrenMap.get(node.id) || []).slice().sort((a, b) => new Date(a.date) - new Date(b.date));
      for (const kid of kids) walk(kid, depth + 1);
    };
    walk(root, 0);
    return chain;
  };

  return roots.map((r) => {
    const chain = flattenBranch(r);
    return chain
      .map((item, idx) =>
        renderPostCard(item.post, {
          isChild: item.isChild,
          hasNextInThread: idx < chain.length - 1,
          showReplyContext: false
        })
      )
      .join("");
  });
}

function renderFeed() {
  const author = $("authorFilter").value || "all";
  let posts = [...state.posts];

  if (author !== "all") {
    posts = posts.filter((p) => p.authorId === author);
  }
  if (activeFilter === "posts") {
    posts = posts.filter((p) => p.type !== "reply" || p.replyToId);
  }
  if (activeFilter === "replies") {
    posts = posts.filter((p) => p.type === "reply");
  }

  if (!posts.length) {
    $("feedList").innerHTML = `<div class="empty-state"><div class="empty-icon">✳</div><strong>${state.posts.length ? "Здесь пока пусто" : "Ваша лента начинается здесь"}</strong><p>${
      state.characters.length ? "Создайте первую публикацию — она появится в этой ленте." : "Сначала добавьте персонажа, от имени которого можно будет публиковать записи."
    }</p>${state.characters.length ? "" : '<button class="primary-button small" id="emptyAddCharacter">＋ Создать персонажа</button>'}</div>`;
    const b = $("emptyAddCharacter");
    if (b) b.onclick = () => openCharacterModal();
    return;
  }

  if (author === "all" && activeFilter !== "replies") {
    $("feedList").innerHTML = buildThreadBlocks(posts).join("");
  } else {
    posts.sort((a, b) => new Date(b.date) - new Date(a.date));
    $("feedList").innerHTML = posts.map((p) => renderPostCard(p, { showReplyContext: true })).join("");
  }
}

function renderCharacters() {
  let list = [...state.characters];
  const me = currentAuthor().toLowerCase();
  if (activeCharFilter === "mine") list = list.filter((c) => !c.owner || !me || c.owner.toLowerCase() === me);
  else if (activeCharFilter === "others") list = list.filter((c) => c.owner && me && c.owner.toLowerCase() !== me);

  $("characterGrid").innerHTML =
    list
      .map((c) => {
        const count = state.posts.filter((p) => p.authorId === c.id).length;
        const editable = canEditCharacter(c);
        const ownerLabel = c.shared ? "Общий персонаж" : c.owner ? `Автор: ${c.owner}` : "Без автора";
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
    ? shown.map((p) => renderPostCard(p, { showReplyContext: true })).join("")
    : `<div class="empty-state" style="margin:16px"><strong>Пока нет записей</strong><p>Публикации и ответы ${escapeHtml(c.name)} появятся здесь.</p></div>`;
}

/* ---------- Modals: Character, Post, Reply & Repost ---------- */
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

function updateReplyContextUI(replyToId) {
  $("postReplyToId").value = replyToId || "";
  const parent = replyToId ? postById(replyToId) : null;
  if (!parent) {
    $("replyContextBox").classList.add("hidden");
    $("replyContextText").textContent = "";
    return;
  }
  const pc = personById(parent.authorId);
  const snippet = (parent.text || "").slice(0, 60) + (parent.text?.length > 60 ? "…" : "");
  $("replyContextText").textContent = `В ответ ${handleValue(pc?.handle || "user")}: «${snippet}»`;
  $("replyContextBox").classList.remove("hidden");
}

function openPostModal(id = null, authorId = null, replyToId = null) {
  const editable = myCharacters();
  if (!editable.length) {
    showToast("Сначала создайте своего персонажа.");
    openCharacterModal();
    return;
  }
  const p = id ? postById(id) : null;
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
  const finalReplyId = p ? p.replyToId || "" : replyToId || "";
  $("postType").value = p ? p.type : finalReplyId ? "reply" : "post";
  $("postLikes").value = p?.likes ?? 0;
  $("postReposts").value = p?.reposts ?? 0;
  $("postViews").value = p?.views ?? 0;
  $("postComments").value = p?.comments ?? 0;
  postImage = p?.image || "";
  updatePostImageUI();
  updateReplyContextUI(finalReplyId);

  $("postModalTitle").textContent = p ? "Редактировать публикацию" : finalReplyId ? "Ответить в ветку" : "Новая публикация";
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
  const existing = id ? postById(id) : null;
  const replyToId = $("postReplyToId").value || "";
  const data = {
    ...(existing || {}),
    id: id || uid(),
    authorId: $("postAuthor").value,
    text: $("postText").value.trim(),
    date: new Date($("postDate").value || Date.now()).toISOString(),
    type: $("postType").value,
    replyToId: replyToId || undefined,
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
  showToast(id ? "Публикация обновлена" : replyToId ? "Ответ добавлен в ветку" : "Опубликовано");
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

/* ---------- Quick Like & Repost/Quote Modal ---------- */
async function likePost(id) {
  const p = postById(id);
  if (!p) return;
  p.likes = (Number(p.likes) || 0) + 1;
  p.updatedAt = new Date().toISOString();
  await markChanged();
  render();
}

function openRepostModal(targetId) {
  const editable = myCharacters();
  if (!editable.length) {
    showToast("Сначала создайте своего персонажа.");
    openCharacterModal();
    return;
  }
  const target = postById(targetId);
  if (!target) return;
  const tc = personById(target.authorId) || { name: "Автор", handle: "user" };
  $("repostForm").reset();
  $("repostTargetId").value = targetId;
  $("repostAuthorSelect").innerHTML = editable.map((c) => `<option value="${c.id}">${escapeHtml(c.name)} · ${escapeHtml(handleValue(c.handle))}</option>`).join("");
  $("repostPreviewSnippet").innerHTML = `<strong>${escapeHtml(tc.name)} ${escapeHtml(handleValue(tc.handle))}</strong>${escapeHtml((target.text || "").slice(0, 140))}${target.text?.length > 140 ? "…" : ""}`;
  $("repostModal").classList.remove("hidden");
  $("repostQuoteText").focus();
}

async function createRepost({ asQuote }) {
  const targetId = $("repostTargetId").value;
  const authorId = $("repostAuthorSelect").value;
  const quoteText = $("repostQuoteText").value.trim();
  if (!targetId || !authorId) return;
  if (asQuote && !quoteText) {
    showToast("Напишите комментарий для цитаты или нажмите «Просто ретвит».");
    return;
  }
  const now = new Date().toISOString();
  if (asQuote) {
    state.posts.push({
      id: uid(),
      authorId,
      text: quoteText,
      date: now,
      updatedAt: now,
      type: "quote",
      quoteOfId: targetId,
      likes: 0,
      reposts: 0,
      views: 0,
      comments: 0,
      image: ""
    });
  } else {
    state.posts.push({
      id: uid(),
      authorId,
      text: "",
      date: now,
      updatedAt: now,
      type: "repost",
      repostOfId: targetId,
      likes: 0,
      reposts: 0,
      views: 0,
      comments: 0
    });
  }
  await markChanged();
  $("repostModal").classList.add("hidden");
  render();
  showToast(asQuote ? "Цитата опубликована" : "Ретвит добавлен");
}

async function deletePost(id) {
  const entry = postById(id);
  if (!entry || !canEditCharacter(personById(entry.authorId))) return;
  if (!confirm("Удалить эту запись?")) return;
  state.posts = state.posts.filter((x) => x.id !== id);
  state.deleted.posts.push({ id, deletedAt: new Date().toISOString() });
  await markChanged();
  render();
  showToast("Удалено");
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

/* ---------- PNG Export Modal + Vector Canvas ---------- */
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
        if (allowFallback && src.startsWith("data/")) attempt(rawGithubUrl(src) + "?t=" + Date.now(), false);
        else resolve(null);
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
    quoteBg: "#f7f9fa",
    ink: "#0f1419",
    muted: "#536471",
    accent: "#1d9bf0",
    pillBg: "#e8f5fd",
    line: "#eff3f4",
    avatarBg: "#e8f5fd",
    avatarInk: "#1d9bf0",
    font: "-apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif",
    radius: 16
  },
  "twitter-dim": {
    outerBg: "#10171e",
    cardBg: "#15202b",
    cardBorder: "#38444d",
    quoteBg: "#1e2732",
    ink: "#f7f9f9",
    muted: "#8b98a5",
    accent: "#1d9bf0",
    pillBg: "rgba(29, 155, 240, 0.16)",
    line: "#38444d",
    avatarBg: "#1e2732",
    avatarInk: "#1d9bf0",
    font: "-apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif",
    radius: 16
  },
  "studio-beige": {
    outerBg: "#f4f1ec",
    cardBg: "#fffdfa",
    cardBorder: "#e9e5dd",
    quoteBg: "#f8f6f2",
    ink: "#282925",
    muted: "#898980",
    accent: "#8d5d67",
    pillBg: "#f1e7e8",
    line: "#e9e5dd",
    avatarBg: "#e7e1d9",
    avatarInk: "#837c72",
    font: "-apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif",
    radius: 22
  }
};

function drawRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
  else {
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
}

function drawCanvasIcon(ctx, pathData, x, y, size, color) {
  ctx.save();
  ctx.translate(x, y);
  const scale = size / 24;
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  ctx.fill(new Path2D(pathData));
  ctx.restore();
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
          } else chunk += ch;
        }
        line = chunk;
      } else {
        const test = line ? line + " " + word : word;
        if (ctx.measureText(test).width > maxWidth && line) {
          result.push(line);
          line = word;
        } else line = test;
      }
    }
    result.push(line);
  }
  return result;
}

async function renderPostToBlob(entryId, styleKey) {
  const entry = postById(entryId);
  if (!entry) return null;

  const isPureRepost = entry.type === "repost" && entry.repostOfId;
  const reposter = isPureRepost ? personById(entry.authorId) || { name: "Unknown", handle: "user" } : null;
  const p = isPureRepost ? postById(entry.repostOfId) || entry : entry;
  const c = personById(p.authorId) || { name: "Unknown", handle: "user" };
  const pal = EXPORT_PALETTES[styleKey] || EXPORT_PALETTES["twitter-light"];

  const parentPost = p.replyToId ? postById(p.replyToId) : null;
  const parentAuthor = parentPost ? personById(parentPost.authorId) : null;
  const quotedPost = p.quoteOfId ? postById(p.quoteOfId) : null;
  const quotedAuthor = quotedPost ? personById(quotedPost.authorId) || { name: "Unknown", handle: "user" } : null;

  const width = 900;
  const outerPad = 28;
  const innerPad = 56;
  const contentW = width - innerPad * 2;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  const textFont = `25px ${pal.font}`;
  const lines = wrapText(ctx, p.text || "", contentW, textFont);
  const quoteLines = quotedPost ? wrapText(ctx, quotedPost.text || "", contentW - 44, `20px ${pal.font}`).slice(0, 6) : [];

  const [image, avatar, quoteAvatar] = await Promise.all([
    p.image ? loadImgForCanvas(p.image) : null,
    c.avatar ? loadImgForCanvas(c.avatar) : null,
    quotedAuthor?.avatar ? loadImgForCanvas(quotedAuthor.avatar) : null
  ]);

  const repostBannerH = isPureRepost ? 36 : 0;
  const headerH = 74;
  const replyLineH = parentAuthor || p.type === "reply" ? 32 : 10;
  const lineH = 38;
  const textHeight = Math.max(1, lines.length) * lineH;
  const imgHeight = image ? Math.min(480, Math.round(image.height * (contentW / image.width))) : 0;
  const imgBlockH = image ? imgHeight + 24 : 0;
  const quoteBoxH = quotedPost ? 72 + quoteLines.length * 29 + 18 : 0;
  const footerH = 104;

  const height = innerPad + repostBannerH + headerH + replyLineH + textHeight + imgBlockH + quoteBoxH + footerH + outerPad;
  canvas.width = width;
  canvas.height = height;

  ctx.fillStyle = pal.outerBg;
  ctx.fillRect(0, 0, width, height);

  drawRoundRect(ctx, outerPad, outerPad, width - outerPad * 2, height - outerPad * 2, pal.radius);
  ctx.fillStyle = pal.cardBg;
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = pal.cardBorder;
  ctx.stroke();

  let topY = innerPad;

  // Ретвит-баннер
  if (isPureRepost && reposter) {
    drawCanvasIcon(ctx, SVG_PATHS.repost, innerPad + 22, topY - 2, 18, pal.muted);
    ctx.fillStyle = pal.muted;
    ctx.font = `bold 16px ${pal.font}`;
    ctx.fillText(`${reposter.name} ретвитнул(а)`, innerPad + 48, topY + 13);
    topY += repostBannerH;
  }

  // Аватар
  const avX = innerPad + 28;
  const avY = topY + 28;
  ctx.save();
  ctx.beginPath();
  ctx.arc(avX, avY, 28, 0, Math.PI * 2);
  ctx.fillStyle = pal.avatarBg;
  ctx.fill();
  ctx.clip();
  if (avatar) {
    const scale = Math.max(56 / avatar.width, 56 / avatar.height);
    ctx.drawImage(avatar, avX - (avatar.width * scale) / 2, avY - (avatar.height * scale) / 2, avatar.width * scale, avatar.height * scale);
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
  ctx.fillText(c.name, innerPad + 72, topY + 23);
  ctx.fillStyle = pal.muted;
  ctx.font = `17px ${pal.font}`;
  ctx.fillText(handleValue(c.handle), innerPad + 72, topY + 49);

  let y = topY + headerH;
  if (parentAuthor) {
    ctx.fillStyle = pal.muted;
    ctx.font = `17px ${pal.font}`;
    const prefix = "В ответ ";
    ctx.fillText(prefix, innerPad, y + 12);
    const pw = ctx.measureText(prefix).width;
    ctx.fillStyle = pal.accent;
    ctx.fillText(handleValue(parentAuthor.handle), innerPad + pw, y + 12);
    y += 32;
  } else if (p.type === "reply") {
    drawRoundRect(ctx, innerPad, y - 4, 82, 24, 999);
    ctx.fillStyle = pal.pillBg;
    ctx.fill();
    ctx.fillStyle = pal.accent;
    ctx.font = `bold 12px ${pal.font}`;
    ctx.fillText("ОТВЕТ", innerPad + 16, y + 12);
    y += 32;
  } else {
    y += 10;
  }

  // Текст поста
  ctx.fillStyle = pal.ink;
  ctx.font = textFont;
  for (const line of lines) {
    ctx.fillText(line, innerPad, y + 24);
    y += lineH;
  }

  // Картинка
  if (image) {
    const imgY = y + 14;
    ctx.save();
    drawRoundRect(ctx, innerPad, imgY, contentW, imgHeight, 16);
    ctx.clip();
    const scale = Math.max(contentW / image.width, imgHeight / image.height);
    ctx.drawImage(image, innerPad + (contentW - image.width * scale) / 2, imgY + (imgHeight - image.height * scale) / 2, image.width * scale, image.height * scale);
    ctx.restore();
    drawRoundRect(ctx, innerPad, imgY, contentW, imgHeight, 16);
    ctx.lineWidth = 1;
    ctx.strokeStyle = pal.cardBorder;
    ctx.stroke();
    y = imgY + imgHeight + 10;
  }

  // Вложенная цитата
  if (quotedPost && quotedAuthor) {
    const qY = y + 12;
    const qH = quoteBoxH - 18;
    drawRoundRect(ctx, innerPad, qY, contentW, qH, 14);
    ctx.fillStyle = pal.quoteBg;
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = pal.cardBorder;
    ctx.stroke();

    const qAvX = innerPad + 32;
    const qAvY = qY + 28;
    ctx.save();
    ctx.beginPath();
    ctx.arc(qAvX, qAvY, 13, 0, Math.PI * 2);
    ctx.fillStyle = pal.avatarBg;
    ctx.fill();
    ctx.clip();
    if (quoteAvatar) {
      const sc = Math.max(26 / quoteAvatar.width, 26 / quoteAvatar.height);
      ctx.drawImage(quoteAvatar, qAvX - (quoteAvatar.width * sc) / 2, qAvY - (quoteAvatar.height * sc) / 2, quoteAvatar.width * sc, quoteAvatar.height * sc);
    } else {
      ctx.fillStyle = pal.avatarInk;
      ctx.font = `bold 11px ${pal.font}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(initials(quotedAuthor.name), qAvX, qAvY);
    }
    ctx.restore();

    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = pal.ink;
    ctx.font = `bold 17px ${pal.font}`;
    ctx.fillText(quotedAuthor.name, innerPad + 54, qY + 33);
    const qNameW = ctx.measureText(quotedAuthor.name).width;
    ctx.fillStyle = pal.muted;
    ctx.font = `16px ${pal.font}`;
    ctx.fillText(" " + handleValue(quotedAuthor.handle), innerPad + 56 + qNameW, qY + 33);

    ctx.fillStyle = pal.ink;
    ctx.font = `20px ${pal.font}`;
    let qTextY = qY + 66;
    for (const ql of quoteLines) {
      ctx.fillText(ql, innerPad + 20, qTextY);
      qTextY += 29;
    }
    y = qY + qH + 6;
  }

  // Дата + разделитель
  ctx.fillStyle = pal.muted;
  ctx.font = `16px ${pal.font}`;
  ctx.fillText(formatDate(p.date), innerPad, y + 26);

  ctx.strokeStyle = pal.line;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(innerPad, y + 42);
  ctx.lineTo(width - innerPad, y + 42);
  ctx.stroke();

  // Векторные иконки статистики
  const statsY = y + 60;
  const stats = [
    { icon: "reply", val: Math.max(Number(p.comments) || 0, countRealReplies(p.id)) },
    { icon: "repost", val: Math.max(Number(p.reposts) || 0, countRealReposts(p.id)) },
    { icon: "like", val: Number(p.likes) || 0 },
    { icon: "views", val: Number(p.views) || 0 }
  ];
  let sx = innerPad;
  ctx.font = `17px ${pal.font}`;
  for (const st of stats) {
    drawCanvasIcon(ctx, SVG_PATHS[st.icon], sx, statsY, 22, pal.muted);
    ctx.fillStyle = pal.muted;
    ctx.fillText(String(st.val), sx + 30, statsY + 17);
    sx += 125;
  }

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
  $("ghOwnerInput").value = FIXED_REPO.owner;
  $("ghRepoInput").value = FIXED_REPO.repo;
  $("ghBranchInput").value = FIXED_REPO.branch;
  $("ghRepoUrlInput").value = FIXED_REPO.url;
  $("ghTokenInput").value = settings.ghToken || "";
  $("autoSyncInput").checked = !!settings.autoSync;
  $("syncModal").classList.remove("hidden");
}

async function saveSyncForm(e) {
  e.preventDefault();
  settings.authorName = $("authorNameInput").value.trim();
  settings.ghToken = $("ghTokenInput").value.trim();
  settings.autoSync = $("autoSyncInput").checked;
  saveSettings();
  $("syncModal").classList.add("hidden");
  render();
  showToast("Настройки сохранены");
}

async function testSyncConnection() {
  const token = $("ghTokenInput").value.trim();
  try {
    const headers = { Accept: "application/vnd.github+json" };
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch(`https://api.github.com/repos/${FIXED_REPO.owner}/${FIXED_REPO.repo}`, { headers, cache: "no-store" });
    if (!res.ok) throw new Error(`Код ${res.status}`);
    const data = await res.json();
    if (token && data.permissions?.push) showToast("Подключение OK! Есть права на запись.");
    else if (token) showToast("Репозиторий найден, но у токена нет прав Contents: Read and write.");
    else showToast("Репозиторий доступен для чтения (токен не указан).");
  } catch (e) {
    showToast("Проверка не удалась: " + e.message);
  }
}

/* ---------- Backup JSON ---------- */
async function exportProject() {
  await persistLocal();
  downloadBlob(
    new Blob([JSON.stringify({ app: "Social Studio", version: 3, exportedAt: new Date().toISOString(), ...state }, null, 2)], { type: "application/json" }),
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
["characterModal", "postModal", "repostModal", "exportModal", "syncModal"].forEach((id) =>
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

$("repostForm").addEventListener("submit", (e) => {
  e.preventDefault();
  createRepost({ asQuote: true });
});
$("repostOnlyBtn").onclick = () => createRepost({ asQuote: false });

$("clearReplyContextBtn").onclick = () => updateReplyContextUI("");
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
  const reply = e.target.closest("[data-reply-post]");
  if (reply) return openPostModal(null, null, reply.dataset.replyPost);
  const repost = e.target.closest("[data-repost-post]");
  if (repost) return openRepostModal(repost.dataset.repostPost);
  const like = e.target.closest("[data-like-post]");
  if (like) return likePost(like.dataset.likePost);
  const edit = e.target.closest("[data-edit-post]");
  if (edit) return openPostModal(edit.dataset.editPost);
  const del = e.target.closest("[data-delete-post]");
  if (del) return deletePost(del.dataset.deletePost);
  const exp = e.target.closest("[data-export-post]");
  if (exp) return openExportModal(exp.dataset.exportPost);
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
