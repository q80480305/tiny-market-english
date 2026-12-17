import { ALL_WORDS, CATEGORY_META, createChoices, createRound, WORD_BANK, WORDS_PER_ROUND, type FruitWord } from './domain/words';
import { createCountChoices, createCountRound, numberWord, type CountQuestion } from './domain/math';
import { chooseMatchCard, createMatchRound, createMatchState, isMatchComplete, type MatchState } from './domain/matching';
import { categoryIcon, svgIcon } from './ui/svg';
import { loadProgress, resetProgress, saveProgress, type Progress } from './domain/progress';
import type Phaser from 'phaser';
import './style.css';

type View = 'home' | 'learn' | 'quiz' | 'result' | 'complete' | 'match' | 'math' | 'book';
type Mode = 'find' | 'match' | 'math';

class TinyMarketApp {
  private root: HTMLElement;
  private progress: Progress = loadProgress();
  private view: View = 'home';
  private mode: Mode = 'find';
  private category = 'fruits';
  private bookCategory = 'fruits';
  private round: FruitWord[] = [];
  private roundNumber = 0;
  private step = 0;
  private roundStars = 0;
  private roundAwarded = new Set<string>();
  private lastAnswerAwarded = false;
  private wrongCount = 0;
  private choices: FruitWord[] = [];
  private countQuestions: CountQuestion[] = [];
  private countAnswered = false;
  private matchState: MatchState = createMatchState({ items: [], words: [] });
  private notice = '';
  private returnView: View = 'home';
  private marketGame?: Phaser.Game;

  constructor(root: HTMLElement) {
    this.root = root;
    this.render();
    const world = document.querySelector<HTMLElement>('#game-world');
    if (world) {
      const loadScene = (): void => {
        void import('./game/MarketScene').then(({ createMarketGame }) => {
          if (world.isConnected) this.marketGame = createMarketGame(world);
        });
      };
      const idleWindow = window as typeof window & { requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number };
      if (idleWindow.requestIdleCallback) idleWindow.requestIdleCallback(loadScene, { timeout: 900 });
      else window.setTimeout(loadScene, 80);
    }
    window.addEventListener('beforeunload', () => this.marketGame?.destroy(true), { once: true });
    this.root.addEventListener('click', this.handleClick);
    window.addEventListener('keydown', this.handleKeydown);
  }

  private get current(): FruitWord { return this.round[this.step] ?? WORD_BANK[this.category]?.[0] ?? WORD_BANK.fruits[0]; }
  private get currentCount(): CountQuestion { return this.countQuestions[this.step] ?? createCountRound(0)[0]; }

  private render(): void { this.root.innerHTML = `${this.header()}<main id="main-content">${this.page()}</main>${this.modal()}`; }

  private header(): string {
    const inRound = ['learn', 'quiz', 'result', 'match', 'math'].includes(this.view);
    return `<header class="topbar">
      <button class="brand" data-action="home" aria-label="回到首页"><span class="brand-mark" aria-hidden="true">${categoryIcon('colors')}</span><span><strong>豆豆的英语乐园</strong><small>TINY WORD ADVENTURES</small></span></button>
      <div class="topbar-right">
        ${inRound ? `<div class="round-pill"><span class="round-dot"></span>第 ${this.roundNumber} 轮</div>` : ''}
        <button class="tool-button ${this.progress.soundOn ? '' : 'is-off'}" data-action="sound" aria-label="${this.progress.soundOn ? '关闭语音' : '打开语音'}" title="${this.progress.soundOn ? '关闭语音' : '打开语音'}"><span class="ui-icon" aria-hidden="true">${this.progress.soundOn ? '◖)' : '×)'}</span><span class="tool-label">声音</span></button>
        <button class="tool-button ${this.view === 'book' ? 'is-active' : ''}" data-action="book" aria-label="打开我的词汇本"><span class="ui-icon" aria-hidden="true">▤</span><span class="tool-label">词汇本</span><b class="book-count">${this.progress.knownWords.length}</b></button>
        ${inRound && !(this.view === 'math' && this.countAnswered) ? `<button class="tool-button pause-button" data-action="pause" aria-label="暂停游戏"><span aria-hidden="true">Ⅱ</span><span class="tool-label">暂停</span></button>` : ''}
      </div>
    </header>`;
  }

