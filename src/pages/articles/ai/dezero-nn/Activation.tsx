import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import ActivationViz from "./viz/ActivationViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DZ_ACTIVATION } from "./viz/section-flows.shorts";

export default function Activation({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) {
  const open = (key: string) => onCodeRef(key, codeRefs[key]);
  return (
    <section id="activation" data-teach-level="1" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Activation이 바꾸는 출력 범위와 gradient 흐름</h2>
      <div className="not-prose my-8"><ShortExplainer spec={DZ_ACTIVATION} /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Linear layer만 여러 번 이으면 모델 전체가 선형 변환 하나로 합쳐진다. ReLU, sigmoid, tanh, GELU 같은 activation을 사이에 넣어야 입력에 따라 다른 비선형 경계를 배울 수 있다. 고를 때는 함수 모양만이 아니라 쓰는 위치와 gradient 특성까지 본다.
        </p>
        <p>
          Sigmoid와 tanh의 derivative는 forward 출력으로 각각 <code>y(1-y)</code>, <code>1-y²</code>이라, 지수함수나 tanh를 다시 부를 필요가 없다. GELU를 tanh 근사로 쓴다면 forward 근사식에 정확히 대응하는 derivative를 구현해야 하고, 서로 다른 근사식이 섞이지 않는지 테스트한다.
        </p>
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>이름이 같아도 쓰는 자리는 다르다</h3>
        <p>
          Sigmoid는 이진 분류의 확률 출력이나 gate에 쓰지만, 다중 클래스 분류의 마지막 층은 보통 softmax와 cross-entropy를 결합한다. GELU가 Transformer에서 널리 쓰인다는 사실이 모든 모델에서 늘 최선이라는 주장은 아니다. 프레임워크는 여러 함수를 제공하고 선택은 모델과 실험에 맡긴다.
        </p>
      </div>
      <div className="not-prose my-8"><ActivationViz onOpenCode={open} /></div>
    </section>
  );
}
