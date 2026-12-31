// 브라우저 안에서 실행하므로 함수 밖의 값은 참조하지 않는다.
export async function readLayout({ selector, href, route, asset }) {
  const { scrollX, scrollY } = window;
  try {
    window.scrollTo({ left: 0, top: 0, behavior: "instant" });
    await document.fonts.ready;
    for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame);
    return measure();
  } finally {
    if (window.scrollX !== scrollX || window.scrollY !== scrollY) {
      window.scrollTo({ left: scrollX, top: scrollY, behavior: "instant" });
    }
  }

  function measure() {
    const root = document.querySelector("#root");
    const header = root.querySelector("header");
    const headerBottom = () => Math.max(0, header?.getBoundingClientRect().bottom ?? 0);
    const bar = headerBottom();
    // 숨긴 장면은 모두 같은 그리드 칸에 남아 있다. 접근성 속성만으로는 겹쳐 그려진 장면을 거를 수 없다.
    const painted = (el) => {
      if (!el?.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false;
      const box = el.getBoundingClientRect();
      return box.width > 0 && box.height > 0;
    };
    const exposed = (el) => painted(el) && !el.closest("[inert],[aria-hidden=true],[hidden]");
    const clips = new Map();
    // 한 행을 볼 때만 문서를 움직인다. 조상과 고정 메뉴의 좌표는 스크롤 전후에 공유하지 않는다.
    function atOffset(delta, check) {
      if (!delta) return check(bar);
      const top = window.scrollY;
      try {
        window.scrollTo({ top: top + delta, behavior: "instant" });
        clips.clear();
        return check(headerBottom());
      } finally {
        window.scrollTo({ top, behavior: "instant" });
        clips.clear();
      }
    }
    function clearBox(el, box = el.getBoundingClientRect(), edge = bar) {
      if (box.left < -0.5 || box.right > innerWidth + 0.5 || box.top < edge - 0.5 || box.bottom > innerHeight + 0.5) return false;
      for (let p = el; p && p !== document.body; p = p.parentElement) {
        if (!clips.has(p)) {
          const { overflowX, overflowY } = getComputedStyle(p);
          const x = overflowX !== "visible", y = overflowY !== "visible";
          clips.set(p, x || y ? { x, y, r: p.getBoundingClientRect() } : null);
        }
        const c = clips.get(p);
        if (c?.x && (box.left < c.r.left - 0.5 || box.right > c.r.right + 0.5)) return false;
        if (c?.y && (box.top < c.r.top - 0.5 || box.bottom > c.r.bottom + 0.5)) return false;
      }
      return true;
    }
    const hit = (el, box, x = 0.5, y = 0.5) =>
      el.contains(document.elementFromPoint(box.left + x * box.width, box.top + y * box.height));
    // "입력"만 남거나 값만 투명한 경우도 찾는다. 여러 줄이면 실제 글자 줄마다 확인한다.
    const range = document.createRange();
    function showsText(el, prefix = "") {
      if (!exposed(el) || !clearBox(el)) return false;
      const text = el.textContent.trim();
      if (!text.startsWith(prefix) || !text.slice(prefix.length).trim()) return false;
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        if (!n.textContent.trim()) continue;
        if (!exposed(n.parentElement)) return false;
        range.selectNodeContents(n);
        const lines = Array.from(range.getClientRects()).filter((r) => r.width && r.height);
        if (!lines.length || lines.some((r) => !clearBox(n.parentElement, r) || !hit(n.parentElement, r))) return false;
      }
      return true;
    }
    const at = root.querySelector("[data-article-head-position]");
    const links = Array.from(at?.querySelectorAll("ol li > *") ?? [], (item) => item.getBoundingClientRect());
    const nav = at?.getBoundingClientRect() ?? { bottom: 0 };
    const stages = Array.from(root.querySelectorAll(selector));
    const boxes = stages.map((stage) => stage.getBoundingClientRect());
    const bottom = Math.max(...boxes.map((box) => box.bottom));
    const overflow = Math.max(0, document.documentElement.scrollWidth - innerWidth);
    const issues = [];
    if (!exposed(at) || !clearBox(at)) issues.push("위치 띠 잘림");
    const strip = at?.querySelector("[data-article-head-strip]");
    const cells = strip?.querySelectorAll(":scope > span");
    if (!showsText(at?.querySelector("ol [aria-current=page]")) || !exposed(strip) || !clearBox(strip)
        || cells.length !== 3 || !cells[1].matches("[aria-current=step]")
        || !showsText(cells[1].querySelector("[data-article-head-label]"))
        || !showsText(cells[0], "입력") || !showsText(cells[2], "출력")) issues.push("현재 위치 누락");
    if (links.some((link, index) => index && link.left < links[index - 1].right - 0.5)) issues.push("위치 링크 겹침");
    const active = stages.filter(painted);
    const svg = active[0];
    if (active.length !== 1 || !exposed(svg)) {
      issues.push(active.length > 1 ? "장면 중복" : "보이는 장면 없음");
    } else {
      const b = svg.getBoundingClientRect();
      const probes = [[0.5, 0.5], [0.1, 0.5], [0.9, 0.5], [0.5, 0.1], [0.5, 0.9]];
      if (!clearBox(svg, b) || probes.some(([x, y]) => !hit(svg, b, x, y))) issues.push("활성 장면 가림");
    }
    if (!boxes.length || boxes.some((box) => !box.width || !box.height || box.left < -0.5 || box.right > innerWidth + 0.5 || box.top < nav.bottom - 0.5 || box.bottom > innerHeight + 0.5)) issues.push("장면 잘림");
    const article = root.querySelector("[data-article-big-picture]");
    if (article && matchMedia("(width < 40rem)").matches && CSS.supports("grid-template-rows:subgrid")) {
      const player = article.querySelector("[data-article-player]");
      const counter = player?.querySelector("[data-scene-count]")?.getBoundingClientRect();
      const progress = player?.querySelector("[data-article-progress]")?.getBoundingClientRect();
      const buttons = Array.from(player?.querySelectorAll("[data-viz-mobile-controls] button") ?? []);
      const controls = buttons.map((button) => button.getBoundingClientRect());
      const titles = Array.from(player?.querySelectorAll("[data-article-scene] [data-se-text=title]") ?? [], (node) => node.getBoundingClientRect());
      if (controls.length !== 3 || !progress?.width || !counter?.width || titles.length !== stages.length) {
        issues.push("장면 조작부 또는 제목 누락");
      } else {
        const last = controls.at(-1);
        if (controls.some((b, i) => b.width < 44 || b.height < 44 || b.top < bottom - 0.5 || b.left < (controls[i - 1] ?? progress).right - 0.5)
            || last.right > innerWidth + 0.5 || titles.some((b) => b.top < last.bottom - 0.5)) issues.push("조작부 잘림 또는 겹침");
        if (counter.left < 0 || counter.right > controls[0].left || counter.top < bottom || counter.bottom > last.bottom) {
          issues.push("장면 번호 잘림 또는 겹침");
        }
        // 그림과 버튼을 함께 볼 수 있도록 행이 화면 아래로 넘어간 만큼만 내린다.
        const below = Math.max(...controls.map((b) => b.bottom)) - innerHeight;
        // WebKit이 소수점 아래를 버려 버튼 밑줄을 남기는 경우를 피한다.
        const delta = below > 0.5 ? Math.ceil(below) : 0;
        atOffset(delta, (edge) => {
          if (svg && svg.getBoundingClientRect().top < edge - 0.5) issues.push("장면 전환 시 그림 상단 가림");
          // 첫 장면의 이전 버튼이나 동작 줄이기 설정의 재생 버튼도 보여야 한다.
          const probes = [[0.5, 0.5], [0.25, 0.5], [0.75, 0.5], [0.5, 0.25], [0.5, 0.75]];
          if (buttons.some((button, i) => {
            if (!exposed(button)) return true;
            const b = delta ? button.getBoundingClientRect() : controls[i];
            return !clearBox(button, b, edge) || probes.some(([x, y]) => !hit(button, b, x, y));
          })) issues.push("장면 조작부 잘림 또는 가림");
        });
      }
    }
    if (article) {
      const targets = Array.from(article.querySelectorAll("[data-article-head-targets] [data-flow-target]"));
      const live = targets.filter(painted);
      const target = live[0];
      if (targets.length !== stages.length || live.length !== 1 || targets.indexOf(target) !== stages.indexOf(svg)
          || !exposed(target) || !target.matches("button:enabled,a[href]") || target.tabIndex < 0 || target.closest("[aria-disabled=true]")) {
        issues.push("활성 장면과 절 이동 버튼 불일치");
      } else {
        // 절 버튼은 첫 화면 아래에 있어도 된다. 필요할 때만 문서를 움직여 가림을 확인하고 즉시 되돌린다.
        const b = target.getBoundingClientRect();
        const delta = b.bottom > innerHeight || b.top < bar ? (b.top + b.bottom - bar - innerHeight) / 2 : 0;
        atOffset(delta, (edge) => {
          const r = target.getBoundingClientRect();
          if (!clearBox(target, r, edge) || !hit(target, r)) issues.push("절 이동 버튼 잘림 또는 가림");
        });
      }
    }
    if (overflow > 1) issues.push("가로 넘침");
    // 응답을 받은 뒤에도 주소나 본문이 바뀔 수 있다. 화면을 잰 시점의 글과 실행 파일을 함께 남긴다.
    const owners = root.querySelectorAll("[data-article-head], [data-book-position]");
    const attr = article ? "data-article-head" : "data-book-position";
    const measuredRoute = owners.length === 1 && owners[0].contains(svg) ? owners[0].getAttribute(attr) : null;
    const entries = Array.from(document.scripts).filter(s => s.type === "module" && s.src);
    const source = entries.length === 1 && new URL(entries[0].src).origin === location.origin
      ? entries[0].getAttribute("src") : null;
    if (route !== measuredRoute || location.href.replace(/\/$/, "") !== href) issues.push("화면에 열린 글 불일치");
    if (asset != null && source !== asset) issues.push("배포 파일 불일치");
    return { width: innerWidth, height: innerHeight, navBottom: nav.bottom, bottom, overflow, scenes: boxes.length,
      measuredRoute, url: location.href, source, issues };
  }
}
