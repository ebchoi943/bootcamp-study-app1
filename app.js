// 이모지.png는 왼쪽부터 [정말 나쁨, 나쁨, 보통, 좋음, 정말 좋음] 순서의 5프레임 스프라이트
const EMOJI_LEVELS = [
  {
    label: '정말 나쁨',
    keywords: ["몸이 많이 안 좋았어요", "집중이 잘 안 됐어요", "강의를 들었어요", "개념을 이해했어요", "개념을 이해하기 어려웠어요", "어느 정도 흥미로웠어요", "흥미를 느끼지 못했어요", "배운 것을 적용해 봤어요", "배운 것을 적용하기 어려웠어요", "팀원들과 논의를 했어요", "과제/프로젝트를 수행했어요", "아쉽지만 열심히 했어요", "어려움을 경험했어요", "혼자 고민/해결해 보고 싶어요", "다른 사람의 도움을 받고 싶어요", "팀원들과 협업이 아쉬웠어요"],
  },
  {
    label: '나쁨',
    keywords: ["몸이 안 좋았어요", "어느 정도 집중했어요", "집중이 잘 안 됐어요", "강의를 들었어요", "개념을 이해했어요", "개념을 이해하기 어려웠어요", "어느 정도 흥미로웠어요", "흥미를 느끼지 못했어요", "배운 것을 적용해 봤어요", "배운 것을 적용하기 어려웠어요", "팀원들과 논의를 했어요", "과제/프로젝트를 수행했어요", "아쉽지만 열심히 했어요", "어려움을 경험했어요", "혼자 고민/해결해 보고 싶어요", "다른 사람의 도움을 받고 싶어요", "팀원들과 협업했어요", "팀원들과 협업이 아쉬웠어요", "피드백을 통해 도움을 받았어요", "면담을 통해 도움을 받았어요"],
  },
  {
    label: '보통',
    keywords: ["새로운 것을 배웠어요", "집중이 잘 됐어요", "어느 정도 집중했어요", "집중이 잘 안 됐어요", "강의를 열심히 들었어요", "개념을 이해했어요", "개념을 이해하기 어려웠어요", "어느 정도 흥미로웠어요", "배운 것을 적용해 봤어요", "배운 것을 적용하기 어려웠어요", "의미 있는 논의를 했어요", "과제/프로젝트를 수행했어요", "어느 정도 만족스러워요", "아쉽지만 열심히 했어요", "어려움을 경험했어요", "혼자 고민/해결해 보고 싶어요", "다른 사람의 도움을 받고 싶어요", "인사이트를 얻었어요", "팀원들과 협업했어요", "팀원들과 협업이 아쉬웠어요", "피드백을 통해 도움을 받았어요", "면담을 통해 도움을 받았어요"],
  },
  {
    label: '좋음',
    keywords: ["새로운 것을 배웠어요", "집중이 잘 됐어요", "어느 정도 집중했어요", "강의를 열심히 들었어요", "개념을 이해했어요", "즐겁고 흥미로웠어요", "배운 것을 적용해 봤어요", "의미 있는 논의를 했어요", "팀원에게서 배웠어요", "과제/프로젝트를 잘 수행했어요", "인사이트를 얻었어요", "팀원들과 협업이 잘 됐어요", "피드백을 통해 도움을 받았어요", "면담을 통해 도움을 받았어요"],
  },
  {
    label: '정말 좋음',
    keywords: ["새로운 것을 배웠어요", "집중이 잘 됐어요", "강의를 열심히 들었어요", "개념을 확실히 이해했어요", "즐겁고 흥미로웠어요", "배운 것을 적용해 봤어요", "의미 있는 논의를 했어요", "팀원에게서 배웠어요", "과제/프로젝트를 잘 수행했어요", "인사이트를 얻었어요", "팀원들과 협업이 잘 됐어요", "피드백을 통해 도움을 받았어요", "면담을 통해 도움을 받았어요"],
  },
];

