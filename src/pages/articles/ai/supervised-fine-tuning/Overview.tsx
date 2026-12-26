import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import SftBoundaryViz from "./viz/SftBoundaryViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">SFT는 새 지식을 넣는다는 한 문장보다 어떤 token을 정답으로 삼는지부터 봐야 한다</h2>
      <SftBoundaryViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
            pretrained language model은 다음 token distribution을 이미 학습한 상태지만, 사용자의 요청에 어떤 형식과 품질로 답할지는 명시적으로
            정해져 있지 않다. 이 빈자리를 supervised fine-tuning(SFT)이 채운다. prompt와 원하는 response로 된 demonstration을 보여 주고
            선택한 target token의 likelihood를 높이면, model이 그 행동 pattern을 학습한다.
          </p>
        <p className="leading-8">핵심은 model 구조가 아니라 data와 loss의 경계다. <Link to="/cs/ai/transformer-architecture#output-head">Language-model policy</Link>가 next-token distribution을 내면, <Link to="/cs/ai/cross-entropy#cross-entropy">cross-entropy NLL</Link>이 response token에 correction을 보낸다. 어떤 role과 token을 loss에 넣는지, teacher forcing과 inference prefix가 어떻게 달라지는지, packed sample 사이가 서로 보이지 않는지를 정해 두어야 같은 “SFT”도 재현할 수 있다.</p>
      </div>
      <ContentBoundary article="supervised-fine-tuning" />
    </section>
  );
}
