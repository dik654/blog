import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { KV_TIERING_SHORT } from "./viz/tiering.shorts";
import { KV_TIER_LADDER_SHORT } from "./viz/tiers.shorts";
import { KV_HIT_RATE_SHORT } from "./viz/hitrate.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(tiers) → 0(hit-rate). 숫자는 ../kv-cache-tiering-offload-vs-recompute.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. GPU 자리가 차서 밀려난 KV를 버리면 같은 앞부분을 또 계산한다</h2>
        <ShortExplainer spec={KV_TIERING_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            같은 문서를 붙여 넣고 질문만 바꾸는 요청이 하루에 수천 번 들어오는 서비스를 생각해 보자(설명용 가정). 문서는 8,192 token이고 모델은 8B 급이다. 이 앞부분의 KV가 GPU에 남아 있으면 prefill을 건너뛸 수 있지만, GPU 자리는 한정되어 있다.
          </p>
          <p className="leading-7">
            자리가 차면 엔진은 오래 안 쓴 앞부분부터 비운다. 그냥 버리면 같은 문서가 다시 올 때 328 ms를 들여 처음부터 계산해야 하는데, 문서 종류가 많을수록 이런 일이 자주 일어난다.
          </p>
          <p className="leading-7">
            비우는 대신 어디에 내려 둘지, 내려 둔 것을 가져올지 다시 계산할지는 무엇으로 정하는지가 이 글의 주제다. 요청 하나를 중간에 멈추는 선점은 <Link to="/cs/ai/serving-memory-admission-and-preemption#preemption-modes">메모리 수용과 선점</Link> 글에서, 접두 일치는 <Link to="/cs/ai/prefix-caching-radix-attention">프리픽스 캐시</Link> 글에서 먼저 다뤘으므로 여기서는 되풀이하지 않는다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            절 머리의 그림에서 볼 점은 둘이다. 내려 둔 사본은 GPU 자리를 비우면서도 재사용할 수 있게 남아 있고, 가져오는 쪽과 다시 계산하는 쪽 중 어느 쪽이 빠른지는 사본이 어디에 있느냐에 따라 뒤집힌다.
          </p>
          <p className="leading-7">
            뒤집히는 기준은 감이 아니라 두 시간을 비교해서 정한다. 그 식은 4절에서 세우고, 먼저 내려 둘 곳이 어떤 계층으로 나뉘는지부터 보자.
          </p>
        </div>
        <ContentBoundary article="kv-cache-tiering-offload-vs-recompute" />
      </section>

      <section id="tiers" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 내려 둘 곳은 GPU, CPU 메모리, 로컬 디스크, 다른 서버로 나뉜다</h2>
        <ShortExplainer spec={KV_TIER_LADDER_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            계층은 가까울수록 빠르고 좁으며, 멀수록 느리고 넓다. GPU 메모리는 계산이 바로 읽는 곳이라 가장 빠르지만, 모델 가중치를 빼고 남은 자리만 KV에 쓸 수 있다.
          </p>
          <p className="leading-7">
            CPU 메모리는 PCIe 선로를 거쳐야 해도 수백 GiB를 둘 수 있고, 로컬 NVMe 디스크는 그보다 더 넓고 더 느리다. 다른 서버의 메모리나 저장소는 가장 넓게 공유할 수 있지만 망을 건너야 한다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">계층</th>
                <th className="py-2 pr-3">용량(가정)</th>
                <th className="py-2 pr-3">GPU까지 실효 대역폭(가정)</th>
                <th className="py-2">1 GiB를 옮기는 시간</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">GPU 메모리</td>
                <td className="py-2 pr-3">KV 몫 40 GiB</td>
                <td className="py-2 pr-3">이미 GPU 안</td>
                <td className="py-2">0</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">CPU 메모리</td>
                <td className="py-2 pr-3">256 GiB</td>
                <td className="py-2 pr-3">25 GB/s</td>
                <td className="py-2">약 43 ms</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">로컬 NVMe 디스크</td>
                <td className="py-2 pr-3">2 TiB</td>
                <td className="py-2 pr-3">6 GB/s</td>
                <td className="py-2">약 179 ms</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">다른 서버(100 Gbps 망)</td>
                <td className="py-2 pr-3">서버 수에 따라</td>
                <td className="py-2 pr-3">10 GB/s</td>
                <td className="py-2">약 107 ms</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">다른 서버(10 Gbps 망)</td>
                <td className="py-2 pr-3">서버 수에 따라</td>
                <td className="py-2 pr-3">1 GB/s</td>
                <td className="py-2">약 1,074 ms</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표의 용량과 대역폭은 모두 설명용 가정이고, 시간은 1 GiB = 1,073,741,824 byte를 대역폭으로 나눈 값이다. 실제 값은 장비와 복사 방식에 따라 크게 달라지므로 쓰는 장비에서 직접 재야 한다.
          </p>
          <p className="leading-7">
            1 GiB가 어디서 나왔는지도 확인해 두자. token마다 KV는 32층 × K·V 2개 × KV head 8개 × head 크기 128 × 2 byte = 131,072 byte(128 KiB)이고(<Link to="/cs/ai/kv-cache-fundamentals#kv-shape-formula">KV 기본</Link> 글의 식), 8,192 token이면 8,192 × 128 KiB = 1 GiB가 된다.
          </p>
          <p className="leading-7">
            TensorRT-LLM처럼 엔진이 직접 호스트 메모리 계층을 갖는 경우도 있고, vLLM은 연결부(커넥터)로 이 계층을 붙이지만, 어느 쪽이든 질문은 같다. 이 계층에 내려 두는 것이 정말 이득일까? 다음 절의 숫자로 가린다.
          </p>
        </div>
      </section>

      <section id="hit-rate" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 계층을 더하면 적중률이 작업 집합 대비 용량만큼 오른다</h2>
        <ShortExplainer spec={KV_HIT_RATE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            작업 집합이란 일정 기간에 다시 쓰일 서로 다른 앞부분의 총 크기다. 재사용이 고르다면 적중률은 용량 ÷ 작업 집합으로 어림할 수 있고, 실제 요청은 쏠리게 마련이라 이 값은 하한에 가깝다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 계층 하나를 더하면 GPU 일이 얼마나 줄까"
          question="1 GiB짜리 앞부분 300종이 초당 10번 고르게 요청될 때, GPU만 쓰는 것과 CPU 메모리 256 GiB를 더하는 것은 무엇이 다를까?"
          scope="설명용 가정이다. 앞부분 300종 × 1 GiB, GPU의 KV 몫 40 GiB, CPU 메모리 256 GiB, 요청이 300종에 고르게 분포, 다시 계산 328 ms, CPU→GPU 25 GB/s. 쏠림과 접두 부분 일치는 넣지 않았다."
          steps={[
            {
              label: "GPU만 쓸 때 적중률",
              expression: "40 ÷ 300",
              result: "약 13.3%",
              reason: "자리에 들어가는 앞부분이 40종뿐이라 나머지 260종은 요청이 올 때마다 이미 밀려나 있다.",
            },
            {
              label: "GPU만 쓸 때 매초 prefill 일",
              expression: "10 × (1 − 0.133) × 0.328",
              result: "약 2.84초",
              reason: "초당 10번 중 86.7%가 적중하지 못해 328 ms씩 계산하므로 GPU 하나가 매초 2.84초치 prefill을 떠맡는다.",
            },
            {
              label: "CPU 메모리를 더한 적중률",
              expression: "(40 + 256) ÷ 300",
              result: "약 98.7%",
              reason: "두 계층이 296종을 나눠 들고 있고, 같은 사본이 두 곳에 있지 않다고 가정했다.",
            },
            {
              label: "계층을 더한 뒤 매초 prefill 일",
              expression: "10 × (1 − 0.987) × 0.328",
              result: "약 0.04초",
              reason: "계산 일이 약 65분의 1로 줄고, 대신 CPU에서 적중한 요청은 복사 시간을 치른다.",
            },
            {
              label: "복사가 쓰는 선로",
              expression: "10 × (256 ÷ 300) × 1.0737 GB ÷ 25 GB/s",
              result: "약 37%",
              reason: "초당 8.5번의 복사가 약 9.2 GB/s를 쓰니 PCIe 선로 25 GB/s의 3분의 1 남짓이다.",
            },
          ]}
          conclusion="계층 하나를 더하면 GPU가 맡던 prefill 2.84초치가 0.04초치로 줄고, 그 대가로 PCIe 선로의 약 37%를 쓴다."
          caveats={[
            "고른 분포는 적중률의 하한에 가까운 가정이고, 쏠린 분포에서는 GPU 몫만으로도 적중률이 더 높다.",
            "복사와 계산이 겹쳐 돌 수 있다는 가정은 하지 않았다. 겹치면 복사 시간 일부가 가려진다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 계산으로 알 수 있는 것은 계층을 더하는 쪽이 이득이라는 데까지다. 남는 질문은 요청마다 복사가 정말 계산보다 빠른가이고, 이 판단은 앞부분이 아니라 대역폭이 가른다.
          </p>
        </div>
      </section>
    </>
  );
}
