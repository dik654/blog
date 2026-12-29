import ContentBoundary from "@/components/articles/content-boundary";
import type { CodeRef } from "@/components/code/types";
import UpdateStoreViz from "./viz/UpdateStoreViz";

interface Props {
  onCodeRef: (key: string, ref: CodeRef) => void;
}

export default function Overview({ onCodeRef: _onCodeRef }: Props) {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">u-8193을 적용하면 무엇이 바뀔까?</h2>
      <UpdateStoreViz />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">앞에서 갱신 자료 <code>u-8193</code>의 시간과 머클 경로, BLS 서명을 확인했다. 그 결과를 메모리에 있는 <code>T0</code>에 반영해 보자. 헬리오스가 어떤 후보를 남기고 두 헤더와 두 위원회를 언제 바꾸는지 한 항목씩 따라간다.</p>
      </div>

      <ContentBoundary article="helios-update" />

      <div
        id="store-input"
        className="prose [overflow-wrap:anywhere] prose-neutral max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>검증된 자료와 기존 상태 T0</h3>
        <p>검증된 <code>GenericUpdate</code>에서 서명 대상 헤더와 확정 헤더의 슬롯은 모두 8,192이고 서명 슬롯은 8,193이다. 위원회에서 342칸이 참여했다. 증명 경로로 확인한 다음 위원회는 <code>K2</code>다. 반영 전 <code>T0</code>에는 슬롯 8,191의 확정 헤더와 잠정 헤더가 있고 현재 위원회는 <code>K0</code>, 다음 위원회는 <code>K1</code>이다.</p>
        <p>저장 상태에는 <code>best_valid_update</code>라는 후보 자리와 이전 기간과 현재 기간에 관측한 참여 최댓값도 있다. 헬리오스는 그 최댓값으로 잠정 헤더를 바꿀 기준을 정한다. 확정 헤더를 갱신할 때는 2/3 이상이 참여했는지와 더 최근에 확정된 헤더인지 따로 살핀다. 서명이 맞아도 저장된 항목마다 바뀌는 조건은 다르다.</p>
      </div>
    </section>
  );
}
