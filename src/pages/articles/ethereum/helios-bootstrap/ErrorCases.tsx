import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_9 } from "./viz/sectionHeads.shorts";
import { CitationBlock } from "@/components/ui/citation";

export default function ErrorCases({ title }: { title: string }) {
  return (
    <section id="error-cases" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">{title}</h2>
      <ShortExplainer spec={SECTION_9} />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p>시간 초과는 응답을 받지 못한 통신 실패다. 알 수 없는 포크는 응답을 받았어도 형식에 맞춰 내용을 읽지 못한 경우다.</p>
        <p>헤더의 루트가 맞지 않으면 <code>HTR(H)≠C</code>이고 위원회의 경로가 맞지 않으면 <code className="whitespace-normal [overflow-wrap:anywhere]">Fold(HTR(K),B)≠H.state_root</code>다. 체크포인트가 너무 오래된 경우에는 구현의 경과 시간 정책을 확인한다. 엄격히 적용하면 중단한다. 경고를 남기고 계속하는 정책에서도 두 증명 검사는 그대로 필요하다.</p>
        <p>S1을 만들기 전에 중단하면 기존 저장 상태는 유지된다. 두 검사를 통과해 <code>apply_bootstrap</code>을 실행해야 같은 응답에 든 H와 K가 함께 들어간다. 재시도 횟수와 체크포인트 교체 권한, 중단 뒤 디스크 상태를 복구하는 문제는 설정과 운영 글에서 다룬다.</p>
      </div>
      <div id="paper-helios-bootstrap-source" className="scroll-mt-24">
        <CitationBlock source="a16z/helios 43a8c9f — checkpoint configuration and consensus implementation" href="https://github.com/a16z/helios/tree/43a8c9f3cdda41a6f383c4db41d9a83f102638b1/ethereum" citeKey={1} type="code">신뢰할 체크포인트에서 이더리움 경량 클라이언트를 시작하는 방법을 다룬다. 커밋 SHA와 네트워크 설정, 빌드를 고정해 입력과 캐시, 대체 출처와 합의 구현을 확인했다. 출처의 신뢰성이나 감사 완료, 모든 장애에 대한 대응까지 보장하는 자료는 아니다.</CitationBlock>
      </div>
      <div id="paper-light-client-bootstrap-spec" className="scroll-mt-24">
        <CitationBlock source="Ethereum consensus-specs v1.6.1 — light-client bootstrap" href="https://github.com/ethereum/consensus-specs/tree/v1.6.1/specs/altair/light-client" citeKey={2}>최근 블록 루트에서 헤더와 현재 위원회를 초기화하는 문제를 다룬다. 버전 v1.6.1과 활성 포크, 기본 설정과 신뢰할 루트를 고정해 초기화 자료 생성과 initialize_light_client_store의 검증 규칙을 확인했다. 출처와 HTTP 통신, 디스크 저장 정책은 이 규격에서 정하지 않는다.</CitationBlock>
      </div>
      <div id="paper-weak-subjectivity-spec" className="scroll-mt-24">
        <CitationBlock source="Ethereum consensus-specs v1.6.1 — Weak Subjectivity" href="https://github.com/ethereum/consensus-specs/blob/v1.6.1/specs/phase0/weak-subjectivity.md" citeKey={3}>오래 접속을 끊은 지분 증명 노드가 장기 이력을 구별할 기준을 설명한다. 검증자 교체 규모와 네트워크 상태, 명세 버전을 정한 뒤 약한 주관성 기간과 체크포인트 배포 조건을 읽었다. 27시간이나 14일을 모든 네트워크에 적용할 수는 없다.</CitationBlock>
      </div>
    </section>
  );
}
