document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('admin-login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('admin-email').value.trim();
    const pw = document.getElementById('admin-pw').value;
    const errorEl = document.getElementById('admin-login-error');
    const submitBtn = e.target.querySelector('button[type=submit]');

    submitBtn.disabled = true;
    const { data, error } = await signInWithEmail(email, pw);
    submitBtn.disabled = false;

    if (error) {
      errorEl.classList.add('show');
      return;
    }

    currentSupabaseUser = data.user;
    const isAdmin = await isCurrentUserAdmin();
    if (!isAdmin) {
      errorEl.classList.add('show');
      await signOutUser();
      return;
    }

    errorEl.classList.remove('show');
    document.getElementById('view-admin-login').classList.remove('active');
    document.getElementById('view-admin-panel').classList.add('active');
    renderNotifications();
  });

  document.getElementById('btn-refresh').addEventListener('click', renderNotifications);
});

async function renderNotifications() {
  const list = await getNotifications();
  const unreadCount = list.filter((n) => !n.read).length;
  document.getElementById('unread-count').textContent = unreadCount;

  const body = document.getElementById('admin-table-body');
  body.innerHTML = '';

  if (list.length === 0) {
    body.innerHTML = '<div class="empty-state">아직 매니저 상담 요청이 없어요.</div>';
    return;
  }

  list.forEach((n) => {
    const row = document.createElement('div');
    row.className = 'admin-row';

    row.innerHTML = `
      <div>${n.date}</div>
      <div>${escapeHtml(n.username)}</div>
      <div>${escapeHtml(n.emojiLabel)}</div>
      <div>${escapeHtml(n.note) || '<span style="color:var(--text-muted)">(작성 내용 없음)</span>'}</div>
      <div><span class="${n.read ? 'badge-read' : 'badge-unread'}" data-id="${n.id}">${n.read ? '확인함' : '신규'}</span></div>
    `;

    const badge = row.querySelector('[data-id]');
    if (!n.read) {
      badge.style.cursor = 'pointer';
      badge.addEventListener('click', async () => {
        await markNotificationRead(n.id);
        renderNotifications();
      });
    }

    body.appendChild(row);
  });
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
