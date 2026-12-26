import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MODEL_WAKE_SHORT } from "./viz/wake.shorts";
import { MODEL_LOAD_OVERLAP_SHORT } from "./viz/overlap.shorts";
import { MODEL_READ_FORMAT_SHORT } from "./viz/format.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(path) → 0(format). 숫자는 ../model-sleep-wake-and-load-time.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 모델은 여럿인데 GPU가 모자라면 덜 쓰는 모델부터 내린다</h2>
        <ShortExplainer spec={MODEL_WAKE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            80 GB GPU 한 장에 8B 모델 여섯 개를 서빙한다고 해 보자(설명용 가정). 가중치만 16 GB씩이라 여섯 개면 96 GB이고, KV 캐시 자리까지 치면 한 장에 다 올릴 수 없다.
          </p>
          <p className="leading-7">
            그래서 요청이 뜸한 모델은 GPU에서 내렸다가, 그 모델의 요청이 오면 다시 올린다. 이때 사용자가 겪는 것은 올리는 시간만큼 늘어난 첫 토큰 지연이다.
          </p>
          <p className="leading-7">
            그 시간이 어디서 나오는지, 내리는 방식(재우기)이 시간을 어떻게 줄이는지, 서버가 여럿이면 어디에 올릴지를 숫자로 따라가 본다. 프로세스를 처음 띄울 때 드는 준비 시간 전체는 <Link to="/cs/ai/inference-runtime-anatomy#warmup">런타임 구조</Link> 글에서 다뤘으므로, 여기서는 가중치를 올리는 부분만 본다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            절 머리 그림이 보여 주는 것은 같은 가중치 16 GB라도 어디서 올라오느냐에 따라 0.64초, 2.7초, 16초로 달라진다는 점이다. 이 차이가 내린 모델을 어디에 둘지, 얼마나 자주 내릴지의 기준이 된다.
          </p>
          <p className="leading-7">
            또 하나는 재우기가 서버 프로세스를 멈추지 않는다는 점이다. 올릴 때 처음부터 띄울 때의 다른 준비를 되풀이하지 않아도 되는 것도 그 덕분이다.
          </p>
        </div>
        <ContentBoundary article="model-sleep-wake-and-load-time" />
      </section>

      <section id="path" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 올리는 길은 원격 저장소, 디스크, CPU 메모리, GPU 네 구간이고 가장 느린 구간이 시간을 정한다</h2>
        <ShortExplainer spec={MODEL_LOAD_OVERLAP_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            가중치 파일은 원격 저장소에서 서버의 로컬 디스크로, 호스트 메모리로, 마지막에 GPU 메모리로 옮겨진다. 구간마다 대역폭이 다르고, 앞 구간이 끝나야 다음 구간을 시작하는지 겹쳐서 하는지에 따라 합이 달라진다.
          </p>
          <p className="leading-7">
            구간을 겹쳐 돌리면 전체 시간은 가장 느린 구간의 시간으로 모인다. ServerlessLLM의 스케줄러도 로딩 시간을 대기 시간에 모델 크기 ÷ 가장 느린 계층의 대역폭을 더해 어림한다(저자의 설명).
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 16 GB를 어디서 올리느냐"
          question="8B 모델의 FP16 가중치 16 GB를 원격 저장소, 로컬 디스크, CPU 메모리에서 GPU로 올리면 각각 얼마나 걸릴까?"
          scope="설명용 가정이다. 파라미터 8×10⁹개 × 2 byte, 원격 망 실효 1 GB/s, NVMe 6 GB/s, 고정 메모리에서 GPU로 25 GB/s. 파일 형식과 호출 준비 시간은 넣지 않았다."
          steps={[
            {
              label: "가중치 크기",
              expression: "8×10⁹ × 2 byte",
              result: "16 GB",
              reason: "FP16은 값 하나에 2 byte라서 byte 수가 파라미터 수의 두 배다.",
            },
            {
              label: "CPU 메모리에서 GPU",
              expression: "16 ÷ 25",
              result: "0.64초",
              reason: "이미 호스트 메모리에 있으면 마지막 구간만 남는다.",
            },
            {
              label: "로컬 디스크에서 GPU(겹쳐서)",
              expression: "16 ÷ 6",
              result: "약 2.67초",
              reason: "디스크 읽기(2.67초)와 GPU 복사(0.64초)를 겹치면 느린 디스크가 전체를 정한다.",
            },
            {
              label: "로컬 디스크에서 GPU(순서대로)",
              expression: "16 ÷ 6 + 16 ÷ 25",
              result: "약 3.31초",
              reason: "다 읽은 뒤 올리면 두 시간이 더해지고, 겹침으로 얻는 이득은 0.64초다.",
            },
            {
              label: "원격에서 GPU(겹쳐서)",
              expression: "16 ÷ 1",
              result: "16초",
              reason: "순서대로 하면 16 + 2.67 + 0.64 = 19.3초이고, 겹치면 가장 느린 망이 전체를 정한다.",
            },
          ]}
          conclusion="같은 16 GB가 CPU 메모리에서는 0.64초, 디스크에서는 2.67초, 원격에서는 16초가 걸리고, 어디서 시작하든 가장 느린 구간이 전체를 정한다."
          caveats={[
            "모든 대역폭은 가정이다. 실제 값은 장비와 동시에 읽는 모델 수에 따라 크게 달라진다.",
            "겹침이 이상적으로 된다고 가정했다. 구현이 겹치지 못하면 합계에 가까워진다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            여기서 실무 결론이 둘 나온다. 모델 파일을 요청이 올 서버의 로컬 디스크에 미리 두면 16초가 2.7초로 줄고, 자주 쓰는 모델을 호스트 메모리에 두면 0.64초까지 내려간다. 어느 서버가 무엇을 들고 있어야 하는지는 7절의 배치 질문이다.
          </p>
        </div>
      </section>

      <section id="format" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 읽는 방식이 나쁘면 선로 속도를 못 쓴다: 순차로 읽는 파일 형식과 고정 메모리</h2>
        <ShortExplainer spec={MODEL_READ_FORMAT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            대역폭이 6 GB/s인 디스크라도 로더가 작은 조각을 흩어 읽거나 한 번 더 복사하면 그 속도가 나오지 않는다. ServerlessLLM 저자들은 로딩 전용으로 설계한 체크포인트 형식과 다계층 로더로 이 간격을 줄였다고 설명한다.
          </p>
          <p className="leading-7">
            이 형식은 GPU마다 쓸 텐서를 한 덩어리 파티션으로 모아 파라미터 파일에는 이진 데이터만 두고, 텐서 이름을 GPU 번호·시작 위치·크기에 매핑하는 색인을 따로 둔다. 읽는 쪽은 큰 덩어리를 순차로 읽고 주소를 색인으로 계산하므로 역직렬화가 필요 없다.
          </p>
          <p className="leading-7">
            로더 쪽 기법은 넷이다. 파일 캐시를 거치지 않는 직접 입출력, 호스트와 GPU 사이를 곧바로 복사할 수 있는 고정 메모리, 고정 크기 조각과 계층마다 여러 스레드, 읽기와 복사를 이어 붙이는 파이프라인.
          </p>
          <p className="leading-7">
            NVMe RAID0(12 GB/s) 조건에서 FP16 모델 로딩이 PyTorch보다 6~8.2배, Safetensors보다 3.6~4.7배 빨랐다는 것이 저자들의 보고다. 기법별로는 큰 덩어리 읽기·직접 입출력·여러 스레드·고정 메모리·파이프라인이 각각 1.2배·2.1배·2.3배·1.4배·1.5배 기여했다고 한다(저자 평가이고 그들의 장비 값이다).
          </p>
          <p className="leading-7">
            이 수치가 내 장비에서도 같게 나온다는 보장은 없다. 가져갈 것은 순서다. 먼저 디스크 대역폭의 몇 퍼센트가 실제로 나오는지 재 보고, 그 비율이 낮으면 선로를 바꾸기에 앞서 읽는 방식부터 고친다.
          </p>
        </div>
      </section>
    </>
  );
}
