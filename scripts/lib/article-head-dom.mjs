// Playwright가 한 번 직렬화해 돌려주는 검사 함수들이다. 문서에는 속성이나 전역 변수를 남기지 않는다.
export function createArticleHeadChecks() {
  const root = document.getElementById("root");
  const content = root.querySelector("[data-article-content]") ?? root.querySelector("article");
  const head = root.querySelector("[data-article-head], [data-book-position]");
  const big = head?.querySelector("[data-article-big-picture]");
  const figure = big?.querySelector('figure[data-viz="short-explainer"]');
  const strip = head?.querySelector("[data-article-head-strip]");
  const header = () => root.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
  const clean = (text) => (text ?? "").replace(/\s+/g, " ").trim();
  const all = (el, selector) => [...(el?.querySelectorAll(selector) ?? [])];
  // 겹친 장면은 aria-hidden만 붙어 있어도 실제 그려지면 중복이다.
  const drawn = (el) => el?.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
  const painted = (el) => drawn(el) && el.getBoundingClientRect().width > 0 && el.getBoundingClientRect().height > 0;
  const visible = (el) => painted(el) && !el.closest('noscript,#noscript-article,[aria-hidden=true],[inert]');
  const shown = (el) => {
    if (!visible(el)) return false;
    const box = el.getBoundingClientRect();
    // 조작 버튼을 누르면 브라우저가 스크롤한다. 첫 화면 판정은 문서 좌표로, 잘림은 조상과 같은 좌표로 잰다.
    if (box.left < 0 || box.right > innerWidth) return false;
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const style = getComputedStyle(p);
      if (style.overflowX === "visible" && style.overflowY === "visible") continue;
      const r = p.getBoundingClientRect();
      if (style.overflowX !== "visible" && (box.left < r.left || box.right > r.right)) return false;
      if (style.overflowY !== "visible" && (box.top < r.top || box.bottom > r.bottom)) return false;
    }
    return true;
  };
  // 고정 머리글과 스크롤 영역을 뺀 뒤, 남은 부분을 다른 조작부가 덮는지도 확인한다.
  function intersects(el, rect, stage, whole = false) {
    const svg = el.closest("svg");
    const frame = stage ?? svg?.getBoundingClientRect();
    let clipped = false;
    let left = Math.max(0, rect.left, frame?.left ?? 0);
    let right = Math.min(innerWidth, rect.right, frame?.right ?? innerWidth);
    let top = Math.max(header(), rect.top, frame?.top ?? 0);
    let bottom = Math.min(innerHeight, rect.bottom, frame?.bottom ?? innerHeight);
    for (let p = el; p && p !== document.body && left < right && top < bottom; p = p.parentElement) {
      const style = getComputedStyle(p);
      if (svg && style.clipPath !== "none") clipped = true;
      const cropX = style.overflowX !== "visible", cropY = style.overflowY !== "visible";
      if ((!cropX && !cropY) || style.display === "contents") continue;
      const bounds = p.getBoundingClientRect();
      if (cropX) {
        left = Math.max(left, bounds.left);
        right = Math.min(right, bounds.right);
      }
      if (cropY) {
        top = Math.max(top, bounds.top);
        bottom = Math.min(bottom, bounds.bottom);
      }
    }
    if (left >= right || top >= bottom) return false;
    // 가는 선이나 테두리 한가운데를 찍으면 안쪽 SVG 자체가 잡히기도 한다.
    const surface = svg ?? el;
    const exposed = (u, v) => {
      const x = left + (right - left) * u, y = top + (bottom - top) * v;
      const hit = document.elementFromPoint(x, y);
      if (!hit || hit.closest("[data-viz-controls]")) return false;
      // clip-path는 도형의 상자를 줄이지 않는다. 잘린 자리에는 뒤에 깔린 SVG만 잡힌다.
      if (clipped && getComputedStyle(el).pointerEvents !== "none" &&
          !document.elementsFromPoint(x, y).some(node => el.contains(node))) return false;
      if (hit === surface || (svg && svg.contains(hit))) return true;
      return hit.contains(surface) && getComputedStyle(surface).pointerEvents === "none";
    };
    // 글 머리의 상자와 글자는 가운데만 보여도 일부가 잘릴 수 있다.
    // clip-path가 있을 때만 네 방향을 함께 확인한다. 절 그림은 첫 부분만 보여도 된다.
    if (whole && clipped) {
      return exposed(0.5, 0.5) && exposed(0.2, 0.5) && exposed(0.8, 0.5) &&
        exposed(0.5, 0.2) && exposed(0.5, 0.8);
    }
    if (!(exposed(0.5, 0.5) || exposed(0.2, 0.5) || exposed(0.8, 0.5) || exposed(0.5, 0.2) || exposed(0.5, 0.8))) return false;
    return !el.matches("canvas") || canvasInk(el, rect, left, top, right, bottom);
  }

  const ink = color => color && color !== "none" && color !== "transparent" && !/^rgba\(.+, 0\)$/.test(color);
  function graphic(shape, stage, whole = false) {
    if (!drawn(shape) || shape.closest("defs,marker,clipPath,mask,pattern,symbol")) return false;
    const rect = shape.getBoundingClientRect();
    if (shape.matches("use,image")) return !!shape.href?.baseVal && intersects(shape, rect, stage, whole);
    const style = getComputedStyle(shape);
    const filled = !shape.matches("line") && ink(style.fill) && Number(style.fillOpacity) > 0;
    const outlined = ink(style.stroke) && Number(style.strokeOpacity) > 0 && parseFloat(style.strokeWidth) > 0;
    if (!filled && !outlined) return false;
    // SVG 직선의 테두리는 getBoundingClientRect의 0 너비나 높이에 포함되지 않는다.
    if (outlined && (!rect.width || !rect.height)) {
      const edge = parseFloat(style.strokeWidth) / 2;
      return intersects(shape, {
        left: rect.left - edge, right: rect.right + edge,
        top: rect.top - edge, bottom: rect.bottom + edge,
      }, stage, whole);
    }
    return intersects(shape, rect, stage, whole);
  }

  function stageContent(svg, whole = false) {
    const bounds = svg.getBoundingClientRect();
    const nodes = all(svg, "[data-se=node]");
    const labels = all(svg, "text[data-se=label][data-owner]");
    if (!labels.length && !nodes.some(node => node.hasAttribute("data-id"))) {
      return nodes.some(node => graphic(node, bounds));
    }
    // 글 머리는 입력만 보이고 결과 칸이 가려져도 흐름을 읽을 수 없다.
    // 절로 이동한 직후에는 그 아래의 긴 그림이 화면 밖으로 이어질 수 있다.
    if (whole) {
      const inside = element => {
        const r = element.getBoundingClientRect();
        return r.width > 0 && r.height > 0 &&
          r.left >= bounds.left - 0.5 && r.top >= bounds.top - 0.5 &&
          r.right <= bounds.right + 0.5 && r.bottom <= bounds.bottom + 0.5 &&
          graphic(element, bounds, true);
      };
      const ids = new Set(nodes.map(node => node.dataset.id));
      const values = all(svg, "text[data-se=role]");
      return nodes.length > 0 && ids.size === nodes.length &&
        nodes.every(node => node.dataset.id && inside(node) &&
          labels.some(text => text.dataset.owner === node.dataset.id)) &&
        [...labels, ...values].every(text => ids.has(text.dataset.owner) && clean(text.textContent) && inside(text));
    }
    return nodes.some(node => node.dataset.id && graphic(node, bounds) && labels.some(text =>
      text.dataset.owner === node.dataset.id && clean(text.textContent) && graphic(text, bounds)));
  }

  // Playwright가 먼 절에서 조작부로 돌아오며 스크롤할 수 있다. 세로 위치만 잠깐 맞추고
  // 입력, 초점, 내부 스크롤과 최초 문서 좌표는 건드리지 않는다.
  function atScroll(top, read) {
    const y = scrollY;
    try {
      window.scrollTo({ top, behavior: "instant" });
      return read();
    } finally {
      window.scrollTo({ top: y, behavior: "instant" });
    }
  }

  function readableScene(svg, index) {
    const inView = () => {
      const box = svg.getBoundingClientRect();
      return box.top >= header() - 0.5 && box.bottom <= innerHeight + 0.5 && stageContent(svg, true);
    };
    const box = svg.getBoundingClientRect();
    if (box.top >= header() - 0.5) return inView();
    if (!index || !scrollY) return false;
    const pressed = figure.querySelector("[data-viz-controls] button:is(:hover,:focus)");
    if (!visible(pressed)) return false;
    const button = pressed.getBoundingClientRect();
    if (button.bottom <= header() || button.top >= innerHeight) return false;
    return atScroll(Math.max(0, Math.round(scrollY + box.top - header())), () => {
      // 좁은 화면은 그림 바로 아래의 버튼까지 함께 보일 수 있어야 한다.
      if (pressed.closest("[data-viz-mobile-controls]") && pressed.getBoundingClientRect().bottom > innerHeight + 0.5) return false;
      return inView();
    });
  }

  const one = (el, selector) => {
    const found = all(el, selector);
    return found.length === 1 && shown(found[0]) ? found[0] : null;
  };
  const label = (parent, selector) => clean(one(parent, selector)?.innerText);
  const pagePath = () => location.pathname.replace(/\/$/, "");
  const startPath = pagePath();
  function value(cell, prefix) {
    if (!shown(cell)) return "";
    const style = getComputedStyle(cell);
    if ((style.overflowX !== "visible" && cell.scrollWidth > cell.clientWidth) ||
        (style.overflowY !== "visible" && cell.scrollHeight > cell.clientHeight)) return "";
    const walker = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (clean(node.textContent) && !shown(node.parentElement)) return "";
    }
    const text = clean(cell.innerText);
    return text.startsWith(prefix) ? text.slice(prefix.length).trim() : "";
  }

  // 제목을 제외하고 위치 그림을 앞서는 글과 접힌 상자를 기록한다.
  function beforePosition() {
    const article = head.closest("article");
    const before = [];
    if (article) {
      const headTop = head.getBoundingClientRect().top;
      for (const el of article.querySelectorAll("*")) {
        if (head.contains(el) || el.contains(head) || !visible(el)) continue;
        if (el.closest("h1")) continue;
        if (el.getBoundingClientRect().top >= headTop) continue;
        const folded = el.matches('details:not([open]), [aria-expanded="false"]');
        const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
        if (folded || hasText) before.push((el.textContent || "").trim().slice(0, 40) + (folded ? " (접힘)" : ""));
      }
    }
    return before;
  }

  function position(expected, chapter) {
    const issues = [];
    if (!head) {
      if (chapter) issues.push("이 글을 가리키는 장의 흐름 그림이 없다");
      return { issues, current: false, beforeHead: [], pageLabel: "", stepLabel: "" };
    }
    const beforeHead = beforePosition();
    const nav = one(head, "[data-article-head-position]");
    for (const link of all(nav, "ol a[href]")) {
      const shortName = clean(link.innerText);
      const accessibleName = clean(link.getAttribute("aria-label") ?? link.innerText);
      if (!shortName || !accessibleName.includes(shortName)) {
        issues.push("위치 그림에 보이는 이웃 글 이름이 링크의 접근성 이름에 없다 (" + shortName + ")");
      }
    }
    const pageLabel = label(nav, 'ol [aria-current="page"]');
    const step = one(strip, '[aria-current="step"]');
    const stepLabel = label(step, "[data-article-head-label]");
    const cells = [...(strip?.children ?? [])].filter((el) => !el.matches('svg,[aria-hidden="true"]'));
    const input = value(cells[0], "입력");
    const output = value(cells[2], "출력");
    if (scrollY !== 0 || scrollX !== 0) issues.push("처음부터 문서가 스크롤돼 있다");
    if (all(root, "[data-article-head], [data-book-position]").length !== 1 || all(root, "[data-article-head-position]").length !== 1 ||
        !head.closest("article") ||
        !nav || !one(nav, "[data-article-head-strip]") || cells.length !== 3 || !cells[1].contains(step)) {
      issues.push("글 머리나 위치 띠의 세 칸을 확인할 수 없다");
    }
    if (!input || !output || (expected && (input !== clean(expected.input) || output !== clean(expected.output) ||
        stepLabel !== clean(expected.label)))) {
      issues.push("위치 그림의 입력·현재 칸·출력이 원장과 다르거나 비었다 (" + [input, stepLabel, output].join(" → ") + ")");
    }
    if (chapter) {
      const flow = one(head, "[data-book-position-flow]");
      const card = one(flow, 'figure[data-viz="short-explainer"]');
      const images = all(card, 'svg[role="img"]');
      const active = images[chapter.index];
      const ref = one(card, "[data-scene-ref]")?.dataset.sceneRef;
      const current = one(flow, '[data-flow-target][aria-current="page"]');
      if (head.dataset.bookPosition !== chapter.route || big || !current ||
          card?.dataset.shortId !== chapter.id || ref !== "S-" + chapter.id + "-" + (chapter.index + 1) ||
          images.filter(painted).length !== 1 || !shown(active) ||
          !stageContent(active)) {
        issues.push("현재 글을 가리키는 장 그림이 펼쳐져 있지 않거나 다른 칸이 켜졌다");
      }
      const r = active?.getBoundingClientRect();
      if (beforeHead.length) issues.push("장의 위치 그림 앞에 글·접힌 상자가 남아 있다");
      const sideBySide = CSS.supports("grid-template-rows: subgrid") &&
        matchMedia("screen and (orientation: landscape) and (35rem <= width < 64rem)").matches;
      const band = nav?.getBoundingClientRect();
      if (!band || band.top < header() || band.bottom > innerHeight || !r || r.bottom > innerHeight ||
          (sideBySide
            ? r.top < header() || r.top >= band.bottom || r.left < band.right
            : r.top < band.bottom)) {
        issues.push(sideBySide
          ? "장의 흐름 그림이 첫 화면의 위치 띠 오른쪽에 다 들어오지 않는다"
          : "장의 흐름 그림이 첫 화면의 위치 띠 아래에 다 들어오지 않는다");
      }
    } else if (all(head, "[data-article-big-picture]").length !== 1 || !big?.dataset.articleBigPicture ||
        big.dataset.articleBigPicture !== figure?.dataset.shortId || all(big, 'figure[data-viz="short-explainer"]').length !== 1) {
      issues.push("큰 그림이 중복됐거나 그림 식별자가 일치하지 않는다");
    }
    return { beforeHead, pageLabel, stepLabel, input, output, current: !!pageLabel && pageLabel === stepLabel, issues };
  }

  function scene(index) {
    const images = all(figure, 'svg[role="img"]');
    const svg = images[index];
    const buttons = all(head, "[data-article-head-targets] [data-flow-target]");
    const titles = all(figure, '[data-se-text="title"]').filter(painted);
    const title = titles.length === 1 && visible(titles[0]) ? clean(titles[0].innerText) : "";
    const ref = one(figure, "[data-scene-ref]")?.dataset.sceneRef;
    if (images.filter(painted).length !== 1 || !shown(svg) || !readableScene(svg, index)) {
      throw Error("한 장면의 그림이 온전히 보여야 한다");
    }
    if (ref !== "S-" + figure.dataset.shortId + "-" + (index + 1) || !title ||
        !clean(svg.getAttribute("aria-label")).endsWith("장면 " + (index + 1) + ": " + title)) {
      throw Error("활성 장면의 제목이나 참조 코드가 맞지 않는다");
    }
    if (buttons.length !== images.length || buttons.filter(painted).length !== 1 ||
        !visible(buttons[index]) || !clean(buttons[index].innerText).includes(title)) {
      throw Error("활성 장면과 절 이동 버튼이 일치하지 않는다");
    }
    const box = svg.getBoundingClientRect();
    if (box.top + scrollY < header() || box.bottom + scrollY > innerHeight) throw Error("그림이 첫 화면을 벗어난다");
    const subtitle = all(figure, '[data-se-text="subtitle"]').find(visible);
    const ordinal = clean(subtitle?.innerText).match(/^(?:제\s*)?(\d{1,2})\s*절(?=\s|[·:|]|$)/u)?.[1];
    return {
      top: Math.round(box.top + scrollY), bottom: Math.round(box.bottom + scrollY), ref,
      sectionNumber: ordinal === undefined ? null : Number(ordinal),
    };
  }

  const review = /^(?:prerequisites?|prereq|terms?|glossary|concept-graph|exercises?|prediction-questions|sources|references|learning-contract)$/;
  const auxiliary = "aside,nav,dialog,[role=dialog],figure,[data-viz],[data-toc-ignore],.sr-only";
  const viz = 'svg[role="img"],figure,[data-viz],canvas,img,table';
  const bodyTitle = (el) => visible(el) && !el.closest(auxiliary);
  function firstViz(section, h2) {
    const walk = document.createTreeWalker(section, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    walk.currentNode = h2;
    for (let node = walk.nextNode(); node; node = walk.nextNode()) {
      if (h2.contains(node)) continue;
      if (node.nodeType === Node.TEXT_NODE) {
        if (clean(node.textContent) && !node.parentElement.closest(".sr-only,script,style") && visible(node.parentElement)) return null;
        continue;
      }
      if (!visible(node)) continue;
      if (node.matches(viz)) return node.getBoundingClientRect().top - h2.getBoundingClientRect().bottom <= 600 ? node : null;
      if (node.matches("p,ul,ol,h2,h3,blockquote,pre,section,details:not([open])")) return null;
    }
    return null;
  }

  function sections() {
    const ids = [], missing = [], unowned = [];
    for (const h2 of all(content, "h2").filter(bodyTitle)) {
      const section = h2.closest("section");
      if (review.test(section?.id) && !section.hasAttribute("data-article-main")) continue;
      if (!section?.id || !content.contains(section)) {
        unowned.push(clean(h2.innerText).slice(0, 60));
        continue;
      }
      ids.push(section.id);
      if (!firstViz(section, h2)) missing.push(section.id);
    }
    return { sectionIds: ids, sections: ids.length, sectionsWithoutHeadVizIds: missing, sectionsWithoutHeadViz: missing.length, unowned };
  }

  function canvasInk(canvas, rect, left, top, right, bottom) {
    if (!canvas.width || !canvas.height) return false;
    // Three.js는 프레임을 표시한 뒤 읽기 버퍼를 비운다. 이 경우 렌더러가 붙었는지 본다.
    if (canvas.dataset.engine?.startsWith("three.js ")) return true;
    // 원본에 getContext를 호출하면 예정된 렌더러가 붙지 못할 수 있어 사본에서 확인한다.
    const copy = document.createElement("canvas");
    const sx = canvas.width / rect.width, sy = canvas.height / rect.height;
    const w = (right - left) * sx, h = (bottom - top) * sy;
    copy.width = Math.min(Math.ceil(w), 128);
    copy.height = Math.min(Math.ceil(h), 128);
    const ctx = copy.getContext("2d");
    if (!ctx) return false;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(canvas, (left - rect.left) * sx, (top - rect.top) * sy, w, h, 0, 0, copy.width, copy.height);
    const { data } = ctx.getImageData(0, 0, copy.width, copy.height);
    for (let i = 3; i < data.length; i += 4) if (data[i]) return true;
    return false;
  }

  // 제목과 HTML 그림에서는 실제 글자가 있는 줄에서 가림과 색을 확인한다.
  function hasTextInk(node) {
    for (const text of node.childNodes) {
      if (text.nodeType !== Node.TEXT_NODE || !clean(text.textContent)) continue;
      const style = getComputedStyle(node);
      if (!ink(style.webkitTextFillColor || style.color) && style.backgroundClip !== "text" && style.textShadow === "none") continue;
      const range = document.createRange();
      range.selectNodeContents(text);
      if ([...range.getClientRects()].some(box => intersects(node, box))) return true;
    }
    return false;
  }

  // HTML 격자는 글자가 없는 칸의 배경색으로 값을 표시한다. 격자 틀과 이름만 남아서는 안 된다.
  function hasColoredCells(grid) {
    if (!clean(grid.getAttribute("aria-label")) || !getComputedStyle(grid).display.endsWith("grid")) return false;
    let first;
    for (const cell of grid.children) {
      if (!visible(cell) || !ink(getComputedStyle(cell).backgroundColor)) continue;
      const box = cell.getBoundingClientRect();
      if (!intersects(cell, box)) continue;
      if (first && (first.right <= box.left || first.bottom <= box.top ||
          box.right <= first.left || box.bottom <= first.top)) return true;
      first ??= box;
    }
    return false;
  }

  // 지연 렌더링을 허용하되 절에 도착한 뒤에는 캡션 외에 실제 그림 내용이 있어야 한다.
  function hasPicture(el) {
    if (!el || !visible(el)) return false;
    const body = el.querySelector("[data-viz-canvas]") ?? el;
    if (!visible(body) || body.getBoundingClientRect().top >= innerHeight) return false;
    // 쇼츠의 태그·참조 번호·질문은 무대가 비어 있어도 먼저 보인다.
    if (el.matches('figure[data-viz="short-explainer"]')) {
      const svg = all(body, 'svg[role="img"]').find(visible);
      return Boolean(svg && stageContent(svg));
    }
    // SceneShell은 첫 줄의 제목과 요약, 본그림, 마지막 주석을 각각 별도 칸에 놓는다.
    const group = body.querySelector(':scope > [data-viz-canvas][role="group"]');
    // 토크나이저의 원문 한 줄이나 조작부만 남으면 다섯 단계의 변환을 볼 수 없다.
    if (group?.matches('[data-viz="token-pipeline"]')) {
      const steps = all(group, "[data-pipeline-stages] > button");
      return steps.length === 5 && steps.every(step => {
        const r = step.getBoundingClientRect();
        const label = step.querySelector("strong"), value = step.lastElementChild;
        return shown(step) && r.top >= header() && r.bottom <= innerHeight &&
          label && label !== value && shown(label) && shown(value) &&
          hasTextInk(label) && hasTextInk(value);
      });
    }
    const lead = group?.firstElementChild;
    const note = group?.querySelector(":scope > [data-viz-controls]")?.previousElementSibling;
    const shell = lead?.querySelector(":scope > [aria-hidden] > div > h4") && note?.querySelector(":scope > [aria-hidden] > p");
    const content = node => {
      if (shell && (lead.contains(node) || note.contains(node))) return false;
      if (!painted(node) || node.closest('figcaption,[data-viz-controls],.sr-only,script,style,[role=status][aria-busy=true],[aria-busy=true] [role=status]')) return false;
      if (node.matches("svg")) {
        return all(node, "rect,line,path,circle,ellipse,polyline,polygon,text,image,use")
          .some(shape => graphic(shape));
      }
      // foreignObject 자체에는 색이 없다. 안쪽 HTML이나 이미지가 실제로 보여야 한다.
      if (node.closest("svg") && !node.closest("foreignObject")) return false;
      if (node.matches("img,canvas")) {
        if (node.matches("img") && (!node.complete || !node.naturalWidth)) return false;
        return intersects(node, node.getBoundingClientRect());
      }
      if (!visible(node)) return false;
      if (node.matches('[role="img"]') && hasColoredCells(node)) return true;
      return hasTextInk(node);
    };
    return content(body) || all(body, "*").some(content);
  }

  function arrival(target) {
    if (pagePath() !== startPath || decodeURIComponent(location.hash.slice(1)) !== target) return null;
    const matches = all(content, "section#" + CSS.escape(target));
    if (matches.length !== 1) return null;
    const section = matches[0];
    const h2 = all(section, "h2").find((h) => h.closest("section") === section && bodyTitle(h));
    const top = section.getBoundingClientRect().top;
    const bar = header();
    if (top <= bar || top > Math.max(120, bar + 48) || !shown(h2)) return null;
    const title = h2.getBoundingClientRect();
    if (title.top < bar || title.bottom > innerHeight || !clean(h2.innerText)) return null;
    if (![h2, ...all(h2, "*")].some(node => visible(node) && !node.closest(".sr-only,svg") && hasTextInk(node))) return null;
    if (!hasPicture(firstViz(section, h2))) return null;
    // 제목과 바로 앞 표지에서만 절 번호를 읽는다. 1.5 같은 본문 수치와 재생 순서는 제외한다.
    const marker = h2.previousElementSibling;
    const heading = clean(h2.innerText);
    const lead = visible(marker) && marker.matches("p,span,div,strong") ? clean(marker.innerText) : "";
    const ordinal = heading.match(/^(?:부품\s*|제\s*)?(\d{1,2})(?:\s*절(?=\s|[·:|]|$)|\.(?!\d)|\s*[·:)])/u)?.[1]
      ?? lead.match(/^(\d{1,2})\s*[·:]/u)?.[1];
    return {
      target, top: Math.round(top), titleTop: Math.round(title.top),
      sectionNumber: ordinal === undefined ? null : Number(ordinal),
    };
  }
  return { position, scene, sections, arrival };
}

export function checkArticleSectionNumber(scene, arrival) {
  if (scene.sectionNumber == null || arrival.sectionNumber == null) return;
  if (scene.sectionNumber !== arrival.sectionNumber) {
    throw Error("그림은 " + scene.sectionNumber + "절을 가리키고 본문에는 " + arrival.sectionNumber + "절로 표시된다");
  }
}
