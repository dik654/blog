import type { ReactNode } from "react";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #triage-containment 셋째 문단 "원본 log·disk image·cloud audit record는 hash…".
 * 왼쪽 = 원본 보관, 가운데 = 조사 사본, 오른쪽 = 취급 기록(chain of custody).
 * hash 값과 기록 줄은 설명용 가정입니다.
 */
const TAGS = ["해시값", "수집 시각", "출처", "도구 버전", "보관 책임자", "시간대와 시계 오차"] as const;

const LOG = [
  "원본 수집과 보관 담당자 지정, 해시값 기록",
  "조사용 사본을 만들고 해시값 대조",
  "분석가가 사본을 열람한 시각 기록",
] as const;

const SCENES = [
  {
    label: "원본 보존",
    summary: "원본의 출처와 수집 시각을 적는다",
    copy: false,
    logRows: 1,
    note: "원본 기록과 저장 장치의 복제본, 클라우드 감사 기록을 보관할 때 수집 시각과 출처를 함께 남긴다. 파일에서 계산한 해시값을 따로 보관하면 나중에 사본을 만들었을 때 내용이 바뀌었는지 확인할 수 있다.",
  },
  {
    label: "사본에서 조사한다",
    summary: "원본과 사본의 해시값을 비교한다",
    copy: true,
    logRows: 3,
    note: "원본을 열 수 있는 사람을 제한하고 분석가는 사본으로 조사한다. 사본을 만들고 열 때마다 누가 언제 무엇을 했는지 기록한다.",
  },
  {
    label: "무엇을 입증할 수 있을까?",
    summary: "보관 경위와 기록 내용의 사실 여부",
    copy: true,
    logRows: 3,
    note: "인수인계와 열람 기록을 보면 담당자가 자료를 어떻게 다뤘는지 알 수 있다. 원본 기록에 적힌 일이 실제로 일어났는지 판단하려면 다른 자료도 대조해야 한다.",
  },
] as const;

function Box({ title, children, tone }: { title: string; children: ReactNode; tone: "on" | "off" | "dim" }) {
  const cls = tone === "on" ? "border-[#2563eb]" : tone === "dim" ? "border-dashed border-border/60" : "border-border";
  return (
    <div className={`flex min-w-0 flex-col rounded-lg border bg-background p-3 ${cls}`}>
      <p className="text-[11px] font-bold text-muted-foreground">{title}</p>
      <div className="mt-2 flex-1">{children}</div>
    </div>
  );
}

export default function CustodyViz() {
  return (
    <SceneShell
      eyebrow="증거 보존"
      title="원본에서 조사용 사본까지 누가 자료를 다뤘을까?"
      description="원본을 보관하고 사본을 만든 뒤 누가 열어 봤는지 기록한다. 해시값과 기록은 예시다."
      ariaLabel="원본 보관과 조사용 사본 분리, 인수인계와 열람 기록"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const last = active === SCENES.length - 1;
        return (
          <div className="min-w-0 space-y-2">
            <div className="grid min-w-0 gap-2 sm:grid-cols-3">
              <Box title="원본 (최소 접근)" tone={active === 0 ? "on" : "off"}>
                <p className="text-xs font-semibold">급여 파일 전송 기록</p>
                <p className="mt-1 font-mono text-[10px] text-muted-foreground">해시값 3f9a…c1</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {TAGS.map((tag) => (
                    <span key={tag} className="rounded border border-border px-1 text-[10px] leading-4 text-muted-foreground">{tag}</span>
                  ))}
                </div>
              </Box>
              <Box title="조사 사본" tone={scene.copy ? (last ? "off" : "on") : "dim"}>
                <p className={`text-xs font-semibold ${scene.copy ? "" : "text-muted-foreground/50"}`}>{scene.copy ? "분석가가 여는 쪽" : "아직 없음"}</p>
                <p className={`mt-1 font-mono text-[10px] ${scene.copy ? "text-muted-foreground" : "text-muted-foreground/40"}`}>{scene.copy ? "해시값 3f9a…c1 · 원본과 일치" : "해시값 없음"}</p>
              </Box>
              <Box title="인수인계와 열람 기록" tone={last ? "on" : "off"}>
                <ol className="space-y-1">
                  {LOG.map((row, index) => (
                    <li key={row} className={`border-l pl-2 text-[10px] leading-4 ${index < scene.logRows ? "border-[#2563eb] text-foreground" : "border-border/40 text-muted-foreground/40"}`}>
                      {index + 1}. {row}
                    </li>
                  ))}
                </ol>
              </Box>
            </div>
            <div className={`grid grid-cols-2 gap-2 text-[11px] leading-5 ${last ? "" : "invisible"}`} aria-hidden={!last}>
              <p className="rounded-lg border border-[#16a34a] px-2 py-1"><strong className="text-[#15803d] dark:text-[#4ade80]">재현함</strong> · 누가 언제 어떻게 다뤘는가</p>
              <p className="rounded-lg border border-dashed border-[#dc2626] px-2 py-1"><strong className="text-[#b91c1c] dark:text-[#f87171]">보장 안 함</strong> · 파일 내용이 진실인가</p>
            </div>
          </div>
        );
      }}
    />
  );
}