// 이모지.png(1520x700) 내 실제 얼굴+라벨 콘텐츠 좌표를 픽셀 단위로 분석해 구한 크롭 기준값.
// 단순 5등분(304px)으로 자르면 프레임 경계가 얼굴/라벨 중간을 가로질러 잘려 보이는 문제가 있어,
// 실측한 콘텐츠 경계(가로 248px 폭, 세로 206~597px 구간)를 기준으로 정확히 크롭한다.
const SPRITE = {
  imgWidth: 1520,
  imgHeight: 700,
  frameWidth: 248,
  frameHeight: 391,
  firstFrameX: 139.5,
  frameTopY: 206,
};

// 얼굴 원(216~424px)만 잘라낸 버전. 캘린더/그래프처럼 아주 작게 표시되는 곳에 전체(얼굴+라벨) 크롭을
// 그대로 축소하면 라벨 글자가 뭉개져 보이므로, 해당 위치에는 얼굴만 선명하게 보이는 이 크롭을 사용한다.
const SPRITE_FACE = {
  imgWidth: 1520,
  imgHeight: 700,
  frameWidth: 248,
  frameHeight: 228,
  firstFrameX: 139.5,
  frameTopY: 206,
};

function applySpriteFrame(el, index, displayWidth, config) {
  const sprite = config || SPRITE;
  const scale = displayWidth / sprite.frameWidth;
  const displayHeight = sprite.frameHeight * scale;
  const offsetX = (sprite.firstFrameX + index * sprite.frameWidth) * scale;
  const offsetY = sprite.frameTopY * scale;

  el.style.width = `${displayWidth}px`;
  el.style.height = `${displayHeight}px`;
  el.style.backgroundSize = `${sprite.imgWidth * scale}px ${sprite.imgHeight * scale}px`;
  el.style.backgroundPosition = `-${offsetX}px -${offsetY}px`;
}

let currentUser = null;
let selectedEmojiIndex = null;
let selectedKeywords = new Set();
let editingDateKey = null;

let chartMode = 'week';
let chartRefDate = new Date();

document.addEventListener('DOMContentLoaded', async () => {
  bindAuthEvents();
  bindDashboardEvents();
  bindModalEvents();
  bindChartEvents();
  buildEmojiButtons();

  const user = await restoreSession();
  if (user) {
    currentUser = user.email;
    showDashboard();
  } else {
    showAuth();
  }
});

// ---------- 화면 전환 ----------
function showAuth() {
  document.getElementById('view-auth').classList.add('active');
  document.getElementById('view-dashboard').classList.remove('active');
}
function showDashboard() {
  document.getElementById('view-auth').classList.remove('active');
  document.getElementById('view-dashboard').classList.add('active');
  chartRefDate = new Date();
  renderDashboard();
}

// ---------- 로그인 / 회원가입 ----------
function bindAuthEvents() {
  document.getElementById('tab-login').addEventListener('click', () => switchTab('login'));
  document.getElementById('tab-signup').addEventListener('click', () => switchTab('signup'));

  document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const pw = document.getElementById('login-pw').value;
    const errorEl = document.getElementById('login-error');
    const submitBtn = e.target.querySelector('button[type=submit]');

    submitBtn.disabled = true;
    const { data, error } = await signInWithEmail(email, pw);
    submitBtn.disabled = false;

    if (error) {
      errorEl.textContent = '이메일 또는 비밀번호가 올바르지 않습니다.';
      errorEl.classList.add('show');
      return;
    }
    errorEl.classList.remove('show');
    currentUser = data.user.email;
    await loadRecordsCache();
    document.getElementById('login-form').reset();
    showDashboard();
  });

  document.getElementById('signup-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('signup-email').value.trim();
    const pw = document.getElementById('signup-pw').value;
    const pw2 = document.getElementById('signup-pw2').value;
    const errorEl = document.getElementById('signup-error');
    const submitBtn = e.target.querySelector('button[type=submit]');

    if (pw.length < 6) {
      errorEl.textContent = '비밀번호는 6자 이상으로 입력해주세요.';
      errorEl.classList.add('show');
      return;
    }
    if (pw !== pw2) {
      errorEl.textContent = '비밀번호가 일치하지 않습니다.';
      errorEl.classList.add('show');
      return;
    }

    submitBtn.disabled = true;
    const { data, error } = await signUpWithEmail(email, pw);
    submitBtn.disabled = false;

    if (error) {
      errorEl.textContent = error.message.includes('already registered')
        ? '이미 가입된 이메일입니다.'
        : '가입 중 오류가 발생했습니다. (' + error.message + ')';
      errorEl.classList.add('show');
      return;
    }
    errorEl.classList.remove('show');

    if (!data.session) {
      // 이메일 확인(Confirm email)이 켜져 있는 프로젝트라면 로그인 전에 인증 메일 확인이 필요하다.
      switchTab('login');
      showToast('인증 메일을 확인한 뒤 로그인해주세요.');
      document.getElementById('signup-form').reset();
      return;
    }

    currentUser = data.user.email;
    await loadRecordsCache();
    document.getElementById('signup-form').reset();
    showDashboard();
  });
}

