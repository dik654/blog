import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * 다른 경로로 이동하면 새 화면을 맨 위에서 시작하게 한다.
 * - 경로(pathname)가 바뀐 이동만 대상이다. 같은 글 안에서 #id만 바뀌는 이동(목차 클릭)은 건드리지 않는다.
 * - 뒤로/앞으로 가기(POP)는 올리지 않는다. 브라우저가 읽던 자리를 복원한다.
 * - 주소에 #id가 있으면 ArticleHashAnchor가 본문이 그려진 뒤 그 자리로 옮기므로,
 *   여기서는 먼저 맨 위로만 보내고 그 뒤 동작을 덮어쓰지 않는다(레이아웃 효과가 비동기 앵커보다 먼저 실행된다).
 */
export default function RouteScrollReset() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef(pathname);

  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    if (navigationType === "POP") return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, navigationType]);

  return null;
}
