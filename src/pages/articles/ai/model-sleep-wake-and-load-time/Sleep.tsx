import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MODEL_SLEEP_LEVELS_SHORT } from "./viz/sleep.shorts";
import { MODEL_WAKE_TAIL_SHORT } from "./viz/tail.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 4(sleep) → 5(wake-time). 숫자는 ../model-sleep-wake-and-load-time.tsx 머리 주석의 공유 숫자. */
export default function Sleep() {
  return (
    <>
      <section id="sleep" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 재우기는 서버를 끄지 않고 GPU 메모리만 비운다: 레벨 1과 레벨 2</h2>
        <ShortExplainer spec={MODEL_SLEEP_LEVELS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            모델을 아예 내리면 프로세스가 사라져 처음부터 띄워야 한다. vLLM의 재우기(sleep mode) 문서는 이를 서버를 멈추거나 컨테이너를 내리지 않고 모델이 쓰던 GPU 메모리의 대부분을 풀어 주는 기능이라고 설명하며, 최대 90% 넘게 풀 수 있다고 한다.
          </p>
          <p className="leading-7">
            레벨은 둘이다. 레벨 1은 가중치를 CPU 메모리로 내리고 KV 캐시는 버리는 방식으로, 같은 모델을 나중에 깨울 때 쓴다. CPU에 가중치가 들어갈 자리가 있어야 한다.
          </p>
          <p className="leading-7">
            레벨 2는 가중치와 KV 캐시를 모두 버리고, GPU에 할당된 나머지 일부 상태(위치 인코딩 텐서 같은 것)만 CPU에 백업한다. 가중치를 바꿔 끼울 때나 CPU 메모리가 빠듯할 때 쓰며, 깨운 뒤에는 가중치를 직접 다시 올려야 한다.
          </p>
          <p className="leading-7">
            깨울 때는 가중치와 KV 캐시를 따로 깨울 수 있다. 가중치를 먼저 올리고 KV 캐시 자리를 나중에 잡게 하면 갱신 중 메모리 부족을 피할 수 있다고 문서가 안내한다. 쓰려면 엔진 인자로 재우기를 허용해야 하고, 제어용 HTTP 경로는 개발용 환경 변수를 켠 서버에서만 열리며 공개해서는 안 된다.
          </p>
          <p className="leading-7">
            KV 캐시를 버린다는 점이 중요하다. 깨운 직후에는 앞서 만든 접두 사본이 GPU에 없으므로, 그 사본을 CPU나 디스크에 따로 보관했다면 <Link to="/cs/ai/kv-cache-tiering-offload-vs-recompute">KV 계층</Link> 글의 손익 기준으로 다시 올릴지 계산할지 정해야 한다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">방식</th>
                <th className="py-2 pr-3">재울 때 가중치</th>
                <th className="py-2 pr-3">깰 때 가져오는 곳</th>
                <th className="py-2">호스트 메모리 몫(16 GB 모델)</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">레벨 1</td>
                <td className="py-2 pr-3">CPU 메모리로 이동</td>
                <td className="py-2 pr-3">CPU 메모리(0.64초)</td>
                <td className="py-2">16 GB</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">레벨 2</td>
                <td className="py-2 pr-3">버림</td>
                <td className="py-2 pr-3">디스크(2.67초) 또는 원격(16초)</td>
                <td className="py-2">거의 없음(일부 상태만)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">프로세스 종료</td>
                <td className="py-2 pr-3">버림</td>
                <td className="py-2 pr-3">처음부터 띄움(런타임 준비 포함)</td>
                <td className="py-2">없음</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표의 시간은 2절의 가정 대역폭으로 어림한 값이지 문서가 내놓은 값이 아니다. 문서는 재개가 빠르다고만 하고 깨우는 시간을 숫자로 밝히지 않는다. 레벨 1의 호스트 메모리 몫으로 보면, CPU 224 GiB(약 240 GB)를 쓸 수 있을 때 모델 15개를 재워 둘 수 있다는 뜻이다.
          </p>
        </div>
      </section>

      <section id="wake-time" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 깨우는 시간은 평균이 아니라 꼬리에 얹힌다</h2>
        <ShortExplainer spec={MODEL_WAKE_TAIL_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            깨우는 시간은 재워 둔 모델에 요청을 보낸 사람에게만 얹힌다. 대부분의 요청은 깨어 있는 모델로 가서 평균은 작아 보이지만, 그 비율만큼의 요청은 깨우는 시간 전체를 첫 토큰 지연에 더해 받는다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 재워도 되는 모델인가"
          question="요청의 5%가 재워 둔 모델로 올 때, 깨우는 곳에 따라 첫 토큰 지연에 얼마가 얹히고 GPU는 얼마나 빌까?"
          scope="설명용 가정이다. 80 GB GPU(80×10⁹ byte), 모델 4개(16 GB씩), 이 중 2개를 재움, token당 KV 131,072 byte, 요청의 5%가 재워 둔 모델로 감. 깨우는 시간은 2절의 0.64·2.67·16초."
          steps={[
            {
              label: "재워서 비우는 GPU 메모리",
              expression: "2 × 16 GB",
              result: "32 GB",
              reason: "재운 모델의 가중치가 GPU에서 사라진 만큼 깨어 있는 모델이 쓸 자리가 생긴다.",
            },
            {
              label: "그 자리에 들어가는 KV",
              expression: "32×10⁹ ÷ 131,072",
              result: "약 244,000 token",
              reason: "token당 128 KiB이므로 32 GB는 약 24만 token의 KV다. 깨어 있는 모델의 동시 요청을 그만큼 늘릴 수 있다.",
            },
            {
              label: "평균 첫 토큰 지연 증가(CPU에서 깨움)",
              expression: "0.05 × 0.64",
              result: "32 ms",
              reason: "5%만 0.64초를 더 기다리니 평균은 작아 보인다.",
            },
            {
              label: "평균 증가(디스크에서 깨움)",
              expression: "0.05 × 2.67",
              result: "약 133 ms",
              reason: "깨우는 곳이 느려지면 평균도 같은 비율로 늘어난다.",
            },
            {
              label: "그 5%가 보는 지연",
              expression: "원래 TTFT + 0.64 · 2.67 · 16초",
              result: "0.64초 · 2.67초 · 16초",
              reason: "이것은 평균이 아니라 그 요청이 실제로 겪는 값이어서, 지연 목표가 1초라면 디스크와 원격은 첫 요청부터 어긋난다.",
            },
          ]}
          conclusion="재우면 KV 자리가 24만 token 늘고, CPU에서 깨우면 평균은 32 ms만 얹히지만 재워 둔 모델을 쓰는 5%는 0.64초를 더 기다린다."
          caveats={[
            "5%와 모델 4개는 가정이다. 요청이 연달아 올 때는 첫 요청만 깨우는 시간을 내고, 이어지는 요청은 이미 깬 모델로 간다.",
            "깨우는 중에 다른 모델의 계산이 같은 PCIe 선로와 GPU를 쓰면 그 모델의 지연도 늘 수 있다. 이 영향은 계산에 넣지 않았다.",
            "재우는 쪽의 복사(내리기)도 0.64초가 들고, 그동안 그 모델은 요청을 받지 못한다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그래서 재울 모델은 요청이 뜸한 정도만이 아니라 지연 목표로도 골라야 한다. 깨우는 시간이 목표 안에 들어오면 재우고, 들어오지 않으면 지연 목표가 느슨한 모델이나 배치 작업만 재우는 편이 안전하다. 지연 목표를 정하는 법은 <Link to="/cs/ai/serving-latency-metrics-and-slo">지연 지표와 SLO</Link> 글에 있다.
          </p>
        </div>
      </section>
    </>
  );
}
