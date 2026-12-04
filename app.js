const DB_NAME = "social-studio-db";
const STORE = "workspace";
const KEY = "main";
const THEME_KEY = "social-studio-theme";
const SETTINGS_KEY = "social-studio-settings";
const LAST_AUTHOR_KEY = "social-studio-last-author";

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
  views: "M8.75 21V3h2v18h-2zM18 21V8.5h2V21h-2zM4 21l.004-10h2L6 21H4zm9.248 0v-7h2v7h-2z",
  screen: "M4 5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.17l-1.24-1.35A2 2 0 0 0 14.12 3H9.88a2 2 0 0 0-1.47.65L7.17 5H4zm8 3.5A4.5 4.5 0 1 1 7.5 13 4.5 4.5 0 0 1 12 8.5zm0 2A2.5 2.5 0 1 0 14.5 13 2.5 2.5 0 0 0 12 10.5z",
  pin: "M7 4.5C7 3.12 8.12 2 9.5 2h5C15.88 2 17 3.12 17 4.5c0 .75-.34 1.43-.88 1.88l.88 5.12 2 2v1.5h-6v6l-1 1-1-1v-6H5v-1.5l2-2 .88-5.12C7.34 5.93 7 5.25 7 4.5z",
  lock: "M17.5 10H17V7c0-2.76-2.24-5-5-5S7 4.24 7 7v3h-.5C5.12 10 4 11.12 4 12.5v7C4 20.88 5.12 22 6.5 22h11c1.38 0 2.5-1.12 2.5-2.5v-7c0-1.38-1.12-2.5-2.5-2.5zM9 7c0-1.65 1.35-3 3-3s3 1.35 3 3v3H9V7z",
  link: "M10.59 13.41c.41.39.41 1.03 0 1.42-.39.39-1.03.39-1.42 0a5.003 5.003 0 0 1 0-7.07l3.54-3.54a5.003 5.003 0 0 1 7.07 0 5.003 5.003 0 0 1 0 7.07l-1.49 1.49c.01-.82-.12-1.64-.4-2.42l.47-.48a2.98 2.98 0 0 0 0-4.24 2.98 2.98 0 0 0-4.24 0l-3.53 3.53a2.98 2.98 0 0 0 0 4.24zm2.82-4.24c.39-.39 1.03-.39 1.42 0a5.003 5.003 0 0 1 0 7.07l-3.54 3.54a5.003 5.003 0 0 1-7.07 0 5.003 5.003 0 0 1 0-7.07l1.49-1.49c-.01.82.12 1.64.4 2.43l-.47.47a2.98 2.98 0 0 0 0 4.24 2.98 2.98 0 0 0 4.24 0l3.53-3.53a2.98 2.98 0 0 0 0-4.24.973.973 0 0 1 0-1.42z",
  edit: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z",
  trash: "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z",
  thread: "M12 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-1 5v4.17l-4.59 4.58A2 2 0 1 0 7.83 17.17L12 13l4.17 4.17a2 2 0 1 0 1.41-1.41L13 11.17V7h-2z",
  verifiedSeal: "M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34z",
  verifiedCheck: "M10.54 16.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z"
};

const iconSvg = (key) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${SVG_PATHS[key]}"/></svg>`;
const verifiedBadgeHtml = (c) =>
  c?.isVerified
    ? `<span class="verified-badge" title="Верифицированный аккаунт"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#1d9bf0" d="${SVG_PATHS.verifiedSeal}"/><path fill="#ffffff" d="${SVG_PATHS.verifiedCheck}"/></svg></span>`
    : "";
const lockBadgeHtml = (c) => (c?.isPrivate ? `<span class="lock-badge" title="Закрытый аккаунт">${iconSvg("lock")}</span>` : "");
const badgesHtml = (c) => `${verifiedBadgeHtml(c)}${lockBadgeHtml(c)}`;

let state = { characters: [], posts: [], deleted: { characters: [], posts: [] } };
let settings = { authorName: "", ghToken: "", autoSync: false, dirty: false };

let currentView = "feed";
let previousView = "feed";
let savedScroll = { feed: 0, profile: 0 };
let activeFilter = "all";
let activeCharFilter = "all";
let searchQuery = "";
let activeProfileId = null;
let activeProfileFilter = "all";
let activeDetailPostId = null;
let connectionsCharId = null;
let connectionsTab = "following";
let handledInitialUrl = false;
let openMenuEntryId = null;

let quickImages = [];
let detailReplyImages = [];
let characterAvatar = "";
let characterBanner = "";
let postImages = [];

let lightboxImages = [];
let lightboxIndex = 0;

let exportPostId = null;
let exportStyle = "twitter-light";
let exportMode = "single";
let exportPreviewUrl = "";
let exportBlob = null;

let hoverShowTimer = null;
let hoverHideTimer = null;
let hoverCharId = null;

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

function getPostImages(p) {
  if (!p) return [];
  if (Array.isArray(p.images) && p.images.length) return p.images.filter(Boolean).slice(0, 4);
  if (p.image) return [p.image];
  return [];
}

