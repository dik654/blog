import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import PairCiViz from "./viz/PairCiViz";

const PROSE = "prose prose-neutral max-w-none dark:prose-invert";

const SOURCES: { label: string; href: string; note: string }[] = [
  { label: "Ho & Salimans, Classifier-Free Diffusion Guidance", href: "https://arxiv.org/abs/2207.12598", note: "가이던스가 모드 범위와 표본 충실도를 교환한다는 초록" },
  { label: "Brock et al., Large Scale GAN Training (BigGAN)", href: "https://arxiv.org/abs/1809.11096", note: "절단 기법이 충실도와 다양성을 교환한다는 초록" },
  { label: "Ye et al., IP-Adapter", href: "https://arxiv.org/abs/2308.06721", note: "분리된 교차 어텐션으로 이미지 프롬프트를 받는 어댑터" },
  { label: "Zhang et al., ControlNet", href: "https://arxiv.org/abs/2302.05543", note: "다른 글과 공유하는 조건 입력 자료" },
  { label: "Friedman & Dieng, The Vendi Score", href: "https://arxiv.org/abs/2210.02410", note: "유사도 행렬의 고유값으로 표본 집합의 다양성을 재는 지표" },
];

export default function DiversityGate() {
  return (
    <section id="diversity-gate" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">표본이 작으면 같은 질문에 계속 다른 답이 나오는 이유와 쌍 수 계산</h2>
      <div className={PROSE}>
        <p className="text-lg leading-8">
          다양성 비교가 뒤집히는 가장 흔한 이유는 표본이 작아서입니다. n명에서 만들 수 있는 쌍은 n(n−1)/2개라서, 여섯 명이면 15쌍이고 12명이면 66쌍이며 100명이면 4,950쌍입니다.
        </p>
        <p className="leading-7">
          충돌률(같은 사람으로 판정된 쌍의 비율)이 p일 때 쌍이 N개이면 단순 표준오차는 sqrt(p(1−p)/N)입니다. 아래에서 보듯 15쌍으로는 10퍼센트 수준을 15퍼센트 이상의 오차 속에서 보게 됩니다.
        </p>
      </div>
      <PairCiViz />

      <CalculationWalkthrough
        title="계산 장부 · 쌍 수가 충돌률 오차를 얼마나 줄이나"
        question="실제 충돌률이 0.10(가정)일 때 15쌍, 66쌍, 4,950쌍에서 95퍼센트 오차 폭은 각각 얼마인가요?"
        scope="설명용 가정입니다. 쌍은 같은 얼굴을 공유해 서로 독립이 아니므로 실제 오차는 이보다 큽니다. 정규 근사의 하한으로만 읽습니다."
        steps={[
          { label: "15쌍 (6명)", expression: "1.96 × sqrt(0.09 / 15)", result: "±0.152", reason: "0.10을 중심으로 −0.05에서 0.25까지 걸쳐 판단이 안 됩니다." },
          { label: "66쌍 (12명)", expression: "1.96 × sqrt(0.09 / 66)", result: "±0.072", reason: "여전히 0.03에서 0.17입니다." },
          { label: "4,950쌍 (100명)", expression: "1.96 × sqrt(0.09 / 4950)", result: "±0.008", reason: "비로소 두 설정의 1퍼센트포인트 차이를 말할 수 있습니다." },
        ]}
        conclusion="같은 10퍼센트(가정) 충돌률도 15쌍에서는 판단이 안 되고 4,950쌍에서야 1퍼센트포인트 차이가 보입니다. 비교 결과를 적을 때 쌍 수와 구간을 같이 적습니다."
      />
      <div className={PROSE}>
        <p className="leading-7">
          쌍이 서로 독립이 아니므로 표본을 늘린 뒤에는 묶음을 다시 뽑아(부트스트랩) 구간을 얻는 편이 낫습니다. 판정 임계값 근처의 쌍이 많으면 임계값을 조금 움직였을 때 결론이 같은지도 같이 봅니다.
        </p>
        <p className="leading-7">
          쌍 판정 대신 한 숫자가 필요하면 Vendi Score가 하나의 선택지입니다. 사용자가 정한 유사도 함수로 만든 행렬의 고유값 엔트로피의 지수이며, 기준 데이터 없이 집합의 유효 개수를 줍니다. 이 글에서는 정의를 열어 확인했을 뿐 얼굴에 맞는지 재 보지는 못했습니다.
        </p>
        <p className="leading-7">
          통과 기준은 실험 전에 정합니다. 필요한 인물 수, 허용 충돌률, 쌍 수, 구간 폭을 먼저 적고 그 숫자를 만족할 때만 다양성이 충분하다고 쓰면, 결과를 본 뒤 기준을 옮기는 일이 막힙니다.
        </p>
      </div>
      <div className="not-prose my-6 rounded-lg border p-4 text-base leading-7">
        <p className="font-semibold">확인한 자료</p>
        <ul className="my-2 space-y-1 pl-5">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">{s.label}</a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 font-semibold">확인하지 못한 것</p>
        <p>
          초록만 열어 확인했고 본문 실험은 읽지 않았습니다. 증류가 다양성을 줄인다는 주장과 얼굴 임베딩 판정 임계값의 표준값은 1차 자료를 확인하지 못해 쓰지 않았습니다. 섞기가 평균 얼굴로 모인다는 설명은 위 계산과 절단 기법 초록에서 이끈 추론이며, 모델마다 직접 재야 합니다. OpenGL 면 컬링 문서는 접속이 막혀 열지 못했습니다.
        </p>
      </div>
    </section>
  );
}
