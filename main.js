/* ============================================================
   NewsPulse — Homepage JavaScript
   Handles rendering, filtering, search, modal, likes, bookmarks,
   comments, dark mode, and hero updates.
   ============================================================ */

let currentNews = [];
let currentFilter = 'all';
let searchQuery = '';
let currentModalId = null;

document.addEventListener('DOMContentLoaded', init);

function init() {
  currentNews = getNews();
  applyStoredInteractions();
  renderHero();
  renderTrending();
  renderShortStories();
  initDarkMode();
  initSearchInput();
  updateHeroDate();
}

function updateHeroDate() {
  const el = document.getElementById('heroDate');
  if (el) el.textContent = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
  });
}

function renderHero() {
  const latest = currentNews[0];
  if (!latest) return;

  const hl = document.getElementById('heroHeadline');
  const sum = document.getElementById('heroSummary');
  const cat = document.getElementById('heroCat');
  const dt = document.getElementById('heroDate');

  if (hl) hl.textContent = latest.title;
  if (sum) sum.textContent = latest.summary;
  if (cat) cat.textContent = latest.category;
  if (dt) dt.textContent = formatDate(latest.date);

  // Update hero background
  if (latest.image) {
    document.documentElement.style.setProperty('--hero-bg', `url('${latest.image}')`);
  }
}

