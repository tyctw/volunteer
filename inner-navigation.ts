const navigation = document.getElementById('inner-navigation');

if (navigation) {
  navigation.innerHTML = `
    <a class="inner-skip" href="#inner-main">跳至主要內容</a>
    <div class="inner-nav-band">
      <nav class="inner-nav" aria-label="主要導覽">
        <a class="inner-brand" href="./">
          <span class="inner-brand-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2 10 12 5l10 5-10 5-10-5Z M6 12v5c3 3 9 3 12 0v-5 M22 10v5"/>
            </svg>
          </span>
          全國會考入口網
        </a>
        <a href="./#main-content">各區入口</a>
        <a href="schedule.html">重要日程</a>
        <a href="articles.html">選填攻略</a>
        <a href="info.html">常見問題</a>
      </nav>
    </div>`;

  const page = location.pathname.split('/').pop();
  const articlePages = ['articles.html', 'guide.html', 'ranking.html', 'after-submission.html'];
  for (const link of navigation.querySelectorAll<HTMLAnchorElement>('.inner-nav a')) {
    const target = link.getAttribute('href');
    if (target === page) link.setAttribute('aria-current', 'page');
    else if (target === 'articles.html' && articlePages.includes(page ?? '')) {
      link.setAttribute('aria-current', 'true');
    }
  }
}
