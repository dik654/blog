import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  SUB4_HARDWARE_SHORT,
  SUB4_LIMITS_SHORT,
  SUB4_PREDICT_SHORT,
  SUB4_SMALL_SHORT,
  SUB4_SOURCES_SHORT,
} from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "arXiv 2502.02631 · ParetoQ (HTML)", href: "https://arxiv.org/html/2502.02631", note: "2~3비트 사이 학습 전이, 가중치 변화 10~20 대 약 40퍼센트, 포화 토큰, 90 대 10 예산 분할, 표 2~5의 정확도, 4.1·4.3절 문장, 부록 A.4 커널 속도. 2026-12-25에 HTML 원문을 열어 표 2~5의 수치(61.9, 63.2, 64.5, 65.4, 61.0, 59.2)와 문장 수치를 대조함" },
  { label: "Hugging Face · microsoft/bitnet-b1.58-2B-4T 모델 카드", href: "https://huggingface.co/microsoft/bitnet-b1.58-2B-4T", note: "4조 토큰 처음부터 삼진 학습, 활성 8비트, 비교표(0.4GB·29ms·0.028J·54.19), 일반 라이브러리 이득 없음 경고. 카드에 약 20억과 안전텐서 0.8B 표기가 함께 있음" },
  { label: "Red Hat Developer · NVFP4 양자화 글 (2026-02-04)", href: "https://developers.redhat.com/articles/2026/02/04/accelerating-large-language-models-nvfp4-quantization", note: "7B~14B 약 95~98퍼센트, 약 30B 97~99, 70B~235B 약 99퍼센트 회복, OpenLLM v1·v2·HumanEval 평균, Llama-3.1-8B는 손실이 더 큼" },
  { label: "arXiv 2504.04823 · Quantization Hurts Reasoning? (초록)", href: "https://arxiv.org/abs/2504.04823", note: "W8A8 또는 W4A16은 무손실에 가깝고 더 낮은 비트는 위험, 모델 크기·과제 난도가 요인, 양자화가 출력을 길게 만들지는 않음" },
  { label: "arXiv 2507.13575 · 한 기기 제조사의 2025년 기술 보고서 (초록)", href: "https://arxiv.org/abs/2507.13575", note: "30억 파라미터 온디바이스 모델에 2비트 양자화 인지 학습과 KV 공유를 쓴다고 밝힘. 초록 외 수치 미확인" },
];