function switchTab(tab) {
  document.getElementById('tab-login').classList.toggle('active', tab === 'login');
  document.getElementById('tab-signup').classList.toggle('active', tab === 'signup');
  document.getElementById('login-form').classList.toggle('active', tab === 'login');
  document.getElementById('signup-form').classList.toggle('active', tab === 'signup');
  document.getElementById('login-error').classList.remove('show');
  document.getElementById('signup-error').classList.remove('show');
}

// ---------- 대시보드 ----------
function bindDashboardEvents() {
  document.getElementById('btn-open-record').addEventListener('click', () => openRecordModal(dateKeyOf(new Date())));
  document.getElementById('btn-logout').addEventListener('click', async () => {
    await signOutUser();
    currentUser = null;
    showAuth();
  });
}

function renderDashboard() {
  document.getElementById('dash-username').textContent = currentUser;

  const dateKeys = getSortedDateKeys(currentUser);
  document.getElementById('stat-count').textContent = dateKeys.length;
  document.getElementById('stat-date').textContent = formatDate(new Date());

  const listEl = document.getElementById('record-list');
  listEl.innerHTML = '';

  if (dateKeys.length === 0) {
    listEl.innerHTML = '<div class="empty-state">아직 기록이 없어요. 오늘의 학습 컨디션을 기록해보세요!</div>';
  } else {
    dateKeys.slice(0, 3).forEach((dateKey) => {
      const rec = getUserRecordForDate(currentUser, dateKey);
      const item = document.createElement('div');
      item.className = 'record-item';

      const thumb = document.createElement('div');
      thumb.className = 'record-emoji-thumb';
      applySpriteFrame(thumb, rec.emojiIndex, 34, SPRITE_FACE);

      const body = document.createElement('div');
      body.className = 'record-body';

      const dateEl = document.createElement('div');
      dateEl.className = 'record-date';
      dateEl.textContent = `${rec.date} · ${rec.emojiLabel}`;

      body.appendChild(dateEl);

      if (rec.keywords.length > 0) {
        const kwEl = document.createElement('div');
        kwEl.className = 'record-keywords';
        kwEl.textContent = rec.keywords.length > 1
          ? `${rec.keywords[0]} 외 ${rec.keywords.length - 1}개`
          : rec.keywords[0];
        body.appendChild(kwEl);
      }
      if (rec.note) {
        const noteEl = document.createElement('div');
        noteEl.className = 'record-note';
        noteEl.textContent = rec.note;
        body.appendChild(noteEl);
      }
      if (rec.wantManager) {
        const tag = document.createElement('span');
        tag.className = 'record-manager-tag';
        tag.textContent = '매니저 상담 요청됨';
        body.appendChild(tag);
      }

      item.appendChild(thumb);
      item.appendChild(body);
      item.addEventListener('click', () => openRecordView(dateKey));
      listEl.appendChild(item);
    });
  }

  renderChart();
}

