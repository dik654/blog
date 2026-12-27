import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: trace 절. 3절의 회사(1,000,000주, 벤처기업 확인 가정)가 직원 C에게 20,000주,
 * 행사가 10,000원의 스톡옵션을 준다(가정). 숫자는 본문 계산 장부와 같다:
 * 2년 뒤 시가 30,000원(가정)에 행사 → 납입 2억 원, 행사이익 4억 원, 비과세 2억 원·과세 2억 원,
 * 행사 뒤 1,020,000주·C 약 1.96%. 근거는 벤처기업법 제16조의3~6, 조세특례제한법 제16조의2~4.
 */
const STOPS = ["부여", "대기", "행사", "과세", "처분"] as const;

type Scene = { label: string; stop: number; company: string; employee: string; state: string; verdict: string };

const SCENES: readonly Scene[] = [
  {
    label: "근거를 만듦",
    stop: 0,
    company: "정관 조항 · 투자자 동의 · 주주총회 특별결의",
    employee: "아직 받은 것 없음",
    state: "—",
    verdict: "근거가 없으면 이후 단계가 모두 하자",
  },
  {
    label: "부여와 신고",
    stop: 0,
    company: "부여계약서를 쓰고 중소벤처기업부에 신고",
    employee: "20,000주를 10,000원에 살 권리",
    state: "받기만 한 날은 소득 없음",
    verdict: "지분표는 그대로, 약속만 생김",
  },
  {
    label: "2년을 기다림",
    stop: 1,
    company: "C가 계속 일하는지 봄",
    employee: "남에게 넘길 수 없음(상속은 예외)",
    state: "—",
    verdict: "결의일부터 2년 재직이 조건",
  },
  {
    label: "행사",
    stop: 2,
    company: "2억 원이 들어오고 새 주식 20,000주 발행",
    employee: "시가 30,000원짜리 주식을 10,000원에 삼",
    state: "행사이익 4억 원이 소득으로 잡힘",
    verdict: "1,020,000주 가운데 C 약 1.96%",
  },
  {
    label: "과세: 비과세와 분할",
    stop: 3,
    company: "원천징수하지 않고 C가 신고",
    employee: "2억 원 비과세 · 2억 원 과세",
    state: "과세분 세액의 5분의 4는 4년에 나눠 냄",
    verdict: "회사별 누적 한도 5억 원 중 3억 원 남음",
  },
  {
    label: "과세: 미루는 길",
    stop: 3,
    company: "적격 요건과 전용계좌 확인",
    employee: "행사 때 세금 없음",
    state: "팔 때 양도소득세 · 1년 안에 팔면 다시 걷음",
    verdict: "현금 없이 세금부터 내는 일을 피함",
  },
  {
    label: "처분",
    stop: 4,
    company: "주주명부가 C에서 산 사람으로 바뀜",
    employee: "판 값이 현금이 됨",
    state: "미룬 길이면 이때 양도소득세",
    verdict: "권리 한 장의 일생이 끝남",
  },
];

const NOTES = [
  "정관에 스톡옵션 조항이 있어야 하고 주주총회 특별결의를 거쳐야 한다. 3절처럼 계약했다면 투자자 동의도 먼저 받아야 한다.",
  "회사가 부여계약서를 쓰고 신고한다. C는 20,000주를 주당 10,000원에 살 권리를 받는다. 이날 소득이 생기지는 않는다.",
  "주주총회 결의일부터 2년 이상 재직해야 행사할 수 있다. 회사가 오래 일할 사람에게 주는 권리이기 때문이다.",
  "시가가 30,000원일 때 권리를 행사하면 C는 2억 원을 내고 20,000주를 받는다. 차익 4억 원이 소득이다(가정).",
  "벤처기업 임직원은 연 2억 원까지 비과세 혜택을 받고 초과분에 붙는 세금은 나눠 낼 수 있다.",
  "적격 요건을 갖춘 이 사례에서는 행사할 때 세금을 내지 않고 팔 때 양도소득세를 낸다. 1년 안에 팔거나 증여하면 근로소득 등으로 다시 걷는다.",
  "C가 주식을 팔면 스톡옵션을 받아 시작한 과정이 끝난다. 상장 뒤라면 일정 기간 주식을 보유해야 할 수도 있다.",
] as const;

export default function OptionLifeViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="다섯 정거장과 세 자리"
      title="직원 C가 스톡옵션을 받을 때부터 주식을 팔 때까지"
      description="20,000주와 행사가 10,000원, 시가 30,000원은 가정이다. 비과세와 분할납부, 과세이연은 2026년 9월 18일 시행 조세특례제한법을 따랐다."
      note="세율과 실제 세액은 계산하지 않는다. 두 과세 방식을 함께 쓸 수 있는지는 별도의 세무 검토가 필요하다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="스톡옵션 한 장이 부여부터 처분까지 회사와 직원 사이에서 바꾸는 것"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <ol className="grid grid-cols-5 gap-1" aria-label="정거장">
                {STOPS.map((stop, i) => (
                  <li
                    key={stop}
                    className={`border px-1 py-1.5 text-center text-xs ${
                      i === s.stop
                        ? "border-primary bg-primary/15 font-bold text-foreground"
                        : i < s.stop
                          ? "border-border bg-muted/50 text-muted-foreground"
                          : "border-border text-muted-foreground"
                    }`}
                  >
                    {stop}
                  </li>
                ))}
              </ol>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="min-w-0 border border-border p-3">
                  <p className="text-xs font-bold text-foreground">회사</p>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">{s.company}</p>
                </div>
                <div className="min-w-0 border border-border p-3">
                  <p className="text-xs font-bold text-foreground">직원 C</p>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">{s.employee}</p>
                </div>
                <div className="min-w-0 border border-border p-3">
                  <p className="text-xs font-bold text-foreground">소득과 세금</p>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">{s.state}</p>
                </div>
              </div>
              <p className="mt-4 border-l-2 border-primary pl-3 text-sm font-bold text-foreground">{s.verdict}</p>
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
