import ContentBoundary from "@/components/articles/content-boundary";
import type { CodeRef } from "@/components/code/types";
import BootstrapTraceViz from "./viz/BootstrapTraceViz";

interface Props { onCodeRef: (key: string, ref: CodeRef) => void }

export default function Overview({ onCodeRef: _onCodeRef }: Props) {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">첫 저장 상태 S1에 헤더와 위원회를 함께 넣는다</h2>
      <BootstrapTraceViz />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">처음 실행한 헬리오스에는 어떤 비콘 헤더를 믿어야 할지 판단할 기준이 없다. 초기화(bootstrap) 시도 <code>b-17</code>을 따라가 보자. 신뢰하기로 한 체크포인트 <code>C</code>에서 출발해 응답에 든 헤더 <code>H</code>와 동기화 위원회 <code>K</code>로 첫 저장 상태 <code>S1</code>을 만든다.</p>
      </div>

      <ContentBoundary article="helios-bootstrap" />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <h3>위원회 정보를 써도 되는 조건</h3>
        <p>원격 호출(RPC)로 헤더와 위원회, 확인 경로 <code>H·K·B</code>를 받으면 곧바로 <code>K</code>를 다음 서명 검증에 쓸 수 있을까? 헤더 H의 요약값과 C가 같은지 <code>HTR(H)=C</code>로 확인한다. 이어 K가 그 헤더의 상태에 속하는지 <code className="whitespace-normal [overflow-wrap:anywhere]">Fold(HTR(K),B)=H.state_root</code>로 대조한다. 두 조건이 모두 맞기 전에는 저장 상태를 바꾸지 않는다.</p>
      </div>
    </section>
  );
}
