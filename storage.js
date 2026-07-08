// 데이터 저장 계층 (Supabase 연동)
// 캘린더/그래프/모달 등 나머지 코드가 거의 그대로 동작하도록,
// records는 로그인 시 한 번에 불러와 메모리 캐시(recordsCache)에 두고
// 기존과 동일한 동기 함수(getUserRecordForDate 등)로 읽게 한다.
// 실제 서버 저장이 필요한 부분(가입/로그인/기록 저장)만 Supabase 비동기 호출로 처리한다.

const sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

let currentSupabaseUser = null; // { id, email }
let recordsCache = {}; // dateKey -> record

function mapRecordRow(row) {
  return {
    id: row.id,
    dateKey: row.date_key,
    date: row.date_display,
    emojiIndex: row.emoji_index,
    emojiLabel: row.emoji_label,
    keywords: row.keywords || [],
    note: row.note || '',
    wantManager: row.want_manager,
  };
}

async function loadRecordsCache() {
  recordsCache = {};
  const { data, error } = await sb.from('records').select('*');
  if (error) {
    console.error('기록을 불러오지 못했습니다.', error);
    return;
  }
  data.forEach((row) => {
    recordsCache[row.date_key] = mapRecordRow(row);
  });
}

// ---------- 인증 ----------
async function signUpWithEmail(email, password) {
  return sb.auth.signUp({ email, password });
}
async function signInWithEmail(email, password) {
  return sb.auth.signInWithPassword({ email, password });
}
async function signOutUser() {
  await sb.auth.signOut();
  currentSupabaseUser = null;
  recordsCache = {};
}

// 새로고침 시 기존 로그인 세션이 남아있으면 복원한다.
async function restoreSession() {
  const { data } = await sb.auth.getSession();
  if (data.session && data.session.user) {
    currentSupabaseUser = data.session.user;
    await loadRecordsCache();
    return currentSupabaseUser;
  }
  return null;
}

async function isCurrentUserAdmin() {
  if (!currentSupabaseUser) return false;
  const { data, error } = await sb
    .from('profiles')
    .select('is_admin')
    .eq('id', currentSupabaseUser.id)
    .single();
  if (error) return false;
  return !!data.is_admin;
}

// ---------- 기록 (캐시 기반 동기 조회 + Supabase 비동기 저장) ----------
function getUserRecordForDate(_user, dateKey) {
  return recordsCache[dateKey] || null;
}
function getSortedDateKeys(_user) {
  return Object.keys(recordsCache).sort((a, b) => (a < b ? 1 : -1));
}

async function upsertUserRecord(_user, dateKey, record) {
  const { error } = await sb.from('records').upsert(
    {
      user_id: currentSupabaseUser.id,
      date_key: dateKey,
      date_display: record.date,
      emoji_index: record.emojiIndex,
      emoji_label: record.emojiLabel,
      keywords: record.keywords,
      note: record.note,
      want_manager: record.wantManager,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id,date_key' }
  );
  if (error) {
    console.error('기록 저장에 실패했습니다.', error);
    return false;
  }
  recordsCache[dateKey] = record;
  return true;
}

// ---------- 매니저 상담 알림 ----------
async function upsertNotification(_user, dateKey, notification) {
  const { error } = await sb.from('notifications').upsert(
    {
      user_id: currentSupabaseUser.id,
      email: currentSupabaseUser.email,
      date_key: dateKey,
      date_display: notification.date,
      emoji_label: notification.emojiLabel,
      note: notification.note,
      read: false,
    },
    { onConflict: 'user_id,date_key' }
  );
  if (error) console.error('알림 등록에 실패했습니다.', error);
}

async function removeNotificationFor(_user, dateKey) {
  const { error } = await sb
    .from('notifications')
    .delete()
    .eq('user_id', currentSupabaseUser.id)
    .eq('date_key', dateKey);
  if (error) console.error('알림 삭제에 실패했습니다.', error);
}

// 관리자 전용: RLS 정책상 관리자 계정으로 로그인했을 때만 전체 알림이 조회된다.
async function getNotifications() {
  const { data, error } = await sb
    .from('notifications')
    .select('*')
    .order('date_key', { ascending: false });
  if (error) {
    console.error('알림 목록을 불러오지 못했습니다.', error);
    return [];
  }
  return data.map((n) => ({
    id: n.id,
    username: n.email,
    dateKey: n.date_key,
    date: n.date_display,
    emojiLabel: n.emoji_label,
    note: n.note,
    read: n.read,
  }));
}

async function markNotificationRead(id) {
  const { error } = await sb.from('notifications').update({ read: true }).eq('id', id);
  if (error) console.error('알림 읽음 처리에 실패했습니다.', error);
}

function genId() {
  return 'id_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

// 정렬/비교가 쉬운 'YYYY-MM-DD' 형식의 일자 키
function dateKeyOf(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

function formatDate(date) {
  const y = date.getFullYear();
  const m = pad2(date.getMonth() + 1);
  const d = pad2(date.getDate());
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  return `${y}.${m}.${d} (${days[date.getDay()]})`;
}

function formatDateKeyDisplay(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  return formatDate(new Date(y, m - 1, d));
}