/* ---------- Rich Text (@mentions & #hashtags) ---------- */
const RICH_TOKEN_RE = /(^|[^\p{L}\p{N}_])([@#][\p{L}\p{N}_]{1,50})/gu;

function formatRichTextHtml(text = "") {
  const src = String(text);
  let out = "";
  let last = 0;
  for (const m of src.matchAll(RICH_TOKEN_RE)) {
    const prefix = m[1];
    const token = m[2];
    const start = m.index;
    out += escapeHtml(src.slice(last, start + prefix.length));
    if (token.startsWith("@")) {
      out += `<button type="button" class="rich-link" data-mention="${escapeHtml(token)}">${escapeHtml(token)}</button>`;
    } else {
      out += `<button type="button" class="rich-link" data-hashtag="${escapeHtml(token)}">${escapeHtml(token)}</button>`;
    }
    last = start + m[0].length;
  }
  out += escapeHtml(src.slice(last));
  return out.replace(/\n/g, "<br>");
}

function splitRichLine(lineText = "") {
  const src = String(lineText);
  const parts = [];
  let last = 0;
  for (const m of src.matchAll(RICH_TOKEN_RE)) {
    const prefix = m[1];
    const token = m[2];
    const start = m.index;
    const before = src.slice(last, start + prefix.length);
    if (before) parts.push({ text: before, accent: false });
    parts.push({ text: token, accent: true });
    last = start + m[0].length;
  }
  const tail = src.slice(last);
  if (tail) parts.push({ text: tail, accent: false });
  return parts;
}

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

  const sunSvg = `<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/>`;
  const moonSvg = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`;
  const iconEl = $("mobileThemeIcon");
  if (iconEl) {
    iconEl.innerHTML = t === "dim" ? sunSvg : moonSvg;
  }
}

/* ---------- Settings & Access Control ---------- */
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
function canWrite() {
  return Boolean(settings.ghToken && currentAuthor());
}
function canEditCharacter(c) {
  if (!canWrite() || !c) return false;
  if (c.shared) return true;
  if (!c.owner) return true;
  return c.owner.toLowerCase() === currentAuthor().toLowerCase();
}
function canViewPrivateCharacter(c) {
  if (!c?.isPrivate) return true;
  return canWrite();
}
function myCharacters() {
  if (!canWrite()) return [];
  return state.characters.filter(canEditCharacter);
}
function rememberLastAuthor(id) {
  if (id) localStorage.setItem(LAST_AUTHOR_KEY, id);
}
function getLastAuthorId(editable) {
  const saved = localStorage.getItem(LAST_AUTHOR_KEY);
  if (saved && editable.some((c) => c.id === saved)) return saved;
  return editable[0]?.id || "";
}

/* ---------- Character Connections (Подписки) ---------- */
function getStudioFollowing(charId) {
  const c = personById(charId);
  if (!c || !Array.isArray(c.followingIds)) return [];
  return c.followingIds.map(personById).filter(Boolean);
}
function getStudioFollowers(charId) {
  return state.characters.filter((other) => other.id !== charId && Array.isArray(other.followingIds) && other.followingIds.includes(charId));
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

async function addFilesToImageList(files, targetArr) {
  const list = [...(files || [])];
  if (!list.length) return;
  const free = 4 - targetArr.length;
  if (free <= 0) {
    showToast("Можно прикрепить максимум 4 фотографии.");
    return;
  }
  if (list.length > free) showToast(`Добавлены первые ${free} фото (максимум 4 в одном посте).`);
  for (const f of list.slice(0, free)) {
    const dataUrl = await resizeImageFile(f, 1400, 1400, 0.86);
    if (dataUrl) targetArr.push(dataUrl);
  }
}

function renderThumbStrip(containerId, arr, scope) {
  const el = $(containerId);
  if (!el) return;
  if (!arr.length) {
    el.innerHTML = "";
    el.classList.add("hidden");
    return;
  }
  el.classList.remove("hidden");
  el.innerHTML = arr
    .map(
      (src, i) => `<div class="thumb-item"><img src="${escapeHtml(displayImgSrc(src))}" alt=""><button type="button" class="thumb-remove" data-remove-thumb="${scope}:${i}" aria-label="Убрать фото">×</button></div>`
    )
    .join("");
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
  if (!canWrite()) return;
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
      if (!silent) showToast("В репозитории пока нет data/studio.json.");
      return false;
    }
    if (!canWrite() || (!settings.dirty && !state.characters.length && !state.posts.length)) {
      state = normalizeState(remote);
    } else {
      state = mergeStates(remote, state);
    }
    await persistLocal();
    render();
    tryHandleInitialUrl();
    if (!silent) showToast("Данные обновлены из GitHub");
    return true;
  } catch (e) {
    if (!silent) showToast("Не удалось загрузить из GitHub: " + e.message);
    return false;
  }
}

async function pushToGitHub({ silent = false } = {}) {
  if (!canWrite()) {
    if (!silent) {
      showToast("Войдите как автор (имя + токен) в «Вход / GitHub».");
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
    let imgCounter = 0;
    const uploadDataUrl = async (dataUrl, prefix, itemId) => {
      if (!dataUrl || !dataUrl.startsWith("data:image/")) return dataUrl;
      const match = dataUrl.match(/^data:image\/([a-zA-Z0-9+]+);base64,(.+)$/);
      if (!match) return dataUrl;
      const ext = match[1] === "png" ? "png" : "jpg";
      const filePath = `data/images/${prefix}-${itemId.slice(0, 10)}-${Date.now().toString(36)}-${(++imgCounter).toString(36)}.${ext}`;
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
      if (Array.isArray(p.images) && p.images.length) {
        for (let i = 0; i < p.images.length; i++) {
          if (p.images[i]?.startsWith("data:image/")) {
            p.images[i] = await uploadDataUrl(p.images[i], "pt", p.id);
          }
        }
        p.image = p.images[0] || "";
      } else if (p.image?.startsWith("data:image/")) {
        p.image = await uploadDataUrl(p.image, "pt", p.id);
      }
    }

    const jsonPayload = JSON.stringify({ app: "Social Studio", version: 4, updatedAt: new Date().toISOString(), ...merged }, null, 2);
    const jsonBlobRes = await ghApi("/git/blobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: jsonPayload, encoding: "utf-8" })
    });
    if (!jsonBlobRes.ok) throw new Error("Ошибка записи studio.json (проверьте права Contents: Read and write)");
    treeEntries.push({ path: "data/studio.json", mode: "100644", type: "blob", sha: (await jsonBlobRes.json()).sha });

    const treeRes = await ghApi("/git/trees", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ base_tree: baseTreeSha, tree: treeEntries })
    });
    if (!treeRes.ok) throw new Error("Не удалось собрать дерево файлов GitHub");

    const newCommitRes = await ghApi("/git/commits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: `Update studio data (${currentAuthor()})`,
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
  if (settings.autoSync && canWrite()) {
    autoSyncTimer = setTimeout(() => {
      if (settings.dirty) pushToGitHub({ silent: true });
    }, 8000);
  }
}

function updateSyncUI(mode = "") {
  const dot = $("syncStatusDot");
  const text = $("syncStatusText");
  const btn = $("syncNowBtn");
  const writable = canWrite();

  $("currentOwnerBadge").textContent = writable ? `Автор: ${currentAuthor()}` : "Чтение";
  dot.classList.remove("dirty", "error", "readonly");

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
    btn.classList.toggle("hidden", !writable);
    return;
  }

  if (writable) {
    btn.classList.remove("hidden");
    if (settings.dirty) {
      dot.classList.add("dirty");
      text.textContent = "Есть несохранённые правки";
    } else {
      text.textContent = "Синхронизировано с GitHub";
    }
  } else {
    dot.classList.add("readonly");
    btn.classList.add("hidden");
    text.textContent = "Режим просмотра";
  }
}

function updatePermissionsUI() {
  const writable = canWrite();
  if (!writable) activeCharFilter = "all";
  $("composerCard").classList.toggle("hidden", !writable);
  $("newPostTopBtn").classList.toggle("hidden", !writable || (currentView !== "feed" && currentView !== "profile"));
  $("addCharacterBtn").classList.toggle("hidden", !writable || currentView !== "characters");
  $("addCharacterRail").classList.toggle("hidden", !writable);
  $("importBtn").classList.toggle("hidden", !writable);
  $("charFilterTabs").classList.toggle("hidden", !writable);
}

/* ---------- Direct URLs & Clipboard ---------- */
async function copyDirectUrl(queryString, label = "Ссылка скопирована") {
  const url = `${location.origin}${location.pathname}${queryString}`;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
      showToast(label);
      return;
    }
  } catch (_) {}
  window.prompt("Скопируйте ссылку:", url);
}

function tryHandleInitialUrl() {
  if (handledInitialUrl) return;
  const params = new URLSearchParams(location.search);
  const postId = params.get("post");
  const charId = params.get("char");
  if (postId && postById(postId)) {
    handledInitialUrl = true;
    openPostDetail(postId);
  } else if (charId && personById(charId)) {
    handledInitialUrl = true;
    openProfile(charId);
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
function formatFullDate(value) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(d);
}
function personById(id) {
  return state.characters.find((c) => c.id === id);
}
function postById(id) {
  return state.posts.find((p) => p.id === id);
}
function canSeePost(entry) {
  if (!entry) return false;
  const author = personById(entry.authorId);
  if (author && !canViewPrivateCharacter(author)) return false;
  if (entry.type === "repost" && entry.repostOfId) {
    const orig = postById(entry.repostOfId);
    if (orig && !canViewPrivateCharacter(personById(orig.authorId))) return false;
  }
  return true;
}
function countRealReplies(id) {
  return state.posts.filter((p) => p.replyToId === id && canSeePost(p)).length;
}
function countRealReposts(id) {
  return state.posts.filter((p) => ((p.type === "repost" && p.repostOfId === id) || (p.type === "quote" && p.quoteOfId === id)) && canSeePost(p)).length;
}

function getThreadPosts(entryId) {
  let target = postById(entryId);
  if (!target) return [];
  if (target.type === "repost" && target.repostOfId) {
    const orig = postById(target.repostOfId);
    if (orig) target = orig;
  }
  if (!canSeePost(target)) return [];

  const ancestors = [];
  let cursor = target;
  const seen = new Set([target.id]);
  while (cursor.replyToId) {
    const parent = postById(cursor.replyToId);
    if (!parent || seen.has(parent.id) || !canSeePost(parent)) break;
    seen.add(parent.id);
    ancestors.unshift(parent);
    cursor = parent;
  }

  const descendants = [];
  const collectReplies = (pid) => {
    const direct = state.posts
      .filter((x) => x.replyToId === pid && x.type !== "repost" && canSeePost(x) && !seen.has(x.id))
      .sort((a, b) => new Date(a.date) - new Date(b.date));
    for (const r of direct) {
      seen.add(r.id);
      descendants.push(r);
      collectReplies(r.id);
    }
  };
  collectReplies(target.id);

  return [...ancestors, target, ...descendants].slice(0, 15);
}

function setView(view) {
  closePostMenu();
  hideHoverCard();
  currentView = view;
  $("feedView").classList.toggle("hidden", view !== "feed");
  $("charactersView").classList.toggle("hidden", view !== "characters");
  $("profileView").classList.toggle("hidden", view !== "profile");
  $("postDetailView").classList.toggle("hidden", view !== "detail");

  document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
  $("pageTitle").textContent =
    view === "feed" ? "Лента" : view === "characters" ? "Персонажи" : view === "detail" ? "Публикация" : (personById(activeProfileId)?.name || "Профиль");

  updatePermissionsUI();
  $("sidebar").classList.remove("open");
  if (view === "profile") renderProfile();
  if (view === "characters") renderCharacters();
  if (view === "detail") renderPostDetail();
}

function render() {
  updatePermissionsUI();
  renderFeed();
  renderMiniCharacters();
  renderCharacterOptions();
  renderCharacters();
  updateQuickComposerAvatar();
  if (currentView === "profile") renderProfile();
  if (currentView === "detail") renderPostDetail();
  if (!$("connectionsModal").classList.contains("hidden") && connectionsCharId) renderConnectionsList();
}

function updateQuickComposerAvatar() {
  const selectedId = $("quickAuthorSelect")?.value;
  const p = personById(selectedId) || myCharacters()[0];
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
        (c) => `<button class="mini-character" data-open-profile="${c.id}">${avatarHtml(c)}<div style="min-width:0"><strong>${escapeHtml(c.name)}${badgesHtml(c)}</strong><span>${escapeHtml(handleValue(c.handle))}${c.owner ? " · " + escapeHtml(c.owner) : ""}</span></div></button>`
      )
      .join("") || `<div style="font-size:11px;color:var(--muted)">Пока никого нет</div>`;
}

function syncSelectOptions(selectEl, optionsHtml, fallbackValue = "") {
  if (!selectEl) return;
  const prev = selectEl.value;
  if (selectEl.dataset.optsHtml !== optionsHtml) {
    selectEl.innerHTML = optionsHtml;
    selectEl.dataset.optsHtml = optionsHtml;
  }
  const hasPrev = prev && [...selectEl.options].some((o) => o.value === prev);
  const hasFallback = fallbackValue && [...selectEl.options].some((o) => o.value === fallbackValue);
  const target = hasPrev ? prev : hasFallback ? fallbackValue : selectEl.options[0]?.value || "";
  if (target && selectEl.value !== target) selectEl.value = target;
}

function renderCharacterOptions() {
  const filterHtml = `<option value="all">Все персонажи</option>` + state.characters.map((c) => `<option value="${c.id}">${escapeHtml(c.name)}${c.isPrivate ? " 🔒" : ""}</option>`).join("");
  syncSelectOptions($("authorFilter"), filterHtml, "all");

  const editable = myCharacters();
  const optionsHtml = (arr) => arr.map((c) => `<option value="${c.id}">${escapeHtml(c.name)} · ${escapeHtml(handleValue(c.handle))}</option>`).join("");
  const html = editable.length ? optionsHtml(editable) : `<option value="">Нет доступных персонажей</option>`;
  const preferred = getLastAuthorId(editable);

  syncSelectOptions($("postAuthor"), html, preferred);
  syncSelectOptions($("quickAuthorSelect"), html, preferred);
  syncSelectOptions($("detailReplyAuthor"), html, preferred);
  if (!$("repostModal").classList.contains("hidden")) {
    syncSelectOptions($("repostAuthorSelect"), html, preferred);
  }
}

function renderPostImagesHtml(images, postId) {
  if (!images.length) return "";
  if (images.length === 1) {
    const src = displayImgSrc(images[0]);
    return `<img class="post-image" src="${escapeHtml(src)}" alt="Изображение к публикации" data-zoom-post="${postId}" data-zoom-idx="0" onerror="window.__imgFallback(this,'${escapeHtml(images[0])}')">`;
  }
  return `<div class="media-grid media-grid-${images.length}">
    ${images
      .map(
        (img, idx) => `<img src="${escapeHtml(displayImgSrc(img))}" alt="Фото ${idx + 1}" data-zoom-post="${postId}" data-zoom-idx="${idx}" onerror="window.__imgFallback(this,'${escapeHtml(img)}')">`
      )
      .join("")}
  </div>`;
}

function renderQuotedCard(quoteId) {
  const q = postById(quoteId);
  if (!q) return `<div class="quoted-card"><div class="quoted-missing">Цитируемая публикация была удалена.</div></div>`;
  const qc = personById(q.authorId) || { id: "", name: "Неизвестный", handle: "user" };
  if (!canViewPrivateCharacter(qc)) {
    return `<div class="quoted-card"><div class="quoted-missing">🔒 Публикация из закрытого аккаунта.</div></div>`;
  }
  const qImages = getPostImages(q);
  let qMediaHtml = "";
  if (qImages.length === 1) {
    qMediaHtml = `<img class="quoted-image" src="${escapeHtml(displayImgSrc(qImages[0]))}" alt="" data-zoom-post="${q.id}" data-zoom-idx="0" onerror="window.__imgFallback(this,'${escapeHtml(qImages[0])}')">`;
  } else if (qImages.length > 1) {
    qMediaHtml = renderPostImagesHtml(qImages, q.id);
  }
  return `<div class="quoted-card" data-open-post="${q.id}">
    <div class="quoted-head">
      ${avatarHtml(qc, "avatar-sm")}
      <strong>${escapeHtml(qc.name)}${badgesHtml(qc)}</strong>
      <span>${escapeHtml(handleValue(qc.handle))} · ${escapeHtml(formatDate(q.date))}</span>
    </div>
    <div class="quoted-text">${formatRichTextHtml(q.text)}</div>
    ${qMediaHtml}
  </div>`;
}

function renderPostCard(entry, { isChild = false, hasNextInThread = false, showReplyContext = true, isFocused = false, clickable = true, isPinned = false } = {}) {
  const isPureRepost = entry.type === "repost" && entry.repostOfId;
  const reposter = isPureRepost ? personById(entry.authorId) || { id: "", name: "Неизвестный", handle: "user" } : null;
  const p = isPureRepost ? postById(entry.repostOfId) : entry;

  if (isPureRepost && !p) {
    return `<article class="post-card" data-post="${entry.id}">
      ${isPinned ? `<div class="pinned-banner">${iconSvg("pin")}<span>Закреплено</span></div>` : ""}
      <div class="repost-banner">${iconSvg("repost")}<span>${escapeHtml(reposter.name)} ретвитнул(а)</span></div>
      <div class="quoted-missing">Исходная публикация была удалена.</div>
      ${canEditCharacter(reposter) ? `<div style="margin-top:8px"><button class="text-button danger-link" data-delete-post="${entry.id}">Убрать ретвит</button></div>` : ""}
    </article>`;
  }

  const c = personById(p.authorId) || { id: "", name: "Неизвестный автор", handle: "user" };
  const images = getPostImages(p);
  const parentPost = p.replyToId ? postById(p.replyToId) : null;
  const parentAuthor = parentPost ? personById(parentPost.authorId) : null;

  const replyTotal = Math.max(Number(p.comments) || 0, countRealReplies(p.id));
  const repostTotal = Math.max(Number(p.reposts) || 0, countRealReposts(p.id));
  const likeTotal = Number(p.likes) || 0;
  const viewTotal = Number(p.views) || 0;

  const classes = ["post-card"];
  if (clickable && !isFocused) classes.push("is-clickable");
  if (isFocused) classes.push("is-focused");
  if (hasNextInThread) classes.push("in-thread-parent");
  if (isChild) classes.push("in-thread-child");

  return `<article class="${classes.join(" ")}" data-post="${entry.id}" ${clickable && !isFocused ? `data-open-post="${p.id}"` : ""}>
    ${isPinned ? `<div class="pinned-banner">${iconSvg("pin")}<span>Закреплено</span></div>` : ""}
    ${isPureRepost ? `<div class="repost-banner">${iconSvg("repost")}<span>${escapeHtml(reposter.name)} ретвитнул(а)</span></div>` : ""}
    <div class="post-grid">
      <div class="post-gutter">
        <button class="post-avatar-link" data-open-profile="${c.id}">${avatarHtml(c)}</button>
        ${hasNextInThread ? `<div class="thread-line"></div>` : ""}
      </div>
      <div class="post-body">
        <div class="post-head">
          <div class="post-author-inline">
            <button class="author-link" data-open-profile="${c.id}"><strong>${escapeHtml(c.name)}</strong>${badgesHtml(c)}</button>
            <span>${escapeHtml(handleValue(c.handle))}</span>
          </div>
          ${!isFocused ? `<time class="post-time">${escapeHtml(formatDate(p.date))}</time>` : ""}
          <button type="button" class="more-button" data-post-menu="${entry.id}" aria-label="Действия с постом">···</button>
        </div>
        ${showReplyContext && !isChild && parentAuthor ? `<div class="replying-to">В ответ <b>${escapeHtml(handleValue(parentAuthor.handle))}</b></div>` : ""}
        ${p.type === "reply" && !parentAuthor ? `<span class="post-type">ОТВЕТ</span>` : ""}
        <div class="post-text">${formatRichTextHtml(p.text)}</div>
        ${renderPostImagesHtml(images, p.id)}
        ${p.quoteOfId ? renderQuotedCard(p.quoteOfId) : ""}
        ${isFocused ? `<div class="detail-date-line">${escapeHtml(formatFullDate(p.date))}</div>` : ""}
        <div class="post-stats">
          <button type="button" class="stat-btn reply-btn" data-reply-post="${p.id}" title="Ответить">${iconSvg("reply")}<span>${replyTotal}</span></button>
          <button type="button" class="stat-btn repost-btn" data-repost-post="${p.id}" title="Ретвитнуть или цитировать">${iconSvg("repost")}<span>${repostTotal}</span></button>
          <button type="button" class="stat-btn like-btn" data-like-post="${p.id}" title="Лайк">${iconSvg("like")}<span>${likeTotal}</span></button>
          <span class="stat-btn views-stat" title="Просмотры">${iconSvg("views")}<span>${viewTotal}</span></span>
        </div>
      </div>
    </div>
  </article>`;
}

/* ---------- Post Action Menu (···) ---------- */
function closePostMenu() {
  openMenuEntryId = null;
  $("postMenu").classList.add("hidden");
  $("postMenu").innerHTML = "";
}

function openPostMenu(btn, entryId) {
  if (openMenuEntryId === entryId && !$("postMenu").classList.contains("hidden")) {
    closePostMenu();
    return;
  }
  const entry = postById(entryId);
  if (!entry) return;

  const isPureRepost = entry.type === "repost" && entry.repostOfId;
  const reposter = isPureRepost ? personById(entry.authorId) : null;
  const p = isPureRepost ? postById(entry.repostOfId) || entry : entry;
  const c = personById(p.authorId);
  const ownerChar = isPureRepost ? reposter : c;
  const editable = canEditCharacter(ownerChar);
  const pinnedHere = ownerChar?.pinnedPostId === entry.id;
  const hasThread = getThreadPosts(p.id).length > 1;

  let itemsHtml = "";
  if (editable && !isPureRepost) {
    itemsHtml += `<button type="button" class="post-menu-item" data-menu-action="edit" data-entry="${entry.id}" data-post-id="${p.id}">${iconSvg("edit")}<span>Редактировать</span></button>`;
  }
  if (editable) {
    itemsHtml += `<button type="button" class="post-menu-item" data-menu-action="pin" data-entry="${entry.id}" data-post-id="${p.id}">${iconSvg("pin")}<span>${pinnedHere ? "Открепить из профиля" : "Закрепить в профиле"}</span></button>`;
  }
  itemsHtml += `<button type="button" class="post-menu-item" data-menu-action="export-single" data-entry="${entry.id}" data-post-id="${p.id}">${iconSvg("screen")}<span>Скриншот поста</span></button>`;
  if (hasThread) {
    itemsHtml += `<button type="button" class="post-menu-item" data-menu-action="export-thread" data-entry="${entry.id}" data-post-id="${p.id}">${iconSvg("thread")}<span>Скриншот всей ветки</span></button>`;
  }
  itemsHtml += `<button type="button" class="post-menu-item" data-menu-action="share" data-entry="${entry.id}" data-post-id="${p.id}">${iconSvg("link")}<span>Скопировать ссылку</span></button>`;
  if (editable) {
    itemsHtml += `<button type="button" class="post-menu-item danger" data-menu-action="delete" data-entry="${entry.id}" data-post-id="${p.id}">${iconSvg("trash")}<span>Удалить</span></button>`;
  }

  const menu = $("postMenu");
  menu.innerHTML = itemsHtml;
  menu.classList.remove("hidden");
  openMenuEntryId = entryId;

  const rect = btn.getBoundingClientRect();
  const mw = menu.offsetWidth || 215;
  const mh = menu.offsetHeight || 160;
  const left = Math.min(window.innerWidth - mw - 12, Math.max(12, rect.right - mw));
  const top = rect.bottom + mh + 12 > window.innerHeight ? Math.max(12, rect.top - mh - 6) : rect.bottom + 6;
  menu.style.left = `${left}px`;
  menu.style.top = `${top}px`;
}

/* ---------- Hover Card (мини-карточка при наведении) ---------- */
function hideHoverCard() {
  clearTimeout(hoverShowTimer);
  clearTimeout(hoverHideTimer);
  hoverCharId = null;
  $("hoverCard").classList.add("hidden");
}

function scheduleHideHoverCard() {
  clearTimeout(hoverShowTimer);
  clearTimeout(hoverHideTimer);
  hoverHideTimer = setTimeout(hideHoverCard, 200);
}

function showHoverCardFor(triggerEl, charObj) {
  if (!charObj) return;
  const card = $("hoverCard");
  const studioFollowing = getStudioFollowing(charObj.id);
  const studioFollowers = getStudioFollowers(charObj.id);
  const displayFollowing = Math.max(Number(charObj.following) || 0, studioFollowing.length);
  const displayFollowers = Math.max(Number(charObj.followers) || 0, studioFollowers.length);

  card.dataset.hoverProfile = charObj.id;
  card.innerHTML = `
    <div class="hover-card-cover" style="${charObj.banner ? `background-image:url('${escapeHtml(displayImgSrc(charObj.banner))}')` : ""}"></div>
    <div class="hover-card-body">
      <div class="hover-card-av">${avatarHtml(charObj)}</div>
      <div class="hover-card-name">${escapeHtml(charObj.name)}${badgesHtml(charObj)}</div>
      <div class="hover-card-handle">${escapeHtml(handleValue(charObj.handle))}</div>
      ${charObj.bio ? `<div class="hover-card-bio">${escapeHtml(charObj.bio)}</div>` : ""}
      <div class="hover-card-stats">
        <span><b>${displayFollowing}</b> в читаемых</span>
        <span><b>${displayFollowers}</b> читателей</span>
      </div>
    </div>
  `;
  card.classList.remove("hidden");
  hoverCharId = charObj.id;

  const rect = triggerEl.getBoundingClientRect();
  const cw = card.offsetWidth || 280;
  const ch = card.offsetHeight || 200;
  const left = Math.min(window.innerWidth - cw - 12, Math.max(12, rect.left));
  const top = rect.bottom + ch + 12 > window.innerHeight ? Math.max(12, rect.top - ch - 8) : rect.bottom + 8;
  card.style.left = `${left}px`;
  card.style.top = `${top}px`;
}

function matchesSearch(entry, q) {
  if (!q) return true;
  const needle = q.toLowerCase();
  const isPureRepost = entry.type === "repost" && entry.repostOfId;
  const p = isPureRepost ? postById(entry.repostOfId) : entry;
  if (!p) return false;
  const c = personById(p.authorId);
  const quoted = p.quoteOfId ? postById(p.quoteOfId) : null;
  const qChar = quoted ? personById(quoted.authorId) : null;
  const hay = [
    p.text || "",
    c?.name || "",
    handleValue(c?.handle || ""),
    quoted?.text || "",
    qChar?.name || "",
    handleValue(qChar?.handle || "")
  ]
    .join(" ")
    .toLowerCase();
  return hay.includes(needle);
}

function renderFeed() {
  const author = $("authorFilter").value || "all";
  const allById = new Map(state.posts.map((p) => [p.id, p]));
  let posts = state.posts.filter(canSeePost);

  if (author !== "all") {
    posts = posts.filter((p) => p.authorId === author);
  }
  if (searchQuery.trim()) {
    posts = posts.filter((p) => matchesSearch(p, searchQuery.trim()));
  } else if (activeFilter === "all") {
    posts = posts.filter((p) => !(p.replyToId && allById.has(p.replyToId) && p.type !== "repost"));
  }
  if (activeFilter === "replies") {
    posts = posts.filter((p) => p.type === "reply");
  }

  posts.sort((a, b) => new Date(b.date) - new Date(a.date));

  if (!posts.length) {
    const writable = canWrite();
    $("feedList").innerHTML = `<div class="empty-state"><div class="empty-icon"><svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg></div><strong>${
      searchQuery.trim() ? "Ничего не найдено" : state.posts.length ? "Здесь пока пусто" : "Лента пока пуста"
    }</strong><p>${
      searchQuery.trim()
        ? `По запросу «${escapeHtml(searchQuery)}» записей нет.`
        : writable
        ? state.characters.length
          ? "Создайте первую публикацию — она появится в этой ленте."
          : "Сначала добавьте персонажа, от имени которого можно будет публиковать записи."
        : "Здесь появятся открытые публикации персонажей."
    }</p>${writable && !state.characters.length ? '<button class="primary-button small" id="emptyAddCharacter">＋ Создать персонажа</button>' : ""}</div>`;
    const b = $("emptyAddCharacter");
    if (b) b.onclick = () => openCharacterModal();
    return;
  }

  $("feedList").innerHTML = posts.map((p) => renderPostCard(p, { showReplyContext: true, clickable: true })).join("");
}

function setSearchQuery(q) {
  searchQuery = q;
  $("feedSearchInput").value = q;
  $("clearSearchBtn").classList.toggle("hidden", !q);
  if (currentView !== "feed") setView("feed");
  else renderFeed();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- Post Detail View ---------- */
function openPostDetail(postId) {
  let target = postById(postId);
  if (!target) return;
  if (target.type === "repost" && target.repostOfId) {
    const orig = postById(target.repostOfId);
    if (orig) target = orig;
  }
  if (!canSeePost(target)) {
    showToast("Этот аккаунт закрыт. Войдите как автор для просмотра.");
    return;
  }
  if (currentView === "feed" || currentView === "profile") {
    savedScroll[currentView] = window.scrollY;
    previousView = currentView;
  }
  activeDetailPostId = target.id;
  setView("detail");
  window.scrollTo(0, 0);
}

function updateDetailReplyAvatar() {
  const sel = $("detailReplyAuthor")?.value;
  const p = personById(sel) || myCharacters()[0];
  const el = $("detailReplyAvatar");
  if (!el) return;
  if (!p) {
    el.outerHTML = `<div class="avatar avatar-placeholder" id="detailReplyAvatar">?</div>`;
    return;
  }
  el.outerHTML = p.avatar
    ? `<img id="detailReplyAvatar" class="avatar" src="${escapeHtml(displayImgSrc(p.avatar))}" alt="" onerror="window.__imgFallback(this,'${escapeHtml(p.avatar)}')">`
    : `<div id="detailReplyAvatar" class="avatar avatar-placeholder">${escapeHtml(initials(p.name))}</div>`;
}

function renderReplyTree(parentId, isTopLevel = true) {
  const direct = state.posts
    .filter((p) => p.replyToId === parentId && p.type !== "repost" && canSeePost(p))
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  let html = "";
  for (const r of direct) {
    const subReplies = state.posts
      .filter((x) => x.replyToId === r.id && x.type !== "repost" && canSeePost(x))
      .sort((a, b) => new Date(a.date) - new Date(b.date));
    const hasKids = subReplies.length > 0;
    html += renderPostCard(r, { isChild: !isTopLevel, hasNextInThread: hasKids, showReplyContext: false, clickable: true });
    if (hasKids) html += renderReplyTree(r.id, false);
  }
  return html;
}

function renderPostDetail() {
  const focused = postById(activeDetailPostId);
  if (!focused || !canSeePost(focused)) {
    setView(previousView || "feed");
    return;
  }

  const threadLen = getThreadPosts(focused.id).length;
  $("detailExportThreadBtn").classList.toggle("hidden", threadLen <= 1);

  const ancestors = [];
  let cursor = focused;
  const seen = new Set([focused.id]);
  while (cursor.replyToId) {
    const parent = postById(cursor.replyToId);
    if (!parent || seen.has(parent.id) || !canSeePost(parent)) break;
    seen.add(parent.id);
    ancestors.unshift(parent);
    cursor = parent;
  }

  const ancestorsHtml = ancestors
    .map((a, idx) => renderPostCard(a, { isChild: idx > 0, hasNextInThread: true, showReplyContext: false, clickable: true }))
    .join("");

  const focusedHtml = renderPostCard(focused, {
    isChild: ancestors.length > 0,
    hasNextInThread: false,
    showReplyContext: false,
    isFocused: true,
    clickable: false
  });

  $("detailThreadList").innerHTML = ancestorsHtml + focusedHtml;

  const editable = myCharacters();
  const canReplyInline = canWrite() && editable.length > 0;
  $("detailReplyBox").classList.toggle("hidden", !canReplyInline);
  if (canReplyInline) {
    updateDetailReplyAvatar();
    renderThumbStrip("detailReplyPreviews", detailReplyImages, "detail");
  }

  const repliesHtml = renderReplyTree(focused.id, true);
  const replyCount = countRealReplies(focused.id);
  $("detailCommentsList").innerHTML = repliesHtml
    ? `<div class="comments-section-label">КОММЕНТАРИИ (${replyCount})</div>${repliesHtml}`
    : `<div class="empty-state" style="margin:16px"><strong>Пока нет комментариев</strong><p>${
        canReplyInline ? "Напишите первый ответ выше, чтобы начать ветку." : "У этой публикации пока нет ответов."
      }</p></div>`;
}

async function submitDetailReply() {
  if (!canWrite()) return;
  const parent = postById(activeDetailPostId);
  if (!parent) return;
  const editable = myCharacters();
  if (!editable.length) {
    showToast("Сначала создайте своего персонажа.");
    return;
  }
  const text = $("detailReplyText").value.trim();
  if (!text) {
    showToast("Напишите текст ответа.");
    return;
  }
  const authorId = $("detailReplyAuthor").value || getLastAuthorId(editable);
  rememberLastAuthor(authorId);
  const now = new Date().toISOString();
  state.posts.push({
    id: uid(),
    authorId,
    text,
    date: now,
    updatedAt: now,
    type: "reply",
    replyToId: parent.id,
    likes: 0,
    reposts: 0,
    views: 0,
    comments: 0,
    images: [...detailReplyImages],
    image: detailReplyImages[0] || ""
  });
  $("detailReplyText").value = "";
  detailReplyImages = [];
  $("detailReplyImage").value = "";
  $("detailReplyImageName").textContent = "";
  renderThumbStrip("detailReplyPreviews", detailReplyImages, "detail");
  await markChanged();
  render();
  showToast("Ответ добавлен");
}

function renderCharacterCard(c) {
  const me = currentAuthor().toLowerCase();
  const count = state.posts.filter((p) => p.authorId === c.id).length;
  const editable = canEditCharacter(c);
  const ownerLabel = c.shared ? "Общий персонаж" : c.owner ? `Автор: ${c.owner}` : "Без автора";
  const isMine = canWrite() && (!c.owner || c.owner.toLowerCase() === me);
  const displayFollowers = Math.max(Number(c.followers) || 0, getStudioFollowers(c.id).length);

  return `<article class="character-card">
    <div class="character-card-top">
      <button class="post-avatar-link" data-open-profile="${c.id}">${avatarHtml(c)}</button>
      <div style="min-width:0">
        <h3><button class="author-link" data-open-profile="${c.id}">${escapeHtml(c.name)}${badgesHtml(c)}</button></h3>
        <span class="handle">${escapeHtml(handleValue(c.handle))}</span>
        ${canWrite() ? `<span class="owner-badge ${isMine ? "mine" : ""}">${escapeHtml(ownerLabel)}</span>` : ""}
      </div>
    </div>
    <p class="bio">${escapeHtml(c.bio || "Описание пока не добавлено.")}</p>
    <div class="character-meta">${count} записей · ${displayFollowers} читателей</div>
    <div class="character-card-actions">
      <button class="outline-button" data-open-profile="${c.id}">Аккаунт</button>
      ${editable ? `<button class="outline-button" data-edit-character="${c.id}">Изменить</button>` : ""}
      ${editable ? `<button class="outline-button" data-write-character="${c.id}">Написать</button>` : ""}
    </div>
  </article>`;
}

function renderCharacters() {
  const grid = $("characterGrid");
  const writable = canWrite();

  if (!writable) {
    grid.className = "character-groups";
    if (!state.characters.length) {
      grid.innerHTML = `<div class="empty-state"><div class="empty-icon"><svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div><strong>Пока нет персонажей</strong><p>Персонажи появятся здесь после публикации автором.</p></div>`;
      return;
    }

    const groups = new Map();
    for (const c of state.characters) {
      const ownerName = (c.owner || "").trim();
      const key = ownerName ? ownerName.toLowerCase() : "__none__";
      if (!groups.has(key)) {
        groups.set(key, { label: ownerName ? `Автор: ${ownerName}` : "Персонажи архива", items: [] });
      }
      groups.get(key).items.push(c);
    }

    grid.innerHTML = [...groups.values()]
      .map(
        (g) => `<section class="character-group">
          <div class="character-group-head">
            <h2>${escapeHtml(g.label)}</h2>
            <span class="character-group-count">${g.items.length}</span>
          </div>
          <div class="character-grid">${g.items.map(renderCharacterCard).join("")}</div>
        </section>`
      )
      .join("");
    return;
  }

  grid.className = "character-grid";
  let list = [...state.characters];
  const me = currentAuthor().toLowerCase();
  if (activeCharFilter === "mine") list = list.filter((c) => canEditCharacter(c));
  else if (activeCharFilter === "others") list = list.filter((c) => c.owner && (!me || c.owner.toLowerCase() !== me));

  grid.innerHTML =
    list.map(renderCharacterCard).join("") ||
    `<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon"><svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div><strong>Пока нет персонажей</strong><p>Создайте профиль — и он появится в вашей коллекции.</p><button class="primary-button small" id="firstCharacterBtn">＋ Создать персонажа</button></div>`;
  const b = $("firstCharacterBtn");
  if (b) b.onclick = () => openCharacterModal();
}

function openProfile(id) {
  if (!personById(id)) return;
  hideHoverCard();
  if (currentView === "feed") {
    savedScroll.feed = window.scrollY;
  }
  activeProfileId = id;
  activeProfileFilter = "all";
  setView("profile");
  document.querySelectorAll("[data-profile-filter]").forEach((b) => b.classList.toggle("active", b.dataset.profileFilter === activeProfileFilter));
  window.scrollTo(0, 0);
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
  $("profileName").innerHTML = `${escapeHtml(c.name)}${badgesHtml(c)}`;
  $("profileHandle").textContent = handleValue(c.handle);
  $("profileBio").innerHTML = formatRichTextHtml(c.bio || "");

  const posts = state.posts.filter((p) => p.authorId === c.id);
  const studioFollowing = getStudioFollowing(c.id);
  const studioFollowers = getStudioFollowers(c.id);
  const displayFollowing = Math.max(Number(c.following) || 0, studioFollowing.length);
  const displayFollowers = Math.max(Number(c.followers) || 0, studioFollowers.length);

  $("profilePostsCount").textContent = posts.length;
  $("profileFollowing").textContent = displayFollowing;
  $("profileFollowers").textContent = displayFollowers;

  const followedByEl = $("profileFollowedByLine");
  if (studioFollowers.length) {
    const names = studioFollowers.slice(0, 2).map((x) => x.name).join(", ");
    const rest = studioFollowers.length > 2 ? ` и ещё ${studioFollowers.length - 2}` : "";
    followedByEl.textContent = `В читаемых у: ${names}${rest}`;
  } else {
    followedByEl.textContent = editable ? "Настроить подписки и связи между персонажами →" : "Пока не в читаемых у персонажей студии";
  }

  if (!canViewPrivateCharacter(c)) {
    $("profileFeed").innerHTML = `<div class="empty-state" style="margin:16px"><div class="empty-icon">🔒</div><strong>Этот аккаунт закрыт</strong><p>Публикации видны только авторам. Войдите через «Вход / GitHub», чтобы просматривать закрытый профиль.</p></div>`;
    return;
  }

  if (activeProfileFilter === "media") {
    const mediaPosts = posts
      .filter((p) => p.type !== "repost" && getPostImages(p).length > 0)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
    if (!mediaPosts.length) {
      $("profileFeed").innerHTML = `<div class="empty-state" style="margin:16px"><strong>Пока нет фотографий</strong><p>Фотографии из публикаций ${escapeHtml(c.name)} появятся здесь.</p></div>`;
      return;
    }
    $("profileFeed").innerHTML = `<div class="profile-media-grid">${mediaPosts
      .map((p) => {
        const imgs = getPostImages(p);
        return `<button type="button" class="profile-media-tile" data-open-post="${p.id}">
          <img src="${escapeHtml(displayImgSrc(imgs[0]))}" alt="" onerror="window.__imgFallback(this,'${escapeHtml(imgs[0])}')">
          ${imgs.length > 1 ? `<span class="media-multi-badge">${imgs.length}</span>` : ""}
        </button>`;
      })
      .join("")}</div>`;
    return;
  }

  let shown = posts;
  if (activeProfileFilter === "all") {
    shown = posts.filter((p) => p.type !== "reply");
  } else if (activeProfileFilter === "replies") {
    shown = posts.filter((p) => p.type === "reply");
  }
  shown.sort((a, b) => new Date(b.date) - new Date(a.date));

  let html = "";
  const pinnedPost = activeProfileFilter !== "replies" && c.pinnedPostId ? shown.find((p) => p.id === c.pinnedPostId) : null;
  if (pinnedPost) {
    html += renderPostCard(pinnedPost, { showReplyContext: true, clickable: true, isPinned: true });
    shown = shown.filter((p) => p.id !== pinnedPost.id);
  }
  html += shown.map((p) => renderPostCard(p, { showReplyContext: true, clickable: true })).join("");

  $("profileFeed").innerHTML = html || `<div class="empty-state" style="margin:16px"><strong>Пока нет записей</strong><p>Публикации ${escapeHtml(c.name)} появятся здесь.</p></div>`;
}

/* ---------- Connections Modal (Читает / Читатели) ---------- */
function openConnectionsModal(charId, tab = "following") {
  const c = personById(charId);
  if (!c) return;
  connectionsCharId = charId;
  connectionsTab = tab;
  $("connectionsModalTitle").textContent = c.name;
  renderConnectionsList();
  $("connectionsModal").classList.remove("hidden");
}

function renderConnectionsList() {
  const c = personById(connectionsCharId);
  if (!c) return;

  document.querySelectorAll("[data-conn-tab]").forEach((b) => {
    b.classList.toggle("active", b.dataset.connTab === connectionsTab);
  });

  const editable = canEditCharacter(c);
  const followingIds = new Set(Array.isArray(c.followingIds) ? c.followingIds : []);
  const others = state.characters.filter((x) => x.id !== c.id);
  const container = $("connectionsList");

  if (connectionsTab === "following") {
    let items = editable ? others : others.filter((x) => followingIds.has(x.id));
    items.sort((a, b) => Number(followingIds.has(b.id)) - Number(followingIds.has(a.id)));

    if (!items.length) {
      container.innerHTML = `<div class="empty-state" style="margin:0"><p>${
        editable ? "Пока нет других персонажей, чтобы подписаться." : "Пока никого из персонажей студии не читает."
      }</p></div>`;
      return;
    }

    container.innerHTML = items
      .map((other) => {
        const isSub = followingIds.has(other.id);
        return `<div class="connection-row">
          <button type="button" class="connection-person" data-jump-profile="${other.id}">
            ${avatarHtml(other)}
            <div style="min-width:0">
              <strong>${escapeHtml(other.name)}${badgesHtml(other)}</strong>
              <span>${escapeHtml(handleValue(other.handle))}</span>
            </div>
          </button>
          ${
            editable
              ? `<button type="button" class="${isSub ? "primary-button small" : "outline-button"}" data-toggle-follow="${other.id}">${
                  isSub ? "Читает ✓" : "＋ Читать"
                }</button>`
              : ""
          }
        </div>`;
      })
      .join("");
  } else {
    const followers = getStudioFollowers(c.id);
    if (!followers.length) {
      container.innerHTML = `<div class="empty-state" style="margin:0"><p>Пока никто из персонажей студии не подписан.</p></div>`;
      return;
    }
    container.innerHTML = followers
      .map(
        (other) => `<div class="connection-row">
          <button type="button" class="connection-person" data-jump-profile="${other.id}">
            ${avatarHtml(other)}
            <div style="min-width:0">
              <strong>${escapeHtml(other.name)}${badgesHtml(other)}</strong>
              <span>${escapeHtml(handleValue(other.handle))}</span>
            </div>
          </button>
        </div>`
      )
      .join("");
  }
}

async function toggleFollowCharacter(targetId) {
  if (!requireWriteAccess()) return;
  const c = personById(connectionsCharId);
  if (!c || !canEditCharacter(c)) return;
  const set = new Set(Array.isArray(c.followingIds) ? c.followingIds : []);
  if (set.has(targetId)) set.delete(targetId);
  else set.add(targetId);
  c.followingIds = [...set];
  c.updatedAt = new Date().toISOString();
  await markChanged();
  render();
}

/* ---------- Pinning ---------- */
async function togglePinPost(entryId) {
  if (!requireWriteAccess()) return;
  const entry = postById(entryId);
  if (!entry) return;
  const c = personById(entry.authorId);
  if (!c || !canEditCharacter(c)) return;

  const isAlreadyPinned = c.pinnedPostId === entry.id;
  c.pinnedPostId = isAlreadyPinned ? "" : entry.id;
  c.updatedAt = new Date().toISOString();
  await markChanged();
  render();
  showToast(isAlreadyPinned ? "Публикация откреплена" : "Закреплено в профиле персонажа");
}

/* ---------- Modals: Character, Post, Reply & Repost ---------- */
function requireWriteAccess() {
  if (canWrite()) return true;
  showToast("Режим просмотра: войдите через «Вход / GitHub» (имя + токен).");
  return false;
}

function openCharacterModal(id = null) {
  if (!requireWriteAccess()) return;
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
  $("characterVerified").checked = !!c?.isVerified;
  $("characterPrivate").checked = !!c?.isPrivate;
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
  if (!requireWriteAccess()) return;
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

  const validExplicit = authorId && editable.some((c) => c.id === authorId) ? authorId : "";
  const quickSel = $("quickAuthorSelect").value;
  const validQuick = quickSel && editable.some((c) => c.id === quickSel) ? quickSel : "";
  const chosenAuthor = p ? p.authorId : (validExplicit || validQuick || getLastAuthorId(editable));

  $("postAuthor").value = chosenAuthor;
  $("postText").value = p?.text || "";
  $("postDate").value = p ? toLocalInput(p.date) : toLocalInput(new Date());
  const finalReplyId = p ? p.replyToId || "" : replyToId || "";
  $("postType").value = p ? p.type : finalReplyId ? "reply" : "post";
  $("postLikes").value = p?.likes ?? 0;
  $("postReposts").value = p?.reposts ?? 0;
  $("postViews").value = p?.views ?? 0;
  $("postComments").value = p?.comments ?? 0;
  const charObj = personById(chosenAuthor);
  $("postPinned").checked = Boolean(p && charObj?.pinnedPostId === p.id);

  postImages = [...getPostImages(p)];
  updatePostImageUI();
  updateReplyContextUI(finalReplyId);

  $("postModalTitle").textContent = p ? "Редактировать публикацию" : finalReplyId ? "Ответить в ветку" : "Новая публикация";
  $("postModal").classList.remove("hidden");
  $("postText").focus();
}

function updatePostImageUI() {
  $("postImageLabel").textContent = postImages.length >= 4
    ? "Прикреплено максимум (4 фото)"
    : postImages.length
    ? `Прикрепить ещё фото (${postImages.length}/4)`
    : "Прикрепить изображения (до 4)";
  renderThumbStrip("postImagePreviews", postImages, "post");
}

function toLocalInput(value) {
  const d = new Date(value);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

async function saveCharacter(e) {
  e.preventDefault();
  if (!requireWriteAccess()) return;
  const id = $("characterId").value;
  const existing = id ? personById(id) : null;
  const data = {
    ...(existing || {}),
    id: id || uid(),
    name: $("characterName").value.trim(),
    handle: handleValue($("characterHandle").value),
    bio: $("characterBio").value.trim(),
    avatar: characterAvatar,
    banner: characterBanner,
    followers: Math.max(0, Number($("characterFollowers").value) || 0),
    following: Math.max(0, Number($("characterFollowing").value) || 0),
    isVerified: $("characterVerified").checked,
    isPrivate: $("characterPrivate").checked,
    shared: $("characterShared").checked,
    owner: existing?.owner || currentAuthor(),
    followingIds: Array.isArray(existing?.followingIds) ? existing.followingIds : [],
    updatedAt: new Date().toISOString()
  };
  if (!data.name) return;
  if (id) state.characters = state.characters.map((c) => (c.id === id ? data : c));
  else {
    state.characters.push(data);
    rememberLastAuthor(data.id);
  }
  await markChanged();
  $("characterModal").classList.add("hidden");
  render();
  showToast(id ? "Профиль обновлён" : "Персонаж создан");
}

async function savePost(e) {
  e.preventDefault();
  if (!requireWriteAccess()) return;
  const id = $("postId").value;
  const existing = id ? postById(id) : null;
  const replyToId = $("postReplyToId").value || "";
  const now = new Date().toISOString();
  const chosenAuthor = $("postAuthor").value;
  if (!id && chosenAuthor) rememberLastAuthor(chosenAuthor);
  const data = {
    ...(existing || {}),
    id: id || uid(),
    authorId: chosenAuthor,
    text: $("postText").value.trim(),
    date: new Date($("postDate").value || Date.now()).toISOString(),
    type: $("postType").value,
    replyToId: replyToId || undefined,
    likes: Math.max(0, Number($("postLikes").value) || 0),
    reposts: Math.max(0, Number($("postReposts").value) || 0),
    views: Math.max(0, Number($("postViews").value) || 0),
    comments: Math.max(0, Number($("postComments").value) || 0),
    images: [...postImages],
    image: postImages[0] || "",
    updatedAt: now
  };
  if (!data.text) {
    showToast("Добавьте текст публикации.");
    return;
  }
  if (id) state.posts = state.posts.map((p) => (p.id === id ? data : p));
  else state.posts.push(data);

  const authorChar = personById(data.authorId);
  if (authorChar) {
    if ($("postPinned").checked) {
      authorChar.pinnedPostId = data.id;
      authorChar.updatedAt = now;
    } else if (authorChar.pinnedPostId === data.id) {
      authorChar.pinnedPostId = "";
      authorChar.updatedAt = now;
    }
  }

  await markChanged();
  $("postModal").classList.add("hidden");
  render();
  showToast(id ? "Публикация обновлена" : replyToId ? "Ответ добавлен" : "Опубликовано");
}

async function quickPublish() {
  if (!requireWriteAccess()) return;
  const editable = myCharacters();
  if (!editable.length) {
    showToast("Сначала создайте персонажа.");
    openCharacterModal();
    return;
  }
  const authorId = $("quickAuthorSelect").value || getLastAuthorId(editable);
  const text = $("quickPostText").value.trim();
  if (!text) {
    showToast("Напишите текст публикации.");
    return;
  }
  rememberLastAuthor(authorId);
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
    images: [...quickImages],
    image: quickImages[0] || ""
  });
  $("quickPostText").value = "";
  quickImages = [];
  $("quickPostImage").value = "";
  $("quickImageName").textContent = "";
  renderThumbStrip("quickImagePreviews", quickImages, "quick");
  await markChanged();
  render();
  showToast("Публикация добавлена в ленту");
}

