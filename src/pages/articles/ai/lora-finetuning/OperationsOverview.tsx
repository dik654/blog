import ShortExplainer from "@/components/viz/ShortExplainer";
import { LT_OVERVIEW } from "./viz/release-flows.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import PracticeWorkflowViz from "./viz/PracticeWorkflowViz";

export default function OperationsOverview() {
  return (
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-4 text-2xl font-bold">
        Adapter를 저장했다고 같은 학습과 배포를 다시 만들 수 있는 것은 아니다
      </h2>
      <div className="not-prose my-6"><ShortExplainer spec={LT_OVERVIEW} /></div>
      <p className="mb-4 max-w-3xl text-sm leading-6 text-muted-foreground">
        데이터가 token으로 바뀌는 순간에서 시작해, 재개용 checkpoint와 최종 serving artifact가 갈라지는 곳까지 한 실행을 따라간다.
      </p>
      <PracticeWorkflowViz />
      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          같은 adapter를 다시 만들려면 입력 데이터의 직렬화와 loss mask가 같아야 한다. 학습이 끊겼다면 weight만이 아니라 optimizer·scheduler·난수·data position까지 이어져야 하고, 배포할 때는 정확한 base와 tokenizer 위에 adapter를 올린 뒤 merge나 requantization을 거친 출력까지 다시 확인해야 한다.
        </p>
        <p>
          누가 이런 상태를 저장하고 무엇으로 끝났다고 확인할지가 여기의 주제다. 저랭크 행렬이 왜 parameter를 줄이는지, QLoRA가 어떤 값을 4-bit로 보관하는지는 <Link to="/cs/ai/lora-finetuning">LoRA·QLoRA 개념 글</Link>에서 먼저 볼 수 있다.
        </p>
        <p>
          Base 하나에 adapter 여러 개를 올려 요청마다 바꿔 쓰는 문제는 따로 <Link to="/cs/ai/multi-adapter-serving">Multi-adapter serving</Link> 글로 이어진다. 여기서는 adapter 하나를 학습해 배포 후보로 확정하는 데까지만 다룬다.
        </p>
      </div>
      <ContentBoundary article="lora-training-and-release" />
    </section>
  );
}
