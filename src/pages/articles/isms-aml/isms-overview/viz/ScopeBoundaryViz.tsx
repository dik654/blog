import SceneShell from "./SceneShell";

/**
 * 본문 대응: #overview "인증범위에 들어가는 대상" 두 문단.
 * 회사 전체 안에서 대상 서비스를 중심으로 경계를 긋고, 위치·외부 위탁자를 범위 판단에 넣고,
 * 범위 밖 시스템이 로그인·배포·결제·백업으로 이어지면 관계와 제외 근거를 설명해야 한다.
 */
const SCENES = [
  {
    label: "회사 ≠ 인증범위",
    summary: "대상 서비스 중심의 경계",
    note: "서비스에 필요한 조직과 담당자, 프로그램, 서버, 네트워크와 데이터를 확인한다. 그 서비스와 무관한 다른 업무는 인증범위에서 빠질 수 있다.",
  },
  {
    label: "위치와 외부자",
    summary: "사무실·IDC·클라우드·위탁자도 판단",
    note: "서비스 하나가 사무실과 IDC, 클라우드에 걸쳐 있다. 외부에 운영을 맡겼다면 위탁자에게 어떤 일을 맡겼는지 확인하고 각 장소와 위탁자를 어디까지 포함할지 정한다.",
  },
  {
    label: "경계를 넘는 연결",
    summary: "범위 밖이어도 연결은 설명 대상",
    note: "인증범위 밖의 시스템이 로그인, 배포, 결제, 백업 중 어디에 관여하는지 확인한다. 경계 밖에 두기로 했다면 연결 관계와 제외 근거를 남긴다.",
  },
] as const;

const CORE = ["대상 서비스", "조직·사람", "애플리케이션", "서버", "네트워크", "데이터"] as const;
const PLACES = ["사무실", "IDC", "클라우드", "외부 위탁자"] as const;
const LINKS = ["로그인", "배포", "결제", "백업"] as const;
const OTHER = ["다른 업무 A (가정)", "다른 업무 B (가정)"] as const;

function Chip({ text, tone }: { text: string; tone: "core" | "place" | "muted" }) {
  const cls =
    tone === "core"
      ? "border-primary/60 bg-primary/[0.07] font-semibold"
      : tone === "place"
        ? "border-amber-600/60 bg-amber-500/[0.08] font-semibold"
        : "border-dashed border-border text-muted-foreground";
  return <span className={`rounded-md border px-2 py-1 text-xs leading-5 ${cls}`}>{text}</span>;
}

export default function ScopeBoundaryViz() {
  return (
    <SceneShell
      eyebrow="인증범위"
      title="서비스를 따라 인증범위를 그려 본다"
      description="바깥 점선은 회사 전체를, 안쪽 실선은 인증범위를 나타낸다. 다른 업무의 이름은 설명을 위해 정했다."
      ariaLabel="회사 전체와 인증범위 경계, 범위 밖 시스템과의 연결 세 장면"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0 rounded-lg border border-dashed border-border p-3 sm:p-4">
          <p className="text-xs font-bold text-muted-foreground">회사 전체</p>
          <div className="mt-3 grid min-w-0 gap-4 sm:grid-cols-[minmax(0,1fr)_12rem]">
            <div className="min-w-0 rounded-lg border-2 border-primary/70 p-3">
              <p className="text-xs font-bold text-primary">인증범위 경계</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {CORE.map((item) => (
                  <Chip key={item} text={item} tone="core" />
                ))}
              </div>
              <div className={`mt-3 border-t border-border/70 pt-3 ${active >= 1 ? "" : "invisible"}`}>
                <p className="text-xs text-muted-foreground">위치·외부자도 범위 판단에 포함</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {PLACES.map((item) => (
                    <Chip key={item} text={item} tone="place" />
                  ))}
                </div>
              </div>
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-muted-foreground">범위 밖</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {OTHER.map((item) => (
                  <Chip key={item} text={item} tone="muted" />
                ))}
              </div>
              <div className={`mt-3 rounded-md border border-red-600/60 p-2 ${active >= 2 ? "" : "invisible"}`}>
                <p className="text-xs font-semibold text-red-700 dark:text-red-400">범위 밖 시스템 ↔ 인증 서비스</p>
                <ul className="mt-1 space-y-1">
                  {LINKS.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs">
                      <span aria-hidden className="font-mono text-red-700 dark:text-red-400">↔</span>
                      <span>{item} 연결</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs font-semibold leading-5">관계와 제외 근거를 설명</p>
              </div>
            </div>
          </div>
        </div>
      )}
    />
  );
}