/* ---------- Quick Like & Repost/Quote Modal ---------- */
async function likePost(id) {
  if (!requireWriteAccess()) return;
  const p = postById(id);
  if (!p) return;
  p.likes = (Number(p.likes) || 0) + 1;
  p.updatedAt = new Date().toISOString();
  await markChanged();
  render();
}

function openRepostModal(targetId) {
  if (!requireWriteAccess()) return;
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
  const html = editable.map((c) => `<option value="${c.id}">${escapeHtml(c.name)} · ${escapeHtml(handleValue(c.handle))}</option>`).join("");
  syncSelectOptions($("repostAuthorSelect"), html, getLastAuthorId(editable));
  $("repostAuthorSelect").value = getLastAuthorId(editable);
  $("repostPreviewSnippet").innerHTML = `<strong>${escapeHtml(tc.name)} ${escapeHtml(handleValue(tc.handle))}</strong>${escapeHtml((target.text || "").slice(0, 140))}${target.text?.length > 140 ? "…" : ""}`;
  $("repostModal").classList.remove("hidden");
  $("repostQuoteText").focus();
}

async function createRepost({ asQuote }) {
  if (!requireWriteAccess()) return;
  const targetId = $("repostTargetId").value;
  const authorId = $("repostAuthorSelect").value;
  const quoteText = $("repostQuoteText").value.trim();
  if (!targetId || !authorId) return;
  if (asQuote && !quoteText) {
    showToast("Напишите комментарий для цитаты или нажмите «Просто ретвит».");
    return;
  }
  rememberLastAuthor(authorId);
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
      images: [],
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
  if (!requireWriteAccess()) return;
  const entry = postById(id);
  if (!entry || !canEditCharacter(personById(entry.authorId))) return;
  if (!confirm("Удалить эту запись?")) return;
  const now = new Date().toISOString();
  state.posts = state.posts.filter((x) => x.id !== id);
  state.deleted.posts.push({ id, deletedAt: now });
  for (const c of state.characters) {
    if (c.pinnedPostId === id) {
      c.pinnedPostId = "";
      c.updatedAt = now;
    }
  }
  await markChanged();
  if (activeDetailPostId === id) {
    const target = previousView === "profile" && activeProfileId ? "profile" : "feed";
    setView(target);
    requestAnimationFrame(() => window.scrollTo(0, savedScroll[target] || 0));
  }
  render();
  showToast("Удалено");
}

