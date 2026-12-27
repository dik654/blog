import type { ReactNode } from "react";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #shared-spill — 기본은 local 경로, 지시문을 켜면 shared 먼저, 부족하면 남은 값은 local.
 * 값 6개와 shared 칸 수는 분기를 보이기 위한 가정이며 실제 용량이 아니다.
 */
const SPILLED = 6;

const SCENES = [
  { label: "기본 경로", summary: "넘친 값은 로컬로", shared: 0, sharedDetail: "지시문이 없어 스필에 쓰지 않음", gate: "지시문이 없으면 기본 로컬 메모리 경로를 쓴다. 앞의 등급 7.0 사례가 여기에 해당한다.", note: "레지스터에 계속 둘 수 없는 값은 스레드별 주소로 저장한다. 실제 저장 공간은 장치 메모리에 있다." },
  { label: "공유 공간이 충분할 때", summary: "로컬 스필 보고 0", shared: 6, sharedDetail: "스필에 쓸 여섯 칸(가정)", gate: '.pragma "enable_smem_spilling"; · 이 버전 대상은 sm_75 이상', note: "지시문을 켜고 공유 공간이 충분하면 넘친 값이 모두 공유 메모리로 간다. 로컬 스필이 0이라고 보고돼도 모든 값이 레지스터에 있는 것은 아니다." },
  { label: "공유 공간이 부족할 때", summary: "공유 4개, 로컬 2개(가정)", shared: 4, sharedDetail: "스필에 쓸 네 칸(가정)", gate: '.pragma "enable_smem_spilling"; · 이 버전 대상은 sm_75 이상', note: "지시문을 켜도 공유 공간이 부족하면 나머지는 로컬 메모리로 간다. 그림의 네 개와 두 개는 설명을 위해 정한 수다." },
  { label: "달라진 배치", summary: "점유율 다시 계산", shared: 6, sharedDetail: "스필에 쓸 여섯 칸(가정)", gate: '.pragma "enable_smem_spilling"; · 이 버전 대상은 sm_75 이상', note: "블록당 공유 메모리 사용량이 늘면 다른 블록을 함께 배치하지 못할 수 있다. 로컬 전송량과 동시 배치 수가 함께 줄어든 효과를 실제 실행 시간으로 비교한다." },
] as const;

function Chip({ on, tone }: { on: boolean; tone: "primary" | "amber" }) {
  const cls = !on ? "border-border/50" : tone === "primary" ? "border-primary bg-primary/25" : "border-amber-600 bg-amber-500/25";
  return (
    <span className={`flex h-6 items-center justify-center border text-[11px] ${cls}`}>
      {on ? "값" : ""}
    </span>
  );
}

function Store({ name, detail, children, lit }: { name: string; detail: string; children: ReactNode; lit: boolean }) {
  return (
    <div className={`min-w-0 border p-2 ${lit ? "border-primary" : "border-border"}`}>
      <p className="text-xs font-bold sm:text-sm">{name}</p>
      <p className="mb-2 min-h-8 text-[11px] leading-4 text-muted-foreground">{detail}</p>
      <div className="grid grid-cols-3 gap-1">{children}</div>
    </div>
  );
}

export default function SharedSpillBranchViz() {
  return (
    <SceneShell
      eyebrow="값이 내려가는 갈래"
      title="지시문을 켜면 넘친 값을 공유 메모리에 먼저 둔다"
      description="레지스터에 둘 수 없는 값이 여섯 개라 가정한다. 한 칸이 값 하나다. 공유 메모리는 같은 블록에서 함께 쓰는 가까운 공간이다."
      note="함수별 컴파일과 장치 디버그, 재귀가 있는 해당 컴파일 모드, 동적 공유 메모리와 setmaxnreg 사용에는 제약이 있다."
      ariaLabel="레지스터에 둘 수 없는 값이 공유 메모리와 로컬 메모리로 나뉘는 경우"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const local = SPILLED - scene.shared;
        return (
          <div>
            <StableSceneStack
              active={active}
              scenes={SCENES.map((item) => (
                <p key={item.label} className="font-mono text-xs leading-5 text-muted-foreground">{item.gate}</p>
              ))}
            />
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Store name="shared memory" detail={scene.sharedDetail} lit={scene.shared > 0}>
                {Array.from({ length: SPILLED }, (_, slot) =>
                  slot < scene.shared ? <Chip key={slot} on tone="primary" /> : <span key={slot} aria-hidden className="h-6" />,
                )}
              </Store>
              <Store name="로컬 경로" detail="저장 공간은 장치 메모리" lit={local > 0}>
                {Array.from({ length: SPILLED }, (_, slot) => (
                  <Chip key={slot} on={slot < local} tone="amber" />
                ))}
              </Store>
            </div>
            <p className={`mt-3 border-l border-primary pl-3 text-sm font-semibold ${active === 3 ? "" : "invisible"}`}>
              블록당 공유 메모리가 늘면 배치할 블록 수를 다시 계산
            </p>
          </div>
        );
      }}
    />
  );
}
