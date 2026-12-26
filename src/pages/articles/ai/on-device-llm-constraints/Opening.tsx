import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import StackTable from "@/components/articles/stack-table";
import { ONDEVICE_BANDWIDTH_SHORT } from "./viz/bandwidth.shorts";
import { OD_CARDS, OD_OVERVIEW } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview(1절) → bandwidth(2절) → cards(3절). 숫자는 ../on-device-llm-constraints.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 15억 파라미터 모델이 폰에서 초당 몇 토큰을 낼까</h2>
        <ShortExplainer spec={OD_OVERVIEW} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            4비트로 줄인 15억 파라미터 모델을 휴대폰에 올리고 질문을 던졌다고 해 보자. 프롬프트를 읽는 동안 잠깐 멈췄다가 글자가 일정한 속도로 흘러나오는데, 그 속도를 거의 정하는 것은 칩의 연산 성능보다 메모리에서 가중치를 읽어 오는 속도다.
          </p>
          <p className="leading-7">
            서버라면 한 번 읽은 가중치로 요청 수십 개를 함께 계산해 읽는 비용을 나눌 수 있다. 폰은 사용자가 한 명이라 배치가 1이고 전력과 열에도 갇혀 있는 데다, CPU·GPU·NPU가 나눠 쓰는 메모리 폭이 서버의 HBM보다 훨씬 좁다.
          </p>
          <p className="leading-7">
            그래서 속도의 상한부터 손으로 계산하고, 같은 칩에서 NPU가 기대만큼 빠르지 않은 이유와 오래 돌릴수록 느려지는 이유를 공개된 측정으로 따라가 본다. 서버 쪽의 같은 계산은 <Link to="/cs/ai/prefill-decode-phase-dynamics">prefill·decode 글</Link>과 <Link to="/cs/ai/moe-decode-kernel-roofline">대형 MoE decode 글</Link>에 있으니, 여기서는 배치 1인 기기만 본다.
          </p>
        </div>
        <ContentBoundary article="on-device-llm-constraints" />
      </section>

      <section id="bandwidth" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 토큰 하나는 가중치 한 바퀴를 읽는 값</h2>
        <ShortExplainer spec={ONDEVICE_BANDWIDTH_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림에서 눈여겨볼 곳은 둘이다. 비트를 줄이면 읽을 양이 줄어 상한이 곧바로 올라가고, NPU로 길을 바꿔도 읽기 폭이 더 좁게 측정되면 상한은 오히려 내려갈 수 있다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            decode 한 걸음에 들어오는 새 토큰은 하나뿐이라 파라미터 하나당 곱셈은 한두 번에 그치지만, 그 파라미터는 전부 메모리에서 꺼내 와야 한다. 연산 장치가 곱셈을 끝내고 다음 가중치를 기다리는 시간이 길어지니 속도를 정하는 것은 읽는 폭이다.
          </p>
          <p className="leading-7">
            식으로 쓰면 읽기 대역폭을 토큰당 읽는 바이트로 나눈 값이 초당 토큰의 상한이다. 토큰당 읽는 바이트는 가중치 크기에 KV 캐시 읽기를 더한 것인데, 맥락이 짧으면 가중치가 거의 전부라서 먼저 가중치만 센다.
          </p>
          <p className="leading-7">
            숫자의 출처는 두 곳이다. 가중치 쪽은 15억 파라미터에 배율까지 넣은 4.5비트를 가정했고, 대역폭 쪽은 안드로이드 폰 네 종을 잰 한 논문의 보고값, 곧 CPU와 GPU의 DDR 읽기 약 57~60GB/s와 NPU의 DDR 읽기 약 39.7GB/s를 쓴다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 대역폭으로 본 decode 속도 상한"
          question="4비트 15억 파라미터 모델은 읽기 폭 60GB/s에서 초당 몇 토큰까지 낼 수 있을까?"
          scope="(가정) 파라미터 1.5×10⁹개, 가중치당 4.5비트(4비트 + 블록 배율), 맥락이 짧아 KV 읽기는 무시, 읽기 폭은 CPU·GPU가 한 논문에서 잰 57~60GB/s의 위쪽 값이다."
          steps={[
            { label: "가중치 바이트", expression: "1,500,000,000 × 4.5 ÷ 8", result: "843,750,000바이트 ≈ 0.84GB", reason: "토큰 하나를 만들려면 이 양을 한 번 읽어야 한다." },
            { label: "상한(CPU·GPU 쪽)", expression: "60 ÷ 0.84", result: "약 71토큰/초", reason: "초당 읽을 수 있는 바퀴 수가 곧 초당 토큰 수다." },
            { label: "상한(NPU 쪽)", expression: "39.7 ÷ 0.84", result: "약 47토큰/초", reason: "같은 논문에서 NPU의 DDR 읽기는 여러 작업자를 써도 39.7GB/s였다." },
            { label: "8비트로 두면", expression: "1,500,000,000 × 8.5 ÷ 8 = 1.59GB, 60 ÷ 1.59", result: "약 38토큰/초", reason: "읽을 양이 1.9배가 되어 상한이 그만큼 내려간다." },
            { label: "실측과 견주기", expression: "23.0 ÷ 47", result: "약 49%", reason: "같은 논문에서 Qwen2.5-1.5B(4비트 가중치)의 NPU decode는 한 엔진에서 23.0, 다른 엔진에서 22.8토큰/초였다." },
          ]}
          conclusion="실측은 NPU 쪽 상한의 절반쯤이고, 읽는 양을 줄이는 방법(비트 수, 활성 가중치)이 속도에 곧바로 이어진다."
          caveats={["상한은 KV 읽기, 활성값 이동, 정규화 같은 작은 연산을 뺀 값이다. 남은 절반이 어디에 쓰였는지는 논문이 가르지 않았다.", "읽기 폭은 한 논문의 마이크로벤치마크 값이고 기기마다 다르다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 식이 알려 주는 것은 방향이다. 같은 폭에서 비트를 절반으로 줄이면 상한이 거의 두 배가 되고, 활성 파라미터가 적은 모델은 토큰마다 읽는 양이 줄어든다. 앞의 것은 <Link to="/cs/ai/quantization-formats-and-granularity">양자화 형식</Link> 글이, 뒤의 것은 <Link to="/cs/ai/total-vs-active-parameters">총량 대 활성량</Link> 글이 이어서 다룬다.
          </p>
          <p className="leading-7">
            맥락이 길어지면 KV 캐시가 읽을 양에 얹히는데, 소형 모델은 가중치가 작아서 그 비율이 빨리 커진다. 토큰당 KV 바이트와 이를 줄이는 설계는 <Link to="/cs/ai/small-language-model-design">소형 모델 설계 글</Link>에서 계산했다.
          </p>
        </div>
      </section>

      <section id="cards" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 모델 카드의 속도 두 줄에서 읽히는 것</h2>
        <ShortExplainer spec={OD_CARDS} />
        <div className={PROSE}>
          <p className="leading-7">
            공급자 카드의 속도는 조건이 제각각이라 서로 견주기 어렵다. 다만 한 표 안에서 기기·엔진·양자화가 같은 줄끼리는 비교할 수 있다. 한 소형 모델 카드(2026-12-25 확인)에는 같은 휴대폰의 CPU에서 llama.cpp, Q4_0으로 잰 두 줄이 있고, 조건은 프롬프트 약 1,000토큰에 생성 100토큰이다.
          </p>
        </div>
        <StackTable
          columns={["모델(카드의 값)", "prefill 토큰/초", "decode 토큰/초", "메모리", "decode × 메모리"]}
          rows={[
            ["LFM2.5 1.2B", "335", "70", "719MB", "70 × 0.719 ≈ 50GB/s"],
            ["Qwen3 1.7B", "181", "40", "1,306MB", "40 × 1.306 ≈ 52GB/s"],
          ]}
          caption="공급자가 같은 기기(카드의 표기는 Snapdragon Gen4, Galaxy S25 Ultra)에서 잰 값이다. 마지막 열은 직접 계산한 것인데, 카드의 메모리에는 KV와 실행 환경이 섞여 있어 읽은 양의 상한일 뿐이다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            두 모델의 상주 메모리 비는 1,306 ÷ 719 ≈ 1.82이고 decode 속도 비는 70 ÷ 40 = 1.75다. 큰 쪽은 읽을 양이 1.8배라 그만큼 느리다는 정황이니 대역폭 한계와 어긋나지 않고, 곱한 값이 둘 다 약 50GB/s라 앞 절의 57~60GB/s 아래에 놓인다.
          </p>
          <p className="leading-7">
            다만 기기가 다른 측정을 겹쳐 본 것이라 증명은 아니다. 같은 카드의 NPU 줄(82토큰/초 등)은 기기도 엔진도 달라 이 두 줄과 나란히 놓지 않았고, 카드에는 양자화를 밝히지 않은 줄도 있다.
          </p>
          <p className="leading-7">
            prefill은 계산이 많아 다르게 움직인다. 1,000토큰을 읽는 데 첫 줄은 1,000 ÷ 335 ≈ 3.0초, 둘째 줄은 1,000 ÷ 181 ≈ 5.5초가 걸리고, 생성 100토큰은 각각 1.4초와 2.5초다. 답변이 짧으면 프롬프트를 읽는 시간이 체감을 더 좌우할 수 있다.
          </p>
        </div>
      </section>
    </>
  );
}