  private page(): string {
    if (this.view === 'home') return this.homePage();
    if (this.view === 'learn') return this.learnPage();
    if (this.view === 'quiz') return this.quizPage();
    if (this.view === 'result') return this.resultPage();
    if (this.view === 'complete') return this.completePage();
    if (this.view === 'match') return this.matchPage();
    if (this.view === 'math') return this.mathPage();
    return this.bookPage();
  }

  private homePage(): string {
    const activities = [
      ['find', 'activity-listen', 'ear', '听音找图', '听听英语，找出正确的图片。'],
      ['match', 'activity-match', 'puzzle', '图词配对', '给图片找到对应的英文单词。'],
      ['math', 'activity-math', 'number', '数数乐', '数一数，再选出英文数字。'],
      ['feelings', 'activity-feelings', 'happy', '心情小剧场', '认识心情，也可以说出感受。'],
      ['animals', 'activity-animal', 'cat', '动物探险', '听一听动物名字，发现新朋友。'],
    ] as const;
    const topics = CATEGORY_META.map((item) => `<button class="category-button" data-action="category" data-category="${item.id}"><span aria-hidden="true">${categoryIcon(item.id)}</span><span><strong>${item.name}</strong><small>${WORD_BANK[item.id].length} 个单词</small></span></button>`).join('');
    return `<section class="home-page" aria-labelledby="welcome-title">
      <div class="activity-head"><div><h1 id="welcome-title">今天想玩什么？</h1><p>和小伙伴一起听、看、找、数，每次发现一点点。</p></div><div class="home-progress"><strong>${this.progress.stars} ★</strong><small>已经收集</small></div></div>
      <div class="activity-grid">${activities.map(([action, style, icon, title, text]) => `<button class="activity-card ${style}" data-action="${action}"><span aria-hidden="true">${categoryIcon(icon)}</span><span><strong>${title}</strong><small>${text}</small></span></button>`).join('')}</div>
      <section class="category-section" aria-labelledby="topic-title"><div class="activity-head"><div><h2 id="topic-title">主题单词</h2><p>选一个喜欢的主题，开始认识新词。</p></div></div><div class="category-grid">${topics}</div></section>
      <div class="home-bottom"><span>慢慢来就很棒</span><span class="home-progress">词汇本已认识 ${this.progress.knownWords.length} / ${ALL_WORDS.length}</span></div>
    </section>`;
  }

  private progressTrack(total = WORDS_PER_ROUND): string {
    const currentStep = this.view === 'learn' ? this.step * 2 + 1 : this.step * 2 + 2;
    return `<div class="learning-progress"><button class="back-button" data-action="exit" aria-label="离开本轮">←</button><div class="progress-track"><span style="width:${Math.min(100, currentStep / (total * 2) * 100)}%"></span></div><span class="progress-count"><strong>${Math.min(this.step + 1, total)}</strong><span> / ${total}</span></span><span class="round-stars">★ ${this.roundStars}</span></div>`;
  }

  private learnPage(): string {
    const word = this.current;
    const feeling = this.category === 'feelings';
    return `<section class="lesson-shell" aria-labelledby="lesson-title">${this.progressTrack()}<div class="lesson-heading"><div class="step-label"><span class="step-number">01</span> MEET A NEW FRIEND</div><h1 id="lesson-title">${feeling ? '每一种心情都可以说出来' : '先来认识这个新朋友'}</h1><p>${feeling ? '看看表情，听听这个心情的英文名字。' : `看看${CATEGORY_META.find((item) => item.id === this.category)?.name ?? '这个主题'}，再听听它的英文名字。`}</p></div>
      <div class="word-study"><div class="study-image" style="--fruit-color:${word.color}"><div class="fruit-glow"></div><span class="fruit-art" role="img" aria-label="${word.chinese}">${svgIcon(word.id, word.color, word.chinese)}</span><span class="image-sparkle sparkle-one">✦</span><span class="image-sparkle sparkle-two">✧</span><span class="image-label">${word.chinese}</span></div><div class="study-details"><span class="word-kicker">SAY HELLO TO</span><h2>${word.english}</h2><button class="speak-button" data-action="speak"><span class="speaker-icon">◖)</span><span>听一听</span></button><p class="word-phrase">“${word.phrase}”</p><p class="translation-hint">${feeling ? '心情没有对错，你可以告诉大人你的感受。' : word.chinese}</p></div></div>
      <div class="lesson-footer"><div class="mascot-hint"><span class="mini-fox" aria-hidden="true">${svgIcon('cat', '#d87949', '小伙伴')}</span><span>记住这个名字了吗？<small>随时可以点喇叭再听一次</small></span></div><button class="primary-button next-button" data-action="quiz"><span>我准备好啦</span><span class="button-arrow">→</span></button></div></section>`;
  }

