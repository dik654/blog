import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation-block";
import CapacityModViz from "./viz/CapacityModViz";

export default function CapacityMod() {
  return (
    <section id="capacity-mod" data-calculation-explained className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">용량은 칩 수로, 대역폭은 버스 폭으로 정해진다</h2>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3 id="stock-vs-clamshell" className="mt-6 mb-3 scroll-mt-24 text-xl font-semibold">
          용량 = 채널 수 × 채널당 칩 수 × 칩 용량
        </h3>
        <p className="leading-7">
          GPU 메모리 버스는 32-bit 채널 여러 개로 나뉜다. (가정) 버스가 256-bit이면 채널은 8개이고, 채널마다 2GB 칩이 하나씩 붙으면 <code>8채널 × 1칩 × 2GB = 16GB</code>다.
        </p>
        <p className="leading-7">
          채널 하나에 칩 두 개가 데이터 경로를 나눠 쓰는 배치를 clamshell이라 부른다. 같은 가정에서 <code>8채널 × 2칩 × 2GB = 32GB</code>가 된다. 용량은 칩 수나 칩 용량을 올려야 늘고, 어느 쪽인지는 제품마다 다르다.
        </p>

        <h3 id="bandwidth-unchanged" className="mt-6 mb-3 scroll-mt-24 text-xl font-semibold">
          칩 수가 늘어도 버스 폭과 핀 속도가 같으면 대역폭은 그대로다
        </h3>
        <p className="leading-7">
          메모리 대역폭은 <code>핀 속도(Gb/s) × 버스 폭(bit) ÷ 8</code>이다. (가정) 20Gb/s와 256-bit를 넣으면 <code>20 × 256 ÷ 8 = 640GB/s</code>다. 이 식에는 칩 개수도 칩 하나의 용량도 없다.
        </p>
        <p className="leading-7">
          그래서 용량이 두 배가 되어도 명목 대역폭은 같다. 이 구분이 판단을 바꾼다. 가중치가 한 장에 들어가지 않는 문제는 용량이 풀지만, decode가 가중치를 읽는 속도는 대역폭 문제라 용량만으로는 빨라지지 않는다.
        </p>
        <p className="leading-7">
          MoE는 토큰마다 일부 expert만 계산하지만 전체 expert 가중치가 올라가 있어야 한다. 용량 계산은 <a href="/cs/ai/model-vram-budgeting#multi-gpu-vram-strategies">모델 VRAM 예산 글</a>을 그대로 쓴다.
        </p>

        <h3 id="mod-risk" className="mt-6 mb-3 scroll-mt-24 text-xl font-semibold">
          공식 사양 표로 대조하고 서버에서 직접 읽는다
        </h3>
        <p className="leading-7">
          카드의 용량과 대역폭은 NVIDIA 제품 페이지나 데이터시트의 메모리 용량·메모리 대역폭·인터페이스 행에서 먼저 읽는다. 표에 없는 값을 다른 글의 인용으로 채우지 않는다.
        </p>
        <p className="leading-7">
          그다음 서버에서 같은 값을 읽는다. <code>nvidia-smi --query-gpu=name,memory.total --format=csv</code>의 용량이 사양 표와 맞는지, 장시간 부하에서 Xid 오류와 클럭 저하가 없는지를 본다. 표시된 용량이 맞다는 사실이 장기 안정성의 증거는 아니다.
        </p>
        <p className="leading-7">
          제조사가 검증하지 않은 구성은 지원 경로와 워런티 밖이라고 보고, 드라이버를 올린 뒤에는 같은 검사를 다시 돌린다.
        </p>
      </div>

      <div className="not-prose"><CapacityModViz /></div>

      <TermBreakdown
        title="용량과 대역폭이 각각 무엇으로 정해지나"
        description="칩 수, 칩 용량, 버스 폭을 따로 세면 무엇이 바뀌는지 보인다. 아래 값은 모두 (가정)이다."
        items={[
          { term: "채널당 칩 1개", description: "32-bit 채널마다 칩 하나가 붙는다.", example: "(가정) 8채널 × 1칩 × 2GB = 16GB.", boundary: "실제 채널 수는 제품 사양의 버스 폭으로 확인한다." },
          { term: "clamshell(채널당 칩 2개)", description: "채널마다 앞뒤 칩 두 개가 경로를 나눠 쓴다.", example: "(가정) 8채널 × 2칩 × 2GB = 32GB.", boundary: "용량만 늘고 버스 폭은 그대로다." },
          { term: "메모리 대역폭", description: "핀 속도 × 버스 폭 ÷ 8이라는 명목값.", example: "(가정) 20 × 256 ÷ 8 = 640GB/s.", boundary: "실제 카드가 그 속도를 유지하는지는 공식 사양과 직접 측정으로 대조한다." },
          { term: "지원 범위", description: "제조사 공식 사양 밖의 구성은 검증과 워런티 밖이다.", example: "드라이버 업데이트 뒤에도 메모리 검사와 장시간 serving을 다시 통과시킨다.", boundary: "용량 표시 성공은 장기 안정성 검증과 같지 않다." },
        ]}
      />

      <div className="not-prose my-6 rounded-r-lg border-l-4 border-amber-400 bg-amber-50/60 p-4 dark:bg-amber-950/20">
        <p className="mb-1 font-semibold">💡 한 문장 답</p>
        <p className="text-sm leading-6">용량은 칩 수와 칩 용량의 곱이고 메모리 대역폭은 핀 속도와 버스 폭의 곱이다. 칩을 늘려 용량을 두 배로 만들어도 버스 폭과 GPU 사이 링크는 넓어지지 않는다.</p>
      </div>

      <CitationBlock source="NVIDIA · A100 / H100 데이터센터 제품 페이지" citeKey={1} href="https://www.nvidia.com/en-us/data-center/a100/">
        제품 페이지는 메모리 용량(A100 80GB HBM2e)과 메모리 대역폭(PCIe 1,935GB/s, SXM 2,039GB/s)을 행으로 공개한다. 용량과 대역폭이 별도 행이라는 점이 두 값을 따로 읽어야 하는 근거다.
      </CitationBlock>
    </section>
  );
}
