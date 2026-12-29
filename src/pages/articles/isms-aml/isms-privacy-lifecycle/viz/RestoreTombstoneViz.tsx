import SceneShell from "./SceneShell";

/**
 * 본문 대응: #deletion-derived-data 두 번째 문단 — 즉시 덮어쓸 수 없는 backup과 restore 뒤 재삭제.
 * 순서: primary 삭제 + tombstone 기록 → restore → (A) pre-serve deletion 뒤 service, (B) service 먼저 → 재등장.
 * B는 글의 실패 주입 표 "Backup restore 뒤 삭제 대상 재등장"입니다. 레코드 이름 R은 설명용입니다.
 */
type Lane = { text: string; tone: "present" | "gone" | "mark" | "bad" | "idle" };

const SCENES = [
  {
    label: "삭제 직후",
    summary: "운영 자료에서는 삭제했지만 백업에 남았다",
    lanes: [
      { text: "R 없음", tone: "gone" },
      { text: "R 남음 · 즉시 덮어쓰지 못할 수 있음", tone: "present" },
      { text: "R 삭제 표지", tone: "mark" },
      { text: "비어 있음", tone: "idle" },
    ],
    note: "어제 운영 자료에서 주소를 지웠다. 그보다 앞서 만든 백업에는 주소가 남아 있다. 어떤 근거로 언제까지 보유하고 어떻게 파기할지 먼저 확인한다.",
  },
  {
    label: "만료 전까지 격리",
    summary: "만료 시점과 접근 제한",
    lanes: [
      { text: "R 없음", tone: "gone" },
      { text: "R 남음 · 접근 제한 · 만료 대기", tone: "present" },
      { text: "R 삭제 표지", tone: "mark" },
      { text: "비어 있음", tone: "idle" },
    ],
    note: "과거의 사본에 접근할 수 있는 사람을 제한하고 만료 시점과 파기 방법을 확인한다. 복원할 때 지워야 할 대상을 구분할 수 있게 필요한 기록도 관리한다.",
  },
  {
    label: "격리한 곳에 복원",
    summary: "복원 환경에 R이 다시 나타남",
    lanes: [
      { text: "R 없음 · 복원본 미연결", tone: "gone" },
      { text: "R 남음", tone: "present" },
      { text: "R 삭제 표지", tone: "mark" },
      { text: "R 다시 나타남", tone: "bad" },
    ],
    note: "삭제 전의 사본을 복원하자 주소가 다시 나타났다. 이 단계에서는 이용자가 조회할 수 없어야 한다.",
  },
  {
    label: "올바른 순서",
    summary: "삭제 기록 반영 뒤 서비스 재개",
    lanes: [
      { text: "R 없이 재개", tone: "gone" },
      { text: "R 남음", tone: "present" },
      { text: "적용 완료 기록", tone: "mark" },
      { text: "R 재삭제", tone: "gone" },
    ],
    note: "복원한 자료에 삭제 기록을 반영하고 원본과 검색 결과를 확인한다. 처리 결과를 기록한 뒤 서비스를 다시 연다.",
  },
  {
    label: "잘못된 순서",
    summary: "서비스부터 열면 지운 값이 다시 보인다",
    lanes: [
      { text: "R 다시 보임", tone: "bad" },
      { text: "R 남음", tone: "present" },
      { text: "적용 전", tone: "mark" },
      { text: "R 그대로 연결", tone: "bad" },
    ],
    note: "삭제 기록을 적용하기 전에 서비스를 열었다. 어제 지운 주소가 이용자 화면에 다시 나타나므로 순서를 고쳐야 한다.",
  },
] as const satisfies readonly { label: string; summary: string; lanes: readonly Lane[]; note: string }[];

const LANES = ["운영 자료", "백업", "삭제 표시", "복원 환경"] as const;

const TONE: Record<Lane["tone"], string> = {
  present: "text-amber-700 dark:text-amber-400",
  gone: "text-emerald-700 dark:text-emerald-400",
  mark: "text-primary",
  bad: "text-red-700 dark:text-red-400",
  idle: "text-muted-foreground",
};
const MARK: Record<Lane["tone"], string> = { present: "◐", gone: "●", mark: "▤", bad: "✕", idle: "○" };

export default function RestoreTombstoneViz() {
  return (
    <SceneShell
      eyebrow="백업과 복원"
      title="지운 주소를 다시 노출하지 않으려면 언제 확인해야 할까?"
      description="R은 이미 지운 주소 한 건이다. 운영 자료에서 지운 뒤 백업에 남은 값이 복원 과정에서 어떻게 달라지는지 본다."
      ariaLabel="백업에서 주소를 복원한 뒤 이용자에게 공개하기 전에 삭제 기록을 적용하는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="grid grid-cols-2 gap-2">
            {LANES.map((lane, index) => (
              <div key={lane} className="min-w-0 rounded-lg border border-border bg-background px-3 py-2 text-xs sm:text-sm">
                <p className="text-[11px] font-semibold text-muted-foreground">{lane}</p>
                <p className={`mt-0.5 break-keep font-semibold ${TONE[scene.lanes[index].tone]}`}>
                  {MARK[scene.lanes[index].tone]} {scene.lanes[index].text}
                </p>
              </div>
            ))}
          </div>
        );
      }}
    />
  );
}
