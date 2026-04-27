/* ============================================================
   NewsPulse — Reporter Dashboard JavaScript
   Handles auth check, story publishing, my stories, stats, tabs
   ============================================================ */

const REPORTER_KEY = 'np_reporter';

document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
  initDashboard();
});

function checkAuth() {
  const auth = localStorage.getItem('np_auth');
  if (auth !== 'true') {
    window.location.href = 'login.html';
  } else {
    const reporter = localStorage.getItem(REPORTER_KEY) || 'Reporter';
    const dashUser = document.getElementById('dashUser');
    if (dashUser) dashUser.textContent = `📝 ${reporter}`;
  }
}

function initDashboard() {
  renderMyStories();
  renderStats();
}

function switchTab(tabName, el) {
  // Hide all panels
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.getElementById(`tab-${tabName}`).classList.add('active');

  // Update nav active state
  document.querySelectorAll('.dash-nav').forEach(n => n.classList.remove('active'));
  if (el) el.classList.add('active');

  if (tabName === 'my-stories') renderMyStories();
  if (tabName === 'stats') renderStats();
}

function previewImg() {
  const url = document.getElementById('newsImage').value.trim();
  const preview = document.getElementById('imgPreview');
  if (url) {
    preview.src = url;
    preview.style.display = 'block';
    preview.onerror = () => {
      preview.style.display = 'none';
      alert('Failed to load image. Please check the URL.');
    };
  } else {
    preview.style.display = 'none';
  }
}

function publishStory() {
  const title = document.getElementById('newsTitle').value.trim();
  const category = document.getElementById('newsCategory').value;
  const image = document.getElementById('newsImage').value.trim();
  const body = document.getElementById('newsBody').value.trim();
  const summary = document.getElementById('newsSummary').value.trim();

  const errorEl = document.getElementById('publishError');
  const successEl = document.getElementById('publishSuccess');

  // Reset messages
  errorEl.style.display = 'none';
  successEl.style.display = 'none';

  // Validation
  if (!title) { errorEl.textContent = 'Please enter a news title.'; errorEl.style.display = 'block'; return; }
  if (!category) { errorEl.textContent = 'Please select a category.'; errorEl.style.display = 'block'; return; }
  if (!image) { errorEl.textContent = 'Please provide an image URL.'; errorEl.style.display = 'block'; return; }
  if (!body) { errorEl.textContent = 'Please write the article body.'; errorEl.style.display = 'block'; return; }

  // Auto-generate summary if empty
  const finalSummary = summary || body.substring(0, 160) + (body.length > 160 ? '...' : '');

  const news = getNews();
  const reporter = localStorage.getItem(REPORTER_KEY) || 'Anonymous';

  const newStory = {
    id: 'story-' + Date.now(),
    title,
    category,
    image,
    summary: finalSummary,
    body,
    author: reporter,
    date: new Date().toISOString(),
    source: 'NewsPulse Reporter',
    liked: false,
    bookmarked: false
  };

  news.unshift(newStory);
  saveNews(news);

  // Clear form
  document.getElementById('newsTitle').value = '';
  document.getElementById('newsCategory').value = '';
  document.getElementById('newsImage').value = '';
  document.getElementById('newsBody').value = '';
  document.getElementById('newsSummary').value = '';
  document.getElementById('imgPreview').style.display = 'none';

  successEl.style.display = 'block';
  setTimeout(() => { successEl.style.display = 'none'; }, 4000);

  // Refresh stats if visible
  renderStats();
}

function renderMyStories() {
  const container = document.getElementById('myStoriesList');
  if (!container) return;

  const news = getNews();
  const reporter = localStorage.getItem(REPORTER_KEY) || 'Anonymous';
  const myStories = news.filter(n => n.author === reporter && n.id.startsWith('story-'));

  if (myStories.length === 0) {
    container.innerHTML = '<p style="color:var(--text-muted);font-size:14px;">You haven\'t published any stories yet. Use the Publish tab to create your first article!</p>';
    return;
  }

  container.innerHTML = myStories.map(story => `
    <div class="my-story-item">
      <img class="my-story-img" src="${story.image}" alt="" onerror="this.style.display='none'"/>
      <div class="my-story-content">
        <div class="my-story-title">${escapeHtml(story.title)}</div>
        <div class="my-story-meta">${story.category} · ${formatDate(story.date)}</div>
      <div class="my-story-actions">
        <button class="delete-btn" onclick="deleteStory('${story.id}')">Delete</button>
      </div>
  `).join('');
}

function deleteStory(id) {
  if (!confirm('Are you sure you want to delete this story? This cannot be undone.')) return;

  const news = getNews().filter(n => n.id !== id);
  saveNews(news);

  // Clean up associated comments
  const comments = getComments();
  delete comments[id];
  saveComments(comments);

  renderMyStories();
  renderStats();
}

function renderStats() {
  const grid = document.getElementById('statsGrid');
  if (!grid) return;

  const news = getNews();
  const reporter = localStorage.getItem(REPORTER_KEY) || 'Anonymous';
  const myStories = news.filter(n => n.author === reporter && n.id.startsWith('story-'));
  const allComments = getComments();
  const totalComments = Object.values(allComments).reduce((sum, arr) => sum + arr.length, 0);

  const stats = [
    { label: 'Published Stories', num: myStories.length },
    { label: 'Total Stories on Platform', num: news.length },
    { label: 'Total Comments', num: totalComments },
    { label: 'Categories Covered', num: new Set(news.map(n => n.category)).size }
  ];

  grid.innerHTML = stats.map(s => `
    <div class="stat-card">
      <div class="stat-num">${s.num}</div>
      <div class="stat-label">${s.label}</div>
  `).join('');
}

function doLogout() {
  localStorage.removeItem('np_auth');
  localStorage.removeItem(REPORTER_KEY);
  window.location.href = 'index.html';
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