  private quizPage(): string {
    const word = this.current;
    const choices = this.choices.length ? this.choices : createChoices(word, WORD_BANK[this.category], this.step + this.roundNumber);
    const options = choices.map((choice, index) => `<button class="answer-card ${this.notice && choice.id === word.id ? 'hint-target' : ''}" data-action="answer" data-word="${choice.id}" aria-label="选择${choice.chinese}"><span class="answer-key">${index + 1}</span><span class="answer-art">${svgIcon(choice.id, choice.color, choice.chinese)}</span><span class="answer-name">${choice.chinese}</span><span class="answer-check">✓</span></button>`).join('');
    const feelings = this.category === 'feelings';
    return `<section class="quiz-shell" aria-labelledby="quiz-title">${this.progressTrack()}<div class="quiz-heading"><div class="step-label"><span class="step-number">02</span> LISTEN & FIND</div><h1 id="quiz-title">${this.notice ? '听一听，再试一次' : feelings ? '哪张脸看起来开心？' : `帮我找到${CATEGORY_META.find((item) => item.id === this.category)?.name ?? '它'}！`}</h1><p>${this.notice || '听听单词，点一点你找到的图片。答错也没关系。'}</p></div>
      <div class="listen-target"><button class="listen-orb" data-action="speak" aria-label="重听目标单词">◖)<i></i><i></i></button><div><span class="target-eyebrow">LISTEN CAREFULLY</span><strong>${word.english}</strong><small>${word.chinese}</small></div><button class="replay-link" data-action="speak">再听一次 ↗</button></div><div class="answer-grid">${options}</div><div class="quiz-footer"><span class="quiet-encouragement">慢慢找，你一定可以</span><span class="keyboard-hint"><kbd>1</kbd><kbd>2</kbd><kbd>3</kbd> 也可以用键盘选择</span></div></section>`;
  }

  private resultPage(): string {
    const word = this.current;
    const article = /^[aeiou]/i.test(word.english) ? 'an' : 'a';
    return `<section class="result-shell"><div class="learning-progress"><button class="back-button" data-action="exit">←</button><div class="progress-track"><span style="width:100%"></span></div><span class="round-stars">★ ${this.roundStars}</span></div><div class="result-content"><div class="celebration-rings"><div class="result-fruit">${svgIcon(word.id, word.color, word.chinese)}</div></div><div class="result-kicker">NICE FIND!</div><h1>${this.lastAnswerAwarded ? '你找到啦！' : '又找到啦！'}</h1><p class="result-line">That’s ${article} <strong>${word.english}!</strong></p><button class="result-speak" data-action="speak">◖) 再听一次</button><div class="star-reward">★<span>${this.lastAnswerAwarded ? '+1' : '已收集'}</span></div><button class="primary-button result-next" data-action="continue"><span>${this.step + 1 < this.round.length ? '认识下一个新朋友' : '看看我的收获'}</span><span class="button-arrow">→</span></button></div></section>`;
  }

  private completePage(): string {
    if (this.mode === 'math') {
      return `<section class="complete-shell"><div class="complete-badge">${svgIcon('number', '#e1a833', '数数')}</div><div class="complete-kicker">COUNTING COMPLETE</div><h1 id="complete-title">你数得真认真！</h1><p>这轮数数挑战完成啦，慢慢数也很棒。</p><div class="earned-list">${this.countQuestions.map((question) => `<div class="earned-word"><span>${svgIcon(question.objectEnglish, '#72b7aa', question.objectChinese)}</span><strong>${numberWord(question.target)}</strong><small>${question.target} 个${question.objectChinese}</small></div>`).join('')}</div><div class="complete-score"><span class="score-stars">${'★'.repeat(Math.max(1, this.roundStars))}</span><span>收下 ${this.roundStars} 颗小星星</span></div><div class="complete-actions"><button class="primary-button" data-action="start"><span>再数一轮</span><span class="button-arrow">→</span></button><button class="secondary-button" data-action="home">回到乐园</button></div></section>`;
    }
    const learned = this.round.map((word) => `<div class="earned-word"><span style="--fruit-color:${word.color}">${svgIcon(word.id, word.color, word.chinese)}</span><strong>${word.english}</strong><small>${word.chinese}</small></div>`).join('');
    return `<section class="complete-shell"><div class="complete-badge">${categoryIcon('fruits')}</div><div class="complete-kicker">MISSION COMPLETE</div><h1>今天收获满满！</h1><p>你认识了 ${this.round.length} 个新朋友，真棒！</p><div class="earned-list">${learned}</div><div class="complete-score"><span class="score-stars">${'★'.repeat(Math.max(1, this.roundStars))}</span><span>收下 ${this.roundStars} 颗小星星</span></div><div class="complete-actions"><button class="primary-button" data-action="start"><span>再玩一轮</span><span class="button-arrow">→</span></button><button class="secondary-button" data-action="book">打开词汇本</button></div><button class="home-link" data-action="home">回到乐园首页</button></section>`;
  }

