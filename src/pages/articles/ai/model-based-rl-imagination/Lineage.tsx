import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LINEAGE_SHORT } from "./viz/lineage.shorts";
import { PARTS_HEAD_SHORT, PATHS_HEAD_SHORT, DREAMER_HEAD_SHORT, TOKENS_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES = [
  {
    label: "World Models (arXiv 1803.10122)",
    href: "https://arxiv.org/abs/1803.10122",
    note: "2026-12-24 초록 확인. 압축된 시공간 표현을 배우는 생성 모델과 아주 작은 정책, 정책을 모델이 만든 꿈 안에서만 학습해 실제 환경에 옮김",
  },
  {
    label: "PlaNet (arXiv 1811.04551)",
    href: "https://arxiv.org/abs/1811.04551",
    note: "조사 노트가 초록 확인. 결정적·확률적 전이 성분을 함께 쓰고 여러 스텝 목표를 둠",
  },
  {
    label: "Dreamer (arXiv 1912.01603)",
    href: "https://arxiv.org/abs/1912.01603",
    note: "2026-12-24 초록 확인. 잠재 상상으로만 행동을 배우고 학습된 가치의 해석적 기울기를 상상 궤적을 따라 역전파, 화면 입력 제어 과제 20개에서 데이터 효율·계산 시간·최종 성능이 기존을 넘는다고 주장",
  },
  {
    label: "DreamerV2 (arXiv 2010.02193)",
    href: "https://arxiv.org/abs/2010.02193",
    note: "조사 노트가 초록 확인. 범주형 변수로 잠재를 이산화, Atari 55개 게임에서 사람 수준을 처음 넘겼다는 주장",
  },
  {
    label: "DreamerV3 (arXiv 2301.04104)",
    href: "https://arxiv.org/abs/2301.04104",
    note: "조사 노트가 본문 일부와 초록 확인. 값 크기를 눌러 주는 변환과 분포 차이 손실의 하한, 150개 넘는 과제를 설정 하나로",
  },
  {
    label: "IRIS (arXiv 2209.00588), DIAMOND (arXiv 2405.12399)",
    href: "https://arxiv.org/abs/2405.12399",
    note: "조사 노트가 초록 확인. 상상 속 학습의 모델을 트랜스포머(토큰)와 확산(픽셀)으로 바꾼 두 연구. 점수는 각 저자 평가",
  },
  {
    label: "Dreamer 4 (arXiv 2509.24527)",
    href: "https://arxiv.org/abs/2509.24527",
    note: "2026-12-24 초록과 본문 일부 확인. 환경 접촉 없이 오프라인 데이터만으로 다이아몬드, 한 GPU 실시간, 맥락 192프레임과 프레임당 공간 토큰 256, 철 곡괭이 29%와 다이아몬드 0.7% 에피소드",
  },
];

/** 본문 대응: three-parts → two-paths → actor-critic → tokens-diffusion → glossary → sources → prediction-questions. */
export default function Lineage() {
  return (
    <>
      <section id="three-parts" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 첫 모델은 압축기, 순환망, 조종기 세 부품이었고 꿈속의 꼼수가 약점이었다</h2>
        <ShortExplainer spec={PARTS_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            화면에서 바로 정책을 배우면 망이 크고 학습이 느리다. 2018년의 World Models는 이 일을 세 부품으로 나눴다. 화면을 작은 숫자 묶음 z로 압축하는 부분, z와 행동과 지난 기억으로 다음 z의 분포를 내는 순환망, 그리고 아주 작은 조종기이다.
          </p>
          <p className="leading-7">
            앞의 두 부품은 보상 없이 화면만으로 먼저 배우고, 조종기만 따로 배운다. 저자들의 보고에서 눈여겨볼 점은 조종기를 모델이 만든 꿈 안에서만 훈련한 뒤 실제 환경에 옮겼다는 것이다.
          </p>
          <p className="leading-7">
            약점도 이 구조에서 바로 나온다. 조종기가 모델의 허점을 파고들 수 있기 때문이다. 모델이 틀리게 예측하는 구석에서만 통하는 꼼수를 배우면 꿈에서는 잘하고 현실에서는 실패한다. 3절의 숨은 벽과 같은 뿌리이다.
          </p>
          <p className="leading-7">
            또 압축기가 보상과 무관하게 따로 배워지므로 과제에 중요한 작은 것을 버릴 수 있다. 이 두 한계를 풀려는 시도가 뒤에 이어지는 계보이다.
          </p>
        </div>
      </section>

      <section id="two-paths" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 기억 경로를 둘로 나눈다: 끊기지 않는 줄과 매번 뽑는 줄</h2>
        <ShortExplainer spec={PATHS_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            순환망 하나로 미래를 굴리면 문제가 둘이다. 미래가 여러 갈래일 때 평균을 내 버리거나, 완전히 확률적으로 만들면 몇 스텝 전의 정보를 잊는다. PlaNet이 결정적 성분과 확률적 성분을 함께 쓴 이유가 여기에 있다.
          </p>
          <p className="leading-7">
            그림은 두 줄이다. 위 줄은 결정적 기억 h로, 정보가 끊기지 않고 흐른다. 아래 줄은 매 스텝 뽑는 확률 변수 z이다. z를 정하는 분포는 둘로 나뉘는데, 사전은 h만 보고 화면 없이 짐작하고 사후는 h와 실제 화면을 같이 본다.
          </p>
          <p className="leading-7">
            학습 손실은 화면 복원, 보상 예측, 그리고 사전이 사후에 가까워지게 하는 항으로 이루어진다. 핵심은 셋째 항이다. 화면 없이 짐작한 것이 화면을 본 것과 같아지도록 배워 두면, 상상할 때는 화면 없이 사전만으로 굴릴 수 있다.
          </p>
          <p className="leading-7">
            PlaNet은 정책망 없이 매 순간 후보를 굴려 고르는 계획으로 행동을 정했다. 월드모델 계획 글에서 관측을 숫자로 바꾸는 부품과 다음 숫자를 예상하는 부품이 여기서 사후와 사전과 같은 자리에 놓인다. 다만 그 글은 결정적 예측기만 다루므로 미래가 여럿인 경우가 비어 있다.
          </p>
        </div>
      </section>

      <section id="actor-critic" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. Dreamer는 상상한 궤적으로 행동 정책과 가치 함수를 학습한다</h2>
        <ShortExplainer spec={DREAMER_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            매 순간 계획하면 느리고 계획 범위 밖의 보상을 보지 못한다. Dreamer는 실제 경험에서 얻은 잠재 상태를 출발점으로 삼아 사전만으로 짧게 굴리고, 그 궤적 위에서 행동을 내는 배우와 가치를 재는 평가자를 배운다.
          </p>
          <p className="leading-7">
            전이 모델이 미분 가능한 신경망이라 행동을 조금 바꿨을 때 상상 수익이 얼마나 바뀌는지를 모델을 거슬러 기울기로 구한다. 저자들의 초록은 이를 학습된 가치의 해석적 기울기를 상상 궤적을 따라 거꾸로 전파한다고 적고, 화면 입력 제어 과제 20개에서 기존보다 낫다고 주장한다.
          </p>
          <p className="leading-7">
            다음 판에서는 잠재를 이산으로 바꿨다. 연속 분포 대신 범주형 변수를 쓰면 적이 나타난다와 안 나타난다처럼 미래가 뚝뚝 끊겨 여럿일 때 평균으로 뭉개지 않고 표현해 낼 수 있다. 저자들은 따로 학습한 월드 모델 안에서만 행동을 배워 Atari 55개 게임에서 사람 수준에 처음 이르렀다고 주장한다.
          </p>
          <p className="leading-7">
            셋째 판의 핵심은 새 구조가 아니라 크기를 다스리는 장치이다. 큰 값을 눌러 주는 변환으로 보상과 가치의 크기 차이를 흡수하고, 분포 차이 손실이 하한 아래로 내려가면 더 줄이지 않게 한다. 전이가 너무 쉬워 잠재가 정보를 담지 않는 해를 막기 위해서이다.
          </p>
          <p className="leading-7">
            이 판은 150개가 넘는 과제를 설정 하나로 풀었다고 주장한다. 영역마다 손실 크기가 달라 가중치가 맞지 않는 문제는 추천이나 광고의 다중 목적 학습에서도 똑같이 나오므로, 이 장치 자체가 일반적인 교훈이다.
          </p>
        </div>
        <ShortExplainer spec={LINEAGE_SHORT} />
      </section>

      <section id="tokens-diffusion" data-teach-level="8" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 순환망을 트랜스포머와 확산으로 바꾸고, 환경에 한 번도 접속하지 않고 배운다</h2>
        <ShortExplainer spec={TOKENS_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            IRIS는 화면을 이산 토큰 몇 개로 바꾸고, 언어 모델처럼 화면 토큰과 행동에서 다음 화면 토큰을 차례로 예측한다. DIAMOND는 이산 토큰으로 줄이면 점 몇 개짜리 공 같은 작은 시각 정보가 사라진다고 보고, 잠재 없이 픽셀에서 바로 확산으로 다음 프레임을 만든다.
          </p>
          <p className="leading-7">
            두 연구가 같은 Atari 소량 데이터 벤치마크에서 낸 점수(IRIS 사람 정규화 평균 1.046, DIAMOND 1.46)는 각 저자의 평가이고 조건이 같은지는 이번에 확인하지 않았다. 의미는 점수보다 구조에 있어, 에이전트를 훈련하는 모델과 사람이 조작하는 영상 모델이 같은 구조로 만나기 시작했다.
          </p>
          <p className="leading-7">
            Dreamer 4는 한 걸음 더 나아간다. 앞선 Dreamer는 환경과 계속 접촉하며 배웠지만, 로봇처럼 접촉이 위험하고 느린 곳에서는 모아 둔 기록만으로 배워야 한다. 저자들은 환경에 접속하지 않고 오프라인 데이터만으로 마인크래프트 다이아몬드를 얻는 에이전트를 보고했다.
          </p>
          <p className="leading-7">
            구조는 토크나이저와 동역학 모델이고, 맥락은 192프레임에 프레임당 공간 토큰 256개이다. 영상 데이터가 초당 20프레임이므로 192프레임은 9.6초이다. 한 GPU에서 실시간으로 돈다는 것이 저자 주장이며, 몇 스텝 만에 잡음을 걷어 내는 모델로 4스텝 표본추출을 쓴다.
          </p>
          <p className="leading-7">
            행동 표지는 영상 일부에만 있어도 되고 나머지는 표지 없는 영상으로 배운다. 상상 속에서만 배운 정책은 철 곡괭이를 29%의 에피소드에서, 다이아몬드를 0.7%의 에피소드에서 얻었다(저자 평가). 다이아몬드까지 마우스와 키보드 행동을 2만 번 넘게 이어 골라야 한다는 점을 고려하면, 낮은 숫자가 아니라 시작점이다.
          </p>
          <p className="leading-7">
            한계도 분명하다. 시간 일관성이 맥락 길이 9.6초에 묶이고, 결과는 게임 하나에서 나왔다. 긴 맥락의 캐시를 읽는 메모리 대역폭이 추론 속도를 묶는다는 점은 영상 모델을 실시간으로 서빙하는 문제와 이어지지만, 이 블로그에는 아직 그 글이 없다.
          </p>
        </div>
      </section>

      <section id="glossary" data-teach-level="9" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 용어와 다음 글</h2>
        <div className={PROSE}>
          <p className="leading-7">
            본문에서 설명을 끝냈으므로 낱말만 한곳에 모았다. 표는 찾아보는 용도이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">낱말</th>
                <th className="py-2">뜻</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">전이 모델</td><td className="py-2">상태와 행동을 받아 다음 상태를 내는 모델</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">상상 수익</td><td className="py-2">모델 안에서 굴린 궤적의 할인된 보상 합에 끝 가치를 더한 값</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">사전과 사후</td><td className="py-2">화면 없이 정한 z의 분포와 화면을 보고 정한 z의 분포</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">배우와 평가자</td><td className="py-2">행동을 내는 정책망과 상태의 가치를 재는 가치망</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">오차 누적</td><td className="py-2">틀린 예측이 다음 입력이 되어 오차가 불어나는 현상</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            화면을 다시 그리지 않는 갈래, 곧 점수만 내는 모델과 표현을 맞히는 모델은 이 글의 다음 몫이다. 표현 예측 쪽의 한 예는 <Link to="/cs/ai/world-model-latent-planning">월드모델 계획</Link>에서 끝까지 따라갈 수 있고, 갈래 전체의 지도는 <Link to="/cs/ai/world-model-five-meanings">입구 글</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="10" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">13. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            격자, 속도 감쇠, 화면 대 잠재, 할인 수익의 숫자는 설명을 위한 가정이고 측정이 아니다. 아래 논문의 점수와 성공률은 각 저자의 평가이며 조건이 서로 다르다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            확인하지 못한 것이 있다. World Models의 조종기 크기와 탐색 방식, 꿈의 무작위성 조절, PlaNet과 Dreamer의 식과 손실 구성, 범주형 변수의 개수와 상상 길이는 본문을 열지 못해 쓰지 않았다.
          </p>
          <p className="leading-7">
            Dreamer 4 논문 표의 초당 장면 수, 행동 표지가 붙은 영상 시간, 사람이 과제를 해 본 시험의 성공 수는 이번에 본문에서 찾지 못해 쓰지 않았다. IRIS와 DIAMOND는 초록만 읽었고 프레임당 토큰 수와 잡음 제거 스텝 수는 확인하지 못했다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 것"
          preview="MuZero와 TD-MPC, JEPA 계열, 조작형 영상 모델, 서빙은 이 글의 범위 밖이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              표현 예측(JEPA)은 29.4절부터, 키와 마우스로 조작하는 영상 모델은 29.8절에서 다룬다. 화면을 복원하지 않는 모델 기반 강화학습(MuZero, TD-MPC), 로봇과 주행 적용, 평가와 논쟁은 여기서 깊이 다루지 않는다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">14. 조건을 바꾸면 결과가 어떻게 달라질까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            행동 4개로 20스텝 후보를 전부 세려면 몇 개일까? 3스텝이면 64개이다. (답: 4²⁰ = 1,099,511,627,776개로 약 1.1조 개, 4절)
          </p>
          <p className="leading-7">
            끝 가치 추정이 −2이면 5절의 수익은 얼마일까? (답: 5.39 + 0.729 × (−2) = 3.932, 5절)
          </p>
          <p className="leading-7">
            잠재가 128개로 늘면 7절의 비율은 어떻게 될까? (답: 12,288 ÷ 128 = 96배, 7절)
          </p>
          <p className="leading-7">
            10스텝마다 재관측하면 오차는 어떻게 될까? (답: 10스텝 값 2.291까지 커졌다가 재관측에서 0으로 돌아온다. 3스텝마다 다시 관측하면 최대 0.487이다, 6절)
          </p>
          <p className="leading-7">
            꿈속 꼼수는 왜 생길까? (답: 점수가 가장 높은 행동을 고르는 절차가 모델이 낙관적으로 틀린 곳을 찾아가기 때문이다, 3절과 8절)
          </p>
        </div>
      </section>
    </>
  );
}
