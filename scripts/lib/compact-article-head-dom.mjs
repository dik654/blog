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
    function showsText(el, prefix = "", { partial = false, direct = false } = {}) {
      if (!exposed(el)) return false;
      // 장면 제목은 첫 줄 전체가 보여야 한다. 다음 줄도 온전한 픽셀이 있으면 가림을 검사한다.
      const part = (r) => partial && r.bottom > innerHeight
        ? { top: r.top, bottom: innerHeight, left: r.left, right: r.right, width: r.width, height: innerHeight - r.top } : r;
      if (!clearBox(el, part(el.getBoundingClientRect()))) return false;
      const text = el.textContent.trim();
      if (!text.startsWith(prefix) || !text.slice(prefix.length).trim()) return false;
      let seen = false;
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        if (!n.textContent.trim() || (direct && n.parentElement !== el)) continue;
        if (!exposed(n.parentElement)) return false;
        range.selectNodeContents(n);
        const lines = Array.from(range.getClientRects()).filter((r) => r.width && r.height);
        if (!lines.length || (partial && !seen && lines[0].bottom > innerHeight + 0.5)) return false;
        seen = true;
        for (const line of lines) {
          const rect = part(line);
          // 화면 경계에서 1px 미만만 남으면 elementFromPoint가 화면 밖 좌표로 반올림할 수 있다.
          if (partial && rect.height < 1 && line.bottom > innerHeight) continue;
          if (!clearBox(n.parentElement, rect) || !hit(n.parentElement, rect)) return false;
        }
      }
      return seen;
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
    const article = root.querySelector("[data-article-big-picture]");
    const picture = article ?? root.querySelector("[data-book-position-flow]");
    const subgrid = picture && CSS.supports("grid-template-rows: subgrid");
    const landscape = subgrid && matchMedia("screen and (orientation: landscape) and (35rem <= width < 64rem)").matches;
    if (!boxes.length || boxes.some((box) => !box.width || !box.height || box.left < -0.5 || box.right > innerWidth + 0.5 ||
        box.top < (landscape ? bar : nav.bottom) - 0.5 || box.bottom > innerHeight + 0.5)) issues.push("장면 잘림");
    if (subgrid && (landscape || (article && matchMedia("(width < 40rem)").matches))) {
      const player = picture.querySelector(article ? "[data-article-player]" : "[data-position-player]");
      const number = player?.querySelector("[data-scene-count]");
      const counter = number?.getBoundingClientRect();
      const track = player?.querySelector("[data-article-progress]");
      const progress = track?.getBoundingClientRect();
      const buttons = Array.from(player?.querySelectorAll("[data-viz-mobile-controls] button") ?? []);
      const controls = buttons.map((button) => button.getBoundingClientRect());
      const headings = Array.from(player?.querySelectorAll("[data-article-scene] [data-se-text=title]") ?? []);
      const titles = headings.map((node) => node.getBoundingClientRect());
      if (controls.length !== 3 || !progress?.width || !counter?.width || titles.length !== stages.length) {
        issues.push("장면 조작부 또는 제목 누락");
      } else {
        const last = controls.at(-1);
        if (controls.some((b, i) => b.width < 44 || b.height < 44 || (!landscape && b.top < bottom - 0.5) ||
            b.left < (controls[i - 1] ?? progress).right - 0.5)
            || last.right > innerWidth + 0.5 || titles.some((b) => b.top < last.bottom - 0.5)) issues.push("조작부 잘림 또는 겹침");
        if (landscape) {
          const h1 = picture.closest("article")?.querySelector(":scope > h1");
          const chapter = at?.querySelector(":scope > div:first-child > a[href]");
          const question = player.querySelector(":scope > [data-viz-live-only]:not([data-viz-controls]) > div:first-child > p");
          const index = stages.indexOf(svg);
          const items = Array.from(at?.querySelectorAll("ol li > *") ?? []);
          const bars = Array.from(track.querySelectorAll(":scope > div"));
          const row = (rects) => rects.every((r, i) => r.width > 0 && r.height > 0 &&
            (!i || r.left >= rects[i - 1].right - 0.5)) &&
            Math.max(...rects.map(r => r.top)) < Math.min(...rects.map(r => r.bottom));
          if (!showsText(h1)) issues.push("글 제목 잘림 또는 가림");
          if (!showsText(question)) issues.push("질문 잘림 또는 가림");
          // 장 링크는 번호를 직접 쓰고 넓은 화면에서만 장 이름을 덧붙인다.
          if (!showsText(chapter, "", { direct: true }) || items.some(el => !showsText(el)) ||
              !showsText(cells?.[1])) issues.push("장 링크 또는 위치 글자 잘림");
          if (headings.filter(painted).length !== 1 || !showsText(headings[index], "", { partial: true })) issues.push("장면 제목 잘림 또는 가림");
          if (!showsText(number) || number.textContent.trim() !== (index + 1) + "/" + stages.length ||
              !exposed(track) || !clearBox(track) || bars.length !== stages.length ||
              bars.some(el => !exposed(el) || !clearBox(el) || !hit(el, el.getBoundingClientRect())) ||
              !row([counter, ...bars.map(el => el.getBoundingClientRect()), ...controls])) issues.push("장면 번호·진행 막대 잘림 또는 겹침");
          if (painted(player.querySelector("[data-viz-desktop-controls]")) ||
              buttons[0].matches(":disabled") !== (index === 0) || buttons[2].matches(":disabled") !== (index === stages.length - 1) ||
              buttons.some(el => el.matches(":enabled") && (el.tabIndex < 0 || el.closest("[aria-disabled=true]")))) {
            issues.push("가로 화면 장면 버튼 상태 불일치");
          }
          if (svg) {
            const labels = Array.from(svg.querySelectorAll("text[data-se=label]"));
            const nodes = Array.from(svg.querySelectorAll("[data-se=node]"));
            const named = new Set(labels.map(el => el.dataset.owner));
            const words = Array.from(svg.querySelectorAll("text[data-se]"));
            const frame = svg.getBoundingClientRect();
            // SVG에 높이 상한이 걸리면 viewBox의 가로 비율과 실제 글자 배율이 달라질 수 있다.
            if (words.some(el => {
              const m = el.getScreenCTM();
              if (!m) return true;
              const scale = Math.min(Math.hypot(m.a, m.b), Math.hypot(m.c, m.d));
              const size = parseFloat(getComputedStyle(el).fontSize) * scale;
              return !Number.isFinite(size) || size < (el.dataset.se === "label" ? 15 : 14) - 0.05;
            })) issues.push("오른쪽 그림의 글자가 너무 작음");
            if (!nodes.length || nodes.some(el => !el.dataset.id || !named.has(el.dataset.id)) ||
                words.some(el => !el.textContent.trim()) || [...nodes, ...words].some(el => {
                  const r = el.getBoundingClientRect();
                  const style = getComputedStyle(el);
                  return !painted(el) || !clearBox(el, r) || !hit(svg, r) ||
                    style.fill === "none" || Number(style.fillOpacity) === 0 ||
                    r.left < frame.left - 0.5 || r.right > frame.right + 0.5 ||
                    r.top < frame.top - 0.5 || r.bottom > frame.bottom + 0.5;
                })) issues.push("오른쪽 장면의 칸 또는 글자 잘림");
          }
          if (h1 && chapter && strip && question) {
            // 글자가 칸 너비를 넘어간 경우도 검사한다. 숨은 장면의 제목도 활성화되면 같은 자리를 쓴다.
            const bounds = (el) => {
              range.selectNodeContents(el);
              const rs = [el.getBoundingClientRect(), ...range.getClientRects()];
              return { top: Math.min(...rs.map(r => r.top)), bottom: Math.max(...rs.map(r => r.bottom)),
                right: Math.max(...rs.map(r => r.right)), left: Math.min(...rs.map(r => r.left)) };
            };
            const navRow = [chapter, ...items].map(el => el.getBoundingClientRect());
            const parts = Array.from(strip.children, el => el.getBoundingClientRect());
            if (!row(navRow) || !row(parts)) issues.push("장 링크 또는 위치 칸 겹침");
            const rows = [[bounds(h1)], [nav, ...navRow], [bounds(question)],
              [progress, counter, ...controls], headings.map(bounds)];
            const right = Math.max(...rows.flat().map(r => r.right), bounds(at).right);
            if (rows.some((rs, i) => i && Math.min(...rs.map(r => r.top)) <
                Math.max(...rows[i - 1].map(r => r.bottom)) - 0.5) ||
                Math.max(...navRow.map(r => r.bottom)) > strip.getBoundingClientRect().top + 0.5) {
              issues.push("가로 화면 왼쪽 열 순서 또는 겹침");
            }
            if (boxes.some(b => b.left < right - 0.5 || b.top >= nav.bottom)) issues.push("오른쪽 장면과 왼쪽 열 겹침 또는 배치 오류");
          }
        } else if (counter.left < 0 || counter.right > controls[0].left || counter.top < bottom || counter.bottom > last.bottom) {
          issues.push("장면 번호 잘림 또는 겹침");
        }
        // 한 열일 때만 버튼 행이 화면 아래로 넘어간 만큼 내린다.
        const below = Math.max(...controls.map((b) => b.bottom)) - innerHeight;
        const delta = !landscape && below > 0.5 ? Math.ceil(below) : 0;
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
