// 스크롤은 글 본문의 앵커가 맞춘다. 제목을 탭 순서에 영구히 추가하지 않는다.
export function focusArticleSection(section: HTMLElement) {
  const target = section.querySelector<HTMLElement>("h2") ?? section;
  if (!target.hasAttribute("tabindex")) {
    target.tabIndex = -1;
    target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
  }
  target.focus({ preventScroll: true });
}