async function deleteCharacter(id) {
  if (!requireWriteAccess()) return;
  const c = personById(id);
  if (!c || !canEditCharacter(c)) return;
  if (!confirm(`Удалить персонажа «${c.name}»? Его публикации тоже будут удалены.`)) return;
  const now = new Date().toISOString();
  const removedPostIds = state.posts.filter((p) => p.authorId === id).map((p) => p.id);
  state.characters = state.characters.filter((x) => x.id !== id);
  state.posts = state.posts.filter((p) => p.authorId !== id);
  for (const other of state.characters) {
    if (Array.isArray(other.followingIds) && other.followingIds.includes(id)) {
      other.followingIds = other.followingIds.filter((fid) => fid !== id);
      other.updatedAt = now;
    }
  }
  state.deleted.characters.push({ id, deletedAt: now });
  removedPostIds.forEach((pid) => state.deleted.posts.push({ id: pid, deletedAt: now }));
  await markChanged();
  $("characterModal").classList.add("hidden");
  if (activeProfileId === id) setView("characters");
  render();
  showToast("Персонаж удалён");
}

/* ---------- PNG Export Modal + Single & Thread Canvas ---------- */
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
    threadLine: "#cfd9de",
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
    threadLine: "#3d5466",
    avatarBg: "#1e2732",
    avatarInk: "#1d9bf0",
    font: "-apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif",
    radius: 16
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
  ctx.fill(new Path2D(pathData), "evenodd");
  ctx.restore();
}

