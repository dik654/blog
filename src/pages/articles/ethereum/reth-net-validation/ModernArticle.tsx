import ShortExplainer from "@/components/viz/ShortExplainer";
import { RUN, RECORD, NORMAL, RESTORE, COST, DECIDE, SOURCE } from "./viz/sectionHeads.shorts";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import RethNetworkLocator, { RethNetworkMapReturn } from "../reth-net/RethNetworkLocator";
import { rethNetworkV281Tree } from "../reth-net/fileTree";
import { RETH_NETWORK_PROJECT_META, rethNetworkCodeRefs } from "../reth-net/modernCodeRefs";
import CleanupCountersViz from "./viz/CleanupCountersViz";
import FirstDivergenceViz from "./viz/FirstDivergenceViz";
import RethNetworkValidationViz from "./viz/RethNetworkValidationViz";

const Label = ({ children }: { children: ReactNode }) => (
  <span className="mr-2 inline-flex border border-primary/40 px-1.5 py-0.5 font-mono text-[9px] font-black text-primary">{children}</span>
);

export default function ModernArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">끊은 연결이 한 자리로 남으면 무엇이 잘못됐을까?</h2>
        <RethNetworkValidationViz />
        <p className="text-lg leading-8">
          <Label>A</Label>같은 상대와 연결했다가 끊었다. 기준판에서는 활성 연결 수가 1에서 0이 됐다. 변경판에서는 1이 남았다. 변경판이 더 빨리 연결했더라도 이대로 채택하면 다음 연결에 쓸 자리가 줄어든다.
        </p>
        <RethNetworkLocator current="reth-net-validation" />
        <p className="leading-7">
          앞 글의 <Link to="/cs/blockchain/reth-net#identity">ID 대조</Link>와 <Link to="/cs/blockchain/reth-net#capability">공통 버전 선택</Link>, <Link to="/cs/blockchain/reth-net#status">Status 검사</Link>, <Link to="/cs/blockchain/reth-net#data-path">자료 교환</Link>과 <Link to="/cs/blockchain/reth-net#failure-boundaries">종료 후 정리</Link>를 두 판에서 각각 살펴본다. 격리한 시험 노드에 같은 상대와 메시지, 장애 상황을 재생하고 재시작과 복구 결과까지 일치해야 성능을 비교한다.
        </p>
      </section>

      <section id="environment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">두 프로그램에 같은 상대와 시간표를 준다</h2>
        <ShortExplainer spec={RUN} />
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[54rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="text-muted-foreground"><th className="px-3 py-3">고정 영역</th><th className="px-3 py-3">기록할 값</th><th className="px-3 py-3">빠지면 생기는 혼동</th></tr></thead>
            <tbody>{[
              ["실행 파일", "Reth 태그와 커밋, 요약값과 Cargo 기능 설정", "구현과 통신 규격의 차이"],
              ["통신 설정", "연결 수와 대기 시간, 대기열, discv4와 discv5, 최초 연결 목록", "기본값과 적용값의 차이"],
              ["체인", "ChainSpec 요약값과 최초 블록, Fork ID 일정", "Status의 호환성 차이"],
              ["접속 후보", "노드 ID와 주소, 노드 기록과 DNS 응답", "탐색 결과와 접속 시도 순서의 차이"],
              ["연결할 때 쓸 값", "ECIES로 확인할 공개 키, Hello의 지원 목록, Status 원문", "ID와 버전, 체인 차이"],
              ["실행 환경", "시계와 난수 초깃값, 장애 일정, 운영체제와 네트워크 카드", "시간 초과와 처리 순서, 성능 차이"],
            ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p>
          <Label>O</Label>기준판은 Reth v2.8.1의 커밋 <code>d763342fa185e4e90ee79dc65f6a5706168b0bcb</code>이다. 공식 devp2p 규격은 커밋 <code>2c19a28b</code>를 기준으로 한다. 개발 중인 브랜치나 현재 문서에 나온 버전 번호를 예전 실행 파일에 그대로 적용하지 않는다.
        </p>
      </section>

      <section id="ownership" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">시험 기록을 모으는 쪽은 노드 상태를 바꾸지 않는다</h2>
        <ShortExplainer spec={RECORD} />
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[52rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="text-muted-foreground"><th className="px-3 py-3">상태</th><th className="px-3 py-3">값을 바꾸는 곳</th><th className="px-3 py-3">검증할 때 읽는 기록</th></tr></thead>
            <tbody>{[
              ["후보와 접속 시도", "노드 탐색기와 이웃 관리자", "주소의 출처와 후보 주소, 접속 시도와 결과"],
              ["확인한 상대", "ECIES 통신 연결", "상대의 공개 키와 Hello의 ID"],
              ["공통 규격", "RLPx의 Hello 교환", "양쪽의 지원 목록과 선택한 버전"],
              ["ETH 호환성", "EthHandshake와 ForkFilter", "최초 블록과 버전, 체인과 Fork ID 대조 결과"],
              ["준비 중인 자리와 활성 자리", "SessionManager", "세션 ID와 상태 변화, 종료 사유"],
              ["자료의 유효성", "ETH 처리기와 거래 대기열, 동기화 검증기", "자료를 받아들였거나 거절한 사유"],
            ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p>
          기록 수집기는 관찰한 값을 한 실행 번호에 묶는다. 연결 목록이나 상대 평가를 고치지 않는다. 기존 관리자와 새 프로그램이 함께 같은 노드 상태를 바꾸면 시험 조건 자체가 달라진다.
        </p>
      </section>

      <section id="baseline" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">eth/67로 연결할 때 준비한 자리가 활성 자리로 바뀐다</h2>
        <ShortExplainer spec={NORMAL} />
        <p>
          앞 글처럼 이쪽의 <code>{`{69,67,66}`}</code>과 상대의 <code>{`{68,67,66}`}</code>에서 eth/67을 고른다. 최초 블록과 체인이 같고 Fork ID도 호환되면 이 예에서 활성 연결 하나가 생긴다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["초기 확인", "인증한 ID와 Hello의 ID 일치 · eth/67 선택 · Status 통과"],
            ["연결 상태", "준비 1→0 · 활성 0→1 · 종료 사유 없음"],
            ["자료 교환", "알림 · 요청 ID · 응답 요약값 · 검증 결과"],
          ].map(([title, value]) => <div key={title} className="min-w-0 bg-background p-4"><strong className="text-xs">{title}</strong><code className="mt-2 block break-words text-[10px] leading-5 text-primary">{value}</code></div>)}
        </div>
        <p>
          <Label>A</Label>시험 프로그램에서 사건 기록과 지표, 로그를 같은 ID로 묶어 위 자료를 만든다. Reth가 처음부터 이런 형식으로 한데 모아 주는 것은 아니다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("session-test", rethNetworkCodeRefs["session-test"])} />
          <span className="text-xs text-muted-foreground">통합 시험에서 선택한 eth/67 확인</span>
          <CodeViewButton onClick={() => sidebar.open("status", rethNetworkCodeRefs.status)} />
          <span className="text-xs text-muted-foreground">Status outcome oracle</span>
        </div>
      </section>

      <section id="experiment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">한 가지씩 바꿔야 결과가 달라진 이유를 알 수 있다</h2>
        <FirstDivergenceViz />
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[58rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="text-muted-foreground"><th className="px-3 py-3">경계</th><th className="px-3 py-3">한 번에 바꿀 입력</th><th className="px-3 py-3">기대 결과</th><th className="px-3 py-3">반드시 0이어야 할 잔류 상태</th></tr></thead>
            <tbody>{[
              ["ID", "인증한 키와 Hello의 ID가 다르다.", "UnexpectedHandshakeIdentity", "활성 세션과 다른 규격의 호출"],
              ["지원 목록", "서로 공통으로 쓸 버전이 없다.", "NoSharedCapabilities", "Status 시도와 활성 자리"],
              ["Status", "응답이 없거나 최초 블록과 체인, Fork ID 중 하나가 맞지 않는다.", "시간 초과 또는 원인별 연결 오류", "활성 세션"],
              ["메시지", "크기나 형식이 맞지 않거나 요청하지 않은 응답이다.", "규격 위반 또는 사유별 거절", "잘못 받아들인 자료와 계속 커지는 버퍼"],
              ["처리량", "상대가 느리거나 알림이 한꺼번에 온다.", "대기열 한도 적용", "계속 느는 상주 메모리와 미결 요청"],
              ["재시작", "연결 준비와 활성 상태, 응답 대기 중에 각각 시험을 중단한다.", "재시작 뒤 새로 연결", "남은 자리와 중복으로 받은 자료"],
            ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p>
          한 실행에서는 한 조건만 바꾼다. 탐색 방식과 연결 절차, 대기열 설정과 네트워크 카드 조건이 한꺼번에 달라지면 처음 어느 결과가 왜 달라졌는지 찾기 어렵다.
        </p>
      </section>

      <section id="failure" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">연결을 닫은 뒤 다섯 값이 제자리로 돌아와야 한다</h2>
        <CleanupCountersViz />
        <p>
          최초 블록이 다른데도 연결을 허용하거나 ID가 다른 문제를 엉뚱한 이웃의 평가에 기록하면 변경판을 기각한다. 연결 시간이 줄었어도 마찬가지다. 전체 오류율보다 먼저 어디서 왜 끝났고 어떤 자원이 남았는지를 확인한다.
        </p>
        <ul className="space-y-3 pl-5 text-sm leading-7">
          <li>두 판에서 고른 ETH 버전이나 Status 결과, 받아들인 메시지 기록이 다르면 처리 결과가 틀렸다.</li>
          <li>준비 중인 연결 수와 활성 연결 수, 답을 기다리는 요청 수, 대기열의 바이트 수와 타이머가 처음 값으로 돌아오지 않으면 정리에 실패했다.</li>
          <li>이쪽 용량 부족이나 대기 시간 초과를 상대의 규격 위반으로 처리해 영구 차단하면 책임을 잘못 돌렸다.</li>
          <li>기록 수집기를 꺼야만 시험을 통과하거나 출처를 찾을 수 없는 종료 사유가 생기면 관측 결과를 믿기 어렵다.</li>
        </ul>
      </section>

      <section id="recovery" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">기준판으로 되돌린 뒤 언제 통신을 재개할까?</h2>
        <ShortExplainer spec={RESTORE} />
        <ol className="not-prose grid gap-3 text-sm leading-6 sm:grid-cols-4">
          {[
            ["1 · 격리", "변경판에서 새 연결을 받거나 다른 노드로 접속하지 않도록 하고 시험 기록을 보존한다."],
            ["2 · 복원", "실행 파일과 기능, 통신 설정과 최초 연결 목록을 기준판으로 되돌리고 요약값을 맞춰 본다."],
            ["3 · 재생", "정상 연결과 ID, 지원 목록, Status, 처리량 시험을 모두 되풀이한다."],
            ["4 · 통신 재개", "준비 중인 연결과 활성 연결, 받아들인 자료와 자원 사용 기록이 기준판과 같아야 다시 통신을 시작한다."],
          ].map(([title, body]) => <li key={title} className="border-l-2 border-primary/45 pl-3"><strong className="block text-xs">{title}</strong><span className="mt-2 block break-keep text-xs text-muted-foreground">{body}</span></li>)}
        </ol>
        <p>
          프로세스가 다시 실행돼도 복구를 마쳤다고 단정할 수 없다. 정상 입력은 다시 연결하고, 거절해야 할 입력은 같은 이유로 거절하고, 이전 실행의 자리와 버퍼는 모두 비워야 한다.
        </p>
      </section>

      <section id="metrics" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">통신 결과와 복구를 대조한 다음 성능을 잰다</h2>
        <ShortExplainer spec={COST} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["1 · 정확성", "선택한 버전과 Status 결과, 받아들인 메시지 기록"],
            ["2 · 자원 한도", "준비 중인 연결과 활성 연결, 응답 대기 건수, 대기열 바이트와 상주 메모리(RSS)"],
            ["3 · 복구", "재시작과 이전 판 복원, 통신 재개에 걸린 시간"],
            ["4 · 비용", "접속과 초기 확인에 걸린 시간, CPU와 메모리 사용량, 단위 시간에 받은 유효 자료량"],
          ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-xs">{title}</strong><span className="mt-2 block break-keep text-[10px] leading-5 text-muted-foreground">{body}</span></div>)}
        </div>
        <p>
          <Label>M</Label>실제 환경에서 이 수치들을 아직 재지 않았다. 변경판이 더 빠르거나 메모리를 덜 쓴다고 판단할 근거가 없다.
        </p>
      </section>

      <section id="decision" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">연결 시간이 줄어도 변경을 기각하는 경우</h2>
        <ShortExplainer spec={DECIDE} />
        <p>
          지금은 제안 단계(proposed)다. 두 판에서 ID와 지원 목록, Status, 자료 처리 결과와 자원 정리, 재시작과 복구 결과가 모두 같아야 한다. 그 뒤 측정한 비용도 운영 목표 안에 들어야 채택(accepted)으로 바꾼다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2">
          <div className="bg-background p-4"><strong className="text-xs text-primary">채택하려면</strong><p className="mt-2 text-xs leading-6 text-muted-foreground">모든 시험 결과가 같고 자원 한도를 지켜야 한다. 복원 뒤 시험을 다시 통과하고 종료 사유를 추적할 수 있어야 한다. 운영자가 직접 따를 절차도 필요하다.</p></div>
          <div className="bg-background p-4"><strong className="text-xs text-amber-700 dark:text-amber-300">기각할 때</strong><p className="mt-2 text-xs leading-6 text-muted-foreground">잘못된 연결을 허용하거나 다른 이웃에 오류를 돌리면 기각한다. 대기열이 끝없이 커지거나 자리가 남거나 안전하게 되돌릴 수 없어도 마찬가지다. 통신 규격을 별도로 고쳐 유지할 수 없다면 채택하지 않는다.</p></div>
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">코드에서 확인한 것과 실제 장비에서 잴 것</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="Reth v2.8.1 · network session and eth-wire" citeKey={1} type="code" href="https://github.com/paradigmxyz/reth/tree/d763342fa185e4e90ee79dc65f6a5706168b0bcb/crates/net">
          <Label>O</Label>인증한 ID와 공통 규격, Status를 확인하고 활성 세션을 관리하는 코드를 살펴봤다.
          대상 장비의 연결 시간이나 대기열 사용량, 재시작 결과는 이 코드로 알 수 없다.
        </CitationBlock>
        <CitationBlock source="Ethereum devp2p specifications @ 2c19a28" citeKey={2} type="paper" href="https://github.com/ethereum/devp2p/tree/2c19a28b25c29487773ad6b07243e290fa8d65ec">
          <Label>O</Label>RLPx의 Hello와 지원 목록, ETH의 Status와 자료 메시지가 무엇을 뜻하는지 확인했다.
          Reth가 이웃을 평가하는 방법과 대기열 크기, 기본 설정과 이전 판으로 복구하는 절차는 이 규격이 정하지 않는다.
        </CitationBlock>
        <p>
          <Label>?</Label>실제 환경에서 이웃의 분포와 NAT 및 방화벽 조건, 패킷 손실, 네트워크 카드와 커널, 공격성 트래픽과 목표 복구 시간(RTO)은 아직 확인하지 못했다. 이 상태에서 변경을 바로 채택하거나 성능이 낫다고 판단할 수 없다.
        </p>
      </section>

      <RethNetworkMapReturn current="reth-net-validation" />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={rethNetworkCodeRefs}
        fileTrees={{ reth: rethNetworkV281Tree }}
        projectMetas={RETH_NETWORK_PROJECT_META}
      />
    </article>
  );
}
