import { Link } from "react-router-dom";
import TermBreakdown from "@/components/articles/term-breakdown";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CHOICES_SHORT } from "./viz/sections.shorts";

export default function VramBudgetingComponents() {
  return (
    <section id="vram-budgeting-components" className="scroll-mt-20 space-y-7">
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h2>바닥을 채우는 세 결정: 상주·길이·cache</h2>
      </div>
      <ShortExplainer spec={CHOICES_SHORT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          known floor에 무엇이 얼마나 들어가는지는 세 가지 결정에 달려 있다. weight 전체가 GPU에 한꺼번에 올라가 있어야 한다는 조건이 model residency, 공식 최대 길이를 예산에 그대로 넣는 가정이 full context, KV cache의 dtype을 낮춰 그 값을 줄이는 선택이 cache optimization이다.
        </p>

        <h3 id="model-residency" className="scroll-mt-20">
          model residency: weight는 통째로 올라가야 한다
        </h3>
        <p className="leading-8">
          model residency는 request path가 도는 동안 그 경로가 참조하는 weight 전체가 GPU 메모리에 함께 있어야 한다는 조건이다. Mixed FP8 Qwen의 28.75GiB는 48GiB 카드 하나에 올려 둘 수 있지만 BF16 51.75GiB는 그대로는 올릴 수조차 없다.
        </p>
        <p className="leading-8">
          이 실패 때문에 다음 절의 선택, 곧 GPU 두 장에 나누거나 일부를 host로 내리거나 더 큰 unified memory로 옮기는 일이 생긴다.
        </p>

        <h3 id="full-context" className="scroll-mt-20">
          full context: 최대 길이를 그대로 넣는 가정
        </h3>
        <p className="leading-8">
          모델이 공식으로 지원한다고 밝힌 최대 길이를 budgeting에 그대로 넣는 것이 full context 가정이다. &ldquo;지원한다&rdquo;는 문구와 &ldquo;그 길이에서 known floor가 GPU에 들어간다&rdquo;는 말은 서로 다른 주장이다.
        </p>
        <p className="leading-8">
          262K에서 계산한 attention KV 16GiB에 동시 request 4개를 가정해 보자. KV만 64GiB가 되어, weight 28.75GiB를 더하기도 전에 48GiB 카드 용량을 넘는다.
        </p>

        <h3 id="cache-optimization" className="scroll-mt-20">
          cache optimization: KV dtype을 낮춰 줄이기
        </h3>
        <p className="leading-8">
          이 KV 항 자체를 줄이는 선택이 cache optimization이고, 가장 직접적인 방법은 KV cache의 dtype을 낮추는 것이다. BF16의 64KiB/token을 FP8로 저장하면 32KiB/token이 되어 262K KV가 16GiB에서 8GiB로 절반이 된다.
        </p>
        <p className="leading-8">
          physical allocation을 block 단위로 나눠 fragmentation을 줄이는 방법은 dtype 절감과는 다른 층의 최적화다. 그 allocator 설계는{" "}
          <Link to="/cs/ai/vllm-paged-attention#kv-cache-manager">vLLM Hybrid KV Cache Manager 글</Link>에서 다룬다.
        </p>
      </div>

      <TermBreakdown
        title="known floor를 채우는 세 결정을 나눠 본다"
        items={[
          {
            term: "Model residency",
            description: "request path의 weight 전체가 GPU에 함께 있어야 한다는 제약",
            example: "Mixed FP8 28.75GiB는 48GiB 카드에 들어가지만 BF16 51.75GiB는 들어가지 않는다.",
            boundary: "MoE도 어느 expert가 뽑힐지 미리 알 수 없어 결국 전체 expert weight가 올라가 있어야 한다.",
          },
          {
            term: "Full context",
            description: "공식 최대 길이를 KV budgeting에 그대로 넣는 가정",
            example: "262K에 동시 request 4개면 KV만 64GiB라 48GiB 카드 용량을 넘는다.",
            boundary: "\"지원한다\"는 문구가 그 길이에서 GPU에 들어간다는 증거는 아니다.",
          },
          {
            term: "Cache optimization",
            description: "KV dtype을 낮춰 그 항을 줄이는 선택",
            example: "BF16의 64KiB/token이 FP8의 32KiB/token이 되어 262K KV가 16GiB에서 8GiB로 준다.",
            boundary: "품질에 미치는 영향은 따로 검증해야 하며, block allocator 최적화와는 다른 층이다.",
          },
        ]}
      />
    </section>
  );
}