function drawCanvasVerified(ctx, x, y, size) {
  drawCanvasIcon(ctx, SVG_PATHS.verifiedSeal, x, y, size, "#1d9bf0");
  drawCanvasIcon(ctx, SVG_PATHS.verifiedCheck, x, y, size, "#ffffff");
}

function drawImageCover(ctx, img, x, y, w, h) {
  const scale = Math.max(w / img.width, h / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}

function drawMediaCollageOnCanvas(ctx, imgs, x, y, totalW, totalH, radius, borderCol) {
  if (!imgs.length) return;
  const gap = 5;
  ctx.save();
  drawRoundRect(ctx, x, y, totalW, totalH, radius);
  ctx.clip();

  if (imgs.length === 1) {
    ctx.drawImage(imgs[0], x, y, totalW, totalH);
  } else if (imgs.length === 2) {
    const colW = (totalW - gap) / 2;
    drawImageCover(ctx, imgs[0], x, y, colW, totalH);
    drawImageCover(ctx, imgs[1], x + colW + gap, y, colW, totalH);
  } else if (imgs.length === 3) {
    const colW = (totalW - gap) / 2;
    const rowH = (totalH - gap) / 2;
    drawImageCover(ctx, imgs[0], x, y, colW, totalH);
    drawImageCover(ctx, imgs[1], x + colW + gap, y, colW, rowH);
    drawImageCover(ctx, imgs[2], x + colW + gap, y + rowH + gap, colW, rowH);
  } else {
    const colW = (totalW - gap) / 2;
    const rowH = (totalH - gap) / 2;
    drawImageCover(ctx, imgs[0], x, y, colW, rowH);
    drawImageCover(ctx, imgs[1], x + colW + gap, y, colW, rowH);
    drawImageCover(ctx, imgs[2], x, y + rowH + gap, colW, rowH);
    drawImageCover(ctx, imgs[3], x + colW + gap, y + rowH + gap, colW, rowH);
  }
  ctx.restore();

  drawRoundRect(ctx, x, y, totalW, totalH, radius);
  ctx.lineWidth = 1;
  ctx.strokeStyle = borderCol;
  ctx.stroke();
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

function drawRichLine(ctx, line, x, y, pal) {
  let lx = x;
  for (const seg of splitRichLine(line)) {
    ctx.fillStyle = seg.accent ? pal.accent : pal.ink;
    ctx.fillText(seg.text, lx, y);
    lx += ctx.measureText(seg.text).width;
  }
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
  const rawQuotedPost = p.quoteOfId ? postById(p.quoteOfId) : null;
  const quotedAuthor = rawQuotedPost ? personById(rawQuotedPost.authorId) || { name: "Unknown", handle: "user" } : null;
  const quotedPost = rawQuotedPost && canViewPrivateCharacter(quotedAuthor) ? rawQuotedPost : null;

  const width = 900;
  const outerPad = 28;
  const innerPad = 56;
  const contentW = width - innerPad * 2;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  const textFont = `25px ${pal.font}`;
  const lines = wrapText(ctx, p.text || "", contentW, textFont);
  const quoteLines = quotedPost && quotedPost.text
    ? wrapText(ctx, quotedPost.text, contentW - 44, `20px ${pal.font}`).slice(0, 6)
    : [];

  const mainImageSrcs = getPostImages(p);
  const quoteImageSrcs = quotedPost ? getPostImages(quotedPost) : [];

  const [loadedMainImgs, avatar, quoteAvatar, loadedQuoteImgs] = await Promise.all([
    Promise.all(mainImageSrcs.map(loadImgForCanvas)),
    c.avatar ? loadImgForCanvas(c.avatar) : null,
    quotedPost && quotedAuthor?.avatar ? loadImgForCanvas(quotedAuthor.avatar) : null,
    Promise.all(quoteImageSrcs.map(loadImgForCanvas))
  ]);

  const validMainImgs = loadedMainImgs.filter(Boolean);
  const validQuoteImgs = loadedQuoteImgs.filter(Boolean);

  const repostBannerH = isPureRepost ? 36 : 0;
  const headerH = 74;
  const replyLineH = parentAuthor || p.type === "reply" ? 32 : 10;
  const lineH = 38;
  const textHeight = Math.max(1, lines.length) * lineH;

  let drawImgW = 0;
  let drawImgH = 0;
  if (validMainImgs.length === 1) {
    const imgScale = Math.min(contentW / validMainImgs[0].width, 640 / validMainImgs[0].height);
    drawImgW = Math.round(validMainImgs[0].width * imgScale);
    drawImgH = Math.round(validMainImgs[0].height * imgScale);
  } else if (validMainImgs.length > 1) {
    drawImgW = contentW;
    drawImgH = validMainImgs.length === 2 ? 360 : 440;
  }
  const imgBlockH = validMainImgs.length ? drawImgH + 24 : 0;

  let drawQuoteImgW = 0;
  let drawQuoteImgH = 0;
  const quoteMaxImgW = contentW - 40;
  if (validQuoteImgs.length === 1) {
    const qScale = Math.min(quoteMaxImgW / validQuoteImgs[0].width, 360 / validQuoteImgs[0].height);
    drawQuoteImgW = Math.round(validQuoteImgs[0].width * qScale);
    drawQuoteImgH = Math.round(validQuoteImgs[0].height * qScale);
  } else if (validQuoteImgs.length > 1) {
    drawQuoteImgW = quoteMaxImgW;
    drawQuoteImgH = validQuoteImgs.length === 2 ? 260 : 320;
  }

  let qH = 0;
  let quoteBoxH = 0;
  if (quotedPost && quotedAuthor) {
    const quoteTextOffset = quoteLines.length ? 20 + quoteLines.length * 29 : 12;
    const quoteImgOffset = validQuoteImgs.length ? (quoteLines.length ? -8 : 0) + drawQuoteImgH + 20 : -4;
    qH = 46 + quoteTextOffset + quoteImgOffset;
    quoteBoxH = qH + 18;
  }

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

  if (isPureRepost && reposter) {
    drawCanvasIcon(ctx, SVG_PATHS.repost, innerPad + 22, topY - 2, 18, pal.muted);
    ctx.fillStyle = pal.muted;
    ctx.font = `bold 16px ${pal.font}`;
    ctx.fillText(`${reposter.name} ретвитнул(а)`, innerPad + 48, topY + 13);
    topY += repostBannerH;
  }

  const avX = innerPad + 28;
  const avY = topY + 28;
  ctx.save();
  ctx.beginPath();
  ctx.arc(avX, avY, 28, 0, Math.PI * 2);
  ctx.fillStyle = pal.avatarBg;
  ctx.fill();
  ctx.clip();
  if (avatar) {
    drawImageCover(ctx, avatar, avX - 28, avY - 28, 56, 56);
  } else {
    ctx.fillStyle = pal.avatarInk;
    ctx.font = `bold 20px ${pal.font}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(initials(c.name), avX, avY + 1);
  }
  ctx.restore();

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = pal.ink;
  ctx.font = `bold 22px ${pal.font}`;
  ctx.fillText(c.name, innerPad + 72, topY + 23);
  let badgeX = innerPad + 78 + ctx.measureText(c.name).width;
  if (c.isVerified) {
    drawCanvasVerified(ctx, badgeX, topY + 4, 21);
    badgeX += 24;
  }
  if (c.isPrivate) {
    drawCanvasIcon(ctx, SVG_PATHS.lock, badgeX, topY + 5, 19, pal.muted);
  }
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

  ctx.font = textFont;
  for (const line of lines) {
    drawRichLine(ctx, line, innerPad, y + 24, pal);
    y += lineH;
  }

  if (validMainImgs.length) {
    const imgY = y + 14;
    drawMediaCollageOnCanvas(ctx, validMainImgs, innerPad, imgY, drawImgW, drawImgH, 16, pal.cardBorder);
    y = imgY + drawImgH + 10;
  }

  if (quotedPost && quotedAuthor) {
    const qY = y + 12;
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
      drawImageCover(ctx, quoteAvatar, qAvX - 13, qAvY - 13, 26, 26);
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
    let qHandleOffset = 58 + ctx.measureText(quotedAuthor.name).width;
    if (quotedAuthor.isPrivate) {
      drawCanvasIcon(ctx, SVG_PATHS.lock, innerPad + qHandleOffset, qY + 19, 15, pal.muted);
      qHandleOffset += 18;
    }
    if (quotedAuthor.isVerified) {
      drawCanvasVerified(ctx, innerPad + qHandleOffset, qY + 18, 17);
      qHandleOffset += 20;
    }
    ctx.fillStyle = pal.muted;
    ctx.font = `16px ${pal.font}`;
    ctx.fillText(" " + handleValue(quotedAuthor.handle), innerPad + qHandleOffset, qY + 33);

    let qInnerY = qY + 46;
    if (quoteLines.length) {
      qInnerY += 20;
      ctx.font = `20px ${pal.font}`;
      for (const ql of quoteLines) {
        drawRichLine(ctx, ql, innerPad + 20, qInnerY, pal);
        qInnerY += 29;
      }
    } else {
      qInnerY += 12;
    }

    if (validQuoteImgs.length) {
      const qImgY = qInnerY - (quoteLines.length ? 8 : 0);
      drawMediaCollageOnCanvas(ctx, validQuoteImgs, innerPad + 20, qImgY, drawQuoteImgW, drawQuoteImgH, 12, pal.cardBorder);
    }

    y = qY + qH + 6;
  }

  ctx.fillStyle = pal.muted;
  ctx.font = `16px ${pal.font}`;
  ctx.fillText(formatDate(p.date), innerPad, y + 26);

  ctx.strokeStyle = pal.line;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(innerPad, y + 42);
  ctx.lineTo(width - innerPad, y + 42);
  ctx.stroke();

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

async function renderThreadToBlob(entryId, styleKey) {
  const items = getThreadPosts(entryId);
  if (items.length <= 1) return renderPostToBlob(entryId, styleKey);

  const pal = EXPORT_PALETTES[styleKey] || EXPORT_PALETTES["twitter-light"];
  const width = 900;
  const outerPad = 28;
  const innerPad = 48;
  const avR = 24;
  const avCenterX = innerPad + avR;
  const textX = innerPad + avR * 2 + 16;
  const contentW = width - innerPad - textX;

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const textFont = `22px ${pal.font}`;
  const lineH = 33;

  const avatarCache = new Map();
  const uniqueCharIds = [...new Set(items.map((p) => p.authorId))];
  await Promise.all(
    uniqueCharIds.map(async (cid) => {
      const c = personById(cid);
      if (c?.avatar) avatarCache.set(cid, await loadImgForCanvas(c.avatar));
    })
  );

  const prepared = await Promise.all(
    items.map(async (p) => {
      const c = personById(p.authorId) || { name: "Unknown", handle: "user" };
      const lines = wrapText(ctx, p.text || "", contentW, textFont);
      const imgs = (await Promise.all(getPostImages(p).map(loadImgForCanvas))).filter(Boolean);
      const rawQ = p.quoteOfId ? postById(p.quoteOfId) : null;
      const qAuthor = rawQ ? personById(rawQ.authorId) || { name: "Unknown", handle: "user" } : null;
      const qPost = rawQ && canViewPrivateCharacter(qAuthor) ? rawQ : null;
      const qLines = qPost && qPost.text ? wrapText(ctx, qPost.text, contentW - 36, `18px ${pal.font}`).slice(0, 4) : [];
      const qImgs = qPost ? (await Promise.all(getPostImages(qPost).map(loadImgForCanvas))).filter(Boolean) : [];
      return { p, c, lines, imgs, qPost, qAuthor, qLines, qImgs };
    })
  );

  let curY = outerPad + 28;
  const layouts = prepared.map((item, idx) => {
    const startY = curY;
    const avCenterY = startY + avR;

    const headerH = 32;
    const textH = Math.max(1, item.lines.length) * lineH;

    let imgW = 0;
    let imgH = 0;
    if (item.imgs.length === 1) {
      const sc = Math.min(contentW / item.imgs[0].width, 460 / item.imgs[0].height);
      imgW = Math.round(item.imgs[0].width * sc);
      imgH = Math.round(item.imgs[0].height * sc);
    } else if (item.imgs.length > 1) {
      imgW = contentW;
      imgH = item.imgs.length === 2 ? 280 : 350;
    }
    const imgBlockH = item.imgs.length ? imgH + 14 : 0;

    let qImgW = 0;
    let qImgH = 0;
    const qMaxW = contentW - 32;
    if (item.qImgs.length === 1) {
      const sc = Math.min(qMaxW / item.qImgs[0].width, 260 / item.qImgs[0].height);
      qImgW = Math.round(item.qImgs[0].width * sc);
      qImgH = Math.round(item.qImgs[0].height * sc);
    } else if (item.qImgs.length > 1) {
      qImgW = qMaxW;
      qImgH = 200;
    }

    let qH = 0;
    let quoteBlockH = 0;
    if (item.qPost && item.qAuthor) {
      const qTextOff = item.qLines.length ? 16 + item.qLines.length * 25 : 10;
      const qImgOff = item.qImgs.length ? (item.qLines.length ? -4 : 0) + qImgH + 16 : -2;
      qH = 40 + qTextOff + qImgOff;
      quoteBlockH = qH + 14;
    }

    const statsH = 38;
    const blockH = Math.max(avR * 2, headerH + textH + imgBlockH + quoteBlockH + statsH);
    const gapAfter = idx < prepared.length - 1 ? 20 : 12;
    curY = startY + blockH + gapAfter;

    return { ...item, startY, avCenterY, headerH, textH, imgW, imgH, imgBlockH, qH, quoteBlockH, qImgW, qImgH, blockH };
  });

  const height = curY + outerPad + 12;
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

  ctx.strokeStyle = pal.threadLine;
  ctx.lineWidth = 2.5;
  for (let i = 0; i < layouts.length - 1; i++) {
    ctx.beginPath();
    ctx.moveTo(avCenterX, layouts[i].avCenterY + avR + 5);
    ctx.lineTo(avCenterX, layouts[i + 1].avCenterY - avR - 5);
    ctx.stroke();
  }

  for (const lay of layouts) {
    const { p, c, lines, imgs, qPost, qAuthor, qLines, qImgs, startY, avCenterY } = lay;
    const avImg = avatarCache.get(c.id);

    ctx.save();
    ctx.beginPath();
    ctx.arc(avCenterX, avCenterY, avR, 0, Math.PI * 2);
    ctx.fillStyle = pal.avatarBg;
    ctx.fill();
    ctx.clip();
    if (avImg) {
      drawImageCover(ctx, avImg, avCenterX - avR, avCenterY - avR, avR * 2, avR * 2);
    } else {
      ctx.fillStyle = pal.avatarInk;
      ctx.font = `bold 17px ${pal.font}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(initials(c.name), avCenterX, avCenterY + 1);
    }
    ctx.restore();

    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = pal.ink;
    ctx.font = `bold 19px ${pal.font}`;
    ctx.fillText(c.name, textX, startY + 20);
    let hx = textX + ctx.measureText(c.name).width + 5;
    if (c.isVerified) {
      drawCanvasVerified(ctx, hx, startY + 3, 18);
      hx += 21;
    }
    if (c.isPrivate) {
      drawCanvasIcon(ctx, SVG_PATHS.lock, hx, startY + 4, 16, pal.muted);
      hx += 19;
    }
    ctx.fillStyle = pal.muted;
    ctx.font = `15px ${pal.font}`;
    ctx.fillText(`${handleValue(c.handle)} · ${formatDate(p.date)}`, hx + 2, startY + 20);

    let y = startY + lay.headerH;
    ctx.font = textFont;
    for (const line of lines) {
      drawRichLine(ctx, line, textX, y + 20, pal);
      y += lineH;
    }

    if (imgs.length) {
      const imgY = y + 8;
      drawMediaCollageOnCanvas(ctx, imgs, textX, imgY, lay.imgW, lay.imgH, 14, pal.cardBorder);
      y = imgY + lay.imgH + 6;
    }

    if (qPost && qAuthor) {
      const qY = y + 8;
      drawRoundRect(ctx, textX, qY, contentW, lay.qH, 12);
      ctx.fillStyle = pal.quoteBg;
      ctx.fill();
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = pal.cardBorder;
      ctx.stroke();

      ctx.fillStyle = pal.ink;
      ctx.font = `bold 15px ${pal.font}`;
      ctx.fillText(qAuthor.name, textX + 14, qY + 25);
      const qnW = ctx.measureText(qAuthor.name).width;
      ctx.fillStyle = pal.muted;
      ctx.font = `14px ${pal.font}`;
      ctx.fillText(" " + handleValue(qAuthor.handle), textX + 18 + qnW, qY + 25);

      let qiy = qY + 40;
      if (qLines.length) {
        qiy += 14;
        ctx.font = `18px ${pal.font}`;
        for (const ql of qLines) {
          drawRichLine(ctx, ql, textX + 14, qiy, pal);
          qiy += 25;
        }
      } else {
        qiy += 10;
      }
      if (qImgs.length) {
        const qImgY = qiy - (qLines.length ? 4 : 0);
        drawMediaCollageOnCanvas(ctx, qImgs, textX + 14, qImgY, lay.qImgW, lay.qImgH, 10, pal.cardBorder);
      }
      y = qY + lay.qH + 6;
    }

    const sy = y + 10;
    const stats = [
      { icon: "reply", val: Math.max(Number(p.comments) || 0, countRealReplies(p.id)) },
      { icon: "repost", val: Math.max(Number(p.reposts) || 0, countRealReposts(p.id)) },
      { icon: "like", val: Number(p.likes) || 0 },
      { icon: "views", val: Number(p.views) || 0 }
    ];
    let sx = textX;
    ctx.font = `15px ${pal.font}`;
    for (const st of stats) {
      drawCanvasIcon(ctx, SVG_PATHS[st.icon], sx, sy, 18, pal.muted);
      ctx.fillStyle = pal.muted;
      ctx.fillText(String(st.val), sx + 24, sy + 14);
      sx += 100;
    }
  }

  return await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
}

async function refreshExportPreview() {
  if (!exportPostId) return;
  document.querySelectorAll("[data-export-style]").forEach((b) => {
    b.classList.toggle("active", b.dataset.exportStyle === exportStyle);
  });
  document.querySelectorAll("[data-export-mode]").forEach((b) => {
    b.classList.toggle("active", b.dataset.exportMode === exportMode);
  });
  const blob = exportMode === "thread" ? await renderThreadToBlob(exportPostId, exportStyle) : await renderPostToBlob(exportPostId, exportStyle);
  if (!blob) return;
  exportBlob = blob;
  if (exportPreviewUrl) URL.revokeObjectURL(exportPreviewUrl);
  exportPreviewUrl = URL.createObjectURL(blob);
  $("exportPreviewImg").src = exportPreviewUrl;
}

async function openExportModal(id, mode = "single") {
  exportPostId = id;
  exportStyle = getTheme() === "dim" ? "twitter-dim" : "twitter-light";
  const threadCount = getThreadPosts(id).length;
  exportMode = mode === "thread" && threadCount > 1 ? "thread" : "single";
  $("exportThreadCount").textContent = threadCount;
  $("exportModeBar").classList.toggle("hidden", threadCount <= 1);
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
  const name = $("authorNameInput").value.trim();
  const token = $("ghTokenInput").value.trim();
  if (token && !name) {
    showToast("Укажите ваше имя автора, чтобы сохранять от своего имени.");
    $("authorNameInput").focus();
    return;
  }
  settings.authorName = name;
  settings.ghToken = token;
  settings.autoSync = $("autoSyncInput").checked;
  saveSettings();
  $("syncModal").classList.add("hidden");
  render();
  showToast(canWrite() ? `Вы вошли как ${name}` : "Включён режим просмотра");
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
    else showToast("Репозиторий доступен только для чтения (нет токена).");
  } catch (e) {
    showToast("Проверка не удалась: " + e.message);
  }
}

