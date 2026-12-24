import { useEffect, useRef, useState } from "react";
import { copyText } from "./map-state";

/**
 * 참조 코드(`M-kv-cache`, `M-kv-cache/깊게`)를 작게 보이고, 누르면 세션에 붙여 넣을 한 줄을 복사합니다.
 * 버튼 폭이 "복사됨"으로 바뀌어도 흔들리지 않도록 두 글씨를 겹쳐 두고 보이는 쪽만 바꿉니다.
 */
export default function CopyRefButton({ code, line }: { code: string; line: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onClick = async () => {
    const ok = await copyText(line);
    setState(ok ? "copied" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 1600);
  };

  const feedback = state === "copied" ? "복사됨" : state === "failed" ? "복사 실패" : "";

  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-grid min-h-11 shrink-0 items-center rounded-md border border-border px-2.5 font-mono text-sm sm:text-xs leading-5 text-muted-foreground hover:border-primary hover:text-primary"
      title={`세션에 붙여 넣을 한 줄 복사: ${line}`}
      aria-label={`참조 코드 ${code} 복사`}
      data-map-ref={code}
    >
      <span className={`[grid-area:1/1] ${feedback ? "invisible" : ""}`}>{code}</span>
      <span className={`[grid-area:1/1] text-center font-sans font-semibold text-primary ${feedback ? "" : "invisible"}`} aria-live="polite">
        {feedback}
      </span>
    </button>
  );
}
