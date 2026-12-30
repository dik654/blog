import Overview from "./transformer-architecture/Overview";
import DataPrep from "./transformer-architecture/DataPrep";
import InputEmbedding from "./transformer-architecture/InputEmbedding";
import QKVComputation from "./transformer-architecture/QKVComputation";
import FeedForward from "./transformer-architecture/FeedForward";
import LinearSoftmax from "./transformer-architecture/LinearSoftmax";
import Training from "./transformer-architecture/Training";
import ScalingLaws from "./transformer-architecture/ScalingLaws";
import Summary from "./transformer-architecture/Summary";
import { CodeSidebar, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./transformer-architecture/codeRefs";
import { transformerArchitectureTree } from "./transformer-architecture/fileTree";
import { NlpFoundationLocator, NlpMapReturn } from "./shared/NlpFoundationLocator";

export default function TransformerArchitecture() {
  const sidebar = useCodeSidebar();

  return (
    <div className="space-y-12">
      <NlpFoundationLocator
        current="transformer"
        question="트랜스포머는 앞 위치의 계산을 기다리지 않고 어떻게 필요한 정보를 모을까?"
        fixture="[BOS, 나는, 밥을] 세 토큰의 번호와 위치, 인과 마스크부터 시작한다. 어텐션과 잔차 연결, FFN을 거쳐 어휘별 점수가 나오는 과정을 따라간다."
        parentHref="/cs/ai/attention-theory#self-attention"
        parentLabel="Q·K·V로 필요한 위치를 읽는 셀프 어텐션"
        secondaryHref="/cs/ai/tokenizer#token-id-embedding-matrix"
        secondaryLabel="토큰 번호로 임베딩 행렬에서 행 찾기"
      />
      <Overview />
      <DataPrep />
      <InputEmbedding />
      <QKVComputation onCodeRef={sidebar.open} />
      <FeedForward />
      <LinearSoftmax />
      <Training />
      <ScalingLaws />
      <Summary onCodeRef={sidebar.open} />
      <NlpMapReturn
        title="Transformer block은 attention만이 아니라 token mixer·feature mixer·residual transport가 함께 만드는 반복 계산이다."
        detail="BERT는 이 계산을 버리지 않고, 입력 전체를 볼 수 있는 encoder visibility와 masked-token pretraining을 선택한다."
        nextHref="/cs/ai/bert"
        nextLabel="BERT encoder로 이어가기"
      />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ torch: transformerArchitectureTree }}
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