/* ---------- Lightbox (с перелистыванием) ---------- */
function showLightboxSlide() {
  if (!lightboxImages.length) return;
  const raw = lightboxImages[lightboxIndex];
  $("lightboxImg").src = displayImgSrc(raw);
  const multi = lightboxImages.length > 1;
  $("lightboxPrev").classList.toggle("hidden", !multi);
  $("lightboxNext").classList.toggle("hidden", !multi);
}

function openLightboxForPost(postId, idx = 0) {
  const p = postById(postId);
  const imgs = getPostImages(p);
  if (!imgs.length) return;
  lightboxImages = imgs;
  lightboxIndex = Math.max(0, Math.min(idx, imgs.length - 1));
  showLightboxSlide();
  $("lightboxModal").classList.remove("hidden");
}

/* ---------- Backup JSON ---------- */
async function exportProject() {
  await persistLocal();
  downloadBlob(
    new Blob([JSON.stringify({ app: "Social Studio", version: 4, exportedAt: new Date().toISOString(), ...state }, null, 2)], { type: "application/json" }),
    "social-studio-backup.json"
  );
  showToast("Резервная копия подготовлена");
}

async function importProject(file) {
  if (!requireWriteAccess()) return;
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
document.querySelectorAll(".brand").forEach((el) =>
  el.addEventListener("click", (e) => {
    e.preventDefault();
    setView("feed");
    window.scrollTo({ top: 0, behavior: "smooth" });
  })
);
document.querySelectorAll("[data-view]").forEach((b) => b.addEventListener("click", () => setView(b.dataset.view)));
document.querySelectorAll("[data-set-theme]").forEach((b) => b.addEventListener("click", () => applyTheme(b.dataset.setTheme)));
$("mobileThemeBtn").onclick = () => applyTheme(getTheme() === "dim" ? "light" : "dim");
$("mobileHelpBtn").onclick = () => $("helpModal").classList.remove("hidden");
$("sidebarHelpBtn").onclick = () => {
  $("sidebar").classList.remove("open");
  $("helpModal").classList.remove("hidden");
};

document.querySelectorAll(".close-modal").forEach((b) => b.addEventListener("click", () => b.closest(".modal-backdrop").classList.add("hidden")));
["characterModal", "postModal", "repostModal", "exportModal", "syncModal", "connectionsModal", "helpModal"].forEach((id) =>
  $(id).addEventListener("click", (e) => {
    if (e.target.id === id) e.target.classList.add("hidden");
  })
);
$("lightboxCloseBtn").onclick = () => $("lightboxModal").classList.add("hidden");
$("lightboxPrev").onclick = (e) => {
  e.stopPropagation();
  lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
  showLightboxSlide();
};
$("lightboxNext").onclick = (e) => {
  e.stopPropagation();
  lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
  showLightboxSlide();
};
$("lightboxModal").addEventListener("click", (e) => {
  if (e.target.id === "lightboxModal") $("lightboxModal").classList.add("hidden");
});

$("newPostTopBtn").onclick = () => openPostModal(null, currentView === "profile" ? activeProfileId : null);
$("addCharacterBtn").onclick = () => openCharacterModal();
$("addCharacterRail").onclick = () => openCharacterModal();
$("quickPostBtn").onclick = quickPublish;

$("quickAuthorSelect").addEventListener("change", (e) => {
  rememberLastAuthor(e.target.value);
  updateQuickComposerAvatar();
});
$("postAuthor").addEventListener("change", (e) => {
  if (!$("postId").value) rememberLastAuthor(e.target.value);
});
$("detailReplyAuthor").addEventListener("change", (e) => {
  rememberLastAuthor(e.target.value);
  updateDetailReplyAvatar();
});
$("repostAuthorSelect").addEventListener("change", (e) => {
  rememberLastAuthor(e.target.value);
});

$("feedSearchInput").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  $("clearSearchBtn").classList.toggle("hidden", !searchQuery);
  renderFeed();
});
$("clearSearchBtn").onclick = () => setSearchQuery("");

