import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { KV_PIECE_SIZE_SHORT } from "./viz/piece.shorts";
import { KV_BREAK_EVEN_SHORT } from "./viz/breakeven.shorts";
import { KV_CHUNK_CHOICE_SHORT } from "./viz/compression.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 4(break-even) → 5(piece-size) → 6(compression). 숫자는 ../kv-cache-tiering-offload-vs-recompute.tsx 머리 주석의 공유 숫자. */
export default function Decision() {
  return (
    <>
      <section id="break-even" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 옮길까 다시 계산할까, 가르는 것은 대역폭 하나: 3.3 GB/s</h2>
        <ShortExplainer spec={KV_BREAK_EVEN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            옮기는 시간은 KV byte를 대역폭으로 나눈 값이고, 다시 계산하는 시간은 token 수를 prefill 속도로 나눈 값이다. 두 시간 모두 token 수에 비례하니 같다고 놓으면 길이가 식에서 사라진다.
          </p>
          <p className="leading-7">
            옮기는 쪽이 이기려면 대역폭이 (token당 KV byte) × (prefill token/s)보다 커야 한다. 이 값이 손익 분기 대역폭이며, 앞부분이 8,192 token이든 800 token이든 똑같다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 손익 분기 대역폭"
          question="token당 KV가 128 KiB이고 GPU가 초당 25,000 token을 prefill한다면, 몇 GB/s보다 빠른 곳의 사본을 가져와야 이득일까?"
          scope="설명용 가정이다. 8B 모델 token당 16 GFLOP(2 × 8×10⁹), 유효 계산 속도 400 TFLOP/s, token당 KV 131,072 byte. attention의 길이 제곱 항과 호출 준비 시간은 넣지 않았다."
          steps={[
            {
              label: "prefill 속도",
              expression: "400×10¹² ÷ (16×10⁹)",
              result: "25,000 token/s",
              reason: "유효 계산 속도를 token 하나의 계산량으로 나눈 값이다.",
            },
            {
              label: "8,192 token 다시 계산",
              expression: "8,192 ÷ 25,000",
              result: "약 0.328초 = 328 ms",
              reason: "1절 그림의 328 ms가 이 값이다.",
            },
            {
              label: "손익 분기 대역폭",
              expression: "131,072 byte × 25,000 token/s",
              result: "약 3.28×10⁹ byte/s ≈ 3.3 GB/s",
              reason: "이보다 빠른 길이면 옮기는 쪽이 짧고, 느린 길이면 계산이 짧다.",
            },
            {
              label: "계층별 판정",
              expression: "25 · 10 · 6 · 1 GB/s 대 3.3 GB/s",
              result: "CPU·100 Gbps 망·NVMe는 옮김, 10 Gbps 망은 계산",
              reason: "2절 표의 43·107·179 ms는 328 ms보다 짧고 1,074 ms만 길다.",
            },
          ]}
          conclusion="이 모델과 이 GPU에서는 실효 3.3 GB/s보다 빠른 계층의 사본은 가져오고, 그보다 느린 곳의 사본은 다시 계산하는 편이 빠르다."
          caveats={[
            "분기 값은 GPU와 모델에 따라 움직인다. GPU가 두 배 빨라지면 분기 대역폭도 두 배가 되어 가져오는 쪽에 불리하다.",
            "긴 앞부분은 attention의 길이 제곱 항 때문에 계산이 token 수보다 빠르게 늘어, 실제 분기점은 이 값보다 낮은 대역폭 쪽으로 움직인다.",
            "가져오는 동안 GPU 계산이 비는 것은 아니므로, 다른 요청의 계산과 겹치면 가져오기가 더 유리해진다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 식은 선점 글의 20 MiB 왕복 비교(<Link to="/cs/ai/serving-memory-admission-and-preemption#recovery-cost">계산 시간과 왕복 전송 시간</Link>)를 길이와 무관한 한 값으로 줄인 것이다. 거기서는 요청 길이마다 두 시간을 따로 계산했지만, 여기서는 한 번 구한 대역폭 기준선을 계층마다 대 보면 된다.
          </p>
          <p className="leading-7">
            다만 이 기준선이 뜻을 가지려면 사본이 이미 계층에 있어야 한다. 사본을 내려 두는 일은 계산이 끝난 뒤 GPU 밖으로 복사하는 것이라 쓰기 시간이 한 번 더 든다. 이 쓰기는 9절의 한계에서 다시 본다.
          </p>
        </div>
      </section>

      <section id="piece-size" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 조각이 작으면 선로가 빨라도 실효 대역폭이 기준선 아래로 내려간다</h2>
        <ShortExplainer spec={KV_PIECE_SIZE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            PagedAttention은 KV를 16 token 블록으로 나눠 흩어 둔다. 블록 하나는 16 × 128 KiB = 2 MiB이고, 이를 층과 K·V로 나누어 복사하면 조각 하나가 32 KiB다.
          </p>
          <p className="leading-7">
            조각마다 복사 호출에 고정 준비 시간이 들면 선로가 25 GB/s여도 실효 대역폭이 크게 떨어진다. 조각을 묶어 크게 옮기는 설계가 필요한 까닭이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 32 KiB 조각 대 32 MiB 묶음"
          question="복사 호출마다 10 µs의 고정 시간이 든다면 8,192 token을 올리는 시간은 조각 크기에 따라 얼마나 달라질까?"
          scope="설명용 가정이다. 호출당 고정 시간 10 µs, 선로 25 GB/s, 조각 순차 복사. 여러 호출을 겹쳐 보내는 비동기 복사는 넣지 않았다."
          steps={[
            {
              label: "32 KiB 조각 하나",
              expression: "10 µs + 32,768 byte ÷ 25×10⁹",
              result: "10 + 1.31 = 11.31 µs",
              reason: "실어 나르는 1.31 µs보다 호출 준비 10 µs가 훨씬 크다.",
            },
            {
              label: "그때의 실효 대역폭",
              expression: "32,768 byte ÷ 11.31 µs",
              result: "약 2.9 GB/s",
              reason: "선로는 25 GB/s인데도 3.3 GB/s 기준선 아래로 내려가 가져오기가 계산에 진다.",
            },
            {
              label: "1 GiB를 조각으로 올림",
              expression: "(8,192 × 128 KiB ÷ 32 KiB = 32,768조각) × 11.31 µs",
              result: "약 371 ms",
              reason: "328 ms 계산보다 길어서 같은 선로인데도 가져오기가 손해가 된다.",
            },
            {
              label: "256 token을 묶은 32 MiB",
              expression: "10 µs + 33,554,432 byte ÷ 25×10⁹",
              result: "10 + 1,342 = 약 1.35 ms, 실효 약 24.8 GB/s",
              reason: "고정 시간이 전체의 0.7%라 선로 속도에 거의 닿는다. 1 GiB는 32묶음이고 약 43 ms다.",
            },
          ]}
          conclusion="같은 25 GB/s 선로라도 32 KiB씩 옮기면 371 ms로 계산에 지고, 32 MiB씩 묶으면 43 ms로 이긴다."
          caveats={[
            "10 µs는 호출 하나의 준비 시간에 대한 가정이고 장비와 복사 방식에 따라 다르다. 여러 호출을 겹쳐 보내면 고정 시간이 가려진다.",
            "묶음이 크면 앞부분 일부만 일치할 때 쓰지 못하는 낭비가 생기므로, 묶음 크기는 일치 단위와 함께 정해야 한다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그래서 오프로딩 연결부는 GPU 쪽 블록 크기와 별개로 CPU 쪽 블록 크기를 token 수로 따로 설정하게 하고, LMCache 논문도 이동을 묶어 하고 계산과 입출력을 겹치는 것을 핵심 기법으로 꼽는다. 여기서 확인한 것은 그런 설정이 왜 필요한가다.
          </p>
        </div>
      </section>

      <section id="compression" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 느린 망에서는 KV를 줄여 보내고, 그래도 느린 조각만 다시 계산한다</h2>
        <ShortExplainer spec={KV_CHUNK_CHOICE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            망이 기준선보다 느리면 길은 둘이다. 보낼 byte를 줄이거나, 그 조각을 포기하고 다시 계산하거나. 한 압축 연구는 이 둘을 한 장치로 묶어 조각마다 고른다.
          </p>
          <p className="leading-7">
            압축이 되는 것은 KV 값이 이웃 token끼리 비슷하기 때문이다. 논문 저자들은 같은 층·채널에서 이웃 token과의 차이값이 원래 값보다 분산이 2.4~2.9배 작았다고 보고했고, 이런 차이값은 적은 비트로 부호화할 수 있다.
          </p>
          <p className="leading-7">
            하나의 기준 token과의 차이로 부호화하면 압축과 복원을 병렬로 할 수 있다. 앞쪽 층의 손실이 출력 품질에 더 해로우므로 앞쪽 층에는 비트를 더 주고 뒤쪽 층은 더 거칠게 양자화한다.
          </p>
          <p className="leading-7">
            조각마다 고르는 방식은 이렇다. 직전 조각을 받은 속도를 다음 조각의 대역폭으로 가정하고, 압축 수준마다 걸릴 시간을 크기 ÷ 속도로 어림해서 지연 목표 안에서 손실이 가장 적은 수준을 택한다. 텍스트로 보내 받는 쪽이 다시 계산하는 것도 선택지의 하나다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 조각마다 고르는 방식이 대역폭 변화를 따라가는 모양"
          question="8,192 token을 1,024 token 조각 8개로 나눠 받는데 4·5번째 조각만 대역폭이 2 GB/s로 떨어지면 어떻게 될까?"
          scope="설명용 가정이다. 조각 하나 128 MiB(134.2 MB), 평소 10 GB/s, 낮아진 구간 2 GB/s, 다시 계산은 조각당 1,024 ÷ 25,000 = 41 ms. 압축 없이 원본 크기로 비교하고 복원 시간은 넣지 않았다."
          steps={[
            {
              label: "평소 조각 하나",
              expression: "134.2 MB ÷ 10 GB/s",
              result: "약 13.4 ms",
              reason: "41 ms 계산보다 짧으니 가져온다.",
            },
            {
              label: "4번째 조각",
              expression: "134.2 MB ÷ 2 GB/s (3번째 조각의 10 GB/s로 어림했다가 실제는 2 GB/s)",
              result: "약 67.1 ms",
              reason: "직전 속도로 어림하기 때문에 처음 떨어진 조각은 이미 느린 길로 들어선 뒤이고, 계산(41 ms)보다 26 ms 늦다.",
            },
            {
              label: "5번째 조각",
              expression: "134.2 MB ÷ 2 GB/s = 67.1 ms 대 41 ms",
              result: "다시 계산으로 41 ms",
              reason: "4번째 조각에서 2 GB/s가 관측되어 3.3 GB/s 기준선보다 낮으므로 텍스트로 보내 다시 계산한다.",
            },
            {
              label: "압축을 같이 쓸 때",
              expression: "134.2 MB ÷ 4 ÷ 2 GB/s",
              result: "약 16.8 ms",
              reason: "4배 압축(논문 저자 평가 3.5~4.3배)이면 2 GB/s에서도 계산보다 짧아서 텍스트로 돌아갈 필요가 없다.",
            },
          ]}
          conclusion="직전 속도로 다음을 어림하므로 떨어진 첫 조각은 늦지만, 그다음 조각부터는 압축본으로 가져오거나 다시 계산해 지연 목표를 지킨다."
          caveats={[
            "압축 복원 시간이 계산에 없으므로 16.8 ms는 하한이다. 복원이 GPU에서 얼마나 걸리는지는 구현마다 다르다.",
            "논문 저자들은 20 Gbps보다 넓은 대역폭에서는 이득이 작아지고, GPU가 매우 빠르고 망이 느리면 텍스트 기준과 차이가 크지 않을 수 있다고 적었다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            압축은 공짜가 아니다. 손실 압축이라 출력 품질이 조금 변할 수 있고, 여러 수준의 부호화본을 미리 만들어 둘 저장 공간이 들며, 같은 데이터센터 안의 넓은 망에서는 복원 시간이 이득을 깎는다.
          </p>
        </div>
      </section>
    </>
  );
}
