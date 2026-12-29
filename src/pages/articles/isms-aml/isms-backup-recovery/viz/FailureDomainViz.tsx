import SceneShell from "./SceneShell";

/**
 * 본문 대응: #bia-rpo-rto 둘째 문단 "매체 수를 세는 3-2-1 표어만으로는 region·credential·operator mistake가
 * 공유되는지 알 수 없습니다 … 별도 failure domain과 immutability policy를 확인해야 합니다."
 * 세 칸의 매체·위치·account 배치는 설명용 가정입니다.
 */
type Status = "ok" | "lost" | "kept";

type Copy = { name: string; media: string; place: string };

const COPIES: readonly Copy[] = [
  { name: "운영 원본", media: "운영 디스크", place: "운영 위치" },
  { name: "사본 1", media: "다른 매체", place: "운영 위치" },
  { name: "사본 2", media: "다른 매체", place: "다른 위치" },
];

type Scene = {
  label: string;
  summary: string;
  note: string;
  accounts: readonly [string, string, string];
  status: readonly [Status, Status, Status];
  lock: boolean;
  event: string;
};

const SCENES: readonly Scene[] = [
  {
    label: "세 벌을 두 곳에 나눈다",
    summary: "자료 3벌 · 매체 2종 · 원격 1벌",
    note: "원본을 포함해 세 벌을 두고 두 종류의 매체를 사용한다. 한 벌은 다른 장소에 보관한다. 이 배치에서 세 벌을 지울 수 있는 사람이 누구인지 살펴보자.",
    accounts: ["?", "?", "?"],
    status: ["ok", "ok", "ok"],
    lock: false,
    event: "아직 사고 없음",
  },
  {
    label: "한 계정으로 세 벌을 지울 수 있다면",
    summary: "한 번의 삭제로 모두 잃는다",
    note: "이 예에서는 운영 계정에 세 벌을 모두 지울 권한이 있다. 이 권한으로 관리하던 자료를 한꺼번에 지우면 멀리 둔 사본도 사라진다.",
    accounts: ["운영 계정", "운영 계정", "운영 계정"],
    status: ["lost", "lost", "lost"],
    lock: false,
    event: "운영 계정으로 관리하는 자료 삭제",
  },
  {
    label: "보관 권한을 나눠 보자",
    summary: "별도 계정에 둔 사본은 남는다",
    note: "둘째 사본은 운영 계정으로 지울 수 없는 별도 백업 계정에 두었다. 같은 삭제 요청을 받았을 때 이 사본은 남는다. 실제 훈련에서는 남은 사본으로 복구할 수 있는지도 시험한다.",
    accounts: ["운영 계정", "운영 계정", "백업 계정"],
    status: ["lost", "lost", "kept"],
    lock: false,
    event: "운영 계정으로 관리하는 자료 삭제",
  },
  {
    label: "보존 기간을 줄이지 못하게 한다",
    summary: "보존 설정 변경 거절",
    note: "백업 환경에서는 정해진 기간 동안 사본을 지우거나 보존 기간을 줄일 수 없도록 설정했다. 이 예에서는 기간을 줄여 달라는 요청을 거절한 기록까지 확인한다.",
    accounts: ["운영 계정", "운영 계정", "백업 계정"],
    status: ["lost", "lost", "kept"],
    lock: true,
    event: "운영 자료를 삭제한 뒤 백업 보존 기간을 줄이는 요청",
  },
];

const TONE: Record<Status, { box: string; text: string; word: string }> = {
  ok: { box: "border-border", text: "text-muted-foreground", word: "보존" },
  lost: { box: "border-dashed border-[#dc2626]", text: "text-[#b91c1c] dark:text-[#f87171]", word: "삭제됨" },
  kept: { box: "border-[#2563eb]", text: "text-[#1d4ed8] dark:text-[#60a5fa]", word: "남음" },
};

export default function FailureDomainViz() {
  return (
    <SceneShell
      eyebrow="사본과 장애 영역"
      title="자료가 세 벌이어도 한 계정에 권한이 몰리면 한꺼번에 잃을 수 있다"
      description="장애나 실수 한 번으로 어디까지 영향을 받을까? 원본과 두 사본의 위치는 그대로 두고 관리하는 계정과 보존 설정을 바꿔 보자."
      ariaLabel="자료 세 벌을 같은 계정에 둘 때와 별도 계정으로 나눌 때의 삭제 결과"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-3">
            <div className="rounded-lg border border-border bg-background px-3 py-2 text-xs">
              <span className="font-bold text-muted-foreground">사건 · </span>
              <span className="font-semibold">{scene.event}</span>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {COPIES.map((copy, index) => {
                const status = scene.status[index];
                const tone = TONE[status];
                const account = scene.accounts[index];
                const locked = scene.lock && index === 2;
                return (
                  <div key={copy.name} className={`min-w-0 rounded-lg border bg-background px-3 py-2 ${tone.box}`}>
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-sm font-bold">{copy.name}</p>
                      <p className={`text-xs font-bold ${tone.text}`}>{tone.word}</p>
                    </div>
                    <p className="mt-1 text-[11px] leading-4 text-muted-foreground">
                      {copy.media} · {copy.place}
                    </p>
                    <p className="mt-1 text-[11px] leading-4">
                      <span className="text-muted-foreground">관리 주체 · </span>
                      <span className={account === "백업 계정" ? "font-bold text-[#1d4ed8] dark:text-[#60a5fa]" : ""}>{account}</span>
                    </p>
                    <p className={`mt-1 text-[11px] leading-4 ${locked ? "font-bold" : "text-muted-foreground"}`}>
                      보존 기간 {locked ? "변경 거절" : "−"}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="space-y-1">
              <p className="text-[11px] text-muted-foreground">처음에 자료를 배치한 방식</p>
              <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-semibold">
                {["자료 3벌", "매체 2종", "원격 1벌"].map((item) => (
                  <span key={item} className="rounded border border-border bg-background px-1 py-1">
                    {item} ✓
                  </span>
                ))}
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
