/* ==========================================================================
   Personal Homepage Interactions
   ========================================================================== */

(function () {
  'use strict';

  // ---------- Theme Toggle ----------
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');
  const themeLabel = document.getElementById('theme-label');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      themeIcon.textContent = '☾';
      themeLabel.textContent = '夜间';
    } else {
      themeIcon.textContent = '☀';
      themeLabel.textContent = '日间';
    }
    try {
      localStorage.setItem('linyu-theme', theme);
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
  }

  let initialTheme = 'light';
  try {
    const saved = localStorage.getItem('linyu-theme');
    if (saved === 'dark' || saved === 'light') {
      initialTheme = saved;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      initialTheme = 'dark';
    }
  } catch (_) {}
  applyTheme(initialTheme);

  themeBtn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  // ---------- Mobile Menu ----------
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');

  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // ---------- Scroll Reveal ----------
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // ---------- Project Category Filter ----------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-filter');

      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (target === 'all' || category === target) {
          card.classList.remove('is-hidden');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  // ---------- Modal Data & Controls ----------
  const PROJECTS = {
    'quiet-notes': {
      kicker: '产品设计 · 2026',
      title: 'QuietNotes — 面向长文思考的无干扰写作空间',
      cover: 'assets/project-notes.jpg',
      paragraphs: [
        '现代笔记应用往往在打开的一瞬间就用侧边栏、数据库属性和 AI 弹窗打断思路。QuietNotes 从「一张摊开的棉纸」出发，默认隐藏所有非必要控件，仅保留当前段落与呼吸感充足的页边距。',
        '在排版上，我为中文与拉丁字母分别校准了行高与字距，并设计了随日照时间微调的暖色纸面主题，使长时间阅读与写作不刺眼。'
      ],
      tags: ['产品架构', '排版系统', 'SwiftUI', '本地优先']
    },
    'soundscape-dial': {
      kicker: '前端工程 · 2025',
      title: 'Dial & Tone — 浏览器端物理阻尼音频工作台',
      cover: 'assets/project-soundscape.jpg',
      paragraphs: [
        '为了让网页音频工具也能拥有桌面硬件般的控制精度，我基于 Web Audio API 构建了实时滤波器与环境声场混合引擎，并编写了带有阻尼与刻度的旋钮交互。',
        '项目支持键盘微调、滚轮精细步进与触控板惯性映射，在保持 60fps 渲染的同时将音频延迟控制在极低水平。'
      ],
      tags: ['Web Audio API', '物理动效', 'TypeScript', 'Pointer Events']
    },
    'cjk-grid': {
      kicker: '开源工具 · 2025',
      title: 'ShuGrid — 中英文混排与基线网格 CSS 排版引擎',
      cover: 'assets/project-type.jpg',
      paragraphs: [
        '中文方块字与西文比例字体混排时，常因基线与字面率差异导致视觉参差不齐。ShuGrid 提供了一套轻量级的 CSS 变量与排版预设，自动协调标题、正文、注释与代码块的节奏。',
        '目前已在 GitHub 开源，零运行时依赖，适用于个人博客、数字出版物与长文阅读产品。'
      ],
      tags: ['CSS Architecture', 'Typography', '开源项目', '零依赖']
    },
    'eink-weather': {
      kicker: '产品设计 · 2024',
      title: 'Horizon Frame — 低功耗电子墨水桌面气象画框',
      cover: 'assets/project-weather.jpg',
      paragraphs: [
        '信息并不总是需要实时闪烁。Horizon Frame 是一款放在书桌或玄关的电子墨水终端，每小时静默更新一次当地气温、风向与日落时间。',
        '在交互层面，我只保留了背面的一枚实体按键用于切换城市与农历节气视图，其余一切交给环境光与静止的墨水粒子。'
      ],
      tags: ['硬件交互', 'E-Ink 排版', '低功耗设计', '嵌入式 UI']
    }
  };

  const ESSAYS = {
    'quiet-interfaces': {
      kicker: '随笔 · 2026.11 · 6 分钟阅读',
      title: '克制的界面：为什么我不再在首页使用复杂的视觉装饰',
      paragraphs: [
        '过去几年，网页设计流行过许多高饱和度的渐变、网格底纹与浮夸的微交互。但当一个人真正想阅读你的作品或了解你的思考时，这些装饰往往成了噪音。',
        '克制并不是「什么都不做」，而是把精力花在信息层级、行间留白、字重对比与恰如其分的反馈上。当你删掉多余的标签与边框后，内容本身的质量就会被直接看见。'
      ],
      tags: ['设计思考', '极简主义', '信息层级']
    },
    'cjk-rhythm': {
      kicker: '排版工程 · 2026.08 · 8 分钟阅读',
      title: '网页中的中文排版韵律：行高、字重与暖色调纸面感',
      paragraphs: [
        '纯白（#FFFFFF）与纯黑（#000000）在自发光屏幕上容易产生过强的对比度。采用微暖的纸张底色（#F7F5F0）搭配温润的墨色（#1A1917），能显著降低长时间阅读的视觉疲劳。',
        '对于中文正文，1.7 至 1.8 的行高配合适度的段落间距，能够让方块字矩阵保持呼吸感，同时避免读者在换行时迷失视线。'
      ],
      tags: ['中文排版', '色彩科学', '可读性']
    },
    'spring-physics': {
      kicker: '前端实践 · 2026.04 · 5 分钟阅读',
      title: '用 40 行原生 JavaScript 实现自然阻尼的微交互动效',
      paragraphs: [
        '并非所有流畅动效都需要引入庞大的动画库。在许多场景下，合理配置 CSS cubic-bezier 曲线与轻量级的 IntersectionObserver，就能在几乎零性能开销的前提下获得优雅的入场与悬停节奏。',
        '同样重要的是尊重用户的系统偏好：通过 prefers-reduced-motion 媒体查询，为需要减少动态效果的访客自动关闭位移动画。'
      ],
      tags: ['JavaScript', 'CSS 动效', '无障碍']
    }
  };

  const modal = document.getElementById('detail-modal');
  const modalKicker = document.getElementById('modal-kicker');
  const modalTitle = document.getElementById('modal-title');
  const modalCoverWrap = document.getElementById('modal-cover-wrap');
  const modalCoverImg = document.getElementById('modal-cover-img');
  const modalBody = document.getElementById('modal-body');
  const modalTags = document.getElementById('modal-tags');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  let lastFocusedEl = null;

  function openModal(data) {
    lastFocusedEl = document.activeElement;
    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;

    if (data.cover) {
      modalCoverImg.src = data.cover;
      modalCoverImg.alt = data.title;
      modalCoverWrap.hidden = false;
    } else {
      modalCoverWrap.hidden = true;
      modalCoverImg.src = '';
    }

    modalBody.innerHTML = '';
    data.paragraphs.forEach((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      modalBody.appendChild(p);
    });

    modalTags.innerHTML = '';
    data.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'skill-chip';
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  projectCards.forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-project-id');
      if (PROJECTS[id]) {
        openModal(PROJECTS[id]);
      }
    });
  });

  document.querySelectorAll('.essay-row').forEach((row) => {
    row.addEventListener('click', () => {
      const id = row.getAttribute('data-essay-id');
      if (ESSAYS[id]) {
        openModal(ESSAYS[id]);
      }
    });
  });

  modalCloseBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  // ---------- Copy Email & Toast ----------
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2400);
  }

  copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.getAttribute('data-email');
    try {
      await navigator.clipboard.writeText(email);
      showToast('已复制邮箱地址：' + email);
    } catch (_) {
      showToast('邮箱地址：' + email);
    }
  });
})();