/** 본문 대응: hardware(6절) → small-models(7절) → limits(8절) → sources(9절) → prediction-questions(10절). */
export default function Limits() {
  return (
    <>
      <section id="hardware" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 바이트가 줄어도 빨라지려면</h2>
        <ShortExplainer spec={SUB4_HARDWARE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            디코딩은 토큰마다 가중치를 한 번 읽는 일이라, 시간의 하한은 읽을 바이트를 메모리 대역폭으로 나눈 값이다. 그래서 비트 수가 줄면 속도 상한도 그만큼 올라간다고 말할 수 있고, 아래 계산이 그 크기를 보여 준다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 디코딩 시간의 하한"
          question="대역폭이 200GB/s일 때 27B 모델의 토큰당 시간 하한은 4.5비트와 2.125비트에서 각각 얼마일까?"
          scope="(가정) 대역폭 200GB/s에서 가중치만 읽는 이상적인 경우다. KV 캐시 읽기, 가중치를 풀어 쓰는 연산, 배치는 넣지 않았다."
          steps={[
            { label: "4.5비트", expression: "15.2 ÷ 200", result: "76ms", reason: "초당 약 13토큰이 상한이다." },
            { label: "2.125비트", expression: "7.17 ÷ 200", result: "약 36ms", reason: "초당 약 28토큰이 상한이다." },
            { label: "비", expression: "4.5 ÷ 2.125", result: "약 2.1배", reason: "비트가 2.1배 줄면 상한도 2.1배 오른다. 16비트 대비 2비트가 배율 때문에 8분의 1이 아니라 7.5분의 1인 것과 같은 사정이다." },
          ]}
          conclusion="배율까지 포함한 값당 비트 수가 속도 상한을 정한다. 이 상한은 가중치를 읽는 바이트가 병목일 때만 뜻이 있어서, 배치가 커져 연산이 병목이 되면 사라진다."
          caveats={["4.5비트 줄은 8GB 카드에 올라가지 않는 크기이므로, 같은 카드에서의 비교가 아니라 바이트 비를 계산한 것이다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            상한이 실제 속도로 바뀌려면 2비트 가중치를 바로 쓰는 커널이 있어야 한다. ParetoQ 저자는 한 GPU 커널이 가장 큰 행렬(16384 × 16384)에서 16비트보다 4.14배, 4비트 커널보다 1.24배 빠르다고 보고했지만, 1B·3B·8B 같은 작은 모델에서는 이득이 작아 4비트가 속도와 정확도의 균형이 더 낫다고 적었다. 삼진 모델 카드도 일반 라이브러리에서는 이득이 없고 전용 런타임이 필요하다고 경고한다.
          </p>
        </div>
      </section>

      <section id="small-models" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 작은 모델은 4비트에서도 이미 잃는다</h2>
        <ShortExplainer spec={SUB4_SMALL_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            4비트 아래의 손실을 따지기 전에, 4비트의 손실부터 모델 크기에 따라 어떻게 다른지 보자. 한 소프트웨어 공급자의 2026년 2월 글은 4비트 부동소수 형식의 BF16 대비 정확도 회복률을 7B~14B에서 약 95~98퍼센트, 약 30B에서 97~99퍼센트, 70B~235B에서 약 99퍼센트로 적었다(OpenLLM v1·v2와 코드 벤치마크 평균, 공급자의 자체 측정).
          </p>
          <p className="leading-7">
            회복률을 점수로 바꿔 보면, 16비트 점수가 70일 때 95퍼센트는 66.5로 3.5점을, 98퍼센트는 68.6으로 1.4점을, 99퍼센트는 69.3으로 0.7점을 잃은 셈이다. 작은 모델은 4비트에서 벌써 몇 점을 잃으니, 그 아래로 내려갈 여유는 더 없다고 보는 편이 맞다.
          </p>
          <p className="leading-7">
            추론 모델을 다룬 독립 연구도 방향이 비슷하다. 가중치와 활성값을 8비트로 두거나 가중치만 4비트로 둘 때는 거의 무손실이지만, 그 아래는 정확도 위험이 크며 모델이 작을수록, 과제가 어려울수록 손실이 크다고 한다(초록 수준). 양자화가 출력을 더 길게 만들지는 않았다는 점은 비용을 계산할 때 도움이 된다.
          </p>
          <p className="leading-7">
            그렇다고 2비트가 실제로 안 쓰이는 것은 아니다. 한 기기 제조사는 2025년 기술 보고서에서 30억 개 온디바이스 모델에 2비트 양자화 인지 학습을 쓴다고 밝혔는데, 초록 밖의 수치는 열어 보지 못했다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 회복률을 점수로"
          question="16비트 점수가 70일 때 회복률 95·98·99퍼센트는 각각 몇 점을 잃은 것일까?"
          scope="(가정) BF16 점수는 70이고, 회복률은 공급자 글의 크기별 값이다."
          steps={[
            { label: "95퍼센트", expression: "70 × 0.95 = 66.5, 70 − 66.5", result: "3.5점 손실", reason: "7B~14B의 하단이다." },
            { label: "98퍼센트", expression: "70 × 0.98 = 68.6, 70 − 68.6", result: "1.4점 손실", reason: "7B~14B의 상단이다." },
            { label: "99퍼센트", expression: "70 × 0.99 = 69.3, 70 − 69.3", result: "0.7점 손실", reason: "70B 이상에서 보고된 값이다." },
          ]}
          conclusion="같은 4비트라도 7B~14B는 1.4~3.5점을, 70B 이상은 0.7점을 잃는다. 모델이 작을수록 4비트 아래로 내려갈 여유가 적다고 읽을 수 있다."
          caveats={["회복률은 벤치마크 평균이라 과제마다 다르다. 공급자 글이어서 방법과 모델 선택이 중립적인지는 확인하지 못했다."]}
        />
      </section>

      <section id="limits" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 어디서 깨지고 어디까지 믿을 수 있나</h2>
        <ShortExplainer spec={SUB4_LIMITS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            "삼진이니 곱셈이 없어 무조건 빠르고 싸다"는 말에는 조건이 빠져 있다. 곱셈이 사라지는 이득은 그것을 쓰는 커널과 하드웨어가 있을 때만 나오며, 모델 카드 스스로 일반 라이브러리에서는 이득을 기대하지 말라고 적었다.
          </p>
          <p className="leading-7">
            "삼진 모델이 16비트 모델과 같다"는 말도 걸러 들어야 한다. 5절의 표에서는 점수가 약 1점 낮았고 ParetoQ의 3B에서는 삼진이 16비트보다 3.3점 낮았다. 삼진 6억 개가 이전 삼진 30억 개를 넘는다는 주장도 삼진 방법끼리의 비교일 뿐이다.
          </p>
          <p className="leading-7">
            측정의 범위도 좁다. ParetoQ의 표는 1억 2천 5백만~30억 개 모델의 상식 추론 평균이고, 긴 추론·코드·수학·긴 맥락에서의 2비트 손실은 여기서 확인하지 못했다. 그 영역은 위의 추론 모델 연구가 낮은 비트의 위험을 지적한 곳이다. 변환과 적재 명령은 이 글에서 다루지 않으며 KV 캐시 양자화는 <Link to="/cs/ai/kv-cache-quantization">KV 캐시 양자화 글</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={SUB4_SOURCES_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 열었다. 27B 모델, 8GB 카드, 블록 128과 배율 16비트, 대역폭 200GB/s, 네 값 행, 점수 70은 계산을 따라가기 위한 가정이며 실제 측정이 아니다.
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
        <ProgressiveDetail
          title="확인하지 못한 것"
          preview="ParetoQ의 큰 모델 결과, 2비트·삼진 모델의 2026년 후속 공개 가중치, 제조사 보고서의 2비트 수치, 추론 모델 연구의 구체 수치는 확인하지 못했다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              ParetoQ는 처음에 요약 도구로 읽었다가 HTML 원문을 열어 표 2~5의 수치와 가중치 변화, 포화 토큰, 커널 속도 문장을 다시 대조했다(표 2의 삼진 행에는 파라미터 열이 있어 3B 모델과 맞았고, 표 3~5는 모델 이름 열로 확인했다). 큰 모델(70억 개 이상)의 결과와 비교 대상이 된 선행 삼진 방법의 세부는 읽지 못했으며, 2비트 커널은 H100 한 장에서 문맥 길이 2048로 잰 값이라는 조건만 확인했다.
            </p>
            <p className="leading-7">
              추론 모델 양자화 연구와 기기 제조사 보고서는 초록만 열어 정확도 하락의 크기와 2비트 설정을 보지 못했다. 2026년에 나온 삼진·2비트 모델의 후속 공개 가중치와 가속기 다음 세대의 4비트·2비트 지원도 찾지 못한 상태다. 모델 카드의 &quot;약 20억&quot;과 안전텐서 0.8B가 어긋나는 이유도 카드에 설명이 없어 확인하지 못했다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과는 어떻게 될까</h2>
        <ShortExplainer spec={SUB4_PREDICT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            70B 모델을 2비트에 블록 128마다 16비트 배율로 담으면 몇 GB일까? (답: 70 × 10⁹ × 2.125 ÷ 8 ≈ 18.6GB, 2절)
          </p>
          <p className="leading-7">
            네 값 (0.02, 0.11, −0.30, 0.07)을 삼진으로 옮기면 배율과 복원은 어떻게 될까? (답: 배율 0.125, 정수 (0, 1, −1, 1), 복원 (0, 0.125, −0.125, 0.125), 3절)
          </p>
          <p className="leading-7">
            삼진 가중치 (1, −1, 0, 1)과 입력 (2, 4, 6, 8)의 정수 합과, 여기에 배율 0.5를 곱한 출력은 얼마일까? (답: 2 − 4 + 8 = 6, 출력 3, 5절)
          </p>
          <p className="leading-7">
            ParetoQ의 3B에서 4비트와 2비트의 점수 차와 바이트 비는 얼마일까? (답: 65.4 − 63.2 = 2.2점 낮고 바이트는 1.5GB 대 0.75GB로 절반, 4절)
          </p>
          <p className="leading-7">
            대역폭 400GB/s에서 7.17GB 가중치의 디코딩 시간 하한은 얼마일까? (답: 7.17 ÷ 400 ≈ 18ms, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
