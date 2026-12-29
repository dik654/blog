import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { CitationBlock } from "@/components/ui/citation";
import { codeRefs } from "./codeRefs";
import SyncAdvanceViz from "./viz/SyncAdvanceViz";

interface Props { title: string; onCodeRef: (key: string, ref: CodeRef) => void }

export default function SyncLoop({ title, onCodeRef }: Props) {
  return (
    <section id="sync-loop" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">{title}</h2>
      <SyncAdvanceViz />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p>처음 동기화할 때 <code>sync</code>는 저장 상태를 초기화한다. 체크포인트에서 시작해 갱신 목록을 차례로 검증하고 적용한 뒤 마지막으로 확정 기록을 반영한다. 새 체크포인트가 생기면 채널로 알린다. 끝까지 새 값이 없으면 시작할 때 쓴 체크포인트를 보낸다.</p>
        <p>동기화를 마친 뒤 <code>advance</code>가 먼저 검증하고 적용하는 것은 확정 기록이다. 다음 위원회가 비어 있을 때만 현재 확정 슬롯이 속한 기간의 갱신 자료 한 건을 더 요청한다. 한 건이 와서 검증까지 통과해야 적용을 시도한다.</p>
        <h3>메모리의 상태를 바꾸고 체크포인트를 알린다</h3>
        <p>확인한 헬리오스 커밋 <code>43a8c9f3</code>에서 이 함수들이 바꾸는 <code>LightClientStore</code>는 메모리에 있다. 적용에 성공해도 디스크에 모든 변경을 한 번에 기록했다거나 프로세스를 재시작하면 복구할 수 있다는 보장은 없다.</p>
        <p>서버에서 응답이 늦어 시간 초과가 났다면 다른 서버에 같은 요청을 보낼 수 있다. 서명이나 경로가 틀리면 같은 자료를 다시 받아도 소용없다. 미래 슬롯이라는 판정은 현재 슬롯을 기준으로 하므로 로컬 시계가 크게 어긋났다면 미래인지 오래된 자료인지 판단할 기준부터 확인해야 한다.</p>
        <h3>다시 요청하면 해결되는 경우는 언제일까?</h3>
        <p>341칸과 342칸의 차이, 비트와 공개 키의 짝, 서명 도메인, 확정 기록과 위원회의 경로, 슬롯 8,191과 8,192 사이의 교체를 구분해 보자. 서버 전환과 장애 뒤 재시작, 디스크 저장 여부, 지연 시간과 가용성의 기준은 환경을 고정하고 실험해야 알 수 있다.</p>
      </div>
      <div className="not-prose mt-5">
        <CodeViewButton label="sync와 advance 호출 순서 보기" onClick={() => onCodeRef("hl-sync-loop", codeRefs["hl-sync-loop"])} />
      </div>
      <div id="paper-helios-consensus-source" className="scroll-mt-24">
        <CitationBlock source="a16z/helios source snapshot 43a8c9f — Ethereum consensus client" href="https://github.com/a16z/helios/tree/43a8c9f3cdda41a6f383c4db41d9a83f102638b1/ethereum" citeKey={1} type="code">헬리오스가 이더리움 경량 클라이언트용 갱신 자료를 받고 적용하는 과정을 확인했다. 커밋 43a8c9f3의 합의 RPC와 저장 상태, 동기화 코드가 근거다. 커밋과 기능 설정, 네트워크와 제공자를 고정했을 때의 함수 호출과 오류 처리만 다룬다. 개발 중인 master의 경로나 감사 완료 여부, 모든 장비의 응답 시간은 보장하지 않는다.</CitationBlock>
      </div>
      <div id="paper-light-client-update-spec" className="scroll-mt-24">
        <CitationBlock source="Ethereum consensus-specs v1.6.1 — Altair light-client sync protocol" href="https://github.com/ethereum/consensus-specs/blob/v1.6.1/specs/altair/light-client/sync-protocol.md" citeKey={2}>제한된 자원으로 외부 갱신 자료를 검증해 잠정 헤더와 확정 헤더, 위원회를 유지하는 명세다. v1.6.1의 포크와 기본값, 신뢰할 저장 상태를 정하고 검증과 순위 결정, 적용과 강제 갱신 규칙을 실행 가능한 의사 코드로 확인했다. 헬리오스의 조회 주기와 디스크 보존, 실행 RPC는 이 합의 규칙이 정하지 않는다.</CitationBlock>
      </div>
      <div id="paper-bls-consensus-dependency" className="scroll-mt-24">
        <CitationBlock source="Ethereum consensus-specs v1.6.1 — BLS and signing domains" href="https://github.com/ethereum/consensus-specs/tree/v1.6.1/specs" citeKey={3}>합의 서명에 체인과 포크, 역할을 반영하는 명세다. 알맞은 포크 버전과 최초 검증인 집합의 루트, BLS 규격을 전제로 서명 대상 루트와 도메인, 포크별 검증 호출의 의미를 정한다. BLS 서명이 맞아도 확정 기록의 경로와 실행 상태는 따로 확인해야 한다.</CitationBlock>
      </div>
      <div id="paper-sync-committee-selection" className="scroll-mt-24">
        <CitationBlock source="Ethereum consensus-specs v1.6.1 — Altair sync committee selection" href="https://github.com/ethereum/consensus-specs/blob/v1.6.1/specs/altair/beacon-chain.md#get_next_sync_committee_indices" citeKey={4}>합의 상태에서 위원회 명단과 공개 키 목록을 만드는 절차다. v1.6.1의 알테어 이후 활성 검증인 집합과 네트워크 설정을 전제로 한다. 같은 검증인 번호가 여러 번 뽑힐 수 있고 키도 그 순서대로 들어간다. 따라서 512칸을 채운 검증인 수는 512명보다 적을 수 있다. 중복된 칸도 남겨야 한다.</CitationBlock>
      </div>
    </section>
  );
}
