import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: small-case 절. 1억 원(공급가액) 구축 일을 11월 10일에 넘긴 회사(가정).
 * 고객사 지급 규정 "검수 합격 다음 달 말 현금"(가정). 숫자는 본문·계산 장부·연습문제와 같다:
 * 제때 합격 11월 20일 → 청구 12월 10일까지 → 입금 12월 31일 1억 1,000만 원.
 * 수정 요청 11월 18일 → 합격 12월 5일 → 청구 1월 10일까지 → 입금 1월 31일. 12월 말 통장 차이 1억 1,000만 원.
 */
type Mark = { day: number; text: string };
type Scene = { label: string; onTime: readonly Mark[]; late: readonly Mark[]; cashOnTime: string; cashLate: string };

// 11월 1일을 0으로 둔 날짜 번호. 1월 31일이 91.
const SPAN = 91;
const D = { nov10: 9, nov18: 17, nov20: 19, dec5: 34, dec10: 39, dec31: 60, jan10: 70, jan31: 91 } as const;

const ON_TIME_ALL: readonly Mark[] = [
  { day: D.nov10, text: "11/10 작업 완료" },
  { day: D.nov20, text: "11/20 합격" },
  { day: D.dec10, text: "12/10 청구서 기한" },
  { day: D.dec31, text: "12/31 입금" },
];
const LATE_ALL: readonly Mark[] = [
  { day: D.nov10, text: "11/10 작업 완료" },
  { day: D.nov18, text: "11/18 수정 요청" },
  { day: D.dec5, text: "12/5 합격" },
  { day: D.jan10, text: "1/10 청구서 기한" },
  { day: D.jan31, text: "1/31 입금" },
];

const SCENES: readonly Scene[] = [
  { label: "작업을 넘김", onTime: ON_TIME_ALL.slice(0, 1), late: [], cashOnTime: "아직 0원", cashLate: "-" },
  { label: "고객이 합격 확인", onTime: ON_TIME_ALL.slice(0, 2), late: [], cashOnTime: "아직 0원", cashLate: "-" },
  { label: "청구서를 끊음", onTime: ON_TIME_ALL.slice(0, 3), late: [], cashOnTime: "아직 0원", cashLate: "-" },
  { label: "다음 달 말에 입금", onTime: ON_TIME_ALL, late: [], cashOnTime: "1억 1,000만 원", cashLate: "-" },
  { label: "합격이 보름 밀리면", onTime: ON_TIME_ALL, late: LATE_ALL, cashOnTime: "1억 1,000만 원", cashLate: "0원" },
];

const NOTES = [
  "11월 10일에 결과물을 넘깁니다. 일은 끝났지만 고객사 재무팀은 아직 돈을 내보낼 근거가 없습니다.",
  "11월 20일에 실무 부서가 합격 확인서를 줍니다. 이 날짜가 청구 달과 지급 달을 정합니다.",
  "11월분 청구서를 다음 달 10일까지 끊습니다. 공급가액 1억 원에 부가가치세 1,000만 원을 얹습니다.",
  "고객사는 합격 다음 달 말인 12월 31일에 1억 1,000만 원을 보냅니다. 1,000만 원은 국세청에 넘길 돈입니다.",
  "11월 18일 수정 요청으로 합격이 12월 5일이 되면 청구와 지급이 한 달씩 넘어가 입금은 1월 31일입니다. 합격 15일 지연이 입금 31일 지연이 됩니다.",
] as const;

const MONTHS = ["11월", "12월", "1월"] as const;

function Track({ title, marks, cash }: { title: string; marks: readonly Mark[]; cash: string }) {
  return (
    <div className="min-w-0">
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span className="font-bold text-foreground">{title}</span>
        <span className="tabular-nums text-muted-foreground">12월 말 통장: {cash}</span>
      </div>
      <div className="relative mt-2 h-6 border border-border bg-background">
        <div className="absolute inset-y-0 border-l border-dashed border-border" style={{ left: `${(30 / SPAN) * 100}%` }} />
        <div className="absolute inset-y-0 border-l border-dashed border-border" style={{ left: `${(61 / SPAN) * 100}%` }} />
        {marks.map((m, i) => (
          <span
            key={m.text}
            className={`absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full ${
              i === marks.length - 1 ? "bg-[#b45309]" : "bg-primary"
            }`}
            style={{ left: `${(m.day / SPAN) * 100}%` }}
          />
        ))}
      </div>
      <ul className="mt-2 grid grid-cols-2 gap-1 text-[11px] leading-4 sm:grid-cols-3">
        {marks.map((m) => (
          <li key={m.text} className="border border-border px-1 py-0.5 tabular-nums text-foreground">
            {m.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function AcceptanceCashViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="작업 완료에서 입금까지"
      title="합격 날짜가 달을 넘기면 청구 달과 지급 달이 같이 넘어갑니다"
      description="1억 원 구축 일, 고객사 지급 규정 “합격 다음 달 말 현금”, 날짜는 모두 가정입니다."
      note="막대는 11월 1일부터 1월 31일까지이고, 점선은 달의 경계입니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="합격 날짜에 따라 청구와 입금 날짜가 어떻게 밀리는지"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-2 text-sm font-bold text-foreground">{labels[index]}</p>
              <div className="mb-2 grid grid-cols-3 text-center text-[11px] text-muted-foreground">
                {MONTHS.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
              <div className="grid gap-4">
                <Track title="제때 합격" marks={s.onTime} cash={s.cashOnTime} />
                <Track title="합격 지연" marks={s.late} cash={s.cashLate} />
              </div>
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