  private matchPage(): string {
    const matched = new Set(this.matchState.matchedIds);
    const cards = this.matchState.round.items.map((word) => `<button class="match-picture-card ${matched.has(word.id) ? 'is-matched' : this.matchState.selected?.side === 'item' && this.matchState.selected.id === word.id ? 'is-selected' : ''} ${this.matchState.mismatchIds.includes(word.id) ? 'match-wrong' : ''}" data-action="match-picture" data-word="${word.id}" ${matched.has(word.id) ? 'disabled' : ''}><span>${svgIcon(word.id, word.color, word.chinese)}</span><strong>${word.chinese}</strong></button>`).join('');
    const words = this.matchState.round.words.map((word) => `<button class="match-word-card ${matched.has(word.id) ? 'is-matched' : this.matchState.selected?.side === 'word' && this.matchState.selected.id === word.id ? 'is-selected' : ''} ${this.matchState.mismatchIds.includes(word.id) ? 'match-wrong' : ''}" data-action="match-word" data-word="${word.id}" ${matched.has(word.id) ? 'disabled' : ''}>${word.english}</button>`).join('');
    const done = isMatchComplete(this.matchState);
    return `<section class="match-shell"><div class="learning-progress"><button class="back-button" data-action="exit">←</button><div class="progress-track"><span style="width:${matched.size / this.round.length * 100}%"></span></div><span class="progress-count">${matched.size} / ${this.round.length}</span><span class="round-stars">★ ${this.roundStars}</span></div><h1>图词配对</h1><p>先点一张图片，再点对应的英文单词。</p><div class="match-picture-grid">${cards}</div><div class="match-word-grid">${words}</div><div class="match-hint" aria-live="polite">${done ? '太棒啦！每个图片都找到英文伙伴了。' : this.notice || '不着急，点错了可以再试一次。'}</div>${done ? '<div class="complete-actions"><button class="primary-button" data-action="finish-match">完成这一轮 →</button><button class="secondary-button" data-action="home">回到首页</button></div>' : ''}</section>`;
  }

  private mathPage(): string {
    const question = this.currentCount;
    const objects = Array.from({ length: question.target }, () => `<span>${svgIcon(question.objectEnglish, '#72b7aa', question.objectChinese)}</span>`).join('');
    const options = createCountChoices(question.target).map((n) => `<button class="math-option" data-action="count-answer" data-number="${n}"><span>${n}</span><small class="math-number-word">${numberWord(n)}</small></button>`).join('');
    return `<section class="math-shell"><div class="learning-progress"><button class="back-button" data-action="exit">←</button><div class="progress-track"><span style="width:${this.step / this.countQuestions.length * 100}%"></span></div><span class="progress-count">${this.step + 1} / ${this.countQuestions.length}</span><span class="round-stars">★ ${this.roundStars}</span></div><h1>数一数，有几个？</h1><p>${this.notice || question.question}</p><div class="math-counting-strip" aria-label="${question.target} 个${question.objectChinese}">${objects}</div><div class="math-count-basket"><span>${svgIcon('basket', '#d39155', '篮子')}</span><span><strong>${question.objectChinese}们在等你数一数</strong><small>Count them in English!</small></span></div><div class="math-options">${options}</div><div class="match-hint" aria-live="polite">${this.notice || '可以用手指一个一个数，不用着急。'}</div></section>`;
  }