// ---------- 캘린더 (그래프 카드의 '월별' 탭에서 표시) ----------
function renderCalendarGrid(year, month) {
  const today = new Date();
  const todayKey = dateKeyOf(today);

  const grid = document.getElementById('calendar-grid');
  grid.innerHTML = '';

  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let i = 0; i < firstWeekday; i++) {
    const empty = document.createElement('div');
    empty.className = 'calendar-cell empty';
    grid.appendChild(empty);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const cellDate = new Date(year, month, d);
    const dateKey = dateKeyOf(cellDate);
    const record = getUserRecordForDate(currentUser, dateKey);
    const isFuture = dateKey > todayKey;

    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'calendar-cell';
    if (dateKey === todayKey) cell.classList.add('today');
    if (record) cell.classList.add('has-record');
    if (isFuture) {
      cell.classList.add('disabled');
      cell.disabled = true;
    }

    const dayNum = document.createElement('span');
    dayNum.className = 'cal-day-num';
    dayNum.textContent = String(d);
    cell.appendChild(dayNum);

    if (record) {
      const thumb = document.createElement('span');
      thumb.className = 'cal-emoji-thumb';
      applySpriteFrame(thumb, record.emojiIndex, 20, SPRITE_FACE);
      cell.appendChild(thumb);
    }

    cell.addEventListener('click', () => openRecordModal(dateKey));
    grid.appendChild(cell);
  }
}

// ---------- 그래프 / 캘린더 (같은 카드, 탭으로 전환) ----------
function bindChartEvents() {
  document.getElementById('chart-tab-week').addEventListener('click', () => {
    chartMode = 'week';
    chartRefDate = new Date();
    document.getElementById('chart-tab-week').classList.add('active');
    document.getElementById('chart-tab-month').classList.remove('active');
    document.getElementById('chart-week-view').classList.remove('hidden');
    document.getElementById('chart-month-view').classList.add('hidden');
    renderChart();
  });
  document.getElementById('chart-tab-month').addEventListener('click', () => {
    chartMode = 'month';
    chartRefDate = new Date();
    document.getElementById('chart-tab-month').classList.add('active');
    document.getElementById('chart-tab-week').classList.remove('active');
    document.getElementById('chart-month-view').classList.remove('hidden');
    document.getElementById('chart-week-view').classList.add('hidden');
    renderChart();
  });
  document.getElementById('chart-prev').addEventListener('click', () => {
    chartRefDate = chartMode === 'week' ? addDays(chartRefDate, -7) : new Date(chartRefDate.getFullYear(), chartRefDate.getMonth() - 1, 1);
    renderChart();
  });
  document.getElementById('chart-next').addEventListener('click', () => {
    chartRefDate = chartMode === 'week' ? addDays(chartRefDate, 7) : new Date(chartRefDate.getFullYear(), chartRefDate.getMonth() + 1, 1);
    renderChart();
  });
}

function addDays(date, n) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
}

function formatMonthDay(date) {
  return `${date.getMonth() + 1}.${date.getDate()}`;
}

function formatMonthDayWithWeekday(date) {
  const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
  return `${formatMonthDay(date)}(${weekdays[date.getDay()]})`;
}

// 부트캠프 정규 학습은 평일 주간에 이루어지므로 주간 그래프는 월~금만 표시
function getWeekMonToFri(refDate) {
  const dow = refDate.getDay();
  const mondayOffset = dow === 0 ? -6 : 1 - dow;
  const monday = addDays(refDate, mondayOffset);
  return [0, 1, 2, 3, 4].map((i) => addDays(monday, i));
}

function getWeekRangeLabel(monday, friday) {
  return `${monday.getMonth() + 1}월 ${monday.getDate()}일 - ${friday.getMonth() + 1}월 ${friday.getDate()}일`;
}

