import ShortExplainer from "@/components/viz/ShortExplainer";
import { METER_CONTROLS, METER_GATE, METER_IDENTITY } from "./viz/sections.shorts";
import { Link } from "react-router-dom";
import ThresholdRankViz from "./viz/ThresholdRankViz";
import AucOverlapViz from "./viz/AucOverlapViz";
import FloorBarsViz from "./viz/FloorBarsViz";
const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "Deng et al., ArcFace: Additive Angular Margin Loss for Deep Face Recognition",
    href: "https://arxiv.org/abs/1801.07698",
    note: "초록을 열어 확인했다: 얼굴 인식 모델을 각도 마진 손실로 학습해 클래스 사이의 분리를 키운다.",
  },
  {
    label: "Rombach et al., High-Resolution Image Synthesis with Latent Diffusion Models",
    href: "https://arxiv.org/abs/2112.10752",
    note: "초록을 열어 확인했다: 확산을 픽셀 공간이 아니라 사전학습한 오토인코더의 잠재 공간에서 돌린다.",
  },
];

/** 본문 대응: identity-metric → threshold-choice → style-coverage → roundtrip-floor → instrument-controls → measurement-gate. 모든 수는 설명용 가정. */
export default function Sections() {
  return (
    <>
      <section id="identity-metric" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">얼굴 심판은 두 단계이고, 앞 단계가 조용히 실패한다</h2>
        <ShortExplainer spec={METER_IDENTITY} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            얼굴 유사도는 대개 얼굴 검출로 영역을 잘라 낸 뒤, 그 영역을 임베딩 모델에 넣어 얻은 벡터 두 개의 코사인으로 계산한다. 임베딩 모델은 ArcFace처럼 각도 마진 손실을 써서 같은 사람은 모으고 다른 사람은 벌리도록 학습한다.
          </p>
          <p className="leading-7">
            탈이 나는 곳은 앞 단계다. 검출기가 얼굴을 못 찾으면 값이 비거나, 엉뚱한 영역이 잘려 낮은 점수가 나온다. 그러니 낮은 점수는 편집이 정체성을 깨뜨렸다는 뜻이 아니라 계측이 실패했다는 뜻일 수 있다.
          </p>
          <p className="leading-7">
            그래서 같은 사진을 두 번 넣는 대조군부터 돌린다. 같은 사진끼리 비교한 값이 최댓값에서 멀면 검출한 영역과 전처리를 확인한다. 검출에 실패한 쌍은 따로 센다. 실패를 점수 0으로 합치면 평균이 소리 없이 내려가기 때문이다.
          </p>
        </div>

        <h3 id="threshold-choice" className="mt-10 mb-3 scroll-mt-24 text-xl font-semibold">
          임계값은 남남 쌍의 분포에서 나온다
        </h3>
        <div className={PROSE}>
          <p className="leading-7">
            같은 사람으로 판정할 기준값을 문헌에서 빌려 오면, 모델과 데이터가 다를 때 어긋난다. 기준은 내 입력 분포에서 서로 다른 사람 쌍을 많이 만들어 점수를 잰 뒤, 허용할 오탐률 α에서 거꾸로 정한다.
          </p>
          <p className="leading-7">
            서로 다른 사람 쌍 1,000개(가정)의 점수를 높은 순으로 놓고 α = 1%로 정하자. 동점이 없고 임계값과 같은 점수도 포함하면 위에서 1,000 × 0.01 = 10번째 점수가 경계다. 이 점수보다 높은 9쌍에 경계의 한 쌍을 더해야 10쌍이다. 동점이 있으면 실제로 몇 쌍이 포함되는지 다시 센다.
          </p>
          <p className="leading-7">
            쌍이 45개(가정)라면 1%는 0.45쌍에 해당한다. 최고점 한 쌍만 포함해도 1/45, 약 2.22%다. 이 표본에서는 정확히 1%를 고를 수 없고 한 쌍에 따라 결과가 크게 달라진다. 상위 점수 여러 개를 비교하려면 1/α의 몇 배에 이르는 쌍이 필요하다.
          </p>
          <p className="leading-7">
            α 자체에는 정답이 없고, 비용의 문제다. 다른 사람을 같은 사람으로 통과시키는 비용과 같은 사람을 거절하는 비용의 비로 정하는데, 그 계산은 <Link to="/cs/ai/cost-sensitive-thresholding#expected-cost">비용 민감 임계</Link>에서 맡는다.
          </p>
        </div>
        <ThresholdRankViz />
      </section>

      <section id="style-coverage" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">사진으로 학습한 심판은 그림에서 적용 범위부터 재야 한다</h2>
        <AucOverlapViz />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            얼굴 임베딩 모델은 대개 사진으로 학습한다. 그림체가 다른 이미지에서도 같은 사람을 모아 주리라는 보장은 없으므로, 값을 쓰기 전에 스타일마다 적용 범위를 따로 확인해야 한다.
          </p>
          <p className="leading-7">
            확인하는 방법은 스타일별로 같은 인물의 쌍과 다른 인물의 쌍을 만들어 두 점수 분포가 얼마나 겹치는지 보는 것이다. 두 분포가 많이 겹칠수록 같은 인물인지 가리기 어렵다.
          </p>
          <p className="leading-7">
            겹침은 숫자 하나로 줄일 수 있다. 같은 인물 쌍과 서로 다른 인물 쌍을 하나씩 뽑아 앞쪽 점수가 더 높을 확률에 동점 확률의 절반을 더한 값이 AUC다. 0.5면 이 순위 비교에서 무작위 수준이고, 1에 가까울수록 잘 구분한다. AUC는 스타일마다 따로 적는다.
          </p>
          <p className="leading-7">
            임계값이 스타일마다 달라지는 것도 같은 까닭이다. 한 스타일에서 정한 값을 다른 스타일에 그대로 쓰면 오탐률이 바뀌므로, 임계값은 그 스타일 안의 남남 쌍 분포에서 따로 구한다.
          </p>
        </div>
      </section>

      <section id="roundtrip-floor" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">마스크 밖 변화량에는 모델이 아니라 오토인코더가 만든 바닥이 있다</h2>
        <FloorBarsViz />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            마스크 밖이 얼마나 지켜졌는지는 보통 그 영역의 평균 절대 픽셀 차로 잰다. 0~255 범위에서 D = mean(|출력 − 입력|)인데, 편집이 마스크 안만 건드렸다면 0이어야 한다고 기대하기 쉽다.
          </p>
          <p className="leading-7">
            그런데 잠재 확산 모델은 이미지를 사전학습한 오토인코더의 잠재 공간으로 보냈다가 다시 풀어 낸다(Rombach et al.). 이 과정에서 픽셀이 바뀔 수 있으므로 편집을 하지 않아도 D가 0보다 클 수 있다.
          </p>
          <p className="leading-7">
            바닥은 직접 잰다. 같은 입력을 편집 없이 인코딩·디코딩만 한 뒤 같은 마스크 밖에서 D를 구하면, 그 값이 바닥 D₀다. D − D₀는 편집 없이 왕복했을 때와 비교해 변화량이 얼마나 더 커졌는지를 나타낸다. 이 차이만으로 픽셀마다 어떤 원인이 작용했는지 분리할 수는 없다.
          </p>
          <p className="leading-7">
            값을 가정해 읽어 보자. 모델 X의 D가 3.0이고 D₀가 2.9라면 왕복 기준보다 0.1 크다. 모델 Y는 D가 1.0, D₀가 0.5라 차이가 0.5다. 마스크 밖의 전체 변화량은 X가 더 크지만, 각 모델의 왕복 값과 비교한 증가분은 Y가 더 크다.
          </p>
          <p className="leading-7">
            바닥은 오토인코더마다, 해상도와 내용마다 다르다. 모델을 바꾸면 바닥도 다시 재야 하며, 비교하는 모든 모델에 같은 입력·같은 마스크로 바닥을 한 번씩 재서 표에 나란히 둔다.
          </p>
        </div>
      </section>

      <section id="instrument-controls" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">계측기마다 답을 아는 입력을 하나씩 함께 돌린다</h2>
        <ShortExplainer spec={METER_CONTROLS} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            앞의 세 절은 규칙 하나로 모인다. 계측기를 쓸 때마다 정답을 아는 입력을 한 건 함께 돌리고, 그 결과를 본 실험 값 옆에 적는다. 대조군이 없는 숫자는 해석하지 않는다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">계측기</th>
                <th className="py-2 pr-3">답을 아는 입력</th>
                <th className="py-2">읽는 법</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">얼굴 유사도</td>
                <td className="py-2 pr-3">같은 사진 두 장</td>
                <td className="py-2">최대 근처가 아니면 검출 실패를 의심</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">얼굴 유사도</td>
                <td className="py-2 pr-3">남남 쌍 다수</td>
                <td className="py-2">점수 상위 α의 경계가 임계값</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">마스크 밖 변화량</td>
                <td className="py-2 pr-3">편집 없는 왕복</td>
                <td className="py-2">D − D₀는 왕복 값과의 차이</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">스타일별 적용 범위</td>
                <td className="py-2 pr-3">스타일마다 동일인·남남 쌍</td>
                <td className="py-2">AUC가 0.5에 가까우면 범위 밖</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="measurement-gate" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">숫자를 쓰기 전에 답해야 할 네 가지</h2>
        <ShortExplainer spec={METER_GATE} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            점수를 표에 올리기 전에 네 가지를 묻는다. 자기 자신과의 쌍이 최대 근처인가, 임계값이 남남 쌍 분포의 분위수에서 나왔는가, 이 스타일에서 AUC를 쟀는가, 마스크 밖 값에서 왕복 바닥을 뺐는가.
          </p>
          <p className="leading-7">
            하나라도 답하지 못하면 그 숫자는 비교에 쓰지 않고 "계측 미검증"으로 따로 표시한다. 방법 사이의 차이가 대조군의 흔들림 안에 있다면 우열을 말하지 않고 "구분되지 않음"이라고 적는다.
          </p>
          <p className="leading-7">
            직접 재 봐야 하는 것도 남는다. 내 얼굴 심판의 남남 분포, 내 오토인코더의 왕복 바닥, 내 그림체에서의 AUC는 문헌에 없으니, 같은 입력과 같은 전처리를 고정하고 각자 한 번씩 재야 한다.
          </p>
        </div>
        <div className="not-prose my-8 rounded-lg border border-dashed border-border p-4 text-base leading-7">
          <p className="mb-2 font-semibold">확인하지 못한 것</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>ArcFace 초록에는 코사인 점수식과 권장 임계값이 없어서, 점수 계산 방식은 일반적인 관행으로 적었다.</li>
            <li>오토인코더 왕복 오차를 수치로 보고한 문헌은 열어 보지 못했다.</li>
            <li>사진으로 학습한 얼굴 인식이 그림체에서 얼마나 떨어지는지 보고한 논문은 페이지를 열지 못해 인용하지 않았다.</li>
          </ul>
        </div>
        <div className={PROSE}>
          <p className="leading-7">참고한 1차 자료는 다음과 같다.</p>
          <ul>
            {SOURCES.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noreferrer">{s.label}</a> — {s.note}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