  private bookPage(): string {
    const known = new Set(this.progress.knownWords);
    const categories = CATEGORY_META.map((category) => `<button class="book-category-tab ${this.bookCategory === category.id ? 'is-active' : ''}" data-action="book-category" data-category="${category.id}" aria-pressed="${this.bookCategory === category.id}">${categoryIcon(category.id)} ${category.name}</button>`).join('');
    const words = WORD_BANK[this.bookCategory] ?? WORD_BANK.fruits;
    const cards = words.map((word) => `<article class="vocab-card ${known.has(word.id) ? 'is-known' : 'is-learning'}"><div class="vocab-art" style="--fruit-color:${word.color}"><span>${svgIcon(word.id, word.color, word.chinese)}</span>${known.has(word.id) ? '<i aria-label="已认识">✓</i>' : ''}</div><div class="vocab-info"><strong>${word.english}</strong><span>${word.chinese}</span><small>${known.has(word.id) ? '已经认识' : '等你来发现'}</small></div><button class="vocab-speak" data-action="speak-word" data-word="${word.id}" aria-label="听 ${word.english}">◖)</button></article>`).join('');
    const meta = CATEGORY_META.find((item) => item.id === this.bookCategory)!;
    return `<section class="book-shell"><div class="book-heading"><button class="back-button book-back" data-action="book-back">←</button><div><div class="step-label">MY LITTLE WORD BOOK</div><h1>我的词汇本</h1><p>认识 ${known.size} / ${ALL_WORDS.length} 个词。想听哪个，就点喇叭。</p></div><div class="book-tally"><strong>${known.size}<span> / ${ALL_WORDS.length}</span></strong><small>已认识</small></div></div><div class="book-summary"><span>${categoryIcon(this.bookCategory)}</span><span><strong>${meta.name}</strong><small>${meta.description}</small></span><span class="book-summary-stars">★ ${this.progress.stars}</span></div><nav class="book-category-tabs" aria-label="词汇主题">${categories}</nav><div class="vocab-grid">${cards}</div><button class="primary-button book-play" data-action="book-play"><span>开始听音找图</span><span class="button-arrow">→</span></button><div class="book-maintenance"><span>学习进度保存在这台设备</span><button class="reset-progress-button" data-action="confirm-reset">重置学习进度</button></div></section>`;
  }

  private modal(): string {
    if (this.notice === 'confirm-reset') return `<div class="modal-backdrop" role="presentation"><section class="pause-dialog reset-dialog" role="dialog" aria-modal="true" aria-labelledby="reset-title"><button class="dialog-close" data-action="cancel-reset" aria-label="关闭确认">×</button><div class="pause-icon reset-icon" aria-hidden="true">↺</div><div class="step-label">START FRESH</div><h2 id="reset-title">要重新开始吗？</h2><p>这会清除已认识的单词、星星和完成轮数。声音设置会保留，清除后无法恢复。</p><button class="reset-confirm-button" data-action="reset-progress">清除学习记录</button><button class="secondary-button" data-action="cancel-reset">先不重置</button></section></div>`;
    if (!this.notice.startsWith('paused:')) return '';
    return `<div class="modal-backdrop" role="presentation"><section class="pause-dialog" role="dialog" aria-modal="true" aria-labelledby="pause-title"><button class="dialog-close" data-action="resume" aria-label="继续游戏">×</button><div class="pause-icon">Ⅱ</div><div class="step-label">TAKE YOUR TIME</div><h2 id="pause-title">休息一下吧</h2><p>小伙伴会在这里等你。</p><button class="primary-button" data-action="resume"><span>继续游戏</span><span class="button-arrow">→</span></button><button class="secondary-button" data-action="restart">从头再玩这一轮</button><button class="home-link" data-action="leave-paused">回到乐园首页</button></section></div>`;
  }