$("detailReplySubmitBtn").onclick = submitDetailReply;
$("detailExportThreadBtn").onclick = () => {
  if (activeDetailPostId) openExportModal(activeDetailPostId, "thread");
};
$("detailBackBtn").onclick = () => {
  const target = previousView === "profile" && activeProfileId ? "profile" : "feed";
  setView(target);
  requestAnimationFrame(() => window.scrollTo(0, savedScroll[target] || 0));
};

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
    await addFilesToImageList(e.target.files, postImages);
    updatePostImageUI();
  } catch (err) {
    showToast(err.message);
  }
  e.target.value = "";
});

$("quickPostImage").addEventListener("change", async (e) => {
  try {
    await addFilesToImageList(e.target.files, quickImages);
    renderThumbStrip("quickImagePreviews", quickImages, "quick");
    $("quickImageName").textContent = quickImages.length ? `Фото: ${quickImages.length}/4` : "";
  } catch (err) {
    showToast(err.message);
  }
  e.target.value = "";
});

$("detailReplyImage").addEventListener("change", async (e) => {
  try {
    await addFilesToImageList(e.target.files, detailReplyImages);
    renderThumbStrip("detailReplyPreviews", detailReplyImages, "detail");
    $("detailReplyImageName").textContent = detailReplyImages.length ? `Фото: ${detailReplyImages.length}/4` : "";
  } catch (err) {
    showToast(err.message);
  }
  e.target.value = "";
});

