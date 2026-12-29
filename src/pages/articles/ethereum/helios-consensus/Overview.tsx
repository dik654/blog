import ContentBoundary from "@/components/articles/content-boundary";
import type { CodeRef } from "@/components/code/types";
import ConsensusTraceViz from "./viz/ConsensusTraceViz";
import PositionBindingViz from "./viz/PositionBindingViz";

interface Props { onCodeRef: (key: string, ref: CodeRef) => void }

export default function Overview({ onCodeRef: _onCodeRef }: Props) {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">저장 상태 T0에서 T1으로 넘어가는 조건</h2>
      <ConsensusTraceViz />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">합의 서버가 새 헤더와 서명을 담은 갱신 자료 <code>u-8193</code>을 보냈다. 앞에서 갱신 자료의 형식을 읽었다면 이번에는 그 안의 값을 확인한다. 헬리오스는 기존 저장 상태 <code>T0</code>에 있는 위원회 명단을 기준으로 새 헤더와 다음 위원회를 검증한다. 적용 조건까지 맞으면 새 상태 <code>T1</code>으로 넘어간다.</p>
      </div>

      <ContentBoundary article="helios-consensus" />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <h3>서명이 맞으면 어디까지 확인한 걸까?</h3>
        <p><code>u-8193</code>의 서명이 맞으면 위원회에서 참여한 이들이 해당 헤더에 서명했다는 뜻이다. 확정 기록과 다음 위원회의 증명 경로가 맞는지, 참여 수가 충분한지, 확정 헤더가 더 최근 것인지도 확인해야 한다.</p>
      </div>
      <PositionBindingViz />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p>동기화 위원회 명단은 512칸이다. 같은 검증인이 여러 칸에 뽑힐 수 있어 참여 수를 셀 때는 비트가 1인 칸마다 한 번씩 센다. 각 비트를 같은 칸의 공개 키와 짝지으며 같은 키가 또 나와도 지우지 않는다.</p>
        <p>검증에 실패하면 <code>T0</code>는 그대로다. 검증을 통과하면 적용 함수가 항목별로 바꿀 값을 정한다. 확정 헤더가 그대로여도 잠정 헤더는 더 최근 것으로 바뀔 수 있다.</p>
      </div>
    </section>
  );
}