  private handleClick = (event: MouseEvent): void => {
    const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-action]') : null;
    if (!target || target.hasAttribute('disabled')) return;
    const action = target.dataset.action;
    if (this.notice.startsWith('paused:') && !['resume', 'restart', 'leave-paused'].includes(action ?? '')) return;
    switch (action) {
      case 'home': this.leaveRound(); this.view = 'home'; this.render(); break;
      case 'find': this.mode = 'find'; this.category = 'fruits'; this.startRound(); break;
      case 'animals': this.mode = 'find'; this.category = 'animals'; this.startRound(); break;
      case 'feelings': this.mode = 'find'; this.category = 'feelings'; this.startRound(); break;
      case 'category': this.mode = 'find'; this.category = target.dataset.category ?? 'fruits'; this.startRound(); break;
      case 'match': this.mode = 'match'; this.category = 'fruits'; this.startRound(); break;
      case 'math': this.mode = 'math'; this.startRound(); break;
      case 'start': this.startRound(); break;
      case 'book-play': this.mode = 'find'; this.startRound(); break;
      case 'quiz': this.beginQuiz(); break;
      case 'answer': this.chooseAnswer(target.dataset.word ?? ''); break;
      case 'speak': this.speak(this.current.english); break;
      case 'speak-word': this.speak(ALL_WORDS.find((word) => word.id === target.dataset.word)?.english ?? ''); break;
      case 'continue': this.nextWord(); break;
      case 'book': this.returnView = this.view === 'book' ? this.returnView : this.view; this.view = 'book'; this.notice = ''; this.render(); break;
      case 'book-back': this.view = ['learn', 'quiz', 'result'].includes(this.returnView) ? this.returnView : 'home'; this.render(); break;
      case 'book-category': this.bookCategory = target.dataset.category ?? 'fruits'; this.render(); break;
      case 'confirm-reset': this.notice = 'confirm-reset'; this.render(); break;
      case 'cancel-reset': this.notice = ''; this.render(); break;
      case 'reset-progress': this.progress = resetProgress(this.progress); this.notice = ''; this.bookCategory = 'fruits'; this.render(); this.toast('学习进度已重置，可以重新开始啦。'); break;
      case 'sound': this.progress.soundOn = !this.progress.soundOn; if (!this.progress.soundOn) window.speechSynthesis?.cancel(); this.persist(); this.render(); break;
      case 'pause': this.pause(); break;
      case 'resume': this.resume(); break;
      case 'restart': this.startRound(true); break;
      case 'exit': this.pause(); break;
      case 'leave-paused': this.leaveRound(); this.view = 'home'; this.render(); break;
      case 'match-picture': this.selectMatch('picture', target.dataset.word ?? ''); break;
      case 'match-word': this.selectMatch('word', target.dataset.word ?? ''); break;
      case 'finish-match': this.finishRound(); break;
      case 'count-answer': this.chooseCount(Number(target.dataset.number)); break;
      default: break;
    }
  };

  private handleKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape') {
      event.preventDefault();
      if (this.notice.startsWith('paused:')) this.resume();
      else if (['learn', 'quiz', 'result', 'match', 'math'].includes(this.view)) this.pause();
      return;
    }
    if (this.notice.startsWith('paused:')) return;
    if (event.code === 'Space' && ['learn', 'quiz', 'result'].includes(this.view)) { event.preventDefault(); this.speak(this.current.english); }
    else if (this.view === 'quiz' && ['1', '2', '3'].includes(event.key)) { event.preventDefault(); this.chooseAnswer(this.choices[Number(event.key) - 1]?.id ?? ''); }
    else if (event.key === 'Enter') {
      if (this.view === 'home') { this.mode = 'find'; this.category = 'fruits'; this.startRound(); }
      else if (this.view === 'learn') this.beginQuiz();
      else if (this.view === 'result') this.nextWord();
    }
  };

  private startRound(restart = false): void {
    if (!restart) { this.roundNumber = this.progress.rounds + 1; this.roundAwarded = new Set(); }
    this.round = createRound(this.progress.rounds, this.category);
    this.countQuestions = createCountRound(this.progress.rounds);
    this.step = 0; this.roundStars = this.roundAwarded.size; this.wrongCount = 0; this.choices = []; this.countAnswered = false;
    this.matchState = createMatchState(createMatchRound(WORD_BANK[this.category] ?? WORD_BANK.fruits, this.roundNumber)); this.notice = '';
    this.view = this.mode === 'match' ? 'match' : this.mode === 'math' ? 'math' : 'learn';
    this.render();
    if (this.view === 'learn') this.speak(this.current.english);
  }

  private beginQuiz(): void { this.view = 'quiz'; this.notice = ''; this.choices = createChoices(this.current, WORD_BANK[this.category], this.step + this.roundNumber); this.render(); this.speak(this.current.english); }

  private chooseAnswer(id: string): void {
    if (this.view !== 'quiz' || this.notice.startsWith('paused:')) return;
    if (id === this.current.id) {
      this.view = 'result'; this.lastAnswerAwarded = !this.roundAwarded.has(id);
      if (this.lastAnswerAwarded) { this.roundAwarded.add(id); this.roundStars += 1; this.progress.stars += 1; }
      if (!this.progress.knownWords.includes(id)) this.progress.knownWords.push(id);
      this.persist(); this.notice = ''; this.render(); this.speak(`Yes! ${this.current.english}!`);
    } else { this.wrongCount += 1; this.notice = this.wrongCount === 1 ? '好接近啦！再听一次这个词。' : '没关系，看看图片，再试一次。'; this.render(); this.speak(this.current.english); }
  }

  private nextWord(): void {
    if (this.step + 1 < this.round.length) { this.step += 1; this.view = 'learn'; this.notice = ''; this.choices = []; this.render(); this.speak(this.current.english); return; }
    this.finishRound();
  }

  private selectMatch(kind: 'picture' | 'word', id: string): void {
    const selection = chooseMatchCard(this.matchState, kind === 'picture' ? 'item' : 'word', id);
    this.matchState = selection.state;
    if (selection.outcome === 'matched') {
      if (!this.roundAwarded.has(id)) { this.roundAwarded.add(id); this.roundStars += 1; this.progress.stars += 1; }
      if (!this.progress.knownWords.includes(id)) this.progress.knownWords.push(id);
      this.notice = '配对成功！再找一对。'; this.speak(this.round.find((word) => word.id === id)?.english ?? 'Great!'); this.persist();
    } else if (selection.outcome === 'mismatch') { this.notice = '再看看图片和单词，换一组试试。'; }
    else this.notice = '';
    this.render();
  }

  private chooseCount(value: number): void {
    if (this.view !== 'math' || this.countAnswered || this.notice.startsWith('paused:')) return;
    if (value === this.currentCount.target) {
      this.countAnswered = true;
      this.roundStars += 1; this.progress.stars += 1; this.notice = `Yes! ${numberWord(value)}!`; this.persist(); this.speak(numberWord(value));
      if (this.step + 1 >= this.countQuestions.length) { this.render(); window.setTimeout(() => this.finishRound(), 650); }
      else { this.render(); window.setTimeout(() => { this.step += 1; this.countAnswered = false; this.notice = ''; this.render(); }, 650); }
    } else { this.notice = '数得很认真，再用手指数一次吧。'; this.render(); }
  }

  private finishRound(): void {
    this.progress.rounds += 1; this.persist(); this.view = 'complete'; this.notice = ''; this.render();
  }

  private pause(): void {
    if (!['learn', 'quiz', 'result', 'match', 'math'].includes(this.view) || this.notice.startsWith('paused:') || (this.view === 'math' && this.countAnswered)) return;
    this.notice = `paused:${this.view}`; window.speechSynthesis?.cancel(); this.render();
    this.root.querySelector<HTMLElement>('.pause-dialog [data-action="resume"]')?.focus();
  }
  private resume(): void { if (!this.notice.startsWith('paused:')) return; this.notice = ''; this.render(); if (this.view === 'quiz') this.speak(this.current.english); }
  private leaveRound(): void { window.speechSynthesis?.cancel(); this.notice = ''; }

  private speak(text: string): void {
    if (!text) return;
    if (!this.progress.soundOn) { this.toast('声音关掉啦，看图片也可以继续玩。'); return; }
    if (!('speechSynthesis' in window)) { this.toast('这台设备暂时不能播放语音，我们看图继续吧。'); return; }
    window.speechSynthesis.cancel(); const utterance = new SpeechSynthesisUtterance(text); utterance.lang = 'en-US'; utterance.rate = 0.82; utterance.pitch = 1.08;
    const voices = window.speechSynthesis.getVoices(); const voice = voices.find((item) => item.lang.toLowerCase().startsWith('en-us')) ?? voices.find((item) => item.lang.toLowerCase().startsWith('en'));
    if (voice) utterance.voice = voice; window.speechSynthesis.speak(utterance);
  }
  private toast(message: string): void { this.root.querySelector('.app-toast')?.remove(); const toast = document.createElement('div'); toast.className = 'app-toast'; toast.setAttribute('role', 'status'); toast.textContent = message; this.root.append(toast); window.setTimeout(() => toast.remove(), 2600); }
  private persist(): void { saveProgress(this.progress); }
}

const root = document.querySelector<HTMLElement>('#app');
if (root) new TinyMarketApp(root);
