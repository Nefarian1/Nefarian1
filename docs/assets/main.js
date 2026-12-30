(() => {
  const $ = (id) => document.getElementById(id);
  $('year').textContent = new Date().getFullYear();

  const sidebar = $('sidebar');
  const menuToggle = $('menuToggle');
  menuToggle.addEventListener('click', () => {
    const opened = sidebar.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(opened));
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.nav-link').forEach(item => item.classList.remove('active'));
      link.classList.add('active');
      sidebar.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  async function loadGitHubProfile() {
    const status = $('repoStatus');
    try {
      const response = await fetch('https://api.github.com/users/Nefarian1', { headers: { Accept: 'application/vnd.github+json' } });
      if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
      const user = await response.json();
      $('repoCount').textContent = user.public_repos ?? '—';
      $('followers').textContent = user.followers ?? '—';
      $('following').textContent = user.following ?? '—';
      $('gists').textContent = user.public_gists ?? '—';

      const reposResponse = await fetch('https://api.github.com/users/Nefarian1/repos?sort=updated&per_page=5', { headers: { Accept: 'application/vnd.github+json' } });
      if (!reposResponse.ok) throw new Error(`Repository API returned ${reposResponse.status}`);
      const repos = await reposResponse.json();
      const list = $('repoList');
      list.replaceChildren();
      if (!repos.length) {
        list.textContent = '暂无公开仓库。';
      } else {
        repos.filter(repo => !repo.fork).slice(0, 5).forEach(repo => {
          const row = document.createElement('div'); row.className = 'repo-item';
          const glyph = document.createElement('span'); glyph.className = 'repo-glyph'; glyph.textContent = '◇';
          const details = document.createElement('div');
          const name = document.createElement('a'); name.href = repo.html_url; name.target = '_blank'; name.rel = 'noreferrer'; name.textContent = repo.name;
          const description = document.createElement('p'); description.textContent = repo.description || 'No description added yet.';
          details.append(name, description);
          const stars = document.createElement('span'); stars.className = 'repo-stars'; stars.textContent = `★ ${repo.stargazers_count}`;
          row.append(glyph, details, stars); list.append(row);
        });
        if (!list.children.length) list.textContent = '目前没有非 fork 的公开仓库。';
      }
      status.textContent = 'LIVE · GITHUB API';
    } catch (error) {
      status.textContent = 'API UNAVAILABLE';
      $('repoList').innerHTML = '<div class="loading-line">暂时无法读取 GitHub API。请稍后刷新，或直接访问 <a class="text-link" href="https://github.com/Nefarian1?tab=repositories" target="_blank" rel="noreferrer">公开仓库 ↗</a>。</div>';
      console.warn('Unable to load GitHub profile:', error);
    }
  }
  loadGitHubProfile();

  // Lightweight ambient particles; disabled for reduced-motion preferences.
  const canvas = $('particles');
  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let particles = [], width = 0, height = 0, raf = 0;
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = width * dpr; canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = Array.from({ length: Math.min(65, Math.floor(width / 20)) }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      r: Math.random() * 1.5 + .35, v: Math.random() * .22 + .06,
      a: Math.random() * .45 + .12, phase: Math.random() * Math.PI * 2
    }));
  }
  function draw(t = 0) {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      const alpha = p.a * (.65 + .35 * Math.sin(t / 1000 + p.phase));
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(164, 207, 224, ${alpha})`; ctx.fill();
      if (!reduceMotion) { p.y -= p.v; if (p.y < -4) { p.y = height + 4; p.x = Math.random() * width; } }
    });
    if (!reduceMotion) raf = requestAnimationFrame(draw);
  }
  resize(); draw();
  window.addEventListener('resize', () => { cancelAnimationFrame(raf); resize(); draw(); }, { passive: true });
})();
