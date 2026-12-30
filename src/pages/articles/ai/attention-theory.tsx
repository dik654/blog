import Overview from "./attention-theory/Overview";
import Additive from "./attention-theory/Additive";
import Multiplicative from "./attention-theory/Multiplicative";
import SelfAttention from "./attention-theory/SelfAttention";
import { CodeSidebar, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./attention-theory/codeRefs";
import { attentionTheoryTree } from "./attention-theory/fileTree";
import { RnnTrackLocator } from "./rnn/shared/RnnSeriesLocator";

export default function AttentionTheoryArticle() {
  const sidebar = useCodeSidebar();

  return (
    <div>
      <RnnTrackLocator current="attention" question="디코더는 출력할 때마다 필요한 입력 위치를 다시 고를 수 있을까?" fixture="질의 하나로 두 키에 점수를 매긴다. 소프트맥스로 구한 비중 2/3과 1/3을 써서 두 위치의 값을 섞어 문맥 벡터 (2,2)를 만든다." parentHref="/cs/ai/seq2seq#limitations" parentLabel="입력 전체를 마지막 상태 하나에 담는 Seq2Seq의 한계" secondaryHref="/cs/ai/softmax" secondaryLabel="점수를 합이 1인 가중치로 바꾸는 소프트맥스" />
      <Overview />
      <Additive />
      <Multiplicative />
      <SelfAttention onCodeRef={sidebar.open} />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ torch: attentionTheoryTree }}
        projectMetas={{
          torch: {
            id: "torch",
            label: "PyTorch · Python",
            badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
          },
        }}
      />
    </div>
  );
}