function renderChart() {
  const today = new Date();
  const todayKey = dateKeyOf(today);
  const nextBtn = document.getElementById('chart-next');

  if (chartMode === 'week') {
    const days = getWeekMonToFri(chartRefDate);
    document.getElementById('chart-label').textContent = getWeekRangeLabel(days[0], days[4]);
    const points = days.map((d) => ({
      dateKey: dateKeyOf(d),
      label: formatMonthDayWithWeekday(d),
      record: getUserRecordForDate(currentUser, dateKeyOf(d)),
    }));
    const weekAfter = getWeekMonToFri(addDays(chartRefDate, 7));
    nextBtn.disabled = dateKeyOf(weekAfter[0]) > todayKey;
    buildChart(points);
  } else {
    const year = chartRefDate.getFullYear();
    const month = chartRefDate.getMonth();
    document.getElementById('chart-label').textContent = `${year}년 ${month + 1}월`;
    nextBtn.disabled = year === today.getFullYear() && month === today.getMonth();
    renderCalendarGrid(year, month);
  }
}

const CHART_VB_WIDTH = 360;
const CHART_VB_HEIGHT = 200;
const CHART_PLOT_LEFT = 54;
const CHART_PLOT_RIGHT = 346;
const CHART_PLOT_TOP = 14;
const CHART_PLOT_BOTTOM = 186;

function chartX(index, count) {
  if (count <= 1) return (CHART_PLOT_LEFT + CHART_PLOT_RIGHT) / 2;
  return CHART_PLOT_LEFT + (index * (CHART_PLOT_RIGHT - CHART_PLOT_LEFT)) / (count - 1);
}
function chartY(moodValue) {
  const step = (CHART_PLOT_BOTTOM - CHART_PLOT_TOP) / (EMOJI_LEVELS.length - 1);
  return CHART_PLOT_BOTTOM - moodValue * step;
}