document.addEventListener("click", (e) => {
  const rm = e.target.closest("[data-remove-thumb]");
  if (rm) {
    const [scope, idxStr] = rm.dataset.removeThumb.split(":");
    const idx = Number(idxStr);
    if (scope === "quick") {
      quickImages.splice(idx, 1);
      renderThumbStrip("quickImagePreviews", quickImages, "quick");
      $("quickImageName").textContent = quickImages.length ? `Фото: ${quickImages.length}/4` : "";
    } else if (scope === "post") {
      postImages.splice(idx, 1);
      updatePostImageUI();
    } else if (scope === "detail") {
      detailReplyImages.splice(idx, 1);
      renderThumbStrip("detailReplyPreviews", detailReplyImages, "detail");
      $("detailReplyImageName").textContent = detailReplyImages.length ? `Фото: ${detailReplyImages.length}/4` : "";
    }
    return;
  }

  if (!e.target.closest("#postMenu") && !e.target.closest("[data-post-menu]")) {
    closePostMenu();
  }
});

$("postMenu").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-menu-action]");
  if (!btn) return;
  const { menuAction, entry, postId } = btn.dataset;
  closePostMenu();
  if (menuAction === "edit") openPostModal(postId);
  else if (menuAction === "pin") togglePinPost(entry);
  else if (menuAction === "export-single") openExportModal(entry, "single");
  else if (menuAction === "export-thread") openExportModal(postId, "thread");
  else if (menuAction === "share") copyDirectUrl(`?post=${encodeURIComponent(postId)}`, "Ссылка на пост скопирована!");
  else if (menuAction === "delete") deletePost(entry);
});

window.addEventListener("scroll", () => {
  if (!$("postMenu").classList.contains("hidden")) closePostMenu();
}, { passive: true });

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closePostMenu();
    hideHoverCard();
  }
});

/* ---------- Hover Card Events (Desktop) ---------- */
if (window.matchMedia && window.matchMedia("(hover: hover)").matches) {
  document.addEventListener("mouseover", (e) => {
    if (e.target.closest("#hoverCard")) {
      clearTimeout(hoverHideTimer);
      return;
    }
    const trigger = e.target.closest("[data-open-profile], [data-mention]");
    if (!trigger) return;

    let charObj = null;
    if (trigger.dataset.openProfile) {
      charObj = personById(trigger.dataset.openProfile);
    } else if (trigger.dataset.mention) {
      const h = trigger.dataset.mention.toLowerCase();
      charObj = state.characters.find((c) => handleValue(c.handle).toLowerCase() === h);
    }
    if (!charObj) return;
    if (hoverCharId === charObj.id && !$("hoverCard").classList.contains("hidden")) {
      clearTimeout(hoverHideTimer);
      return;
    }
    clearTimeout(hoverShowTimer);
    clearTimeout(hoverHideTimer);
    hoverShowTimer = setTimeout(() => showHoverCardFor(trigger, charObj), 320);
  });

  document.addEventListener("mouseout", (e) => {
    if (e.target.closest("#hoverCard") || e.target.closest("[data-open-profile], [data-mention]")) {
      scheduleHideHoverCard();
    }
  });

  $("hoverCard").addEventListener("click", () => {
    const cid = $("hoverCard").dataset.hoverProfile;
    if (cid) openProfile(cid);
  });
}

$("profileBackBtn").onclick = () => {
  setView("feed");
  requestAnimationFrame(() => window.scrollTo(0, savedScroll.feed || 0));
};
$("profileShareBtn").onclick = () => {
  if (activeProfileId) copyDirectUrl(`?char=${encodeURIComponent(activeProfileId)}`, "Ссылка на профиль скопирована!");
};
$("profileEditBtn").onclick = () => openCharacterModal(activeProfileId);
$("profileWriteBtn").onclick = () => openPostModal(null, activeProfileId);
$("profileFollowingBtn").onclick = () => openConnectionsModal(activeProfileId, "following");
$("profileFollowersBtn").onclick = () => openConnectionsModal(activeProfileId, "followers");
$("profileFollowedByLine").onclick = () => openConnectionsModal(activeProfileId, getStudioFollowers(activeProfileId).length ? "followers" : "following");

$("connectionsModal").addEventListener("click", (e) => {
  const tabBtn = e.target.closest("[data-conn-tab]");
  if (tabBtn) {
    connectionsTab = tabBtn.dataset.connTab;
    renderConnectionsList();
    return;
  }
  const toggleBtn = e.target.closest("[data-toggle-follow]");
  if (toggleBtn) {
    toggleFollowCharacter(toggleBtn.dataset.toggleFollow);
    return;
  }
  const jumpBtn = e.target.closest("[data-jump-profile]");
  if (jumpBtn) {
    $("connectionsModal").classList.add("hidden");
    openProfile(jumpBtn.dataset.jumpProfile);
  }
});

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

function handleRichLinkClick(e) {
  const mention = e.target.closest("[data-mention]");
  if (mention) {
    e.stopPropagation();
    const targetHandle = mention.dataset.mention.toLowerCase();
    const found = state.characters.find((c) => handleValue(c.handle).toLowerCase() === targetHandle);
    if (found) openProfile(found.id);
    else setSearchQuery(mention.dataset.mention);
    return true;
  }
  const hashtag = e.target.closest("[data-hashtag]");
  if (hashtag) {
    e.stopPropagation();
    setSearchQuery(hashtag.dataset.hashtag);
    return true;
  }
  return false;
}

function handlePostContainerClick(e) {
  if (handleRichLinkClick(e)) return;

  const menuBtn = e.target.closest("[data-post-menu]");
  if (menuBtn) {
    e.stopPropagation();
    openPostMenu(menuBtn, menuBtn.dataset.postMenu);
    return;
  }
  const zoomPost = e.target.closest("[data-zoom-post]");
  if (zoomPost) {
    e.stopPropagation();
    openLightboxForPost(zoomPost.dataset.zoomPost, Number(zoomPost.dataset.zoomIdx) || 0);
    return;
  }
  const profile = e.target.closest("[data-open-profile]");
  if (profile) {
    e.stopPropagation();
    openProfile(profile.dataset.openProfile);
    return;
  }
  const reply = e.target.closest("[data-reply-post]");
  if (reply) {
    e.stopPropagation();
    if (!canWrite()) openPostDetail(reply.dataset.replyPost);
    else openPostModal(null, null, reply.dataset.replyPost);
    return;
  }
  const repost = e.target.closest("[data-repost-post]");
  if (repost) {
    e.stopPropagation();
    openRepostModal(repost.dataset.repostPost);
    return;
  }
  const like = e.target.closest("[data-like-post]");
  if (like) {
    e.stopPropagation();
    likePost(like.dataset.likePost);
    return;
  }
  const openPost = e.target.closest("[data-open-post]");
  if (openPost) {
    openPostDetail(openPost.dataset.openPost);
  }
}

$("feedList").addEventListener("click", handlePostContainerClick);
$("profileFeed").addEventListener("click", handlePostContainerClick);
$("detailThreadList").addEventListener("click", handlePostContainerClick);
$("detailCommentsList").addEventListener("click", handlePostContainerClick);
$("profileBio").addEventListener("click", handleRichLinkClick);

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
  if (pill) {
    exportStyle = pill.dataset.exportStyle;
    await refreshExportPreview();
    return;
  }
  const modePill = e.target.closest("[data-export-mode]");
  if (modePill) {
    exportMode = modePill.dataset.exportMode;
    await refreshExportPreview();
  }
});
$("exportDownloadBtn").onclick = () => {
  if (!exportBlob || !exportPostId) return;
  const suffix = exportMode === "thread" ? "thread" : "post";
  downloadBlob(exportBlob, `${suffix}-${exportPostId.slice(0, 8)}-${exportStyle}.png`);
  showToast("Скриншот скачан!");
};

$("openSyncModalBtn").onclick = openSyncModal;
$("syncNowBtn").onclick = () => pushToGitHub();
$("refreshRemoteBtn").onclick = () => pullFromGitHub();
$("testSyncBtn").onclick = testSyncConnection;
$("clearTokenBtn").onclick = () => {
  settings.ghToken = "";
  settings.authorName = "";
  settings.dirty = false;
  $("ghTokenInput").value = "";
  $("authorNameInput").value = "";
  saveSettings();
  $("syncModal").classList.add("hidden");
  render();
  showToast("Вы вышли в режим просмотра");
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
  tryHandleInitialUrl();
  await pullFromGitHub({ silent: true });
})();