function renderTrending() {
  const grid = document.getElementById('newsGrid');
  if (!grid) return;

  let items = [...currentNews];

  if (currentFilter !== 'all') {
    items = items.filter(n => n.category === currentFilter);
  }

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    items = items.filter(n =>
      n.title.toLowerCase().includes(q) ||
      n.summary.toLowerCase().includes(q) ||
      n.body.toLowerCase().includes(q) ||
      n.category.toLowerCase().includes(q)
    );
  }

  if (items.length === 0) {
    grid.innerHTML = '<div class="no-results">No news found matching your criteria.</div>';
    return;
  }

  const likes = getLikes();
  const bookmarks = getBookmarks();

  grid.innerHTML = items.map(item => {
    const isLiked = likes.includes(item.id);
    const isBookmarked = bookmarks.includes(item.id);
    return `
      <article class="news-card" onclick="openModal('${item.id}')">
        <div class="news-card-img">
          <img src="${item.image}" alt="${escapeHtml(item.title)}" loading="lazy"/>
        </div>
        <div class="news-card-body">
          <div class="news-card-cat">${item.category}</div>
          <h3 class="news-card-title">${escapeHtml(item.title)}</h3>
          <p class="news-card-summary">${escapeHtml(item.summary)}</p>
          <div class="news-card-meta">
            <span>${formatDate(item.date)} · ${item.author}</span>
            <div class="card-actions" onclick="event.stopPropagation()">
              <button class="card-action-btn ${isLiked ? 'liked' : ''}" onclick="toggleLike('${item.id}', this)" title="Like">♥</button>
              <button class="card-action-btn ${isBookmarked ? 'bookmarked' : ''}" onclick="toggleBookmark('${item.id}', this)" title="Bookmark">🔖</button>
            </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderShortStories() {
  const list = document.getElementById('storiesList');
  if (!list) return;

  const top5 = currentNews.slice(0, 5);
  list.innerHTML = top5.map((item, i) => `
    <div class="story-item" onclick="openModal('${item.id}')">
      <span class="story-num">${String(i + 1).padStart(2, '0')}</span>
      <div class="story-content">
        <div class="story-cat">${item.category}</div>
        <div class="story-title">${escapeHtml(item.title)}</div>
        <div class="story-date">${formatDate(item.date)} · ${item.author}</div>
    </div>
  `).join('');
}

function filterNews(category, btn) {
  currentFilter = category;

  // Update button states
  document.querySelectorAll('.cf-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  // If triggered from category grid, also highlight the corresponding filter button
  if (!btn) {
    const allBtns = document.querySelectorAll('.cf-btn');
    allBtns.forEach(b => {
      if (b.textContent.trim().toLowerCase() === (category === 'all' ? 'all' : category.toLowerCase().replace(' news', ''))) {
        b.classList.add('active');
      }
    });
  }

  renderTrending();
  scrollToTrending();
}

function scrollToTrending() {
  document.getElementById('trending')?.scrollIntoView({ behavior: 'smooth' });
}

function openModal(id) {
  const item = currentNews.find(n => n.id === id);
  if (!item) return;

  currentModalId = id;
  const likes = getLikes();
  const bookmarks = getBookmarks();
  const isLiked = likes.includes(id);
  const isBookmarked = bookmarks.includes(id);

  document.getElementById('modalCat').textContent = item.category;
  document.getElementById('modalTitle').textContent = item.title;
  document.getElementById('modalMeta').innerHTML = `
    <span>By ${item.author}</span>
    <span>${formatDate(item.date)}</span>
    <span>Source: ${item.source}</span>
  `;
  document.getElementById('modalImg').src = item.image;
  document.getElementById('modalImg').alt = item.title;
  document.getElementById('modalBody').textContent = item.body;

  const likeBtn = document.getElementById('modalLikeBtn');
  const bookmarkBtn = document.getElementById('modalBookmarkBtn');
  likeBtn.classList.toggle('active', isLiked);
  likeBtn.textContent = isLiked ? '♥ Liked' : '♥ Like';
  bookmarkBtn.classList.toggle('active', isBookmarked);
  bookmarkBtn.textContent = isBookmarked ? '🔖 Saved' : '🔖 Save';

  renderComments(id);

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
  currentModalId = null;
}

function toggleLike(id, btn) {
  if (!id && currentModalId) id = currentModalId;
  if (!id) return;

  const likes = getLikes();
  const idx = likes.indexOf(id);
  if (idx > -1) likes.splice(idx, 1);
  else likes.push(id);

  saveLikes(likes);

  if (btn) {
    btn.classList.toggle('liked');
  } else {
    // From modal
    const likeBtn = document.getElementById('modalLikeBtn');
    const isLiked = likes.includes(id);
    likeBtn.classList.toggle('active', isLiked);
    likeBtn.textContent = isLiked ? '♥ Liked' : '♥ Like';
  }

  // Re-render trending to update icons
  renderTrending();
}

function toggleBookmark(id, btn) {
  if (!id && currentModalId) id = currentModalId;
  if (!id) return;

  const bookmarks = getBookmarks();
  const idx = bookmarks.indexOf(id);
  if (idx > -1) bookmarks.splice(idx, 1);
  else bookmarks.push(id);

  saveBookmarks(bookmarks);

  if (btn) {
    btn.classList.toggle('bookmarked');
  } else {
    const bookmarkBtn = document.getElementById('modalBookmarkBtn');
    const isBookmarked = bookmarks.includes(id);
    bookmarkBtn.classList.toggle('active', isBookmarked);
    bookmarkBtn.textContent = isBookmarked ? '🔖 Saved' : '🔖 Save';
  }

  renderTrending();
}

function toggleModalLike() {
  toggleLike(currentModalId, null);
}

function toggleModalBookmark() {
  toggleBookmark(currentModalId, null);
}

function renderComments(id) {
  const list = document.getElementById('commentList');
  if (!list) return;

  const allComments = getComments();
  const comments = allComments[id] || [];

  if (comments.length === 0) {
    list.innerHTML = '<p style="color:var(--text-muted);font-size:13px;">No comments yet. Be the first to share your thoughts!</p>';
    return;
  }

  list.innerHTML = comments.map(c => `
    <div class="comment-item">
      <div class="comment-author">${escapeHtml(c.name)}</div>
      <div class="comment-text">${escapeHtml(c.text)}</div>
  `).join('');
}

function postComment() {
  if (!currentModalId) return;

  const nameInput = document.getElementById('commentName');
  const textInput = document.getElementById('commentText');
  const name = nameInput.value.trim();
  const text = textInput.value.trim();

  if (!name || !text) {
    alert('Please enter both your name and a comment.');
    return;
  }

  const allComments = getComments();
  if (!allComments[currentModalId]) allComments[currentModalId] = [];
  allComments[currentModalId].push({ name, text, date: new Date().toISOString() });
  saveComments(allComments);

  nameInput.value = '';
  textInput.value = '';
  renderComments(currentModalId);
}

function performSearch() {
  const input = document.getElementById('searchInput');
  searchQuery = input ? input.value : '';
  renderTrending();
}

function initSearchInput() {
  const input = document.getElementById('searchInput');
  if (!input) return;

  input.addEventListener('input', e => {
    searchQuery = e.target.value;
    renderTrending();
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') performSearch();
  });
}

function applyStoredInteractions() {
  const likes = getLikes();
  const bookmarks = getBookmarks();
  // Mark items in data
  currentNews.forEach(item => {
    item.liked = likes.includes(item.id);
    item.bookmarked = bookmarks.includes(item.id);
  });
}

function initDarkMode() {
  const saved = localStorage.getItem('np_theme');
  if (saved === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
}

function toggleDark() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  if (isDark) {
    html.setAttribute('data-theme', 'light');
    localStorage.setItem('np_theme', 'light');
  } else {
    html.setAttribute('data-theme', 'dark');
    localStorage.setItem('np_theme', 'dark');
  }
}

function toggleMenu() {
  document.getElementById('mainNav').classList.toggle('open');
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Keyboard shortcuts
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});
