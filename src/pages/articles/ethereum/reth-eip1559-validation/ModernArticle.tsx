import ShortExplainer from "@/components/viz/ShortExplainer";
import { PIN, OWNER, RECORD, STOP, COST, DECIDE, SOURCE } from "./viz/sectionHeads.shorts";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import RethEip1559Locator, {
  RethEip1559MapReturn,
} from "../reth-eip1559/RethEip1559Locator";
import { rethEip1559V281Tree } from "../reth-eip1559/fileTree";
import {
  RETH_EIP1559_PROJECT_META,
  rethEip1559CodeRefs,
} from "../reth-eip1559/modernCodeRefs";
import BoundaryBranchViz from "./viz/BoundaryBranchViz";
import RethEip1559ValidationViz from "./viz/RethEip1559ValidationViz";

const LABEL = ({ children }: { children: React.ReactNode }) => (
  <span className="mr-2 inline-flex border border-primary/40 px-1.5 py-0.5 font-mono text-[9px] font-black text-primary">
    {children}
  </span>
);

export default function ModernArticle() {
  const sidebar = useCodeSidebar();
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">블록 작성과 검증, 거래 분류에서 같은 기본 수수료가 나올까?</h2>
        <RethEip1559ValidationViz />
        <p className="text-lg leading-8">
          <LABEL>A</LABEL>같은 부모 블록과 거래를 줬는데 새 코드가 계산한 기본 수수료가 기존 값과 1 wei 다르다고 하자. 블록 작성자는 이 가격을 넣어 후보를 만들고 검증자는 받은 헤더의 가격이 맞지 않으면 블록을 거절한다. 단위가 작아도 판정이 달라질 수 있다.
          </p>
          <RethEip1559Locator current="reth-eip1559-validation" />
          <p className="leading-7">격리한 시험 노드에서 블록 작성과 헤더 검증, 대기열 갱신 경로에 같은 부모 헤더와 거래 묶음을 넣는다. 두 버전이 계산한 금액을 1 wei까지 대조하고 영수증과 잔액, 이전 버전으로 되돌린 결과도 비교한다. 아직 새 버전이나 계산 방식의 변경을 제안하는 단계다.
        </p>
      </section>

      <section id="environment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Reth와 Alloy의 버전부터 시험 입력까지 한 묶음으로 기록한다</h2>
        <ShortExplainer spec={PIN} />
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[50rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="text-muted-foreground"><th className="px-3 py-3">영역</th><th className="px-3 py-3">고정할 값</th><th className="px-3 py-3">불일치하면 생기는 문제</th></tr></thead>
            <tbody>{[
              ["Reth", "v2.8.1 · d763342… · 빌드할 때 켠 기능", "호출 경로와 포크 검증이 달라진다."],
              ["Alloy", "alloy-eips와 alloy-consensus v2.5.0", "정수 연산과 거래 처리 규칙이 달라진다."],
              ["체인", "최초 블록, ChainSpec 요약값, 포크 시각, E와 D", "부모가 같아도 다음 가격이 달라진다."],
              ["부모 블록", "번호, 해시, 시각, 가스 한도와 사용량, 기본 수수료", "기준값을 계산한 입력이 달라진다."],
              ["거래", "원본 바이트, 유형, 두 상한, 시험용 가스 사용량", "가격 조건과 정산 결과를 비교할 수 없다."],
              ["실행 환경", "실행 파일 요약값, 플랫폼, 시험 난수의 초깃값, 실행 번호", "결과를 재현하거나 복구 여부를 확인하기 어렵다."],
            ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p><LABEL>O</LABEL>Reth v2.8.1 태그가 가리키는 커밋은 <code className="break-all">d763342fa185e4e90ee79dc65f6a5706168b0bcb</code>다. <code>Cargo.lock</code>은 Alloy의 EIPs와 Consensus 버전을 v2.5.0으로 고정한다. 예전 <code>reth-primitives-traits</code> 설명용 코드와 계속 바뀌는 main 브랜치는 기준에서 뺀다.</p>
        <p>EIP-1559에 따라 보낸 사람이 정한 가스당 가격 상한을 현재 헤더의 기본 수수료와 비교한다. 상한이 기본 수수료 이상이면 이 블록의 가격 조건을 충족한다.</p>
        <p>가격 상한에서 기본 수수료를 빼면 팁에 쓸 수 있는 한도가 남는다. 이 금액과 보낸 사람이 정한 팁 상한 중 작은 값이 실제 팁이다.</p>
      </section>

      <section id="ownership" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">누가 계산하고 어느 기록이 최종 기준이 될까?</h2>
        <ShortExplainer spec={OWNER} />
        <div className="not-prose overflow-x-auto border-y border-border"><table className="w-full min-w-[48rem] border-collapse text-left text-xs leading-5"><thead><tr className="text-muted-foreground"><th className="px-3 py-3">상태</th><th className="px-3 py-3">기준이 되는 기록과 계산</th><th className="px-3 py-3">결과를 확인할 곳</th></tr></thead><tbody>{[
          ["적용할 포크와 탄력 계수 E, 분모 D", "고정한 ChainSpec", "Reth의 EthChainSpec 호출부"],
          ["다음 기본 수수료 후보", "ChainSpec과 Alloy 계산", "블록 작성자와 거래 대기열"],
          ["받은 블록의 기본 수수료", "체인이 채택한 블록의 헤더", "헤더 검증자"],
          ["실제 팁", "거래 상한과 현재 헤더의 기본 수수료", "대기열 순서와 실행 후 정산"],
          ["실제 가스 사용량과 수수료", "거래 영수증과 상태 변화", "잔액과 수령액, 소각액의 기준값"],
          ["배포 상태", "설계 결정 기록(ADR)과 GitOps 배포 절차", "실험 자료 수집기는 읽기만 한다."],
        ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody></table></div>
        <p><LABEL>A</LABEL>기준 구현과 새 구현은 같은 입력을 읽고 각각 계산한다. 수집기는 ChainSpec이나 헤더를 수정할 수 없다. 비교기는 처음 달라진 지점과 입력을 어디서 가져왔는지 기록한다.</p>
        <div className="not-prose flex flex-wrap items-center gap-2"><CodeViewButton onClick={() => sidebar.open("chain-params", rethEip1559CodeRefs["chain-params"])} /><span className="text-xs text-muted-foreground">계수를 고르는 코드</span><CodeViewButton onClick={() => sidebar.open("header-validation", rethEip1559CodeRefs["header-validation"])} /><span className="text-xs text-muted-foreground">기본 수수료와 헤더 검증</span></div>
      </section>

      <section id="baseline" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">기준값과 세 경로의 결과를 한 기록에서 대조한다</h2>
        <ShortExplainer spec={RECORD} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">{[
          ["입력", "부모 블록의 해시와 시각, 가스 한도와 사용량, 기본 수수료"],
          ["계수", "포크 식별자와 탄력 계수, 분모"],
          ["결과", "다음 기본 수수료와 거래의 가격 조건 충족 여부, 팁과 소각액"],
          ["경로", "블록 작성, 헤더 검증, 대기열 갱신과 거래 영수증"],
        ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></div>)}</div>
        <p><LABEL>A</LABEL>다음 기본 수수료가 20.5 gwei라고만 적으면 어느 단계에서 계산이 갈렸는지 찾기 어렵다. 어떤 ChainSpec과 포크로 계수를 골랐고 어느 경로에서 계산했는지, 정확히 몇 wei였으며 어떤 판정이 나왔는지 함께 보관한다.</p>
        <p>이 시험에서는 한 번의 실행에 한 번호를 붙여 비교 기록을 묶는다. 이 기록과 개별 거래가 남기는 영수증은 용도가 다르다.</p>
      </section>

      <section id="experiment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">목표에서 가스를 하나 더 쓰면 어떤 규칙이 적용될까?</h2>
        <BoundaryBranchViz />
        <ol className="not-prose grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-2">{[
          ["01 · 목표 사용량", "사용량을 목표 T보다 하나 적게, 같게, 하나 많게 둔다. 감소·유지·증가 규칙이 맞는지 확인한다. 증가분에 적용할 최솟값과 정수로 구한 금액도 대조한다."],
          ["02 · 변화 폭", "사용량을 0과 최대치 E×T로 둔다. 메인넷 예시의 탄력 계수는 2라서 최대치는 2T다. 기본 수수료 0·1·2와 중간 곱이 큰 사례에서 정수 버림과 범위 초과, 0 아래로 내려가지 않게 빼는 처리를 확인한다."],
          ["03 · 포크", "런던 전환 직전과 전환 블록, 그다음 블록을 비교한다. 초기 기본 수수료가 언제 적용되고 어느 블록부터 부모 헤더를 쓰는지 확인한다."],
          ["04 · 체인 계수", "메인넷의 2와 8, 다른 체인의 E와 D, 잘못된 계수 0을 분리해 각각 기대하는 동작을 적는다."],
          ["05 · 거래 상한", "가격 상한을 기본 수수료보다 작게, 같게, 크게 둔다. 팁 상한이 남은 한도보다 작을 때와 클 때도 비교한다."],
          ["06 · 세 경로", "같은 부모 블록과 같은 기준 시각에서 후보의 실행 환경, 받은 헤더의 검증 코드, 대기열이 예상한 기본 수수료를 비교한다. 세 값이 부호 없는 64비트 정수인 u64로 같아야 한다."],
          ["07 · 정산", "실제 가스 사용량과 환급분을 고정한다. 보낸 사람의 부담액과 수령 주소의 잔액 변화, 소각액을 영수증과 대조한다."],
          ["08 · 재시작과 복구", "새 코드를 멈추고 이전 실행 파일과 ChainSpec으로 되돌린다. 같은 시험 자료를 다시 넣어 헤더와 영수증이 원래 값과 일치하는지 확인한다."],
        ].map(([title, body]) => <li key={title} className="bg-background p-4"><strong>{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></li>)}</ol>
        <p><LABEL>O</LABEL>Reth v2.8.1의 검증 코드는 받은 헤더의 시각을 쓴다. 거래 대기열은 새로 채택한 끝 블록의 시각을 쓰는 경우가 있다. 포크를 전후해서 가격이 다르면 먼저 두 시각이 가리킨 계산 계수가 같은지 확인한다.</p>
        <p><LABEL>?</LABEL>실제 거래 조합과 허용할 지연 시간, 일부 노드에만 먼저 적용할 범위는 대상 환경에서 정한다. 운영 중인 검증자나 공개 RPC에서 포크를 바꾸거나 헤더를 손상하거나 프로세스를 강제로 종료하는 시험은 하지 않는다.</p>
      </section>

      <section id="recovery" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">1 wei라도 다르면 배포를 멈추고 차이가 난 입력을 남긴다</h2>
        <ShortExplainer spec={STOP} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-5">{[
          ["발견", "헤더와 영수증의 차이 확인"],
          ["중지", "새 버전의 배포 중단"],
          ["보존", "부모 블록과 규칙, 계산 기록"],
          ["복구", "이전 실행 파일과 ChainSpec"],
          ["재확인", "모든 시험 자료를 다시 실행"],
        ].map(([title, body]) => <div key={title} className="bg-background p-3"><strong className="text-xs">{title}</strong><p className="mt-2 text-[10px] leading-4 text-muted-foreground">{body}</p></div>)}</div>
        <p><LABEL>A</LABEL>잘못 계산한 후보 헤더를 기준 체인의 자료에 덮어쓰지 않는다. 부모 헤더와 ChainSpec 요약값, 기준과 후보 양쪽의 계산 기록을 남기고 이전 실행 파일과 설정으로 복구한다.</p>
        <p>이미 만들었지만 제안하지 않은 후보 블록은 폐기한다. 받은 블록은 이전 버전의 검증자로 다시 판정한다.</p>
      </section>

      <section id="metrics" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">합의와 정산, 복구 결과가 맞은 뒤에 처리 비용을 잰다</h2>
        <ShortExplainer spec={COST} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">{[
          ["합의", "다음 기본 수수료와 헤더 판정이 같은가?"],
          ["정산", "팁과 보낸 사람의 부담액, 수령액과 소각액이 같은가?"],
          ["복구", "이전 버전으로 돌아가 다시 시작한 뒤 모든 입력을 재현했는가?"],
          ["비용", "연산당 시간(ns/op), CPU 사용량, 메모리 할당과 후보 블록 대기 시간은 얼마인가?"],
        ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></div>)}</div>
        <p><LABEL>M</LABEL>대상 장비에 실제 거래를 넣어 얻은 성능과 복구 시간은 아직 없다. Reth v2.8.1과 Alloy v2.5.0의 조합이 이전보다 빠르거나 안전한지도 이 자료만으로 알 수 없다.</p>
      </section>

      <section id="decision" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">코드를 바꾼 뒤 어떤 결과가 나오면 채택할 수 있을까?</h2>
        <ShortExplainer spec={DECIDE} />
        <div className="not-prose border-y border-border py-4 text-sm leading-6">
          <p>현재 상태는 <strong>제안(proposed)</strong>이다.</p>
          <p className="mt-2"><strong>채택하려면</strong> 포크 전환, 목표 사용량과 정수 계산, 거래 상한과 정산의 경계마다 두 구현을 비교한다. 헤더와 판정 종류, 영수증과 잔액이 모두 같고 이전 버전으로 복구한 뒤 재실행해도 일치해야 한다.</p>
          <p className="mt-2">1 wei 차이, 경로마다 다른 계수, 잘못된 가격 판정, 소각액이나 수령액의 오류가 한 번이라도 나타나면 <strong>기각한다.</strong> 안전하게 복구할 수 없어도 마찬가지다.</p>
          <p className="mt-2">Reth 또는 Alloy 버전, ChainSpec과 포크 일정, 체인별 계수, 거래 유형, 가상 머신 정산이나 배포 절차가 바뀌면 <strong>다시 검토한다.</strong></p>
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">명세와 코드에서 확인한 규칙과 현장에서 잴 값을 가른다</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="EIP-1559 specification" citeKey={1} href="https://eips.ethereum.org/EIPS/eip-1559"><p><LABEL>O</LABEL>EIP-1559가 기본 수수료를 갱신하는 법과 유형 2 거래의 상한, 소각 규칙을 정한다.</p><p>Reth의 배포 절차나 대상 장비의 성능은 이 문서로 확인할 수 없다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · ChainSpec and consensus validation" citeKey={2} type="code" href="https://github.com/paradigmxyz/reth/tree/v2.8.1/crates/consensus"><p><LABEL>O</LABEL>포크 전환과 기본 수수료의 예상값, 받은 헤더의 값이 다를 때 거절하는 코드를 확인했다.</p><p><LABEL>M</LABEL>대상 환경에서 일부 노드에 먼저 적용하고 되돌리는 데 걸린 시간과 실제 불일치의 분포는 아직 측정하지 않았다.</p></CitationBlock>
        <CitationBlock source="Alloy v2.5.0 · EIP-1559 implementation" citeKey={3} type="code" href="https://github.com/alloy-rs/alloy/tree/v2.5.0/crates/eips/src/eip1559"><p><LABEL>O</LABEL>고정한 버전에서 정수 연산과 잘못된 계수를 처리하는 법, 거래 팁을 정하는 코드를 확인했다.</p><p>공식 프로젝트의 시험만으로 대상 환경에서 세 경로의 값이 일치한다고 단정할 수 없다.</p></CitationBlock>
      </section>

      <RethEip1559MapReturn current="reth-eip1559-validation" />
      <CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={rethEip1559CodeRefs} fileTrees={{ reth: rethEip1559V281Tree }} projectMetas={RETH_EIP1559_PROJECT_META} />
    </article>
  );
}
