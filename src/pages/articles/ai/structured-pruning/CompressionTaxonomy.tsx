import { Link } from "react-router-dom";
import TermBreakdown from "@/components/articles/term-breakdown";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LEVER_FLOW } from "./viz/section-flows.shorts";

export default function CompressionTaxonomy() {
  return (
    <section id="compression-taxonomy" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">
        모델을 줄이는 lever 셋, 지우는 단위 여럿
      </h2>
      <div className="not-prose my-8"><ShortExplainer spec={LEVER_FLOW} /></div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          모델 크기를 줄이는 길은 하나가 아니다. 수치 정밀도를 낮추는 quantization, teacher의 지식을 더 작은 student가 다시 배우는 distillation, 기존 parameter를 아예 지우는 pruning이 서로 다른 lever로 나란히 놓여 있는데, 이 글은 그중 pruning, 그것도 개별 weight가 아닌 연결된 단위를 지우는 경우를 다룬다.
        </p>
        <p>
          Parameter pruning은 세 lever 가운데 pruning 하나를 가리키는 이름이며, 그 안에서 다시 무엇을 지우느냐로 갈린다. 개별 weight를 마음대로 골라 지우는 쪽은{" "}
          <Link to="/cs/ai/unstructured-pruning#overview">unstructured pruning</Link>
          이 다루고, channel·head·layer·expert처럼 연결된 dimension을 통째로 지우는 쪽이 structured pruning, 곧 이 글이다.
        </p>
        <p>
          10B parameter 모델에서 개별 weight 90%를 지우면 저장 공간은 크게 줄어도 weight matrix의 shape는 그대로 남는다. 거꾸로 channel을 25% 지우면 다음 layer로 넘어가는 dense matmul의 크기부터 줄어든다. 90%와 25%가 왜 서로 다른 종류의 이득이 되는지는 아래 절에서 하나씩 확인해 보자.
        </p>
      </div>
      <TermBreakdown
        title="Model compression의 세 lever"
        description="더 작은 model이라는 같은 목표를 서로 다른 축에서 이룬다."
        items={[
          {
            term: "Quantization",
            description: "Weight와 activation의 numeric precision을 낮춘다.",
            example: (
              <Link to="/cs/ai/quantization#affine-map">
                affine uniform quantizer로 실수를 integer code로 바꾼다
              </Link>
            ),
            boundary: "Parameter의 개수와 shape는 그대로 두고 표현하는 bit만 줄인다.",
          },
          {
            term: "Distillation",
            description: "더 작은 student가 teacher의 출력을 다시 배운다.",
            example: (
              <Link to="/cs/ai/knowledge-distillation#overview">
                teacher의 logit·feature를 student가 흉내 낸다
              </Link>
            ),
            boundary: "기존 weight는 지우지 않고, 별도 model을 새로 학습한다.",
          },
          {
            term: "Pruning (이 taxonomy)",
            description: "기존 model의 parameter와 connection을 아예 지운다.",
            example: "개별 weight(unstructured)나 연결 단위(structured)를 지운다.",
            boundary:
              "저장만 줄지, 실제 연산량까지 줄지는 지우는 단위에 달려 있다.",
          },
        ]}
      />
    </section>
  );
}
