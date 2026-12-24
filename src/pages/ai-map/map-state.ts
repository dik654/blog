import { useCallback, useEffect, useState } from "react";

/** 카드마다 스스로 남기는 표시. 지도 칸의 진행도와 "헷갈림만 보기" 필터가 이 값을 씁니다. */
export type CardMark = "known" | "confused";
export type CardMarks = Readonly<Record<string, CardMark>>;

function readMarks(storageKey: string): CardMarks {
  if (typeof window === "undefined") return {};
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(storageKey) ?? "{}");
    if (!parsed || typeof parsed !== "object") return {};
    const marks: Record<string, CardMark> = {};
    for (const [id, value] of Object.entries(parsed)) {
      if (value === "known" || value === "confused") marks[id] = value;
    }
    return marks;
  } catch {
    return {};
  }
}

/**
 * localStorage에 저장하는 표시. 지도마다 키가 다릅니다(지도 정의의 storageKey).
 * 저장이 막힌 브라우저에서는 이 탭 안에서만 유지합니다.
 */
export function useCardMarks(storageKey: string) {
  const [marks, setMarks] = useState<CardMarks>(() => readMarks(storageKey));

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === storageKey) setMarks(readMarks(storageKey));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [storageKey]);

  const setMark = useCallback((cardId: string, mark: CardMark | undefined) => {
    setMarks((previous) => {
      const next: Record<string, CardMark> = { ...previous };
      if (mark) next[cardId] = mark;
      else delete next[cardId];
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // 저장소가 꺼진 브라우저: 화면 상태만 바꿉니다.
      }
      return next;
    });
  }, [storageKey]);

  return { marks, setMark };
}

/** 한 줄 문자열을 클립보드에 넣습니다. Clipboard API가 막힌 환경에서는 textarea 복사로 물러납니다. */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // 아래 대체 경로로 넘어갑니다.
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}
