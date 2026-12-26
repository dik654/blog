import Overview from "./lstm/Overview";
import Gates from "./lstm/Gates";
import CellState from "./lstm/CellState";
import { CodeSidebar, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./lstm/codeRefs";
import { lstmTree } from "./lstm/fileTree";
import { RnnTrackLocator } from "./rnn/shared/RnnSeriesLocator";

export default function LSTMArticle() {
  const sidebar = useCodeSidebar();

  return (
    <>
      <Overview />
      <RnnTrackLocator
        current="gates"
        question="이전 값에서 얼마를 남기고 새로 얼마를 더할까? 그중 얼마를 다음 계산에 내보낼까?"
        fixture="한 자리에서 이전 셀 값이 2이고 f=0.5, i=0.75, g=0.5, o=0.5라면 C=1.375, h≈0.44가 된다. 망각 게이트를 여러 번 거친 기울기가 얼마나 남는지도 계산한다."
        parentHref="/cs/ai/bptt#bptt"
        parentLabel="시간을 거슬러 미분을 곱할 때 학습 신호가 달라지는 이유"
        secondaryHref="/cs/ai/rnn#overview"
        secondaryLabel="은닉 상태 하나를 갱신하는 기본 순환 신경망"
      />
      <Gates onCodeRef={sidebar.open} />
      <CellState />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ torch: lstmTree }}
        projectMetas={{
          torch: {
            id: "torch",
            label: "PyTorch · Python",
            badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
          },
        }}
      />
    </>
  );
}