function buildChart(points) {
  const plot = document.getElementById('chart-plot');
  const xlabels = document.getElementById('chart-xlabels');
  plot.innerHTML = '';
  xlabels.innerHTML = '';

  const hasAnyRecord = points.some((p) => p.record);
  if (!hasAnyRecord) {
    plot.innerHTML = '<div class="chart-empty">표시할 기록이 아직 없어요.</div>';
    return;
  }

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${CHART_VB_WIDTH} ${CHART_VB_HEIGHT}`);

  // 감정 단계별 가이드라인 + 라벨 (위: 긍정, 아래: 부정)
  EMOJI_LEVELS.forEach((level, moodValue) => {
    const y = chartY(moodValue);
    const line = document.createElementNS(svgNS, 'line');
    line.setAttribute('x1', CHART_PLOT_LEFT);
    line.setAttribute('x2', CHART_PLOT_RIGHT);
    line.setAttribute('y1', y);
    line.setAttribute('y2', y);
    line.style.stroke = 'var(--border)';
    line.setAttribute('stroke-width', '1');
    svg.appendChild(line);

    const laneLabel = document.createElement('div');
    laneLabel.className = 'chart-lane-label';
    laneLabel.style.top = `${(y / CHART_VB_HEIGHT) * 100}%`;
    laneLabel.textContent = level.label;
    plot.appendChild(laneLabel);
  });

  // 기록이 있는 지점끼리 순서대로 연결하는 추이선
  const available = points
    .map((p, i) => ({ ...p, i }))
    .filter((p) => p.record);

  if (available.length > 1) {
    const pointsAttr = available
      .map((p) => `${chartX(p.i, points.length)},${chartY(p.record.emojiIndex)}`)
      .join(' ');
    const polyline = document.createElementNS(svgNS, 'polyline');
    polyline.setAttribute('points', pointsAttr);
    polyline.setAttribute('fill', 'none');
    polyline.style.stroke = 'var(--primary)';
    polyline.setAttribute('stroke-width', '2');
    polyline.setAttribute('stroke-linecap', 'round');
    polyline.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(polyline);
  }

  plot.appendChild(svg);

  // 각 지점의 이모지 표시
  available.forEach((p) => {
    const x = chartX(p.i, points.length);
    const y = chartY(p.record.emojiIndex);
    const dot = document.createElement('div');
    dot.className = 'chart-dot';
    applySpriteFrame(dot, p.record.emojiIndex, 26, SPRITE_FACE);
    dot.style.left = `${(x / CHART_VB_WIDTH) * 100}%`;
    dot.style.top = `${(y / CHART_VB_HEIGHT) * 100}%`;
    plot.appendChild(dot);
  });

  // x축 라벨 (월별 그래프는 5일 간격으로만 표시해 겹치지 않도록 함)
  points.forEach((p, i) => {
    const showLabel = points.length <= 5 || (i + 1) % 5 === 0 || i === 0;
    if (!showLabel) return;
    const x = chartX(i, points.length);
    const span = document.createElement('span');
    span.className = 'chart-xlabel';
    span.style.left = `${(x / CHART_VB_WIDTH) * 100}%`;
    span.textContent = points.length <= 5 ? p.label : `${p.label}일`;
    xlabels.appendChild(span);
  });
}

// ---------- 이모지 스프라이트 ----------
function buildEmojiButtons() {
  const row = document.getElementById('emoji-row');
  row.innerHTML = '';
  EMOJI_LEVELS.forEach((level, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'emoji-btn';
    btn.setAttribute('aria-label', level.label);
    btn.dataset.index = String(index);

    const sprite = document.createElement('span');
    sprite.className = 'sprite';
    applySpriteFrame(sprite, index, 62);

    btn.appendChild(sprite);
    btn.addEventListener('click', () => selectEmoji(index));
    row.appendChild(btn);
  });
}

function selectEmoji(index) {
  selectedEmojiIndex = index;
  selectedKeywords = new Set();

  document.querySelectorAll('.emoji-btn').forEach((btn) => {
    btn.classList.toggle('selected', Number(btn.dataset.index) === index);
  });

  renderKeywords(index);
  document.getElementById('section-detail').classList.add('active');
  document.getElementById('btn-finish-day').classList.remove('hidden');
}

function renderKeywords(index) {
  const wrap = document.getElementById('keyword-wrap');
  wrap.innerHTML = '';
  EMOJI_LEVELS[index].keywords.forEach((keyword) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'keyword-chip';
    chip.textContent = keyword;
    chip.addEventListener('click', () => {
      if (selectedKeywords.has(keyword)) {
        selectedKeywords.delete(keyword);
        chip.classList.remove('selected');
      } else {
        selectedKeywords.add(keyword);
        chip.classList.add('selected');
      }
    });
    wrap.appendChild(chip);
  });
}

// ---------- 기록 모달 ----------
function bindModalEvents() {
  document.getElementById('modal-close').addEventListener('click', closeRecordModal);
  document.getElementById('modal-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'modal-overlay') closeRecordModal();
  });
  document.getElementById('btn-finish-day').addEventListener('click', submitRecord);
  document.getElementById('btn-edit-record').addEventListener('click', () => openRecordModal(editingDateKey));
  document.getElementById('btn-toggle-note').addEventListener('click', () => {
    document.getElementById('free-text').classList.remove('hidden');
    document.getElementById('btn-toggle-note').classList.add('hidden');
    document.getElementById('free-text').focus();
  });
}

// 모달의 각 항목을 비우고, 있으면 기존 기록 내용을 채워 넣는다 (수정/조회 공통 준비 단계)
function fillModalFields(dateKey) {
  selectedEmojiIndex = null;
  selectedKeywords = new Set();

  document.querySelectorAll('.emoji-btn').forEach((btn) => btn.classList.remove('selected'));
  document.getElementById('section-detail').classList.remove('active');
  document.getElementById('free-text').value = '';
  document.getElementById('free-text').classList.add('hidden');
  document.getElementById('btn-toggle-note').classList.remove('hidden');
  document.getElementById('want-manager').checked = false;
  document.getElementById('keyword-wrap').innerHTML = '';
  document.getElementById('modal-date').textContent = formatDateKeyDisplay(dateKey);

  const finishBtn = document.getElementById('btn-finish-day');
  finishBtn.classList.add('hidden');
  finishBtn.classList.remove('pressed');
  document.getElementById('btn-edit-record').classList.add('hidden');

  const existing = getUserRecordForDate(currentUser, dateKey);
  if (existing) {
    selectEmoji(existing.emojiIndex);
    document.querySelectorAll('.keyword-chip').forEach((chip) => {
      if (existing.keywords.includes(chip.textContent)) {
        chip.classList.add('selected');
        selectedKeywords.add(chip.textContent);
      }
    });
    document.getElementById('free-text').value = existing.note || '';
    if (existing.note) {
      document.getElementById('free-text').classList.remove('hidden');
      document.getElementById('btn-toggle-note').classList.add('hidden');
    }
    document.getElementById('want-manager').checked = !!existing.wantManager;
  }
  return existing;
}

function setModalReadOnly(readOnly) {
  document.getElementById('emoji-row').classList.toggle('view-only', readOnly);
  document.getElementById('keyword-wrap').classList.toggle('view-only', readOnly);
  document.getElementById('free-text').readOnly = readOnly;
  document.getElementById('want-manager').disabled = readOnly;
  document.getElementById('btn-edit-record').classList.toggle('hidden', !readOnly);
  // 편집 모드(readOnly=false)에서는 '직접 입력'/완료 버튼의 표시 여부를
  // fillModalFields·selectEmoji가 이미 상황에 맞게 정해뒀으므로 그대로 둔다.
  if (readOnly) {
    document.getElementById('btn-toggle-note').classList.add('hidden');
    document.getElementById('btn-finish-day').classList.add('hidden');
  }
}

// 수정 가능한 상태로 기록 모달을 연다 (오늘 기록하기 / 캘린더 클릭 / 조회 화면의 '수정' 버튼)
function openRecordModal(dateKey) {
  editingDateKey = dateKey;
  fillModalFields(dateKey);
  setModalReadOnly(false);
  document.getElementById('modal-overlay').classList.add('active');
}

// 조회 전용으로 기록 모달을 연다 (최근 3일 기록 목록 클릭)
function openRecordView(dateKey) {
  editingDateKey = dateKey;
  fillModalFields(dateKey);
  setModalReadOnly(true);
  document.getElementById('modal-overlay').classList.add('active');
}

function closeRecordModal() {
  document.getElementById('modal-overlay').classList.remove('active');
}

function submitRecord() {
  const finishBtn = document.getElementById('btn-finish-day');
  finishBtn.classList.add('pressed');
  finishBtn.disabled = true;

  setTimeout(async () => {
    await finalizeRecord();
    finishBtn.classList.remove('pressed');
    finishBtn.disabled = false;
  }, 200);
}

async function finalizeRecord() {
  const note = document.getElementById('free-text').value.trim();
  const wantManager = document.getElementById('want-manager').checked;
  const dateKey = editingDateKey;
  const displayDate = formatDateKeyDisplay(dateKey);

  const record = {
    id: genId(),
    dateKey,
    date: displayDate,
    emojiIndex: selectedEmojiIndex,
    emojiLabel: EMOJI_LEVELS[selectedEmojiIndex].label,
    keywords: Array.from(selectedKeywords),
    note,
    wantManager,
  };

  await upsertUserRecord(currentUser, dateKey, record);

  if (wantManager) {
    await upsertNotification(currentUser, dateKey, {
      id: genId(),
      username: currentUser,
      dateKey,
      date: displayDate,
      emojiLabel: record.emojiLabel,
      note,
      read: false,
    });
  } else {
    await removeNotificationFor(currentUser, dateKey);
  }

  closeRecordModal();
  renderDashboard();
  showToast('학습 컨디션이 저장되었어요!');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
}
