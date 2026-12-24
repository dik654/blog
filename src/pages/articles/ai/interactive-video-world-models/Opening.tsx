import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { INTERACTIVE_VIDEO_SHORT } from "./viz/action-frame.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(video-latent). 숫자는 ../interactive-video-world-models.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 방향키를 누르면 다음 화면이 나오는 모델은 보통의 영상 모델과 무엇이 다릅니까</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            게임 화면 속 캐릭터를 방향키로 움직인다고 해 봅시다. 그런데 화면을 그리는 것은 게임 엔진이 아니라 신경망이고, 키를 누를 때마다 신경망이 다음 프레임을 새로 만들어 냅니다. 이것이 이 글이 다루는 조작할 수 있는 영상 월드 모델입니다.
          </p>
          <p className="leading-7">
            이 글은 기준 날짜를 2026-12-24로 둡니다. 제품과 공개 조건은 빨리 바뀌므로 날짜가 붙은 발표는 그날 발표 글이나 논문을 열어 확인한 것이고, 숫자는 만든 쪽의 주장입니다.
          </p>
          <p className="leading-7">
            월드 모델이라는 말이 가리키는 여러 갈래는 <Link to="/cs/ai/world-model-five-meanings">다섯 뜻</Link>을 다룬 글이 정리합니다. 여기서는 그중 사람이 직접 조작하는 영상 생성 갈래만 다루고, 계획에 쓰는 표현 공간 예측은 <Link to="/cs/ai/world-model-latent-planning">월드모델 계획</Link> 글에 맡깁니다.
          </p>
          <p className="leading-7">
            먼저 보통의 영상 생성 모델을 그대로 쓰면 왜 조작이 안 되는지부터 봅니다. 이유는 셋이고, 이 글의 나머지가 그 셋을 하나씩 고치는 과정입니다.
          </p>
        </div>
        <ShortExplainer spec={INTERACTIVE_VIDEO_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            첫째, 보통의 영상 모델은 프레임 전체를 한꺼번에 만들어 앞뒤 프레임이 서로를 봅니다. 마지막 프레임이 첫 프레임에 영향을 주는 구조라, 아직 오지 않은 입력을 기다리며 앞 프레임부터 내보낼 수 없습니다.
          </p>
          <p className="leading-7">
            둘째, 잡음 제거를 수십 번 합니다. 앞선 글에서 본 것처럼 확산 모델은 잡음에서 출발해 여러 번 다듬는데, 프레임 한 장이 초당 20장 안에 나오려면 그 횟수를 한 자릿수로 줄여야 합니다.
          </p>
          <p className="leading-7">
            셋째, 행동을 받는 입구가 없습니다. 글 조건은 있어도 방금 누른 키라는 입력은 설계에 없으므로 학습 데이터에도 키 기록이 붙어 있어야 하는데, 인터넷 영상에는 그것이 없습니다.
          </p>
          <p className="leading-7">
            잡음 제거를 반복해 만드는 기본 틀은 <Link to="/cs/ai/diffusion-models">확산 모델</Link> 글에서, 압축한 공간에서 만드는 이유는 <Link to="/cs/ai/latent-diffusion-guidance">잠재 확산</Link> 글에서 다뤘습니다. 이 글은 그 위에서 시간 방향과 행동을 더합니다.
          </p>
        </div>
        <ContentBoundary article="interactive-video-world-models" />
      </section>

      <section id="video-latent" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 영상은 시간도 압축하고, 한 번에 보는 길이가 비용을 정합니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            이미지 확산은 한 장을 작은 격자로 압축해 토큰으로 자릅니다. 영상은 여기에 시간 축이 더해지고, 보통 연속한 프레임 몇 장을 묶어 한 덩어리로 압축하는 시간 압축을 함께 씁니다.
          </p>
          <p className="leading-7">
            이 글은 압축 배율을 모델마다 확인하지 못했습니다. 아래 계산의 공간 16배와 시간 4배는 흔한 값을 가정한 설명용 숫자이고, 실제 모델의 값이 아닙니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 영상 토큰 수와 길이"
          question="640×352 영상을 초당 24장으로 만들 때, 8초를 한꺼번에 만드는 경우와 60초를 이어 만드는 경우의 토큰은 각각 얼마입니까?"
          scope="공간은 가로·세로를 각각 16배 줄이고 시간은 4프레임을 한 묶음으로 압축한다고 가정합니다. 토큰 하나를 어텐션의 한 칸으로 셉니다. 모두 설명용 가정입니다."
          steps={[
            {
              label: "프레임 묶음 하나의 토큰",
              expression: "(640 ÷ 16) × (352 ÷ 16) = 40 × 22",
              result: "880",
              reason: "가로 40칸 세로 22칸의 격자이고 이 격자가 4프레임을 대신합니다.",
            },
            {
              label: "1초의 묶음 수와 토큰",
              expression: "24 ÷ 4 = 6묶음, 6 × 880",
              result: "5,280",
              reason: "초당 24프레임을 4개씩 묶으면 1초에 묶음 6개가 생깁니다.",
            },
            {
              label: "8초를 한꺼번에",
              expression: "8 × 5,280",
              result: "42,240",
              reason: "양방향 모델은 이 전체가 서로를 봅니다. 어텐션 쌍은 약 42,240² ≈ 1.8 × 10⁹입니다.",
            },
            {
              label: "60초를 한꺼번에 하면",
              expression: "60 × 5,280",
              result: "316,800",
              reason: "길이가 7.5배면 토큰도 7.5배이고 어텐션 쌍은 약 1.0 × 10¹¹로 56.25배입니다.",
            },
            {
              label: "차례로 내는 모델의 한 번 몫",
              expression: "새 묶음 880개 × 보는 과거",
              result: "880 × 과거",
              reason: "새 묶음만 계산하고 과거는 저장한 값(KV 캐시)을 읽으므로 길이가 아니라 보는 과거의 길이에 비용이 맞춰집니다.",
            },
          ]}
          conclusion="영상을 한꺼번에 만들면 길이의 제곱으로 비용이 늘고, 차례로 만들면 한 묶음의 크기와 과거의 길이만큼만 듭니다."
          caveats={[
            "시간 압축 때문에 키를 누른 뒤 반영되는 데 최대 묶음 하나, 즉 4프레임(24fps에서 약 0.17초)이 더 걸릴 수 있습니다. 압축을 거의 안 쓰는 모델도 있습니다.",
            "과거를 얼마나 길게 보느냐가 기억의 길이이므로, 비용을 줄이는 선택이 곧 잊는 시간을 정합니다. 3절 이후의 사례가 이를 보입니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 계산이 보여 주는 것은 길이가 설계의 제약이라는 점입니다. 한 시간짜리 세계를 한꺼번에 만들 수는 없으므로 모든 조작형 모델은 지난 일부만 보고 다음을 내는 차례 생성을 택하고, 이어지는 문제는 모두 거기서 나옵니다.
          </p>
          <p className="leading-7">
            토큰 격자와 패치를 만드는 방법은 <Link to="/cs/ai/diffusion-transformer-architecture#latent-patches">잠재 패치</Link> 절에 있습니다. 다음 절은 차례 생성의 가장 단순한 형태를 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
