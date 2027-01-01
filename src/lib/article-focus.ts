// 절을 선택한 순간과 그림이 뒤늦게 자리 잡은 뒤에 같은 기준으로 맞춘다.
export function articleAnchorPosition(target: Element, header: Element | null) {
  const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const bar = header?.getBoundingClientRect().height ?? 0;
  const y = target.getBoundingClientRect().top;
  const top = Math.round(window.scrollY + y - Math.max(margin, bar + 16));
  return { bar, y, top };
}

// 제목을 탭 순서에 영구히 추가하지 않는다.
export function focusArticleSection(section: HTMLElement) {
  const target = section.querySelector<HTMLElement>("h2") ?? section;
  if (!target.hasAttribute("tabindex")) {
    target.tabIndex = -1;
    target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
  }
  target.focus({ preventScroll: true });
}
