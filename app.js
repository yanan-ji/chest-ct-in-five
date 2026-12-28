(() => {
  "use strict";

  const course = window.COURSE;
  const glossary = window.GLOSSARY;
  const ctViewer = window.CT_VIEWER;
  const mriViewer = window.MRI_VIEWER || null;
  const abdomenViewer = window.ABDOMEN_VIEWER || null;
  const neckViewer = window.NECK_VIEWER || null;
  const ctAnnotations = window.CT_ANNOTATIONS || {};
  const placement = window.PLACEMENT || { titleCN: "分诊小测", titleEN: "Placement check", introCN: "", introEN: "", questions: [] };
  if (!course || !glossary || !ctViewer) return;

  const app = document.getElementById("app");
  const soundToggle = document.getElementById("soundToggle");
  const soundLabel = soundToggle.querySelector(".sound-label");
  const todayBadge = document.getElementById("todayBadge");
  const footerCount = document.getElementById("footerCount");
  const resetBtn = document.getElementById("resetBtn");
  const liveAnnouncer = document.getElementById("liveAnnouncer");
  const artDialog = document.getElementById("artDialog");
  const artDialogImage = document.getElementById("artDialogImage");
  const artDialogCaption = document.getElementById("artDialogCaption");

  const STORAGE_KEY = "chest-ct-five-v2";
  const LEGACY_KEY = "chest-ct-five-sample-v1";

  const orderedLessons = [];
  const lessonInfo = {};
  const moduleById = {};
  for (const module of course.modules) {
    moduleById[module.id] = module;
    for (const id of module.lessons) {
      const lesson = course.lessons[id];
      if (!lesson) continue;
      const info = {
        id,
        lesson,
        module,
        number: orderedLessons.length + 1
      };
      orderedLessons.push(info);
      lessonInfo[id] = info;
    }
  }

  const glossaryById = {};
  const glossaryCategory = {};
  for (const category of glossary.categories) glossaryCategory[category.id] = category;
  for (const term of glossary.terms) glossaryById[term.id] = term;

  let state = {
    version: 2,
    completed: {},
    passed: {},
    lastLesson: null,
    lastStep: 0,
    checkins: [],
    soundOn: true
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && typeof saved === "object") {
      state = {
        ...state,
        ...saved,
        completed: saved.completed && typeof saved.completed === "object" ? saved.completed : {},
        passed: saved.passed && typeof saved.passed === "object" ? saved.passed : {},
        checkins: Array.isArray(saved.checkins) ? [...new Set(saved.checkins)] : [],
        soundOn: saved.soundOn !== false
      };
    } else {
      const legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || "null");
      if (legacy && Array.isArray(legacy.checkins)) {
        state.checkins = [...new Set(legacy.checkins)];
      }
      if (legacy && legacy.soundOn === false) state.soundOn = false;
    }
  } catch (err) {
    // localStorage can be unavailable on some private or locked-down file URLs.
  }

  let seqToken = 0;
  let currentAudio = null;
  let currentAudioBase = null;
  let currentRoute = { view: "home" };
  let glossaryUI = { query: "", category: "all" };
  let browseFilter = { region: "all", modality: "all", level: "all" };
  let placementState = { answers: {}, submitted: false };
  let viewerState = { plane: "axial", lobe: "none", index: {}, dataset: "chest-ct" };
  const viewerDatasets = { "chest-ct": ctViewer, "brain-mri": mriViewer, "abdomen-ct": abdomenViewer, "neck-ct": neckViewer };
  const viewerPreloaded = new Set();
  // The builders export descending RAS slices. The chest stacks omit margins.
  const axes = {
    axial: ["sagittal","coronal"],
    coronal: ["sagittal","axial"],
    sagittal: ["coronal","axial"]
  };

  function offset(axis) {
    const p = viewerData().planes;
    const size = { sagittal:p.axial.width, coronal:p.axial.height, axial:p.coronal.height };
    return size[axis]-1-p[axis].startIndex;
  }

  function imagePoint(frame, plane, event) {
    const r = frame.getBoundingClientRect();
    return [(event.clientX-r.left)*plane.width/r.width, (event.clientY-r.top)*plane.height/r.height];
  }

  function moveCrosshair(planeId, x, y) {
    const values = [x,y].map((n,i) => Math.floor(n)-offset(axes[planeId][i]));
    const valid = axes[planeId].every((axis,i) => values[i]>=0 && values[i]<viewerData().planes[axis].count);
    const note = document.getElementById("linkNote");
    if (note) note.textContent = valid ? "三个十字指向同一个位置。" : "该点超出其他切面的收录范围，请往图中央点。";
    if (!valid) return;
    axes[planeId].forEach((axis,i) => viewerState.index[axis] = values[i]);
    applyViewerSlice(viewerState.plane,viewerState.index[viewerState.plane]);
  }

  function markerMarkup(plane) {
    return Object.entries(plane.markers || {}).map(([pos,letter]) =>
      `<span class="viewer-marker viewer-marker--${pos}" aria-hidden="true">${letter}</span>`).join("");
  }

  function linkedPanel() {
    return `<section class="viewer-panel linked-panel">
      <div class="eyebrow">三切面联动</div>
      <p id="linkNote" role="status">点任意一张图，另外两张会跟着定位。</p>
      ${axes[viewerState.plane].map(id => {
        const p = viewerData().planes[id];
        return `<div class="linked-tile">
          <label for="range-${id}">${p.nameCN} <span id="count-${id}"></span></label>
          <div class="viewer-frame" data-linked="${id}" style="aspect-ratio:${p.width}/${p.height}">
            <img alt="${p.nameCN}定位图">
            <svg viewBox="0 0 ${p.width} ${p.height}" aria-hidden="true"><path class="mini-outline" fill-rule="evenodd"></path></svg>
            ${markerMarkup(p)}
          </div>
          <input type="range" id="range-${id}" min="0" max="${p.count-1}" data-linked-range="${id}">
        </div>`;
      }).join("")}</section>`;
  }

  function syncPlanes() {
    if (!viewerState.linked) return;
    for (const [id, p] of Object.entries(viewerData().planes)) {
      const frame = app.querySelector(`[data-linked="${id}"]`);
      const index = viewerState.index[id] ??= p.defaultIndex;
      if (id !== viewerState.plane) {
        const img = frame.querySelector("img");
        if (img.dataset.index !== String(index)) {
          img.src = assetUrl(p.images[index]);
          img.dataset.index = index;
        }
        document.getElementById("range-"+id).value = index;
        document.getElementById("count-"+id).textContent = `${index+1} / ${p.count}`;
        frame.querySelector(".mini-outline").setAttribute("d",viewerPathFor(p,index,viewerState.lobe));
      }
      const [x,y] = axes[id].map(axis => (viewerState.index[axis] ?? viewerData().planes[axis].defaultIndex)+offset(axis)+0.5);
      frame.style.setProperty("--cross-x", (100*x/p.width)+"%");
      frame.style.setProperty("--cross-y", (100*y/p.height)+"%");
    }
  }

  // Lesson illustrations use the builders' raw z/y coordinates, not slider positions.
  const lessonViews = {
    "abdomen-overview-axial": ["abdomen-ct","axial",44,"liver"],
    "liver-spleen-axial": ["abdomen-ct","axial",41,"spleen"],
    "kidneys-vessels-coronal": ["abdomen-ct","coronal",102,"kidney-right"],
    "head-brain-skull-axial": ["neck-ct","axial",203,"brain"],
    "thyroid-trachea-axial": ["neck-ct","axial",85,"thyroid"],
    "carotid-vertebrae-axial": ["neck-ct","axial",98,"carotid"],
    "ct-chest-coronal": ["chest-ct","coronal",154],
    "ct-orientation-planes": ["chest-ct","axial",137,"none",true],
    "ct-volume-crosshair": ["chest-ct","axial",137,"RUL",true],
    "ct-volume-segmentation": ["chest-ct","axial",137,"all"],
    "ct-volume-stack": ["chest-ct","axial",145],
    "ct-pair": ["chest-ct","axial",124,"none",false,"同部位 · 另一病例"],
    "brain-t1-regions": ["brain-mri","axial",95,"none",false,"脑 MRI · 另一病例"]
  };

  function viewForArt(art) {
    return lessonViews[art] || (art.startsWith("ct-") ? ["chest-ct","axial",137] : null);
  }

  function lessonLinks(id, index, art) {
    const view = viewForArt(art);
    if (!view) return "";
    const practice = view[0] === "abdomen-ct" ? `<a class="explore-link" href="#/practice${id === "abdomen-overview" ? "" : "/"+id}">在原图上练习 →</a>` : "";
    return `<a class="explore-link" href="#/viewer/from/${id}/${index}">动态读片 · ${view[5] || "查看对应层面"} →</a> ${practice}`;
  }

  function openSlice(dataset, plane, raw, lobe="none", linked=false) {
    const planes = viewerDatasets[dataset].planes;
    const index = Object.fromEntries(Object.entries(planes).map(([k,p])=>[k,p.defaultIndex]));
    index[plane] = planes[plane].startIndex - raw;
    viewerState = { dataset, plane, index, lobe, linked };
    if (linked && lobe !== "none") {
      // Locate a wide interior row so both other views cross the highlighted organ.
      const p = planes[plane];
      const d = viewerPathFor(p,index[plane],lobe);
      if (!d) return;
      const canvas = document.createElement("canvas");
      canvas.width = p.width;
      canvas.height = p.height;
      const ctx = canvas.getContext("2d");
      ctx.fill(new Path2D(d),"evenodd");
      const pixels = ctx.getImageData(0,0,p.width,p.height).data;
      let best = 0;
      for (let y=0; y<p.height; y++) {
        let run = 0;
        for (let x=0; x<p.width; x++) {
          run = pixels[(y*p.width+x)*4+3] > 200 ? run+1 : 0;
          if (run > best) {
            best = run;
            const [a,b] = axes[plane];
            index[a] = x-Math.floor(run/2)-offset(a);
            index[b] = y-offset(b);
          }
        }
      }
    }
  }


  // A review item is either a course recall question or an abdominal target.
  const organs = Object.fromEntries(course.practice.map(item => [item.id, item]));
  let round = null;
  let suspendedPractice = null;

  function dueItems() {
    const today = dateKey();
    return Object.keys(state.reviews || {})
      .filter(id => (organs[id] || lessonInfo[id]) && state.reviews[id].due <= today)
      .sort((a,b) => state.reviews[a].due.localeCompare(state.reviews[b].due));
  }

  function recordAttempt(id, hit) {
    state.reviews ||= {};
    const previous = state.reviews[id];
    const today = dateKey();
    if (organs[id]) {
      state.recognition ||= {};
      const score = state.recognition[id] ||= { total: 0, hits: 0 };
      score.total++;
      if (hit) score.hits++;
    }
    if (!hit) {
      state.reviews[id] = { due: today, stage: 0 };
    } else if (previous && previous.due <= today) {
      const days = [1, 3, 7][previous.stage];
      if (days) {
        const next = new Date();
        next.setDate(next.getDate() + days);
        state.reviews[id] = { due: dateKey(next), stage: previous.stage + 1 };
      } else delete state.reviews[id];
    }
    saveState();
  }

  function practiceBanner() {
    const due = dueItems().length;
    return `<div class="practice-banner">
      <a href="#/practice"><b>腹部 CT 认图</b> <span>在原图上找肝、脾和双肾 →</span></a>
      <a href="#/practice/${due ? "review" : "records"}">${due ? `今日复习 · ${due} 题 →` : "练习记录 →"}</a>
    </div>`;
  }

  function reviewList() {
    const entries = Object.entries(state.reviews || {}).filter(([id]) => organs[id] || lessonInfo[id])
      .sort((a,b) => a[1].due.localeCompare(b[1].due));
    return `<div class="practice-log">
      <h2>认图记录</h2>
      <p>每次提交只记一次。这里显示累计答对数和总题数。</p>
      <div class="score-grid">${course.practice.map(({id}) => {
        const s = state.recognition?.[id];
        return `<div>${organName(id)}<b>${s?.total ? Math.round(100*s.hits/s.total)+"%" : "未练习"}</b>
          <small>${s ? `${s.hits} / ${s.total} 题` : "—"}</small></div>`;
      }).join("")}</div>
      <h2>错题复习</h2>
      <p>答错的题当天可以重练。到期答对后，依次隔 1、3、7 天再练。最后一次答对就移出错题本。</p>
      ${entries.length ? entries.map(([id, item]) => `<div class="review-entry">
        <a href="#/lesson/${organs[id]?.lesson || id}/0">${organs[id] ? "认图 · "+organName(id) : esc(lessonInfo[id].lesson.titleCN)} ↗</a>
        <b>${item.due <= dateKey() ? "今天复习" : readableDate(item.due)}</b></div>`).join("") : "<p>目前没有待复习的错题。</p>"}
      </div>`;
  }

  function organName(id) {
    return abdomenViewer.lobes.find(item => item.id === id).cn;
  }

  function startPractice(mode) {
    let queue = course.practice.map(item => item.id);
    if (mode === "review") queue = dueItems();
    else if (mode === "records") queue = [];
    else if (mode === "kidneys-aorta" || mode === "liver-spleen") {
      queue = queue.filter(id => organs[id].lesson === mode);
    }
    round = { queue, mode, index: 0, hits: 0 };
    document.title = "认图与复习 · 影像解剖五分钟";
    renderPractice();
  }

  function renderPractice() {
    stopAudio();
    currentAudioBase = null;
    const { queue, mode, index, hits } = round;
    const id = queue[index];
    const due = dueItems().length;
    const nav = `<div class="practice-nav">
      <a href="#/practice" aria-current="${!["review","records"].includes(mode)}">腹部认图</a>
      <a href="#/practice/review" aria-current="${mode === "review"}">今日复习 · ${due}</a>
      <a href="#/practice/records" aria-current="${mode === "records"}">练习记录</a></div>`;
    if (!id) {
      round = null;
      app.innerHTML = `<section class="practice-view">${nav}
        <h1 tabindex="-1">${index ? `本轮答对 ${hits} / ${index} 题` : mode === "records" ? "我的练习" : "今天的复习已完成"}</h1>
        <div class="practice-actions">
          ${due ? `<button class="drill-action" data-round="review">复习错题 · ${due} 题</button>` : ""}
          <button class="drill-action" data-round="all">${index ? "换层再练" : "开始认图"}</button>
          <a href="#/home">回学习地图</a>
        </div>${reviewList()}</section>`;
      return;
    }
    const organ = organs[id];
    const quiz = lessonInfo[id]?.lesson.quiz;
    const base = "assets/audio/lessons/" + (organ ? "find-"+id : id+"-quiz");
    const heading = organ?.zh || quiz.questionCN;
    const english = organ?.en || quiz.questionEN;
    round.answered = false;
    let task;
    if (organ) {
      const plane = abdomenViewer.planes.axial;
      const slice = organ.slices[(state.recognition?.[id]?.total || 0) % organ.slices.length];
      round.slice = slice;
      round.cursor = [Math.floor(plane.width/2), Math.floor(plane.height/2)];
      task = `<div class="drill-image">
        <button type="button" class="viewer-frame" id="targetFrame" aria-label="腹部 CT，点击目标，或用方向键移动光标后按回车" style="aspect-ratio:${plane.width}/${plane.height}">
          <img src="${assetUrl(plane.images[slice])}" alt="腹部 CT 横断位，第 ${slice+1} 张" draggable="false">
          <svg viewBox="0 0 ${plane.width} ${plane.height}" aria-hidden="true">
            <path id="targetOutline" fill-rule="evenodd"></path>
            <circle id="targetPoint" r="3.2" visibility="hidden"></circle>
          </svg>
          ${markerMarkup(plane)}
        </button>
        <div class="drill-scale"><span>R　患者右侧</span><span>第 ${slice+1} 层</span><span>患者左侧　L</span></div>
      </div>`;
    } else {
      task = `<div class="review-options">${quiz.options.map((o,i)=>`<button data-recall="${i}">${esc(o.cn)}<small>${esc(o.en)}</small></button>`).join("")}</div>`;
    }
    app.innerHTML = `<section class="practice-view">${nav}
      <div class="drill-layout">
        <div class="drill-prompt">
          <div class="eyebrow">${mode === "review" ? "今日复习" : "腹部 CT · 横断位"}　${index+1} / ${queue.length}</div>
          <h1 tabindex="-1">${esc(heading)}</h1>
          <p lang="en">${esc(english)}</p>${listenRow(base)}
        </div>
        ${task}
        <div class="drill-response">
          <div id="verdict" role="status">${organ ? "直接点图中器官的内部，尽量避开边缘。" : "选出一个答案。"}</div>
          <button class="drill-action" id="roundNext" hidden>${index+1 === queue.length ? "查看结果" : "下一题 →"}</button>
          <div class="drill-foot"><a href="#/lesson/${organ?.lesson || id}/0">回看课程 ↗</a>
          ${organ ? `<a id="inspectAnswer" hidden href="#/viewer/abdomen/${round.slice}/${id}">在三切面中看 ↗</a>` : ""}</div>
          ${organ ? `<p class="drill-credit">TotalSegmentator-CT-Lite · s0245 · CC BY 4.0<br>按公开轮廓判题，仅供学习，未经临床复核。</p>` : ""}
        </div>
      </div></section>`;
    currentAudioBase = base;
    if (state.soundOn) playAudioBase(base);
  }

  function placePoint(x,y) {
    const dot = document.getElementById("targetPoint");
    dot.setAttribute("cx", x);
    dot.setAttribute("cy", y);
    dot.setAttribute("visibility","visible");
    round.cursor = [x,y];
  }

  function submitPractice(target, event) {
    if (!round || round.answered) return;
    const id = round.queue[round.index];
    const organ = organs[id];
    let hit, feedback;
    if (organ) {
      const frame = target.closest("#targetFrame");
      if (!frame || !frame.querySelector("img").naturalWidth) return;
      const plane = abdomenViewer.planes.axial;
      const [x,y] = event.detail ? imagePoint(frame, plane, event) : round.cursor;
      const path = plane.lobePaths[round.slice][id];
      const ctx = document.createElement("canvas").getContext("2d");
      const inside = d => d && ctx.isPointInPath(new Path2D(d), x, y, "evenodd");
      hit = Boolean(inside(path));
      const other = abdomenViewer.lobes.find(l => inside(plane.lobePaths[round.slice][l.id]));
      placePoint(x,y);
      document.getElementById("targetOutline").setAttribute("d",path);
      frame.setAttribute("aria-disabled","true");
      document.getElementById("inspectAnswer").hidden = false;
      feedback = hit ? `你找到了${organName(id)}。` :
        `${other ? "你点到了"+other.cn+"。" : "这个点在轮廓外。"}金色区域是${organName(id)}，白圈是你点的位置。`;
    } else {
      const btn = target.closest("[data-recall]");
      if (!btn) return;
      const quiz = lessonInfo[id].lesson.quiz;
      hit = quiz.options[Number(btn.dataset.recall)].correct;
      app.querySelectorAll("[data-recall]").forEach((b,i) => {
        b.disabled = true;
        if (quiz.options[i].correct) b.classList.add("correct");
      });
      feedback = (hit ? "" : "正确答案是“"+quiz.options.find(o=>o.correct).cn+"”。")+quiz.correctCN;
    }
    stopAudio();
    round.answered = true;
    if (hit) round.hits++;
    recordAttempt(id,hit);
    app.querySelector('.practice-nav [href="#/practice/review"]').textContent = "今日复习 · " + dueItems().length;
    const verdict = document.getElementById("verdict");
    verdict.className = hit ? "hit" : "miss";
    verdict.innerHTML = `<strong>${hit ? "答对了" : "已加入错题本"}</strong>${esc(feedback)}`;
    const next = document.getElementById("roundNext");
    next.hidden = false;
    next.focus({preventScroll:true});
    if (next.getBoundingClientRect().bottom > innerHeight) next.scrollIntoView({block:"nearest"});
  }


  const LEVEL_KEY = { "入门": "beginner", "基础": "basic", "进阶": "advanced" };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      // The lesson still works without persistence.
    }
  }

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function pad(number) {
    return String(number).padStart(2, "0");
  }

  function dateKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function readableDate(dateString) {
    const [y, m, d] = String(dateString).split("-").map(Number);
    if (!y || !m || !d) return dateString;
    return new Intl.DateTimeFormat("zh-CN", { month: "long", day: "numeric" }).format(new Date(y, m - 1, d));
  }

  function hasCheckedToday() {
    return state.checkins.includes(dateKey());
  }

  function streakCount() {
    const days = new Set(state.checkins);
    const day = new Date();
    if (!days.has(dateKey(day))) day.setDate(day.getDate() - 1);
    let count = 0;
    while (days.has(dateKey(day))) {
      count += 1;
      day.setDate(day.getDate() - 1);
    }
    return count;
  }

  function completedCount() {
    return orderedLessons.filter((info) => Boolean(state.completed[info.id])).length;
  }

  function allComplete() {
    return completedCount() === orderedLessons.length;
  }

  function getNextIncomplete() {
    return orderedLessons.find((info) => !state.completed[info.id]) || null;
  }

  function getTodayTarget() {
    if (state.lastLesson && lessonInfo[state.lastLesson] && !state.completed[state.lastLesson]) {
      const info = lessonInfo[state.lastLesson];
      const totalSteps = info.lesson.steps.length + 2;
      const step = Math.max(0, Math.min(Number(state.lastStep) || 0, totalSteps - 1));
      return { info, step, resume: step > 0, review: false };
    }
    const next = getNextIncomplete();
    if (next) return { info: next, step: 0, resume: false, review: false };
    return { info: orderedLessons[0], step: 0, resume: false, review: true };
  }

  function getNextLesson(id) {
    const index = orderedLessons.findIndex((info) => info.id === id);
    return index >= 0 ? orderedLessons[index + 1] || null : null;
  }

  function assetUrl(path) {
    const map = window.__ASSET_MAP;
    return map && map[path] ? map[path] : path;
  }

  const ART_OVERRIDES = {
    "bone-window-compare": "assets/bone/bone-window-compare.webp",
    "bone-window-detail": "assets/bone/bone-window-detail.webp",
    "pelvis-bones-labelmap": "assets/bone/pelvis-bones-labelmap.webp",
    "pelvis-acetabulum": "assets/bone/pelvis-acetabulum.webp",
    "ct-orientation-axial": "assets/ct-lessons/ct-orientation-axial.webp",
    "ct-orientation-planes": "assets/ct-lessons/ct-orientation-planes.webp",
    "ct-orientation-landmarks": "assets/ct-lessons/ct-orientation-landmarks.webp",
    "ct-density-hu": "assets/ct-lessons/ct-density-hu.webp",
    "ct-density-windows": "assets/ct-lessons/ct-density-windows.webp",
    "ct-density-three-windows": "assets/ct-lessons/ct-density-three-windows.webp",
    "ct-volume-stack": "assets/ct-lessons/ct-volume-stack.webp",
    "ct-volume-segmentation": "assets/ct-lessons/ct-volume-segmentation.webp",
    "ct-volume-crosshair": "assets/ct-lessons/ct-volume-crosshair.webp",
    "ct-chest-zones": "assets/ct-lessons/ct-chest-zones.webp",
    "ct-chest-structures": "assets/ct-lessons/ct-chest-structures.webp",
    "ct-chest-coronal": "assets/ct-lessons/ct-chest-coronal.webp",
    "heart-anatomy-exterior": "assets/anatomy/heart-anterior-exterior.webp",
    "heart-posterior-pulmonary-veins": "assets/anatomy/heart-posterior-pulmonary-veins.webp",
    "brain-t1-regions": "assets/mri/brain-t1-regions.png",
    "thyroid-ultrasound": "assets/ultrasound/thyroid-nevit-ccbysa30.jpg",
    "abdomen-overview-axial": "assets/abdomen-lessons/abdomen-overview-axial.webp",
    "liver-spleen-axial": "assets/abdomen-lessons/liver-spleen-axial.webp",
    "kidneys-vessels-coronal": "assets/abdomen-lessons/kidneys-vessels-coronal.webp",
    "head-brain-skull-axial": "assets/neck-lessons/head-brain-skull-axial.webp",
    "thyroid-trachea-axial": "assets/neck-lessons/thyroid-trachea-axial.webp",
    "carotid-vertebrae-axial": "assets/neck-lessons/carotid-vertebrae-axial.webp"
  };

  function artSrc(art) {
    if (art === "ct-pair") return assetUrl("assets/ct-axial.jpg");
    if (ART_OVERRIDES[art]) return assetUrl(ART_OVERRIDES[art]);
    return assetUrl(`assets/illustrations/${art}.svg`);
  }

  function speakerIcon() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5c1.5 1.9 1.5 5.1 0 7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
  }

  function arrowIcon() {
    return '<svg class="btn-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function stopAudio() {
    seqToken += 1;
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio = null;
    }
  }

  function playUrls(urls) {
    stopAudio();
    const token = seqToken;
    let index = 0;

    function next() {
      if (token !== seqToken || index >= urls.length) return;
      const audio = new Audio(assetUrl(urls[index]));
      currentAudio = audio;
      index += 1;
      const advance = () => {
        if (token === seqToken) next();
      };
      audio.addEventListener("ended", advance, { once: true });
      audio.addEventListener("error", advance, { once: true });
      audio.play().catch(() => {
        // The visible Chinese / English buttons always remain available.
      });
    }

    next();
  }

  function playAudioBase(base, mode = "both") {
    if (!base) return;
    currentAudioBase = base;
    playUrls([`${base}-${mode}.m4a`]);
  }

  function updateSoundUI() {
    soundToggle.setAttribute("aria-pressed", String(state.soundOn));
    soundLabel.innerHTML = `自动朗读 <b>${state.soundOn ? "开" : "关"}</b>`;
    soundToggle.setAttribute("aria-label", state.soundOn ? "关闭自动朗读" : "开启自动朗读");
  }

  function updateTodayUI() {
    const done = hasCheckedToday();
    todayBadge.textContent = done ? "今日已打卡" : "今日未打卡";
    todayBadge.classList.toggle("is-done", done);
  }

  function setActiveNav(view) {
    document.querySelectorAll("[data-nav]").forEach((link) => {
      const active = link.dataset.nav === (view === "lesson" ? "home" : view);
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function termRow(termIds) {
    if (!termIds || !termIds.length) return "";
    const items = termIds.map((id) => {
      const term = glossaryById[id];
      if (!term) return "";
      return `
        <span class="term" title="${esc(term.defCN)}">
          <span class="term-dot term-dot--${esc(term.category)}" aria-hidden="true"></span>
          <span class="term-cn">${esc(term.cn)}</span>
          <span class="term-en">${esc(term.en)}</span>
          <span class="term-audio-group">
            <button class="term-audio-btn" type="button" data-term-id="${esc(id)}" data-term-lang="zh" aria-label="朗读 ${esc(term.cn)} 的中文发音">中</button>
            <button class="term-audio-btn term-audio-btn--en" type="button" data-term-id="${esc(id)}" data-term-lang="en" aria-label="Read ${esc(term.en)} in English">EN</button>
          </span>
        </span>`;
    }).join("");
    return `<div class="term-row" aria-label="本页术语">${items}</div>`;
  }

  function listenRow(base) {
    return `
      <div class="listen-row" aria-label="朗读本页">
        <button class="listen-btn" type="button" data-audio-base="${esc(base)}" data-lang="zh">${speakerIcon()}听中文</button>
        <button class="listen-btn listen-btn--en" type="button" data-audio-base="${esc(base)}" data-lang="en">${speakerIcon()}English</button>
      </div>`;
  }

  function annotationPane(step) {
    const annotationSet = step.annotations ? ctAnnotations[step.annotations] : null;
    if (!annotationSet) return "";
    const rings = annotationSet.items.map((item) => `
      <g class="annotation-ring-group" data-annotation-ring="${esc(item.id)}">
        <circle class="ct-ring ct-ring--${esc(item.kind)}" cx="${item.cx}" cy="${item.cy}" r="${item.r}"></circle>
      </g>`).join("");
    const items = annotationSet.items.map((item) => {
      const term = glossaryById[item.termId];
      if (!term) return "";
      return `
        <div class="annotation-item" data-annotation-item="${esc(item.id)}">
          <span class="annotation-swatch annotation-swatch--${esc(item.kind)}" aria-hidden="true"></span>
          <button class="annotation-name" type="button" data-annotation-focus="${esc(item.id)}" aria-pressed="false">${esc(term.cn)} <span>${esc(term.en)}</span></button>
          <span class="annotation-audio-group">
            <button class="annotation-audio-btn" type="button" data-term-id="${esc(item.termId)}" data-term-lang="zh" aria-label="朗读 ${esc(term.cn)} 的中文发音">听中文</button>
            <button class="annotation-audio-btn annotation-audio-btn--en" type="button" data-term-id="${esc(item.termId)}" data-term-lang="en" aria-label="Read ${esc(term.en)} in English">English</button>
          </span>
        </div>`;
    }).join("");

    return `
      <div class="art-pane art-pane--dark annotation-art" data-annotation-root data-revealed="false">
        <div class="art-tag art-tag--dark">真实胸部 CT · 轴位 <span>real CT · axial</span></div>
        <figure class="ct-figure">
          <img src="${artSrc(step.art)}" alt="${esc(step.alt)}">
          <svg class="ct-overlay" viewBox="0 0 ${annotationSet.imageWidth} ${annotationSet.imageHeight}" aria-hidden="true">
            ${rings}
          </svg>
        </figure>
        ${artZoomButton()}
        <div class="annotation-prompt">
          <p><strong>先自己找：</strong>哪个是支气管？哪个是肺动脉？</p>
          <button class="annotation-show-btn" type="button" data-annotation-show>显示标注 <span>Show labels</span></button>
        </div>
        <div class="annotation-revealed">
          <div class="annotation-list" aria-label="本图结构标注">${items}</div>
          <p class="annotation-source-note">教学圈注，不是像素级分割，也不用于诊断。</p>
          <button class="annotation-hide-btn" type="button" data-annotation-hide>隐藏标注 <span>Hide labels</span></button>
        </div>
      </div>`;
  }

  const artZoomButton = () => `<button class="art-zoom-btn" type="button" data-art-zoom aria-label="放大影像">放大 <span>Enlarge</span></button>`;

  function artPane(step) {
    if (step.art === "ct-pair" && step.annotations && ctAnnotations[step.annotations]) {
      return annotationPane(step);
    }
    if (step.art === "ct-pair") {
      return `
        <div class="art-pane art-pane--dark">
          <div class="art-tag art-tag--dark">真实胸部 CT · 轴位 <span>real CT · axial</span></div>
          <figure class="ct-figure">
            <img src="${artSrc(step.art)}" alt="${esc(step.alt)}">
            <svg class="ct-overlay" viewBox="0 0 1200 900" aria-hidden="true">
              <circle class="ct-ring ct-ring--bronchus" cx="610" cy="493" r="45"></circle>
              <circle class="ct-ring ct-ring--artery" cx="704" cy="479" r="55"></circle>
            </svg>
          </figure>
          ${artZoomButton()}
          ${termRow(step.terms)}
        </div>`;
    }
    const dark = step.artTone === "dark";
    const tagCN = step.artLabelCN || "示意图";
    const tagEN = step.artLabelEN || "schematic";
    return `
      <div class="art-pane ${dark ? "art-pane--dark" : "art-pane--soft"}">
        <div class="art-tag ${dark ? "art-tag--dark" : ""}">${esc(tagCN)} <span>${esc(tagEN)}</span></div>
        <img class="art-img art-img--large" src="${artSrc(step.art)}" alt="${esc(step.alt)}">
        ${artZoomButton()}
        ${termRow(step.terms)}
      </div>`;
  }

  function primaryLink(href, cn, en) {
    return `<a class="primary-btn primary-btn--small" href="${href}"><span class="btn-cn">${esc(cn)}</span><span class="btn-en">${esc(en)}</span>${arrowIcon()}</a>`;
  }

  function renderLesson(id, stepIndex) {
    const info = lessonInfo[id];
    const lesson = info.lesson;
    const steps = lesson.steps;
    const quizIndex = steps.length;
    const doneIndex = quizIndex + 1;
    const totalSteps = doneIndex + 1;
    let index = Math.max(0, Math.min(Number(stepIndex) || 0, totalSteps - 1));

    if (index === doneIndex && !state.passed[id] && !state.completed[id]) {
      index = quizIndex;
      history.replaceState(null, "", `#/lesson/${id}/${index}`);
    }

    state.lastLesson = id;
    state.lastStep = index;
    saveState();

    const nav = `
      <div class="lesson-toolbar">
        <a class="back-link" href="#/home">← <span>课程地图</span></a>
        <div class="lesson-context">第 ${info.number} 课 / ${orderedLessons.length} · ${esc(info.module.titleCN)}</div>
        <div class="step-count">${pad(index + 1)} <span>/ ${pad(totalSteps)}</span></div>
      </div>
      <div class="lesson-progress-track" aria-hidden="true"><span style="width:${Math.round(((index + 1) / totalSteps) * 100)}%"></span></div>
      ${info.lesson.prereq && info.lesson.prereq.length ? `<div class="lesson-prereq">前置：${info.lesson.prereq.map((pid) => lessonInfo[pid] ? lessonInfo[pid].lesson.titleCN : "").filter(Boolean).join("、")}</div>` : ""}
      ${info.lesson.sourceCN ? `<div class="lesson-source">教材来源：${esc(info.lesson.sourceCN)}</div>` : ""}`;

    let body = "";
    let audioBase = "";

    if (index < quizIndex) {
      const step = steps[index];
      audioBase = `assets/audio/lessons/${id}-s${index + 1}`;
      const nextHref = `#/lesson/${id}/${index + 1}`;
      const nextCN = index === quizIndex - 1 ? "去答题" : "下一步";
      const nextEN = index === quizIndex - 1 ? "Quiz" : "Next";
      const previous = index > 0
        ? `<a class="ghost-btn" href="#/lesson/${id}/${index - 1}">上一步 <span>Back</span></a>`
        : `<a class="ghost-btn" href="#/home">课程地图 <span>Map</span></a>`;

      body = `
        <section class="screen lesson-screen" aria-labelledby="lesson-step-title">
          <div class="lesson-layout">
            <div class="lesson-card">
              ${artPane(step)}
              <div class="copy-pane">
                <div class="eyebrow"><span>${pad(info.number)}</span><span>${esc(step.kicker)}</span></div>
                <h2 id="lesson-step-title" tabindex="-1">${esc(step.titleCN)}</h2>
                <p class="translation">${esc(step.titleEN)}</p>
                ${listenRow(audioBase)}
                <p class="detail">${esc(step.detailCN)}<br><span class="en-detail">${esc(step.detailEN)}</span></p>
                ${step.noteCN ? `<p class="micro-note">${esc(step.noteCN)}<br><span class="en-detail">${esc(step.noteEN)}</span></p>` : ""}
                ${lessonLinks(id,index,step.art)}
                <div class="nav-row">
                  ${previous}
                  ${primaryLink(nextHref, nextCN, nextEN)}
                </div>
              </div>
            </div>
          </div>
        </section>`;
    } else if (index === quizIndex) {
      const quiz = lesson.quiz;
      audioBase = `assets/audio/lessons/${id}-quiz`;
      const passed = Boolean(state.passed[id] || state.completed[id]);
      const options = quiz.options.map((option, optionIndex) => `
        <button class="option" type="button" data-option-index="${optionIndex}">
          <span class="option-index" aria-hidden="true">${String.fromCharCode(65 + optionIndex)}</span>
          <span class="option-text"><b>${esc(option.cn)}</b><small>${esc(option.en)}</small></span>
          <span class="option-check" aria-hidden="true">✓</span>
        </button>`).join("");
      const feedbackText = passed
        ? "这题已经答对过，可以直接下一步；也可以再练一次。<br><span class=\"en-detail\">You have answered correctly before. You can continue or try again.</span>"
        : "";

      body = `
        <section class="screen lesson-screen quiz-screen" aria-labelledby="lesson-quiz-title">
          <div class="lesson-layout">
            <div class="lesson-card lesson-card--quiz">
              <div class="art-pane art-pane--quiz">
                <img class="quiz-bg" src="${artSrc(steps[quizIndex - 1].art)}" alt="" aria-hidden="true">
                <div class="quiz-art">
                  <div class="quiz-orbit quiz-orbit--one"></div>
                  <div class="quiz-orbit quiz-orbit--two"></div>
                  <div class="quiz-question">?</div>
                  <div class="quiz-caption">${pad(info.number)} · 回忆 <span>recall</span></div>
                </div>
              </div>
              <div class="copy-pane">
                <div class="eyebrow"><span>${pad(info.number)}</span><span>一分钟回忆 · RECALL</span></div>
                <h2 id="lesson-quiz-title" tabindex="-1">${esc(quiz.questionCN)}</h2>
                <p class="translation">${esc(quiz.questionEN)}</p>
                ${listenRow(audioBase)}
                <div class="options" role="group" aria-labelledby="lesson-quiz-title">${options}</div>
                <p class="feedback${passed ? " is-visible" : ""}" id="quizFeedback" role="status" aria-live="polite">${feedbackText}</p>
                <div class="nav-row">
                  <a class="ghost-btn" href="#/lesson/${id}/${index - 1}">上一步 <span>Back</span></a>
                  <button class="primary-btn primary-btn--small" id="quizNext" type="button" data-go="#/lesson/${id}/${index + 1}" ${passed ? "" : "disabled"}>
                    <span class="btn-cn">下一步</span><span class="btn-en">Next</span>${arrowIcon()}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>`;
    } else {
      audioBase = `assets/audio/lessons/${id}-done`;
      const done = Boolean(state.completed[id]);
      const passed = Boolean(state.passed[id]);
      const nextInfo = getNextLesson(id);
      const takeaways = lesson.takeaways.map((item) => `
        <p><span class="takeaway-dot" aria-hidden="true"></span><b>${esc(item.cn)}</b><small>${esc(item.en)}</small></p>`).join("");
      const stamp = done
        ? `<div class="checkin-stamp">
             <div class="stamp-ring" aria-hidden="true">✓</div>
             <div><b>本课已完成</b><span>${esc(readableDate(state.completed[id]))} · 已打卡</span></div>
           </div>`
        : `<button class="primary-btn checkin-btn" type="button" data-complete-lesson="${esc(id)}">
             <span class="btn-cn">${hasCheckedToday() ? "完成本课" : "完成并打卡"}</span>
             <span class="btn-en">${hasCheckedToday() ? "Finish" : "Finish & check in"}</span>
             <svg class="btn-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
           </button>`;
      const doneNext = done
        ? (nextInfo
          ? `<a class="primary-btn primary-btn--small" href="#/lesson/${nextInfo.id}/0"><span class="btn-cn">下一课</span><span class="btn-en">Next lesson</span>${arrowIcon()}</a>`
          : `<a class="primary-btn primary-btn--small" href="#/home"><span class="btn-cn">回课程地图</span><span class="btn-en">Course map</span>${arrowIcon()}</a>`)
        : "";

      body = `
        <section class="screen lesson-screen done-screen ${done ? "is-checked" : ""}" aria-labelledby="lesson-done-title">
          <div class="lesson-layout">
            <div class="lesson-card lesson-card--done">
              <div class="art-pane art-pane--done">
                <div class="done-art">
                  <svg viewBox="0 0 32 32" aria-hidden="true">
                    <path d="M16 4v10M16 14c-1.6 1.5-3 2-5.7 2M16 14c1.6 1.5 3 2 5.7 2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
                    <path d="M10.3 16c-4.5 2.4-6.3 7.6-3.3 11 1.7 2 4.2 2.6 6.4 1.3 2.4-1.4 3.2-4.6 2.6-8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
                    <path d="M21.7 16c4.5 2.4 6.3 7.6 3.3 11-1.7 2-4.2 2.6-6.4 1.3-2.4-1.4-3.2-4.6-2.6-8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
                  </svg>
                  <p>${done ? "LESSON<br>COMPLETE" : "ONE THING<br>FOR TODAY"}</p>
                </div>
              </div>
              <div class="copy-pane">
                <div class="eyebrow"><span>${pad(info.number)}</span><span>完成 · ONE THING</span></div>
                <h2 id="lesson-done-title" tabindex="-1">${done ? "本课完成" : "本课要点"}</h2>
                <p class="translation">${done ? "Lesson complete. One thing to keep." : "One thing to keep from this lesson."}</p>
                ${listenRow(audioBase)}
                <div class="takeaway">${takeaways}</div>
                <div class="checkin-area">${stamp}</div>
                <p class="small-note">记录只保存在这台设备的浏览器里。<br><span class="en-detail">Saved only in this browser.</span></p>
                <div class="nav-row nav-row--done">
                  <a class="ghost-btn" href="#/lesson/${id}/${index - 1}">上一步 <span>Back</span></a>
                  <div class="done-actions">
                    ${done ? `<a class="text-btn" href="#/lesson/${id}/0">再学一遍 <span>Again</span></a>` : ""}
                    ${doneNext}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>`;
    }

    app.innerHTML = `<div class="lesson-view">${nav}${body}</div>`;
    document.title = `${lesson.titleCN} · 影像解剖五分钟`;
    currentAudioBase = audioBase;

    if (state.soundOn) playAudioBase(audioBase, "both");
  }

  function lessonStatus(info, todayTarget) {
    const done = Boolean(state.completed[info.id]);
    if (done) return { cls: "is-complete", label: "已完成" };
    if (state.lastLesson === info.id && Number(state.lastStep) > 0) {
      return { cls: "is-in-progress", label: "进行中" };
    }
    if (!todayTarget.review && todayTarget.info.id === info.id) {
      return { cls: "is-next", label: "下一课" };
    }
    return { cls: "is-todo", label: "未学" };
  }

  const PLANNED_MODALITIES = ["X 光/DR"];

  function browseChip(kind, value, label) {
    const active = browseFilter[kind] === value;
    return `<button class="browse-chip ${active ? "is-active" : ""}" type="button" data-browse-${kind}="${esc(value)}" aria-pressed="${active}">${esc(label)}</button>`;
  }

  function browsePanelMarkup() {
    const regions = [...new Set(course.modules.map((m) => m.region).filter(Boolean))];
    const modalities = [...new Set(course.modules.map((m) => m.modality).filter(Boolean))];
    const regionButtons = [browseChip("region", "all", "全部"), ...regions.map((r) => browseChip("region", r, r))].join("");
    const modalityButtons = [browseChip("modality", "all", "全部"), ...modalities.map((m) => browseChip("modality", m, m))].join("");
    const planned = PLANNED_MODALITIES.map((m) => `<button class="browse-chip is-planned" type="button" disabled>${esc(m)} <small>待加入</small></button>`).join("");
    const levelButtons = [browseChip("level", "all", "全部"), browseChip("level", "入门", "入门"), browseChip("level", "基础", "基础"), browseChip("level", "进阶", "进阶")].join("");
    return `
      <section class="browse-panel" id="browse-path" aria-labelledby="browse-title">
        <div class="browse-head">
          <div class="eyebrow">CHOOSE A PATH</div>
          <h3 id="browse-title">自己选：按部位和影像方式</h3>
          <p>先选部位/主题，再选影像方式。现在已开放 CT；MRI、超声和 X 光/DR 会随内容逐步加入。</p>
        </div>
        <div class="browse-row"><span class="browse-label">部位 / 主题</span><div class="browse-chips" role="group" aria-label="按部位或主题筛选">${regionButtons}</div></div>
        <div class="browse-row"><span class="browse-label">影像方式</span><div class="browse-chips" role="group" aria-label="按影像方式筛选">${modalityButtons}${planned}</div></div>
        <div class="browse-row"><span class="browse-label">难度</span><div class="browse-chips" role="group" aria-label="按难度筛选">${levelButtons}</div></div>
        <div class="browse-foot">
          <p class="browse-count" aria-live="polite" data-browse-count>显示 ${orderedLessons.length} / ${orderedLessons.length} 课</p>
          <a class="placement-link" href="#/placement">不确定从哪开始？做 8 道分诊小测 <span>Placement check</span> →</a>
        </div>
      </section>`;
  }

  function applyBrowseFilter() {
    const cards = [...app.querySelectorAll(".module-card")];
    let shown = 0;
    for (const card of cards) {
      const moduleMatch = (browseFilter.region === "all" || card.dataset.region === browseFilter.region)
        && (browseFilter.modality === "all" || card.dataset.modality === browseFilter.modality);
      let visibleTiles = 0;
      for (const tile of card.querySelectorAll(".lesson-tile")) {
        const levelMatch = browseFilter.level === "all" || tile.dataset.level === browseFilter.level;
        tile.hidden = !(moduleMatch && levelMatch);
        if (moduleMatch && levelMatch) visibleTiles += 1;
      }
      card.hidden = visibleTiles === 0;
      shown += visibleTiles;
    }
    const count = app.querySelector("[data-browse-count]");
    if (count) count.textContent = `显示 ${shown} / ${orderedLessons.length} 课`;
    app.querySelectorAll("[data-browse-region]").forEach((button) => {
      const active = button.dataset.browseRegion === browseFilter.region;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    app.querySelectorAll("[data-browse-modality]").forEach((button) => {
      const active = button.dataset.browseModality === browseFilter.modality;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    app.querySelectorAll("[data-browse-level]").forEach((button) => {
      const active = button.dataset.browseLevel === browseFilter.level;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function renderHome() {
    currentAudioBase = null;
    const done = completedCount();
    const streak = streakCount();
    const checked = hasCheckedToday();
    const allDone = allComplete();
    const todayTarget = getTodayTarget();
    const lesson = todayTarget.info.lesson;
    const targetStep = todayTarget.step;
    // The cover is an actual CT slice, not a hand-drawn organ.
    const currentCoverArt = "ct-orientation-axial";

    let kicker = "今日 5 分钟 · TODAY";
    let titleCN = lesson.titleCN;
    let titleEN = lesson.titleEN;
    let ctaCN = checked ? "再学一课" : "开始今天 5 分钟";
    let ctaEN = checked ? "One more" : "Start";
    if (allDone) {
      kicker = "全部完成 · COURSE COMPLETE";
      titleCN = `全部 ${orderedLessons.length} 课完成`;
      titleEN = "You have completed the course.";
      ctaCN = "复习第 1 课";
      ctaEN = "Review";
    } else if (todayTarget.resume) {
      kicker = "继续学习 · KEEP GOING";
      ctaCN = "继续这一课";
      ctaEN = "Continue";
    }

    const moduleCards = course.modules.map((module) => {
      const lessons = module.lessons.map((id) => lessonInfo[id]).filter(Boolean);
      const doneCount = lessons.filter((info) => state.completed[info.id]).length;
      const tiles = lessons.map((info) => {
        const status = lessonStatus(info, { info: todayTarget.info, review: allDone });
        let stepForHref = 0;
        if (!state.completed[info.id] && state.lastLesson === info.id) {
          stepForHref = Math.min(Number(state.lastStep) || 0, info.lesson.steps.length + 1);
        }
        return `
          <a class="lesson-tile ${status.cls}" href="#/lesson/${info.id}/${stepForHref}" data-lesson-tile="${info.id}" data-level="${esc(info.lesson.level)}">
            <span class="lesson-tile-top"><span class="lesson-no">${pad(info.number)}</span><span class="lesson-tile-tags"><span class="lesson-status">${status.label}</span><span class="lesson-level lesson-level--${esc(LEVEL_KEY[info.lesson.level] || "basic")}">${esc(info.lesson.level)}</span></span></span>
            <strong class="lesson-title">${esc(info.lesson.titleCN)}</strong>
            <span class="lesson-title-en">${esc(info.lesson.titleEN)}</span>
            <span class="lesson-tile-foot"><span>${course.meta.lessonMinutes} 分钟</span><span class="lesson-arrow">→</span></span>
          </a>`;
      }).join("");

      return `
        <section class="module-card" data-accent="${esc(module.accent)}" data-region="${esc(module.region || "")}" data-modality="${esc(module.modality || "")}" aria-labelledby="module-${esc(module.id)}-title">
          <div class="module-head">
            <div class="module-number">${esc(module.no)}</div>
            <div class="module-head-copy">
              <div class="module-en">${esc(module.titleEN)}</div>
              <h3 id="module-${esc(module.id)}-title">${esc(module.titleCN)}</h3>
              <p>${esc(module.blurbCN)} <span class="en-detail">${esc(module.blurbEN)}</span></p>
            </div>
            <div class="module-progress"><strong>${doneCount} / ${lessons.length}</strong><span>已完成</span></div>
          </div>
          <div class="module-meter" aria-hidden="true"><span style="width:${lessons.length ? (doneCount / lessons.length) * 100 : 0}%"></span></div>
          <div class="lesson-grid">${tiles}</div>
        </section>`;
    }).join("");

    app.innerHTML = `
      <div class="home-view">
        <section class="home-hero" aria-labelledby="home-title">
          <div class="hero-copy">
            <div class="eyebrow"><span class="eyebrow-pill">${orderedLessons.length} 节短课</span><span>影像解剖 · 读片入门</span></div>
            <h1 id="home-title" tabindex="-1">每天 5 分钟，<br><span class="soft-ink">看懂影像解剖</span></h1>
            <p class="cover-en">${esc(course.meta.taglineEN)}</p>
            <p class="home-lede">按部位和影像方式，把教材里的影像解剖与读片要点拆成 ${orderedLessons.length} 个 5 分钟小课。<br><span class="en-detail">Imaging anatomy and image reading, one small lesson at a time.</span></p>
            <div class="hero-meta"><span>听</span><span>·</span><span>看</span><span>·</span><span>点一下</span><span class="hero-meta-en">Listen · Look · Tap</span></div>
          </div>
          <aside class="today-card" aria-labelledby="today-title">
            <img class="today-art" src="${artSrc(currentCoverArt)}" alt="" aria-hidden="true">
            <div class="today-card-inner">
              <div class="today-kicker">${esc(kicker)}</div>
              <span class="today-number">${pad(todayTarget.info.number)}</span>
              <div class="today-label">${allDone ? `${orderedLessons.length} / ${orderedLessons.length} 已完成` : `第 ${todayTarget.info.number} 课 / ${orderedLessons.length}`}</div>
              <h2 id="today-title">${esc(titleCN)}</h2>
              <p class="today-en">${esc(titleEN)}</p>
              <a class="primary-btn today-cta" href="#/lesson/${todayTarget.info.id}/${targetStep}">
                <span class="btn-cn">${ctaCN}</span><span class="btn-en">${ctaEN}</span>${arrowIcon()}
              </a>
              <p class="today-time">约 ${course.meta.lessonMinutes} 分钟 · 自动朗读</p>
            </div>
          </aside>
        </section>

        <section class="stats-strip" aria-label="学习统计">
          <div class="stat"><strong>${done}<small> / ${orderedLessons.length}</small></strong><span>已完成</span><em>lessons</em></div>
          <div class="stat"><strong>${streak}</strong><span>连续学习</span><em>day streak</em></div>
          <div class="stat"><strong>${glossary.terms.length}</strong><span>术语卡</span><em>terms</em></div>
        </section>

        ${practiceBanner()}
        <a class="viewer-banner" href="#/viewer" aria-label="打开动态读片：滑动查看真实 CT、切换三个切面、高亮肺叶">
          <span class="viewer-banner-icon" aria-hidden="true">
            <svg viewBox="0 0 76 64">
              <rect x="7" y="9" width="52" height="42" rx="8" fill="#dcebf2" stroke="#6ca2bd" stroke-width="1.5" transform="rotate(-7 33 30)"/>
              <rect x="14" y="11" width="52" height="42" rx="8" fill="#ecf3e8" stroke="#8db79f" stroke-width="1.5" transform="rotate(2 40 32)"/>
              <rect x="18" y="17" width="44" height="34" rx="7" fill="#17343a"/>
              <path d="M33 23 C25 21 20 27 20 34 C20 41 25 45 31 43 C35 41 35 37 35 32 Z" fill="#c4d9cc"/>
              <path d="M37 23 C45 21 50 27 50 34 C50 41 45 45 39 43 C35 41 35 37 35 32 Z" fill="#c4d9cc"/>
              <path d="M35 28 v8 M35 31 l-4 2 M35 33 l4 2" fill="none" stroke="#6c9ca4" stroke-width="1.4" stroke-linecap="round"/>
            </svg>
          </span>
          <span class="viewer-banner-copy">
            <span class="viewer-banner-kicker">NEW · DYNAMIC READING</span>
            <strong>动态读片 · 三切面联动</strong>
            <span>胸部、头颈、腹部 CT · 脑 MRI</span>
          </span>
          <span class="viewer-banner-arrow" aria-hidden="true">→</span>
        </a>

        ${browsePanelMarkup()}

        <section class="course-map" id="course-map" aria-labelledby="course-map-title">
          <div class="section-heading">
            <div>
              <div class="eyebrow">COURSE MAP</div>
              <h2 id="course-map-title">课程地图</h2>
            </div>
            <p>按顺序走最顺；也可以点任意一课。<br><span class="en-detail">Follow in order, or jump to any lesson.</span></p>
          </div>
          ${moduleCards}
          ${allDone ? `<div class="all-done-banner"><span class="all-done-mark">✓</span><div><strong>${orderedLessons.length} / ${orderedLessons.length} 全部完成</strong><span>你可以重听任意一课，或去术语表复习。</span></div><a class="text-btn" href="#/glossary">去术语表 <span>Glossary</span></a></div>` : ""}
        </section>

        <p class="home-footnote">这是影像解剖与读片入门线，不是执业医护课程。示意图只帮助记概念；真实影像才是学习对象。</p>
      </div>`;

    document.title = "影像解剖五分钟 · Imaging Anatomy in Five";
    applyBrowseFilter();
  }

  function placementWrongQuestions() {
    return placement.questions.filter((q) => {
      const correct = q.options.findIndex((o) => o.correct);
      return placementState.answers[q.id] !== String(correct);
    });
  }

  function placementRecommendedLessons() {
    const wrong = placementWrongQuestions();
    if (!wrong.length) return [];
    const needed = new Set();
    const add = (id) => {
      if (!lessonInfo[id] || needed.has(id)) return;
      needed.add(id);
      (lessonInfo[id].lesson.prereq || []).forEach(add);
    };
    wrong.forEach((q) => add(q.lesson));
    return orderedLessons.filter((info) => needed.has(info.id)).map((info) => info.id);
  }

  function placementResultHtml() {
    if (!placementState.submitted) return "";
    const wrong = placementWrongQuestions();
    if (!wrong.length) {
      return `
        <section class="placement-result" id="placementResult" tabindex="-1" aria-labelledby="placement-result-title">
          <div class="eyebrow">推荐起点</div>
          <h2 id="placement-result-title">基础题都答对了</h2>
          <p>可以直接从“胸部 · CT”主线开始。也可以回学习地图按部位和影像方式自己选。</p>
          <div class="placement-result-actions">
            <a class="primary-btn primary-btn--small" href="#/lesson/chest-overview/0"><span class="btn-cn">从胸部 CT 开始</span><span class="btn-en">Start with chest CT</span>${arrowIcon()}</a>
            <a class="ghost-btn" href="#/home">自己选课 <span>Browse</span></a>
            <button class="ghost-btn" type="button" data-placement-reset>重做 <span>Again</span></button>
          </div>
        </section>`;
    }
    const path = placementRecommendedLessons();
    const items = path.map((id) => {
      const info = lessonInfo[id];
      return `<li><a href="#/lesson/${id}/0">${esc(info.lesson.titleCN)}</a><span class="lesson-level lesson-level--${esc(LEVEL_KEY[info.lesson.level] || "basic")}">${esc(info.lesson.level)}</span></li>`;
    }).join("");
    return `
      <section class="placement-result" id="placementResult" tabindex="-1" aria-labelledby="placement-result-title">
        <div class="eyebrow">推荐起点</div>
        <h2 id="placement-result-title">按这个顺序补</h2>
        <p>根据没答对或空着的题，连同它们的前置，按学习顺序排好。已经会的部分可以跳过。</p>
        <ol class="placement-recommend-list">${items}</ol>
        <div class="placement-result-actions">
          <a class="ghost-btn" href="#/home">去自选课 <span>Browse</span></a>
          <button class="ghost-btn" type="button" data-placement-reset>重做 <span>Again</span></button>
        </div>
      </section>`;
  }

  function renderPlacement() {
    currentAudioBase = null;
    const locked = placementState.submitted;
    const cards = placement.questions.map((q, qi) => {
      const correct = q.options.findIndex((o) => o.correct);
      const picked = placementState.answers[q.id];
      const resultClass = locked ? (picked === String(correct) ? "is-correct" : "is-wrong") : "";
      const options = q.options.map((o, oi) => `
        <label class="placement-option">
          <input type="radio" name="placement-${esc(q.id)}" value="${oi}" ${picked === String(oi) ? "checked" : ""} ${locked ? "disabled" : ""}>
          <span><b>${esc(o.cn)}</b> <small>${esc(o.en)}</small></span>
        </label>`).join("");
      return `
        <fieldset class="placement-q ${resultClass}" data-placement-question="${esc(q.id)}">
          <legend><span class="placement-no">${pad(qi + 1)}</span><span>${esc(q.topicCN)}</span><small>${esc(q.topicEN)}</small></legend>
          <p class="placement-prompt">${esc(q.questionCN)}<span class="en-detail">${esc(q.questionEN)}</span></p>
          <div class="placement-options">${options}</div>
          ${locked ? `<p class="placement-explain">${esc(q.explainCN)} <span class="en-detail">${esc(q.explainEN)}</span></p>` : ""}
        </fieldset>`;
    }).join("");

    app.innerHTML = `
      <div class="placement-view">
        <div class="lesson-toolbar">
          <a class="back-link" href="#/home">← <span>学习地图</span></a>
          <div class="lesson-context">${placement.questions.length} 道题 · 不计分</div>
        </div>
        <header class="placement-head">
          <div class="eyebrow">PLACEMENT CHECK</div>
          <h1 id="placement-title" tabindex="-1">${esc(placement.titleCN)} <span>${esc(placement.titleEN)}</span></h1>
          <p>${esc(placement.introCN)}<br><span class="en-detail">${esc(placement.introEN)}</span></p>
          <p class="placement-skip">想直接自己选？<a href="#/home">回学习地图，按部位和影像方式筛选</a></p>
        </header>
        ${placementResultHtml()}
        <div class="placement-grid">${cards}</div>
        ${locked ? "" : `<div class="placement-actions"><button class="primary-btn" type="button" data-placement-submit><span class="btn-cn">看推荐起点</span><span class="btn-en">See my starting point</span>${arrowIcon()}</button><p>不会的题可以空着；不会扣分。答案只用来给学习路线建议。</p></div>`}
        <p class="placement-note">这里只给学习顺序建议，不是考试，也不评价医学能力。</p>
      </div>`;
    document.title = "分诊小测 · 影像解剖五分钟";
    if (locked) {
      window.requestAnimationFrame(() => document.getElementById("placementResult")?.scrollIntoView({ block: "start" }));
    }
  }

  function glossaryCard(term) {
    const category = glossaryCategory[term.category] || { cn: term.category, en: "" };
    return `
      <article class="glossary-card" data-glossary-card data-category="${esc(term.category)}" data-search="${esc([term.cn, term.en, term.defCN, term.defEN, category.cn, category.en].join(" ").toLowerCase())}">
        <div class="glossary-card-top">
          <span class="glossary-cat">${esc(category.cn)}</span>
          <span class="term-audio-group">
            <button class="term-audio" type="button" data-term-id="${esc(term.id)}" data-term-lang="zh" aria-label="朗读 ${esc(term.cn)} 的中文发音" title="中文发音">中</button>
            <button class="term-audio term-audio--en" type="button" data-term-id="${esc(term.id)}" data-term-lang="en" aria-label="Read ${esc(term.en)} in English" title="English pronunciation">EN</button>
          </span>
        </div>
        <h3>${esc(term.cn)}</h3>
        <p class="glossary-en">${esc(term.en)}</p>
        <p class="glossary-def">${esc(term.defCN)}</p>
        <p class="glossary-def-en">${esc(term.defEN)}</p>
      </article>`;
  }

  function renderGlossary() {
    currentAudioBase = null;
    const filters = [`<button class="filter-chip ${glossaryUI.category === "all" ? "is-active" : ""}" type="button" data-glossary-cat="all" aria-pressed="${glossaryUI.category === "all"}">全部 <span>All</span></button>`]
      .concat(glossary.categories.map((category) => `<button class="filter-chip ${glossaryUI.category === category.id ? "is-active" : ""}" type="button" data-glossary-cat="${esc(category.id)}" aria-pressed="${glossaryUI.category === category.id}">${esc(category.cn)} <span>${esc(category.en)}</span></button>`))
      .join("");

    app.innerHTML = `
      <div class="glossary-view">
        <div class="glossary-head">
          <div class="eyebrow"><span>GLOSSARY</span><span>术语表</span></div>
          <h1 tabindex="-1">影像解剖与读片术语</h1>
          <p class="glossary-lede">这个词在影像解剖或读片里是什么意思？<br><span class="en-detail">Tap the speaker to hear a term in Chinese and English.</span></p>
        </div>
        <div class="glossary-tools">
          <label class="sr-only" for="glossarySearch">搜索术语</label>
          <div class="search-box">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 16l4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            <input id="glossarySearch" type="search" placeholder="搜中文或 English…" value="${esc(glossaryUI.query)}" autocomplete="off">
          </div>
          <div class="filter-row" aria-label="按类别筛选">${filters}</div>
        </div>
        <div class="glossary-count" id="glossaryCount" role="status">共 ${glossary.terms.length} 个词</div>
        <div class="glossary-grid" id="glossaryGrid">${glossary.terms.map(glossaryCard).join("")}</div>
        <p class="glossary-empty" id="glossaryEmpty" hidden>没有找到这个词。<br><span class="en-detail">No matching term. Try another word.</span></p>
      </div>`;

    document.title = "术语表 · 影像解剖五分钟";
    applyGlossaryFilter();
  }

  function applyGlossaryFilter() {
    const cards = Array.from(document.querySelectorAll("[data-glossary-card]"));
    if (!cards.length) return;
    const query = glossaryUI.query.trim().toLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      const matchesCategory = glossaryUI.category === "all" || card.dataset.category === glossaryUI.category;
      const matchesQuery = !query || card.dataset.search.includes(query);
      const show = matchesCategory && matchesQuery;
      card.hidden = !show;
      if (show) visible += 1;
    });
    const count = document.getElementById("glossaryCount");
    if (count) count.textContent = `显示 ${visible} / ${glossary.terms.length} 个词`;
    const empty = document.getElementById("glossaryEmpty");
    if (empty) empty.hidden = visible !== 0;
  }

  function viewerData() {
    return viewerDatasets[viewerState.dataset] || ctViewer;
  }

  function viewerLabel(data) {
    const region = data.meta.regionCN;
    const mod = data.meta.modalityCN || "CT";
    return region ? `${region} ${mod}` : mod;
  }

  function viewerLobe(id) {
    return viewerData().lobes.find((lobe) => lobe.id === id) || viewerData().lobes[0];
  }

  function viewerLobeName(key) {
    const lobe = viewerData().lobes.find((item) => item.id === key);
    return lobe ? lobe.cn : key;
  }

  function viewerPathFor(plane, index, lobeId) {
    const lobe = viewerLobe(lobeId);
    if (!lobe || !lobe.keys.length) return "";
    const paths = plane.lobePaths[index] || {};
    if (Object.hasOwn(paths, lobe.id)) return paths[lobe.id];
    return lobe.keys.map((key) => paths[key] || "").filter(Boolean).join(" ");
  }

  function viewerVisibleLobeNames(plane, index) {
    const paths = plane.lobePaths[index] || {};
    if (viewerData() !== ctViewer) return viewerData().lobes.filter(l => paths[l.id]).map(l => l.cn);
    return ["RUL", "RML", "RLL", "LUL", "LLL"]
      .filter((key) => Boolean(paths[key]))
      .map(viewerLobeName);
  }

  function nearestViewerSliceForLobe(plane, lobeId) {
    const lobe = viewerLobe(lobeId);
    if (!lobe || !lobe.keys.length) return null;
    const current = viewerState.index[viewerState.plane] ?? plane.defaultIndex;
    for (let distance = 0; distance < plane.count; distance += 1) {
      for (const target of [current - distance, current + distance]) {
        if (target < 0 || target >= plane.count) continue;
        if (viewerPathFor(plane, target, lobeId)) return target;
      }
    }
    return null;
  }

  function ensureViewerLobeSlice() {
    if (viewerState.lobe === "none") return;
    const planeId = viewerState.plane;
    const plane = viewerData().planes[planeId];
    const current = viewerState.index[planeId] ?? plane.defaultIndex;
    if (viewerPathFor(plane, current, viewerState.lobe)) return;
    const representative = plane.representative && plane.representative[viewerState.lobe];
    if (Number.isInteger(representative)) {
      viewerState.index[planeId] = representative;
      return;
    }
    const nearest = nearestViewerSliceForLobe(plane, viewerState.lobe);
    if (nearest !== null) viewerState.index[planeId] = nearest;
  }

  function viewerLandmark(plane, index) {
    return (plane.landmarks || []).find((landmark) => landmark.index === index) || null;
  }

  function preloadViewerAround(planeId, index) {
    const plane = viewerData().planes[planeId];
    if (!plane) return;
    for (let offset = -4; offset <= 4; offset += 1) {
      const target = index + offset;
      if (target < 0 || target >= plane.count) continue;
      const path = plane.images[target];
      if (viewerPreloaded.has(path)) continue;
      viewerPreloaded.add(path);
      const preload = new Image();
      preload.decoding = "async";
      preload.src = assetUrl(path);
    }
  }

  function applyViewerSlice(planeId, index, { syncSlider = true } = {}) {
    const plane = viewerData().planes[planeId];
    if (!plane) return;
    const safeIndex = Math.max(0, Math.min(Number(index) || 0, plane.count - 1));
    viewerState.index[planeId] = safeIndex;

    const image = document.getElementById("viewerImage");
    const overlay = document.getElementById("viewerOverlay");
    const path = document.getElementById("viewerPath");
    const count = document.getElementById("viewerCount");
    const slider = document.getElementById("viewerSlider");
    const prev = document.getElementById("viewerPrev");
    const next = document.getElementById("viewerNext");
    const position = document.getElementById("viewerPosition");
    const lobeStatus = document.getElementById("viewerLobeStatus");
    const visibleLobes = document.getElementById("viewerVisibleLobes");
    if (!image || !overlay || !path) return;

    const landmark = viewerLandmark(plane, safeIndex);
    image.src = assetUrl(plane.images[safeIndex]);
    image.alt = `${plane.nameCN} ${viewerLabel(viewerData())} 教学示例，第 ${safeIndex + 1} / ${plane.count} 张${landmark ? `，${landmark.cn}` : ""}`;
    overlay.setAttribute("viewBox", `0 0 ${plane.width} ${plane.height}`);
    const d = viewerPathFor(plane, safeIndex, viewerState.lobe);
    path.setAttribute("d", d);
    path.style.opacity = d ? "1" : "0";
    if (count) count.textContent = `第 ${safeIndex + 1} / ${plane.count} 张`;
    if (slider) {
      if (syncSlider) slider.value = String(safeIndex);
      slider.setAttribute("aria-valuetext", `第 ${safeIndex + 1} / ${plane.count} 张${landmark ? `，${landmark.cn}` : ""}`);
    }
    if (prev) prev.disabled = safeIndex === 0;
    if (next) next.disabled = safeIndex === plane.count - 1;
    if (position) {
      position.innerHTML = landmark
        ? `当前位置：<strong>${esc(landmark.cn)}</strong> <span class="en-detail">${esc(landmark.en)}</span>`
        : "当前位置：自由滑块 <span class=\"en-detail\">free position</span>";
    }

    const selectedLobe = viewerLobe(viewerState.lobe);
    if (lobeStatus) {
      if (!selectedLobe || selectedLobe.id === "none") lobeStatus.textContent = "当前未开启高亮。";
      else if (!d) lobeStatus.textContent = `这一层没有切到${selectedLobe.cn}。`;
      else lobeStatus.textContent = `高亮：${selectedLobe.cn} · ${selectedLobe.en}`;
    }
    if (visibleLobes) {
      const names = viewerVisibleLobeNames(plane, safeIndex);
      visibleLobes.textContent = names.length
        ? `这一层可见：${names.join("、")}`
        : "这一层没有可显示的标注。";
    }

    document.querySelectorAll("[data-viewer-jump]").forEach((button) => {
      const active = Number(button.dataset.viewerJump) === safeIndex;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    syncPlanes();
    preloadViewerAround(planeId, safeIndex);
  }

  function renderViewer() {
    currentAudioBase = null;
    const data = viewerData();
    const isMRI = data === mriViewer;
    const showLobes = data.lobes.length > 1;
    const modalityLabel = viewerLabel(data);
    const plane = data.planes[viewerState.plane] || data.planes.axial;
    viewerState.plane = Object.keys(data.planes).find((id) => data.planes[id] === plane);
    const index = Math.max(0, Math.min(viewerState.index[viewerState.plane] ?? plane.defaultIndex, plane.count - 1));
    viewerState.index[viewerState.plane] = index;
    const landmark = viewerLandmark(plane, index);
    const markers = markerMarkup(plane);
    const planeTabs = ["axial", "coronal", "sagittal"].map((planeId) => {
      const item = data.planes[planeId];
      if (!item) return "";
      const active = planeId === viewerState.plane;
      return `<button class="plane-tab${active ? " is-active" : ""}" type="button" role="tab" id="plane-tab-${planeId}" aria-selected="${active}" aria-controls="viewerImage" data-viewer-plane="${planeId}">${esc(item.nameCN)} <span>${esc(item.nameEN)}</span></button>`;
    }).join("");

    const lobeButtons = data.lobes.map((lobe) => {
      const active = lobe.id === viewerState.lobe;
      const groupClass = ["none", "right", "left", "all"].includes(lobe.id) ? " viewer-lobe-btn--group" : "";
      return `<button class="viewer-lobe-btn${groupClass}${active ? " is-active" : ""}" type="button" data-viewer-lobe="${esc(lobe.id)}" aria-pressed="${active}">${esc(lobe.cn)} <span>${esc(lobe.en)}</span></button>`;
    }).join("");

    const jumpButtons = (plane.landmarks || []).length
      ? plane.landmarks.map((item) => `<button class="viewer-jump${item.index === index ? " is-active" : ""}" type="button" data-viewer-jump="${item.index}" aria-pressed="${item.index === index}">${esc(item.cn)} <span>${esc(item.en)}</span></button>`).join("")
      : '<p class="viewer-empty">这个切面没有预设跳转点，直接拖动滑块。</p>';

    const datasetTab = (key, label, enabled) => {
      if (!enabled) return `<button class="modality-tab is-planned" type="button" disabled>${label} <span>待加入</span></button>`;
      const active = viewerState.dataset === key;
      return `<button class="modality-tab${active ? " is-active" : ""}" type="button" data-viewer-dataset="${key}" aria-pressed="${active}">${label}</button>`;
    };
    const modalityTabs = `
          <div class="viewer-modality" role="group" aria-label="部位与影像方式">
            ${datasetTab("chest-ct", "胸部 CT", true)}
            ${datasetTab("neck-ct", "头颈 CT", Boolean(neckViewer))}
            ${datasetTab("abdomen-ct", "腹部 CT", Boolean(abdomenViewer))}
            ${datasetTab("brain-mri", "脑 MRI", Boolean(mriViewer))}
            ${datasetTab("us", "超声", false)}
          </div>`;

    const lede = `${data === ctViewer ? "胸部 CT" : modalityLabel} · 拖动滑块逐层查看。${showLobes ? "选择结构可以高亮它的轮廓。" : ""}`;
    const label = data === ctViewer ? "肺叶" : "结构";
    const lobePanel = !showLobes ? "" : `
            <section class="viewer-panel">
              <div class="eyebrow">HIGHLIGHT · ${label}高亮</div>
              <div class="viewer-lobe-buttons">${lobeButtons}</div>
              <p class="viewer-auto-note">当前层没有所选${label}时，会自动跳到最近可见的层面。</p>
              <p class="viewer-lobe-status" id="viewerLobeStatus">当前未开启高亮。</p>
              <p class="viewer-visible" id="viewerVisibleLobes"></p>
            </section>`;

    const sourceLink = viewerState.dataset === "brain-mri"
      ? `<a class="viewer-source-link" href="#/lesson/brain-mri/0">先学“脑 MRI” →</a>`
      : viewerState.dataset === "chest-ct"
        ? `<a class="viewer-source-link" href="#/lesson/lobes-pleura/0">先学“肺叶与胸膜” →</a>`
        : viewerState.dataset === "abdomen-ct"
          ? `<a class="viewer-source-link" href="#/lesson/abdomen-overview/0">学习腹部 CT →</a>`
          : `<a class="viewer-source-link" href="#/lesson/head-brain-skull/0">学习头颈 CT →</a>`;

    app.innerHTML = `
      <div class="viewer-view">
        <div class="viewer-head">
          <div class="eyebrow"><span>DYNAMIC READING</span><span>动态读片</span></div>
          <h1 tabindex="-1">把影像一页一页滑过去</h1>
          <p class="viewer-lede">${lede}</p>
          ${modalityTabs}
          <div class="view-actions">
            <button id="linkPlanes" aria-pressed="${!!viewerState.linked}">三切面联动 · ${viewerState.linked ? "已开" : "开启"}</button>
            ${data === abdomenViewer ? '<a href="#/practice">腹部认图 →</a>' : ""}
            ${currentRoute.back ? `<a href="${currentRoute.back}">← 返回${currentRoute.back.startsWith("#/practice") ? "练习" : "课程"}</a>` : ""}
          </div>
        </div>
        <div class="viewer-layout${viewerState.linked ? " is-linked" : ""}">
          <section class="viewer-main" aria-label="影像 · ${esc(modalityLabel)}">
            <div class="viewer-toolbar">
              <div class="plane-tabs" role="tablist" aria-label="切面">${planeTabs}</div>
              <div class="viewer-count" id="viewerCount">第 ${index + 1} / ${plane.count} 张</div>
            </div>
            <div class="viewer-frame" id="viewerFrame" ${viewerState.linked ? `data-linked="${viewerState.plane}"` : ""} style="aspect-ratio:${plane.width}/${plane.height}">
              <img id="viewerImage" src="${esc(assetUrl(plane.images[index]))}" alt="${esc(plane.nameCN)} ${esc(modalityLabel)} 教学示例，第 ${index + 1} / ${plane.count} 张${landmark ? `，${esc(landmark.cn)}` : ""}" decoding="async">
              <svg id="viewerOverlay" viewBox="0 0 ${plane.width} ${plane.height}" aria-hidden="true"><path id="viewerPath" d="" fill-rule="evenodd"></path></svg>
              ${markers}
              <span class="viewer-badge">教学示例 · not for diagnosis</span>
            </div>
            <div class="viewer-controls">
              <div class="viewer-slider-labels">
                <span>${esc(plane.startLabelCN)} <small>${esc(plane.startLabelEN)}</small></span>
                <span>${esc(plane.endLabelCN)} <small>${esc(plane.endLabelEN)}</small></span>
              </div>
              <label class="sr-only" for="viewerSlider">${esc(plane.nameCN)} ${esc(modalityLabel)} 层面</label>
              <input class="viewer-slider" id="viewerSlider" type="range" min="0" max="${plane.count - 1}" value="${index}" step="1" aria-label="${esc(plane.nameCN)} ${esc(modalityLabel)} 层面">
              <div class="viewer-steprow">
                <button class="viewer-stepbtn" type="button" id="viewerPrev" data-viewer-step="-1">← 上一张</button>
                <button class="viewer-stepbtn" type="button" id="viewerNext" data-viewer-step="1">下一张 →</button>
                <span class="viewer-keyhint">键盘 ← → 也可以</span>
              </div>
            </div>
          </section>
          <aside class="viewer-side">
            ${viewerState.linked ? linkedPanel() : ""}
            <section class="viewer-panel">
              <div class="eyebrow">PLANE · 切面</div>
              <h2>${esc(plane.nameCN)} <span>${esc(plane.nameEN)}</span></h2>
              <p class="viewer-hint">${esc(plane.hintCN)}<br><span class="en-detail">${esc(plane.hintEN)}</span></p>
              <p class="viewer-position" id="viewerPosition"></p>
            </section>
            ${lobePanel}
            <section class="viewer-panel">
              <div class="eyebrow">JUMP · 定位</div>
              <div class="viewer-jump-list">${jumpButtons}</div>
            </section>
            <section class="viewer-panel viewer-source">
              <div class="eyebrow">SOURCE · 来源</div>
              <p>${esc(data.meta.noteCN)}</p>
              <p class="en-detail">${esc(data.meta.noteEN)}</p>
              <p class="viewer-source-credit">${esc(data.meta.source)}<br>${esc(data.meta.dataset)}</p>
              ${sourceLink}
            </section>
          </aside>
        </div>
      </div>`;

    document.title = "动态读片 · 影像解剖五分钟";
    applyViewerSlice(viewerState.plane, index);
  }

  function parseHash() {
    const raw = location.hash.replace(/^#/, "");
    if (!raw || raw === "/" || raw === "/home") return { view: "home" };
    if (raw === "/glossary") return { view: "glossary" };
    if (raw === "/viewer") return { view: "viewer" };
    if (raw === "/placement") return { view: "placement" };
    const practice = raw.match(/^\/practice(?:\/(review|records|kidneys-aorta|liver-spleen))?$/);
    if (practice) return { view:"practice", mode:practice[1] || "all" };
    const from = raw.match(/^\/viewer\/from\/([a-z0-9-]+)\/(\d+)$/);
    if (from) {
      const step = lessonInfo[from[1]]?.lesson.steps[Number(from[2])];
      const view = step && viewForArt(step.art);
      if (view) return { view:"viewer", slice:view, back:`#/lesson/${from[1]}/${from[2]}` };
    }
    const inspect = raw.match(/^\/viewer\/abdomen\/(\d+)\/([a-z-]+)$/);
    if (inspect && organs[inspect[2]]?.slices.includes(Number(inspect[1]))) {
      return { view:"viewer", slice:["abdomen-ct","axial",abdomenViewer.planes.axial.startIndex-Number(inspect[1]),inspect[2],true], back:"#/practice" };
    }


    const match = raw.match(/^\/lesson\/([a-z0-9-]+)(?:\/(\d+))?$/);
    if (match && lessonInfo[match[1]]) {
      return { view: "lesson", id: match[1], step: Number(match[2] || 0) };
    }
    return null;
  }

  function render() {
    stopAudio();
    if (artDialog && artDialog.open) artDialog.close();
    const route = parseHash();
    if (!route) {
      history.replaceState(null, "", "#/home");
      render();
      return;
    }
    // Keep the submitted question intact while inspecting its location in 3D.
    if (round?.answered && route.view === "viewer" && route.back === "#/practice") {
      suspendedPractice = { round, section: app.firstElementChild, audio: currentAudioBase };
    }
    if (suspendedPractice && route.view === "viewer" && route.back === "#/practice") {
      route.back += suspendedPractice.round.mode === "all" ? "" : "/" + suspendedPractice.round.mode;
    }
    currentRoute = route;
    round = null;
    setActiveNav(route.view);
    updateTodayUI();
    updateSoundUI();

    if (route.view === "home") {
      renderHome();
    } else if (route.view === "glossary") {
      renderGlossary();
    } else if (route.view === "viewer") {
      if (route.slice) openSlice(...route.slice);
      renderViewer();
    } else if (route.view === "practice") {
      if (suspendedPractice?.round.mode === route.mode) {
        document.title = "认图与复习 · 影像解剖五分钟";
        round = suspendedPractice.round;
        currentAudioBase = suspendedPractice.audio;
        app.replaceChildren(suspendedPractice.section);
      } else startPractice(route.mode);
    } else if (route.view === "placement") {
      renderPlacement();
    } else {
      renderLesson(route.id, route.step);
    }

    if (route.view !== "viewer") suspendedPractice = null;
    window.scrollTo(0, 0);
    const heading = app.querySelector("h1, h2");
    if (heading) {
      window.requestAnimationFrame(() => heading.focus({ preventScroll: true }));
    }
  }

  function completeLesson(id) {
    if (!lessonInfo[id]) return;
    const today = dateKey();
    state.completed[id] = today;
    state.passed[id] = true;
    if (!state.checkins.includes(today)) state.checkins.push(today);
    state.lastLesson = id;
    state.lastStep = lessonInfo[id].lesson.steps.length + 1;
    saveState();
    updateTodayUI();
    liveAnnouncer.textContent = "本课已完成，今日已打卡。";
    render();
  }

  function answerQuiz(button) {
    if (currentRoute.view !== "lesson") return;
    const id = currentRoute.id;
    const info = lessonInfo[id];
    const quiz = info.lesson.quiz;
    const optionIndex = Number(button.dataset.optionIndex);
    const option = quiz.options[optionIndex];
    if (!option) return;
    stopAudio();

    const options = Array.from(app.querySelectorAll(".option"));
    const feedback = document.getElementById("quizFeedback");
    const next = document.getElementById("quizNext");

    if (option.correct) {
      state.passed[id] = true;
      saveState();
      options.forEach((item) => {
        item.disabled = true;
        if (Number(item.dataset.optionIndex) === optionIndex) item.classList.add("is-correct");
      });
      if (next) next.disabled = false;
      if (feedback) {
        feedback.innerHTML = `<strong>${esc(quiz.correctCN)}</strong><br><span class="en-detail">${esc(quiz.correctEN)}</span>`;
        feedback.classList.add("is-visible");
      }
      liveAnnouncer.textContent = quiz.correctCN;
    } else {
      recordAttempt(id,false);
      button.classList.add("is-wrong");
      button.disabled = true;
      if (feedback) {
        feedback.innerHTML = `${esc(quiz.wrongCN)}<br><span class="en-detail">${esc(quiz.wrongEN)}</span>`;
        feedback.classList.add("is-visible");
      }
      liveAnnouncer.textContent = quiz.wrongCN;
    }
  }

  // Event delegation: lesson rendering is data-driven and replaced on each route.
  app.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    if (currentRoute.view === "practice") {
      const start = target.closest("[data-round]");
      if (start) {
        const hash = start.dataset.round === "review" ? "#/practice/review" : "#/practice";
        if (location.hash === hash) render();
        else location.hash = hash;
        return;
      }
      if (target.closest("#roundNext") && round?.answered) {
        round.index++;
        renderPractice();
        window.scrollTo(0,0);
        app.querySelector("h1").focus({preventScroll:true});
        return;
      }
      if (target.closest("#targetFrame, [data-recall]")) {
        submitPractice(target,event);
        return;
      }
    }
    if (target.closest("#linkPlanes")) {
      viewerState.linked = !viewerState.linked;
      renderViewer();
      document.getElementById("linkPlanes").focus({preventScroll:true});
      return;
    }
    const frame = target.closest("[data-linked]");
    if (frame) {
      const id = frame.dataset.linked;
      moveCrosshair(id,...imagePoint(frame,viewerData().planes[id],event));
      return;
    }


    const browseRegion = target.closest("[data-browse-region]");
    if (browseRegion) {
      browseFilter.region = browseRegion.dataset.browseRegion || "all";
      applyBrowseFilter();
      browseRegion.focus({ preventScroll: true });
      return;
    }
    const browseModality = target.closest("[data-browse-modality]");
    if (browseModality) {
      browseFilter.modality = browseModality.dataset.browseModality || "all";
      applyBrowseFilter();
      browseModality.focus({ preventScroll: true });
      return;
    }
    const browseLevel = target.closest("[data-browse-level]");
    if (browseLevel) {
      browseFilter.level = browseLevel.dataset.browseLevel || "all";
      applyBrowseFilter();
      browseLevel.focus({ preventScroll: true });
      return;
    }

    const placementSubmit = target.closest("[data-placement-submit]");
    if (placementSubmit) {
      const answers = {};
      app.querySelectorAll('input[type="radio"][name^="placement-"]:checked').forEach((input) => {
        answers[input.name.replace(/^placement-/, "")] = input.value;
      });
      placementState.answers = answers;
      placementState.submitted = true;
      renderPlacement();
      return;
    }
    const placementReset = target.closest("[data-placement-reset]");
    if (placementReset) {
      placementState = { answers: {}, submitted: false };
      renderPlacement();
      window.scrollTo(0, 0);
      return;
    }

    const zoomButton = target.closest("[data-art-zoom]");
    if (zoomButton) {
      const image = zoomButton.closest(".art-pane")?.querySelector("img[alt]");
      if (image && artDialog && artDialogImage) {
        artDialogImage.src = image.currentSrc || image.src;
        artDialogImage.alt = image.alt;
        if (artDialogCaption) artDialogCaption.textContent = image.alt;
        artDialog.showModal();
      }
      return;
    }

    const termLangButton = target.closest("[data-term-lang]");
    if (termLangButton) {
      const termId = termLangButton.dataset.termId || termLangButton.dataset.term;
      const lang = termLangButton.dataset.termLang;
      if (termId && lang) playUrls([`assets/audio/terms/${termId}-${lang}.m4a`]);
      return;
    }

    const annotationShow = target.closest("[data-annotation-show]");
    if (annotationShow) {
      const root = annotationShow.closest("[data-annotation-root]");
      if (root) {
        root.dataset.revealed = "true";
        liveAnnouncer.textContent = "标注已显示。";
        root.querySelector(".annotation-name")?.focus({ preventScroll: true });
      }
      return;
    }

    const annotationHide = target.closest("[data-annotation-hide]");
    if (annotationHide) {
      const root = annotationHide.closest("[data-annotation-root]");
      if (root) {
        root.dataset.revealed = "false";
        liveAnnouncer.textContent = "标注已隐藏。";
        root.querySelector("[data-annotation-show]")?.focus({ preventScroll: true });
      }
      return;
    }

    const annotationFocus = target.closest("[data-annotation-focus]");
    if (annotationFocus) {
      const root = annotationFocus.closest("[data-annotation-root]");
      const item = annotationFocus.closest("[data-annotation-item]");
      if (root && item) {
        const turnOn = !item.classList.contains("is-focused");
        root.querySelectorAll("[data-annotation-item]").forEach((node) => node.classList.remove("is-focused"));
        root.querySelectorAll("[data-annotation-ring]").forEach((node) => node.classList.remove("is-focused"));
        root.querySelectorAll("[data-annotation-focus]").forEach((node) => node.setAttribute("aria-pressed", "false"));
        if (turnOn) {
          item.classList.add("is-focused");
          const ring = root.querySelector(`[data-annotation-ring="${item.dataset.annotationItem}"]`);
          if (ring) ring.classList.add("is-focused");
          annotationFocus.setAttribute("aria-pressed", "true");
        }
      }
      return;
    }

    const langButton = target.closest("[data-lang][data-audio-base]");
    if (langButton) {
      playAudioBase(langButton.dataset.audioBase, langButton.dataset.lang);
      return;
    }

    const option = target.closest(".option[data-option-index]");
    if (option) {
      answerQuiz(option);
      return;
    }

    const goButton = target.closest("[data-go]");
    if (goButton && !goButton.disabled) {
      location.hash = goButton.dataset.go;
      return;
    }

    const datasetButton = target.closest("[data-viewer-dataset]");
    if (datasetButton) {
      if (currentRoute.slice) {
        history.replaceState(null, "", "#/viewer");
        currentRoute = { view:"viewer" };
        suspendedPractice = null;
      }
      viewerState.dataset = datasetButton.dataset.viewerDataset || "chest-ct";
      viewerState.plane = "axial";
      viewerState.lobe = "none";
      viewerState.index = {};
      renderViewer();
      return;
    }

    const planeButton = target.closest("[data-viewer-plane]");
    if (planeButton) {
      viewerState.plane = planeButton.dataset.viewerPlane;
      if (!viewerState.linked) ensureViewerLobeSlice();
      renderViewer();
      app.querySelector(`[data-viewer-plane="${viewerState.plane}"]`)?.focus({ preventScroll: true });
      return;
    }

    const lobeButton = target.closest("[data-viewer-lobe]");
    if (lobeButton) {
      viewerState.lobe = lobeButton.dataset.viewerLobe;
      ensureViewerLobeSlice();
      renderViewer();
      app.querySelector(`[data-viewer-lobe="${viewerState.lobe}"]`)?.focus({ preventScroll: true });
      return;
    }

    const jumpButton = target.closest("[data-viewer-jump]");
    if (jumpButton) {
      applyViewerSlice(viewerState.plane, Number(jumpButton.dataset.viewerJump));
      return;
    }

    const stepButton = target.closest("[data-viewer-step]");
    if (stepButton && !stepButton.disabled) {
      applyViewerSlice(viewerState.plane, viewerState.index[viewerState.plane] + Number(stepButton.dataset.viewerStep));
      return;
    }

    const completeButton = target.closest("[data-complete-lesson]");
    if (completeButton) {
      completeLesson(completeButton.dataset.completeLesson);
      return;
    }

    const categoryButton = target.closest("[data-glossary-cat]");
    if (categoryButton) {
      glossaryUI.category = categoryButton.dataset.glossaryCat;
      document.querySelectorAll("[data-glossary-cat]").forEach((chip) => {
        const active = chip.dataset.glossaryCat === glossaryUI.category;
        chip.classList.toggle("is-active", active);
        chip.setAttribute("aria-pressed", String(active));
      });
      applyGlossaryFilter();
    }
  });

  app.addEventListener("keydown", event => {
    if (event.target.id !== "targetFrame" || !round || round.answered) return;
    const delta = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[event.key];
    if (!delta) return;
    event.preventDefault();
    const p = abdomenViewer.planes.axial;
    placePoint(...round.cursor.map((n,i) => Math.max(0,Math.min([p.width,p.height][i]-1,n+delta[i]*(event.shiftKey?10:1)))));
  });


  app.addEventListener("input", (event) => {
    if (event.target.dataset.linkedRange) {
      viewerState.index[event.target.dataset.linkedRange] = Number(event.target.value);
      syncPlanes();
      return;
    }
    if (event.target && event.target.id === "glossarySearch") {
      glossaryUI.query = event.target.value;
      applyGlossaryFilter();
    } else if (event.target && event.target.id === "viewerSlider") {
      applyViewerSlice(viewerState.plane, Number(event.target.value), { syncSlider: false });
    } else if (event.target && event.target.name && event.target.name.startsWith("placement-")) {
      placementState.answers[event.target.name.replace(/^placement-/, "")] = event.target.value;
    }
  });

  soundToggle.addEventListener("click", () => {
    state.soundOn = !state.soundOn;
    saveState();
    updateSoundUI();
    if (!state.soundOn) {
      stopAudio();
    } else if (currentAudioBase) {
      playAudioBase(currentAudioBase, "both");
    }
  });

  resetBtn.addEventListener("click", () => {
    if (!window.confirm("清除本机上的课程进度、打卡、认图和错题记录？这个操作不能撤销。")) return;
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(LEGACY_KEY);
    } catch (err) {
      // Nothing else to do.
    }
    suspendedPractice = null;
    round = null;
    state = {
      version: 2,
      completed: {},
      passed: {},
      lastLesson: null,
      lastStep: 0,
      checkins: [],
      soundOn: true
    };
    updateSoundUI();
    updateTodayUI();
    render();
  });

  if (artDialog) {
    artDialog.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;
      if (target === artDialog || target.closest("[data-art-close]")) artDialog.close();
    });
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAudio();
  });
  window.addEventListener("hashchange", render);

  const ctSlices = [ctViewer,abdomenViewer,neckViewer].filter(Boolean).flatMap(data => Object.values(data.planes)).reduce((sum, plane) => sum + plane.count, 0);
  const mriSlices = mriViewer ? Object.values(mriViewer.planes).reduce((sum, plane) => sum + plane.count, 0) : 0;
  footerCount.textContent = `${orderedLessons.length} 节短课 · ${glossary.terms.length} 个术语 · CT ${ctSlices} 张${mriSlices ? ` · MRI ${mriSlices} 张` : ""}`;

  if (!location.hash) history.replaceState(null, "", "#/home");
  render();
})();
