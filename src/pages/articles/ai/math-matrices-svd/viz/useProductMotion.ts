import { useLayoutEffect, useRef } from "react";

/** 행과 열의 숫자를 계산식으로 한 쌍씩 불러오고, 합을 해당 칸에 적는다. */
export function useProductMotion(step: string, playing: boolean, reduced: boolean) {
  const stage = useRef<HTMLDivElement>(null);
  const previous = useRef({ step, playing });
  useLayoutEffect(() => {
    const root = stage.current;
    const was = previous.current;
    previous.current = { step, playing };
    if (!root || reduced || !root.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // 첫 화면과 일시정지 상태에서는 이미 계산된 내용을 바로 읽을 수 있다.
    if (was.step === step && (!playing || was.playing)) return;

    const effects: Animation[] = [];
    const run = (el: HTMLElement, frames: Keyframe[], delay: number, duration: number, easing = "cubic-bezier(.25,.65,.25,1)") => {
      effects.push(el.animate(frames, { duration, delay, easing, fill: "backwards" }));
    };
    const find = (name: string) => root.querySelector<HTMLElement>(`[data-product-value="${name}"]`);
    // 움직일 요소의 원래 자리를 모두 먼저 읽는다. 배율과 화면 폭이 바뀌면 새 좌표를 쓴다.
    const move = (from: string, to: string, delay: number) => {
      const source = find(from), dest = find(to);
      if (!source || !dest) return;
      const a = source.getBoundingClientRect(), b = dest.getBoundingClientRect();
      if (!a.width || !b.width) return;
      const x = (a.left + a.right - b.left - b.right) / 2;
      const y = (a.top + a.bottom - b.top - b.bottom) / 2;
      run(dest, [
        { transform: `translate(${x}px, ${y}px)`, opacity: 0 },
        { opacity: 1, offset: 0.18 },
        { transform: "translate(0, 0)", opacity: 1 },
      ], delay, 540);
    };
    const value = find("sum");
    if (value) {
      move("a", "factor-a", 70);
      move("b", "factor-b", 70);
      move("c", "factor-c", 570);
      move("d", "factor-d", 570);
      // 첫 줄의 답이 아랫줄의 빈칸을 가로지르면 두 곳에 같은 답을 쓴 것처럼 보인다.
      // 합과 목적 칸을 같은 시간에 짚되, 숫자는 선택한 칸 안에서만 나타낸다.
      const answer = find("answer");
      const accent = { backgroundColor: "#8ce3ca", color: "#003e35" };
      const idle = { backgroundColor: "#d6f6ed", color: "#006854" };
      run(value, [
        { ...accent, opacity: 0 },
        { ...accent, opacity: 1, offset: .22 },
        { ...accent, opacity: 1, offset: .76 },
        { ...idle, opacity: 1 },
      ], 1110, 1010, "linear");
      if (answer) run(answer, [
        { ...accent, opacity: 0, transform: "scale(.65)" },
        { ...accent, opacity: 1, transform: "scale(1)", offset: .42 },
        { ...accent, opacity: 1, transform: "scale(1)", offset: .72 },
        { ...idle, opacity: 1, transform: "none" },
      ], 1480, 640);
    } else {
      const trail = root.querySelectorAll<HTMLElement>("[data-product-path]");
      trail.forEach((el, i) => run(el, [{ opacity: 0, transform: "translateX(-6px)" }, { opacity: 1, transform: "none" }], 300 + i * 620, 380));
    }
    const stop = () => effects.forEach(effect => effect.cancel());
    window.addEventListener("resize", stop, { once: true });
    return () => {
      window.removeEventListener("resize", stop);
      stop();
    };
  }, [step, playing, reduced]);
  return stage;
}
