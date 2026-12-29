import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import TypeBoundaryTraceViz from "./viz/TypeBoundaryTraceViz";

const HELIOS_SHA = "204c998a927348e1c000a664f08d5b37b1b0d924";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">갱신 자료 U1422가 검증을 통과하기까지</h2>
      <TypeBoundaryTraceViz />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">첫 저장 상태를 마련한 헬리오스에 비콘 API 응답 한 건이 도착했다. 헬리오스 0.11.1은 JSON을 읽어 알맞은 러스트 자료형을 고른다. 이를 <code>GenericUpdate</code>라는 공통 입력으로 바꾼 뒤 머클 증명과 동기화 위원회 서명을 확인한다. 두 검사를 포함한 모든 검증을 통과해야 저장 상태를 바꿀 후보가 된다.</p>
      </div>

      <ContentBoundary article="helios-types" />

      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p>JSON은 HTTP로 주고받은 값을 읽을 때 쓴다. 읽어 낸 객체가 이더리움의 합의 기록에 실제로 들어 있는지 확인하려면 SSZ 규칙이 필요하다. 이 규칙이 객체의 루트 값(<code>tree_hash_root</code>)과 트리에서 차지하는 자리를 정한다.</p>
        <p>이 갱신 자료에 <code>U1422</code>라는 이름을 붙이자. 메인넷에서 일렉트라(Electra)가 시작한 슬롯 11,649,024와 같은 위원회 기간에 속하는 예다. 서명 슬롯과 직전 슬롯 모두 일렉트라 구간에 있다고 가정한다. U1422는 설명을 위해 붙인 이름으로, 실제 API에 이 식별자가 들어 있지는 않다.</p>
      </div>

      <div id="paper-helios-types-source" className="scroll-mt-24">
        <CitationBlock
          source="a16z/helios 0.11.1 · HTTP RPC와 합의 자료형"
          href={`https://github.com/a16z/helios/tree/${HELIOS_SHA}/ethereum`}
          citeKey={1}
          type="code"
        >헬리오스 0.11.1의 커밋 {HELIOS_SHA.slice(0, 8)}에서 비콘 API 응답을 읽고 검증 함수로 넘기는 과정을 확인한다. JSON을 읽는 함수와 별도 표지가 없는 Base·Electra 자료형, 증명 경로 길이, GenericUpdate 변환까지 이 릴리스에 한정한 설명이다. 개발 중인 main 브랜치의 API나 개별 환경의 성능과 안전성은 보장하지 않는다.</CitationBlock>
      </div>

      <div id="paper-ethereum-light-client-types" className="scroll-mt-24">
        <CitationBlock
          source="Ethereum consensus-specs v1.6.1 · light-client sync protocol"
          href="https://github.com/ethereum/consensus-specs/blob/v1.6.1/specs/altair/light-client/sync-protocol.md"
          citeKey={2}
        >이더리움 합의 명세 v1.6.1에서 전체 비콘 상태 없이 헤더와 위원회, 확정 기록을 확인하는 규칙을 읽을 수 있다. 메인넷 설정과 적용 중인 포크를 기준으로 LightClientHeader, Update, Store의 뜻과 증명 경로의 위치와 깊이를 확인한다. HTTP 응답 형식과 러스트에서 자료형을 고르는 방법은 헬리오스가 정한다.</CitationBlock>
      </div>

      <div id="paper-ethereum-mainnet-preset" className="scroll-mt-24">
        <CitationBlock
          source="Ethereum consensus-specs v1.6.1 · 메인넷 기본값과 설정"
          href="https://github.com/ethereum/consensus-specs/tree/v1.6.1/presets/mainnet"
          citeKey={3}
        >명세 v1.6.1의 메인넷 기본값에 따르면 에포크마다 32슬롯이 있고 위원회 한 기간은 256에포크다. 메인넷 설정에서 일렉트라의 시작 에포크 364,032와 버전 0x05000000을 확인할 수 있다. 이 값은 U1422 계산의 전제다. 실제 API 응답이나 성능을 측정한 수치는 없다.</CitationBlock>
      </div>
    </section>
  );
}
