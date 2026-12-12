import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: trace 절. 하루 20건 가운데 새벽 알림 한 건(가정)을 소유자 매핑부터 종료 확인까지 따라간다.
 * 숫자는 본문·계산 장부·연습문제와 같다: 가설 3개(가정), 도구 호출 최대 50회, 임계를 넘은 12건 가운데 하나,
 * 이슈는 사람이 생성, 조치는 닫힌 집합 안의 롤백 + 정책 검사 + 사람 확인, 종료는 세 단계.
 */
type Actor = "코드" | "AI" | "사람";
type Scene = { label: string; actor: Actor; what: string; why: string };

const STAGES = ["주인", "초동", "조사", "발언", "이슈", "조치", "닫기"] as const;

const SCENES: readonly Scene[] = [
  {
    label: "주인",
    actor: "코드",
    what: "알림의 서비스 이름으로 담당 팀을 찾고 코드 오너에게 호출, 인지 기록을 남깁니다.",
    why: "주인이 없으면 AI가 쓴 요약도 플랫폼팀 채널에 쌓이기만 합니다.",
  },
  {
    label: "초동",
    actor: "코드",
    what: "정해진 쿼리로 최근 구간의 에러·지연·배포 이력을 먼저 모으고 서비스 지도를 붙입니다.",
    why: "조회 범위를 정하는 날짜 계산은 모델이 틀린 적이 있는 결정적 일입니다.",
  },
  {
    label: "조사",
    actor: "AI",
    what: "가설 3개에 조사자 3명, 각자 10회. 채택된 가설에만 20회를 더해 최대 50회.",
    why: "한 맥락에서 조사하면 대안 가설을 실제로 비교하지 않습니다.",
  },
  {
    label: "발언",
    actor: "AI",
    what: "검증자를 통과한 결론의 신뢰도가 임계를 넘어 오늘 말하는 12건 가운데 하나가 됩니다.",
    why: "임계 아래였다면 침묵하고 사람이 처음부터 봅니다.",
  },
  {
    label: "이슈",
    actor: "사람",
    what: "AI가 이슈 초안을 써 두고, 생성 버튼은 담당자가 누릅니다.",
    why: "초안은 되돌리기 쉽지만 이슈는 다른 팀의 일을 만듭니다.",
  },
  {
    label: "조치",
    actor: "사람",
    what: "롤백·재시작·트래픽 빼기·용량 추가 가운데 롤백을 제안. 정책이 설정 반영 중인지 보고, 사람이 확인해야 실행됩니다.",
    why: "같은 롤백도 설정이 바뀌는 중이면 안전하지 않습니다.",
  },
  {
    label: "닫기",
    actor: "사람",
    what: "인지, 에러 감소, 대응 확인 완료를 따로 기록하고 마지막은 사람이 닫습니다.",
    why: "트래픽이 줄어 조용해진 것과 고친 것을 구분해야 다음 평가의 정답이 됩니다.",
  },
];

const NOTES = [
  "AI보다 먼저 일하는 것은 매핑 코드입니다. 담당자가 알림을 실제로 봤는지도 여기서 기록됩니다.",
  "AI가 보기 전에 코드가 같은 쿼리를 매번 같은 방식으로 돌립니다. 결과는 재현할 수 있습니다.",
  "세 조사자가 각자 가설을 파고, 평가자가 하나를 골라 예산을 더 줍니다.",
  "말할지 말지는 신뢰도로 가릅니다. 이 알림은 말하는 쪽에 들었습니다.",
  "AI가 쓴 초안은 사람이 눌러야 다른 팀의 할 일이 됩니다.",
  "AI가 고를 수 있는 조치는 네 가지뿐이고, 정책과 사람이 그 위에 한 겹씩 있습니다.",
  "알림이 꺼진 것만으로 닫지 않습니다. 사람이 확인 완료를 눌러야 평가셋에 정답으로 남습니다.",
] as const;

const ACTOR_STYLE: Record<Actor, string> = {
  코드: "border-foreground/60 text-foreground",
  AI: "border-primary text-primary",
  사람: "border-[#b45309] text-[#b45309]",
};

export default function IncidentTraceViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="새벽 알림 한 건"
      title="AI가 일하는 칸은 가운데 둘이고, 끝의 세 칸은 사람이 닫습니다"
      description="알림 한 건과 가설 3개는 가정입니다. 역할 분리, 10회·20회 예산, 사람이 누르는 버튼, 네 가지 조치는 공개 사례에서 가져왔습니다."
      note="여러 회사의 공개 사례를 한 흐름으로 이어 붙인 단순화입니다. 한 회사가 이 순서를 모두 쓴다는 뜻은 아닙니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="장애 알림 한 건이 주인 찾기부터 닫기까지 거치는 일곱 칸"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <div className="grid grid-cols-7 gap-1" aria-hidden="true">
                {STAGES.map((stage, i) => (
                  <div
                    key={stage}
                    className={`flex h-8 items-center justify-center border text-[11px] font-bold ${
                      i === index
                        ? "border-primary bg-primary/70 text-background"
                        : i < index
                          ? "border-border bg-muted text-muted-foreground"
                          : "border-dashed border-border bg-background text-muted-foreground"
                    }`}
                  >
                    {stage}
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2">
                <span className={`border px-2 py-0.5 text-xs font-bold ${ACTOR_STYLE[s.actor]}`}>{s.actor}</span>
                <span className="text-sm font-bold text-foreground">{labels[index]}</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-foreground">{s.what}</p>
              <p className="mt-2 border-l-2 border-primary pl-3 text-sm leading-6 text-muted-foreground">{s.why}</p>
              <p className="mt-3 border-l border-primary/50 pl-4 text-sm leading-6 text-muted-foreground">{NOTES[index]}</p>
            </div>
          ))}
        />
        <AnimatedSceneControls {...scene} labels={labels} />
        <StaticSceneList labels={labels} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
