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
    note: "초록을 열어 확인: 얼굴 인식 모델을 각도 마진 손실로 학습해 클래스 사이 분리를 키운다.",
  },
  {
    label: "Rombach et al., High-Resolution Image Synthesis with Latent Diffusion Models",
    href: "https://arxiv.org/abs/2112.10752",
    note: "초록을 열어 확인: 확산을 픽셀 공간이 아니라 사전학습된 오토인코더의 잠재 공간에서 돌린다.",
  },
];

/** 본문 대응: identity-metric → threshold-choice → style-coverage → roundtrip-floor → instrument-controls → measurement-gate. 모든 수는 설명용 가정. */
export default function Sections() {
  return (
    <>
      <section id="identity-metric" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">얼굴 심판은 두 단계이고 앞 단계가 조용히 실패합니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            얼굴 유사도는 보통 얼굴 검출로 영역을 잘라 낸 뒤, 그 영역을 임베딩 모델에 넣어 얻은 벡터 두 개의 코사인으로 계산합니다. 임베딩 모델은 ArcFace처럼 각도 마진 손실로 같은 사람은 모으고 다른 사람은 벌리도록 학습됩니다.
          </p>
          <p className="leading-7">
            문제는 앞 단계입니다. 검출이 얼굴을 못 찾으면 값이 비거나, 엉뚱한 영역이 잘려 낮은 점수가 나옵니다. 낮은 점수는 편집이 정체성을 깨뜨렸다는 뜻이 아니라 계측이 실패했다는 뜻일 수 있습니다.
          </p>
          <p className="leading-7">
            그래서 같은 사진을 두 번 넣는 대조군을 먼저 돌립니다. 이 쌍은 최대값 근처가 나와야 하고, 그렇지 않은 입력은 검출 실패로 분리해 따로 세어야 합니다. 실패를 점수 0으로 합치면 평균이 조용히 내려갑니다.
          </p>
        </div>

        <h3 id="threshold-choice" className="mt-10 mb-3 scroll-mt-24 text-xl font-semibold">
          임계값은 남남 쌍의 분포에서 나옵니다
        </h3>
        <div className={PROSE}>
          <p className="leading-7">
            같은 사람이라고 판정할 기준값을 문헌에서 빌려 오면 모델과 데이터가 다를 때 어긋납니다. 기준은 내 입력 분포에서 서로 다른 사람 쌍을 많이 만들어 점수를 재고, 허용할 오탐률 α에서 거꾸로 정합니다.
          </p>
          <p className="leading-7">
            예를 들어 남남 쌍 1,000개(가정)의 점수를 내림차순으로 놓고 α = 1%를 허용하면 임계값은 위에서 1,000 × 0.01 = 10번째 점수입니다. 이보다 높으면 우연으로는 1%만 나오는 점수라고 말할 수 있습니다.
          </p>
          <p className="leading-7">
            표본 수에는 하한이 있습니다. 쌍이 45개(가정)뿐이면 1%는 0.45개라서 분위수가 정해지지 않고, 가장 높은 점수 하나가 곧 임계값이 되어 쌍 하나에 결과가 흔들립니다. 적어도 1/α의 몇 배는 있어야 합니다.
          </p>
          <p className="leading-7">
            α 자체는 정답이 없고 비용의 문제입니다. 다른 사람을 같은 사람으로 통과시키는 비용과 같은 사람을 거절하는 비용의 비로 정하며, 그 계산은 <Link to="/cs/ai/cost-sensitive-thresholding#expected-cost">비용 민감 임계</Link>가 맡습니다.
          </p>
        </div>
        <ThresholdRankViz />
      </section>

      <section id="style-coverage" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">사진으로 학습된 심판은 그림에서 먼저 적용 범위를 재야 합니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            얼굴 임베딩 모델은 대개 사진으로 학습됩니다. 그림체가 다른 이미지에서도 같은 사람을 모으는지는 보장되지 않으므로, 값을 쓰기 전에 스타일마다 적용 범위를 따로 확인해야 합니다.
          </p>
          <p className="leading-7">
            확인 방법은 스타일별로 같은 인물의 쌍과 다른 인물의 쌍을 만들어 두 점수 분포가 얼마나 겹치는지 보는 것입니다. 분포가 둘로 갈라지면 그 스타일에서 심판이 작동하고, 겹치면 범위 밖입니다.
          </p>
          <p className="leading-7">
            겹침은 하나의 숫자로 줄일 수 있습니다. 같은 인물 쌍에서 뽑은 점수가 다른 인물 쌍에서 뽑은 점수보다 클 확률이 AUC이며, 0.5면 구분 못 하는 것이고 1에 가까울수록 분리됩니다. 스타일마다 AUC를 따로 적습니다.
          </p>
          <p className="leading-7">
            스타일마다 임계값이 달라지는 것도 같은 이유입니다. 한 스타일에서 정한 값을 다른 스타일에 그대로 쓰면 오탐률이 바뀌므로, 임계값은 스타일 안의 남남 쌍 분포에서 따로 구합니다.
          </p>
        </div>
        <AucOverlapViz />
      </section>

      <section id="roundtrip-floor" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">마스크 밖 변화량에는 모델이 아니라 오토인코더가 만든 바닥이 있습니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            마스크 밖이 얼마나 지켜졌는지는 보통 그 영역의 평균 절대 픽셀 차로 잽니다. 0~255 범위에서 D = mean(|출력 − 입력|)이며, 편집이 마스크 안만 건드렸다면 0이어야 한다고 기대하기 쉽습니다.
          </p>
          <p className="leading-7">
            잠재 확산 모델은 이미지를 사전학습된 오토인코더의 잠재 공간으로 보낸 뒤 풀어 냅니다(Rombach et al.). 이 압축·복원은 편집을 하지 않아도 픽셀을 조금 바꾸므로 D는 0 아래로 내려갈 수 없습니다.
          </p>
          <p className="leading-7">
            바닥은 직접 잽니다. 같은 입력을 편집 없이 인코딩·디코딩만 해서 같은 마스크 밖에서 D를 구하면 그것이 바닥 D₀입니다. 편집의 순수 효과는 D − D₀로 읽습니다.
          </p>
          <p className="leading-7">
            값을 가정해 읽어 봅시다. 모델 X의 D가 3.0이고 D₀가 2.9이면 순수 효과는 0.1이라 마스크를 거의 지킨 것이고, 모델 Y의 D가 1.0이고 D₀가 0.5이면 순수 효과가 0.5라 X보다 오히려 더 건드렸습니다. 원값 3.0과 1.0만 보면 순서가 거꾸로 읽힙니다.
          </p>
          <p className="leading-7">
            바닥은 오토인코더마다, 해상도와 내용마다 다릅니다. 모델을 바꾸면 바닥도 다시 재야 하고, 비교하는 모든 모델에 같은 입력·같은 마스크로 한 번씩 바닥을 재서 표에 나란히 둡니다.
          </p>
        </div>
        <FloorBarsViz />
      </section>

      <section id="instrument-controls" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">계측기마다 답을 아는 입력을 하나씩 같이 돌립니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            위 세 절은 하나의 규칙으로 모입니다. 계측기를 쓸 때마다 정답을 아는 입력을 한 건 같이 돌리고, 그 결과를 본 실험 값 옆에 적습니다. 대조군이 없는 숫자는 해석하지 않습니다.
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
                <td className="py-2">α 분위수가 임계값</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">마스크 밖 변화량</td>
                <td className="py-2 pr-3">편집 없는 왕복</td>
                <td className="py-2">D − D₀가 순수 효과</td>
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
        <h2 className="mb-6 text-2xl font-bold">숫자를 쓰기 전에 네 가지에 답할 수 있어야 합니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            점수를 표에 올리기 전에 네 질문을 확인합니다. 자기 자신 쌍이 최대 근처인가, 임계값이 남남 쌍 분포의 분위수에서 나왔는가, 이 스타일에서 AUC를 쟀는가, 마스크 밖 값에서 왕복 바닥을 뺐는가입니다.
          </p>
          <p className="leading-7">
            하나라도 답하지 못하면 그 숫자는 비교에 쓰지 않고 "계측 미검증"으로 따로 표시합니다. 방법 사이 차이가 대조군의 흔들림 안에 들어 있다면 우열 대신 "구분되지 않음"이라고 적습니다.
          </p>
          <p className="leading-7">
            직접 재 보아야 하는 것도 남습니다. 내 얼굴 심판의 남남 분포, 내 오토인코더의 왕복 바닥, 내 그림체에서의 AUC는 문헌에 없으므로 같은 입력과 같은 전처리를 고정한 채 각자 한 번씩 재야 합니다.
          </p>
        </div>
        <div className="not-prose my-8 rounded-lg border border-dashed border-border p-4 text-base leading-7">
          <p className="mb-2 font-semibold">확인하지 못한 것</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>ArcFace 초록은 코사인 점수식과 권장 임계값을 담고 있지 않아, 점수 계산 방식은 일반 관행으로 적었습니다.</li>
            <li>오토인코더 왕복 오차를 수치로 보고한 문헌은 열어 보지 못했습니다.</li>
            <li>사진으로 학습한 얼굴 인식이 그림체에서 떨어지는 정도를 보고한 논문은 페이지를 열지 못해 인용하지 않았습니다.</li>
          </ul>
        </div>
        <div className={PROSE}>
          <p className="leading-7">참고한 1차 자료입니다.</p>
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
