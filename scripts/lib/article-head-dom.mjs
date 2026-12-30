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
          !all(active, "[data-se=node],text[data-se]").some(painted)) {
        issues.push("현재 글을 가리키는 장 그림이 펼쳐져 있지 않거나 다른 칸이 켜졌다");
      }
      const r = active?.getBoundingClientRect();
      if (beforeHead.length) issues.push("장의 위치 그림 앞에 글·접힌 상자가 남아 있다");
      if (!nav || nav.getBoundingClientRect().top < header() ||
          !r || r.top < nav.getBoundingClientRect().bottom || r.bottom > innerHeight) {
        issues.push("장의 흐름 그림이 첫 화면의 위치 띠 아래에 다 들어오지 않는다");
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
    if (images.filter(painted).length !== 1 || !shown(svg) || !all(svg, "[data-se=node],text[data-se]").some(painted)) {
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

  // 지연 렌더링을 허용하되 절에 도착한 뒤에는 캡션 외에 실제 그림 내용이 있어야 한다.
  function hasPicture(el) {
    if (!el || !visible(el)) return false;
    const body = el.querySelector("[data-viz-canvas]") ?? el;
    if (!visible(body) || body.getBoundingClientRect().top >= innerHeight) return false;
    const drawing = (node) => {
      if (!painted(node)) return false;
      if (node.matches("img")) return node.complete && node.naturalWidth > 0;
      if (node.matches("svg")) return all(node, "rect,line,path,circle,ellipse,polyline,polygon,text,image,use,foreignObject")
        .some((shape) => !shape.closest("defs,marker,clipPath") && drawn(shape));
      return node.matches("canvas") || (node.matches("table") && !!node.querySelector("tr"));
    };
    if (drawing(body)) return true;
    if ([...body.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && clean(n.textContent))) return true;
    return all(body, "*").some((node) => !node.closest("figcaption,[data-viz-controls],.sr-only,script,style")
      && (drawing(node) || (visible(node) && [...node.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && clean(n.textContent)))));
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
    if (title.top < bar || title.bottom > innerHeight || !clean(h2.innerText) || !hasPicture(firstViz(section, h2))) return null;
    // 제목과 바로 앞 표지에서만 절 번호를 읽는다. 1.5 같은 본문 수치와 재생 순서는 제외한다.
    const marker = h2.previousElementSibling;
    const heading = clean(h2.innerText);
    const lead = visible(marker) && marker.matches("p,span,div,strong") ? clean(marker.innerText) : "";
    const ordinal = heading.match(/^(?:부품\s*|제\s*)?(\d{1,2})(?:절(?=\s|$)|\.(?!\d)|\s*[·:)])/u)?.[1]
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
