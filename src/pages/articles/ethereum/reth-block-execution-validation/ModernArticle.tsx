import ShortExplainer from "@/components/viz/ShortExplainer";
import { SETUP, OWNER, FAIL, RESTORE, COST, DECIDE, SOURCE } from "./viz/sectionHeads.shorts";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import RethBlockExecutionLocator, { RethBlockExecutionMapReturn } from "../reth-block-execution/RethBlockExecutionLocator";
import { rethBlockExecutionV281Tree } from "../reth-block-execution/fileTree";
import { RETH_BLOCK_EXECUTION_PROJECT_META, rethBlockExecutionCodeRefs } from "../reth-block-execution/modernCodeRefs";
import RethBlockExecutionValidationViz from "./viz/RethBlockExecutionValidationViz";
import FirstDivergenceViz from "./viz/FirstDivergenceViz";
import CrashBoundaryViz from "./viz/CrashBoundaryViz";

const Label = ({ children }: { children: ReactNode }) => <span className="mr-2 inline-flex border border-primary/40 px-1.5 py-0.5 font-mono text-[9px] font-black text-primary">{children}</span>;

export default function ModernArticle() {
  const sidebar = useCodeSidebar();
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">누적 가스가 90과 95라면 어느 거래부터 달랐을까?</h2>
        <RethBlockExecutionValidationViz />
        <p className="text-lg leading-8"><Label>A</Label>같은 블록의 거래 다섯 건을 처리했다. 기존 프로그램의 누적 가스는 90이고 새 프로그램은 95라고 하자. 거래별 영수증을 보면 두 값이 처음 벌어진 곳은 세 번째 거래다. 이 숫자는 차이를 보여 주려고 줄여 쓴 예다.</p>
        <RethBlockExecutionLocator current="reth-block-execution-validation" />
        <p className="leading-7">운영 중인 검증 노드는 그대로 둔다. 격리한 시험 노드에서 같은 부모 상태와 헤더, 블록 원본을 두 실행기에 주고 정상 결과를 얻은 뒤 조건을 하나씩 바꾼다.</p>
        <p>앞 글의 <Link to="/cs/blockchain/reth-block-execution#execution">거래 실행 순서</Link>와 <Link to="/cs/blockchain/reth-block-execution#bundle">결과 묶음</Link>, <Link to="/cs/blockchain/reth-block-execution#validation-boundary">실행 뒤 검사</Link>를 기준으로 삼는다. 어떤 자료가 있어야 변경을 채택하고 필요하면 원래 상태로 돌아갈 수 있을까?</p>
      </section>

      <section id="environment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">두 실행기에 같은 부모 상태와 블록을 준다</h2>
        <ShortExplainer spec={SETUP} />
        <div className="not-prose overflow-x-auto border-y border-border"><table className="w-full min-w-[52rem] border-collapse text-left text-xs leading-5"><thead><tr className="text-muted-foreground"><th className="px-3 py-3">고정 영역</th><th className="px-3 py-3">기록할 값</th><th className="px-3 py-3">빠지면 생기는 혼동</th></tr></thead><tbody>{[
          ["실행 파일", "Reth 태그와 커밋, 기능 설정과 요약값", "실행기와 검증 코드의 차이"],
          ["라이브러리", "Alloy EVM과 revm, 저장소 패키지 판본", "포크별 처리와 상태 해석의 차이"],
          ["체인 설정", "최초 블록과 ChainSpec의 요약값, 포크 적용 일정", "적용한 EVM 규칙의 차이"],
          ["부모 블록", "헤더와 상태 사본, 기준 체인의 해시", "시작 상태의 차이"],
          ["실행할 블록", "원본 바이트와 서명으로 확인한 발신자, 헤더의 기댓값", "본문 순서와 발신자 확인 결과의 차이"],
          ["실행 환경", "CPU와 파일 시스템, 캐시 상태와 재시작 일정", "성능과 중단 뒤 복구의 차이"],
        ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody></table></div>
        <p><Label>O</Label>기준 구현은 Reth v2.8.1의 커밋 <code>d763342fa185e4e90ee79dc65f6a5706168b0bcb</code>다. 개발 중인 브랜치나 v2.2.0의 예전 인터페이스를 섞지 않는다.</p>
      </section>

      <section id="ownership" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">실행과 검증, 기준 체인 갱신은 누가 맡을까?</h2>
        <ShortExplainer spec={OWNER} />
        <div className="not-prose overflow-x-auto border-y border-border"><table className="w-full min-w-[50rem] border-collapse text-left text-xs leading-5"><thead><tr className="text-muted-foreground"><th className="px-3 py-3">상태</th><th className="px-3 py-3">권위 있는 writer</th><th className="px-3 py-3">검증기가 기록할 증거</th></tr></thead><tbody>{[
          ["부모 상태", "고정한 시점의 저장 자료", "부모 해시와 루트, 사본의 요약값"],
          ["EVM 환경", "EthEvmConfig와 ChainSpec", "규칙 식별자와 블록 환경, 실행에 필요한 자료"],
          ["임시 상태와 영수증", "블록 실행기와 revm", "실행 결과와 BundleState, 오류 종류"],
          ["실행 뒤 판정", "합의 규칙과 블록을 검사하는 코드", "실제 값과 기댓값, 거절 이유"],
          ["기준 체인 상태", "검증 뒤 체인을 갱신하는 코드", "받아들인 블록과 상태 루트, 재시작 뒤 상태"],
          ["배포 상태", "설계 결정 기록과 배포 절차", "새 판본 격리, 복구 자료의 요약값, 서비스 재개 승인"],
        ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody></table></div>
        <p><Label>A</Label>두 프로그램은 별도 프로세스에서 실행하고 저장 폴더도 따로 둔다. 정해 둔 공통 입력은 읽기만 한다. 기록을 모으는 도구가 상태나 판정을 고치면 어느 쪽이 결과를 바꿨는지 구별하기 어렵다.</p>
      </section>

      <section id="baseline" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">다섯 거래의 영수증을 맞춰 첫 차이를 찾는다</h2>
        <FirstDivergenceViz />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">{[
          ["입력", "부모 상태와 헤더, 본문 순서와 포크"],
          ["실행", "영수증의 성공 여부와 가스, 로그와 요청"],
          ["상태", "BundleState와 실행 뒤 상태 루트"],
          ["승인", "검증 판정과 기준 체인 갱신, 재시작 뒤 값"],
        ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></div>)}</div>
        <p><Label>A</Label>두 프로그램에 같은 블록을 넣으면 입력 블록의 해시도 같다. 실행 결과의 요약값만 남기면 값이 달라져도 어디서부터 달랐는지 알기 어렵다.</p>
        <p>예에서 두 거래까지 누적 가스는 양쪽 모두 20이다. 세 번째에서 60과 65로 갈리고 마지막까지 5만큼 차이가 난다. 같은 실험 번호 아래 거래별 영수증과 누적 가스, BundleAccount의 변경 전후 값과 포크별 요청, 각 검증 항목을 모은다.</p>
        <div className="not-prose flex flex-wrap items-center gap-2"><CodeViewButton onClick={() => sidebar.open("execution-output", rethBlockExecutionCodeRefs["execution-output"])} /><span className="text-xs text-muted-foreground">저장할 실행 결과 필드</span><CodeViewButton onClick={() => sidebar.open("post-execution-validation", rethBlockExecutionCodeRefs["post-execution-validation"])} /><span className="text-xs text-muted-foreground">헤더와 대조할 값</span></div>
      </section>

      <section id="experiment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">프로그램을 멈추는 시점과 오류 조건을 하나씩 바꾼다</h2>
        <CrashBoundaryViz />
        <ol className="not-prose grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-2">{[
          ["01 · 정상 실행", "두 송금과 정상적인 계약 호출에서 실행 결과와 변경 묶음, 검증 판정과 상태 루트가 일치하는지 본다."],
          ["02 · REVERT", "실패 영수증과 가스, 논스를 남기고 호출 안의 상태 변경을 되돌리는지 대조한다."],
          ["03 · 거래 오류", "논스와 최소 필요 가스, 거래 형식이 잘못됐을 때 같은 지점에서 같은 종류의 오류로 거절하는지 본다."],
          ["04 · 상태 변경", "CREATE와 SELFDESTRUCT, 저장 공간을 비우거나 계정이 빈 경우를 시험한다. 변경 전후의 값과 복구 기록, 상태 루트를 대조한다."],
          ["05 · 포크 적용", "새 규칙을 적용하기 직전과 직후의 블록을 실행한다. 실행 환경과 시스템 작업, 영수증과 헤더 대조에서 첫 차이를 찾는다."],
          ["06 · 헤더 불일치", "가스와 영수증, 요청과 블록 접근 목록(BAL), 상태 루트의 기댓값을 하나씩 바꿔 해당 규칙에 따라 거절하는지 확인한다."],
          ["07 · 중단과 체인 재구성", "실행 전후와 결과 공개 직전에 멈춘다. 재시작과 공통 조상으로의 복구, 재실행 결과를 대조한다."],
          ["08 · 이전 판본 복원", "새 프로그램을 중지한다. 원래 프로그램과 ChainSpec, 설정으로 돌아간 뒤 모든 입력과 재시작 결과를 대조한다."],
        ].map(([title, body]) => <li key={title} className="bg-background p-4"><strong>{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></li>)}</ol>
        <p><Label>?</Label>시험할 블록 수와 실행 시간의 p95와 p99 허용치, 일부에 먼저 적용할 범위와 복구 목표는 아직 정하지 않았다. 운영 체인이나 고객 요청을 대상으로 장애 시험을 하지 않는다.</p>
      </section>

      <section id="failure" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">실패 영수증과 블록 거절을 구별해 기록한다</h2>
        <ShortExplainer spec={FAIL} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">{[
          ["REVERT", "실패 영수증을 남긴다.", "블록은 유효할 수 있다."],
          ["거래 규칙 위반", "실행 중 오류를 돌려준다.", "결과를 승인하지 않는다."],
          ["루트 불일치", "실행 뒤 검사에서 거절한다.", "기준 체인에 반영하지 않는다."],
          ["저장소 조회 오류", "실행을 멈춘다.", "불완전한 변경 묶음을 공개하지 않는다."],
        ].map(([title, signal, effect]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5">{signal}</p><p className="mt-2 text-[10px] leading-4 text-muted-foreground">결과 · {effect}</p></div>)}</div>
        <p><Label>A</Label>같은 오류로 묶으면 무엇을 복구해야 할지 알 수 없다. 네 경우에 남는 상태와 영수증, 어느 지점에서 처리나 승인을 멈췄는지 따로 기록한다.</p>
      </section>

      <section id="recovery" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">기준 판본과 설정으로 돌아가 모든 입력을 다시 확인한다</h2>
        <ShortExplainer spec={RESTORE} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-5">{[
          ["발견", "처음 달라진 값"], ["격리", "새 프로그램으로 가는 요청 0건"], ["전환", "기존 프로그램 유지"], ["복원", "판본과 규칙, 설정"], ["재개", "모든 입력 재검사"],
        ].map(([title, body]) => <div key={title} className="bg-background p-3"><strong className="text-xs">{title}</strong><p className="mt-2 text-[10px] leading-4 text-muted-foreground">{body}</p></div>)}</div>
        <p><Label>A</Label>실행 파일과 함께 ChainSpec과 의존 라이브러리, 실행 설정과 저장 사본, 요청 경로를 원래 기록대로 복원한다. 재시작 뒤 부모 상태와 기준 체인의 끝, 모든 시험 결과가 다시 일치해야 복구를 마친다.</p>
      </section>

      <section id="metrics" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">복구를 마친 실행끼리 시간과 자원 사용량을 비교한다</h2>
        <ShortExplainer spec={COST} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">{[
          ["정확성", "영수증과 가스, 로그와 요청, 루트"],
          ["복구", "재시작 뒤 결과, 이전 판본 복귀와 서비스 재개"],
          ["성능", "실행 시간의 p50과 p95, p99와 초당 블록 수"],
          ["비용", "CPU와 메모리, 데이터베이스 읽기와 입출력"],
        ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></div>)}</div>
        <p><Label>M</Label>대상 장비에서 실행 시간과 처리량, 데이터베이스 읽기, 메모리 사용량, 재시작과 이전 판본 복원 시간을 아직 재지 않았다. 새 프로그램이 더 빠르거나 안전한지는 판단할 수 없다.</p>
      </section>

      <section id="decision" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">한 번만 나타나도 변경을 기각할 조건을 정한다</h2>
        <ShortExplainer spec={DECIDE} />
        <div className="not-prose border-y border-border py-4 text-sm leading-6">
          <p><strong>아직 제안 단계다.</strong> 정상 입력과 오류, 포크 적용과 중단, 체인 재구성에서 실행 결과와 변경 묶음, 헤더 대조, 기준 상태와 재시작 결과가 기존 구현과 같아야 한다.</p>
          <p className="mt-2">이전 판본으로 돌아가는 시험도 통과하고 미리 정한 성능 목표를 지켜야 <strong>채택한다.</strong></p>
          <p className="mt-2">잘못된 거래를 승인하거나 영수증과 가스, 로그 순서가 달라지거나 루트 불일치를 놓치면 <strong>한 번만으로 기각한다.</strong> 일부 상태를 공개하거나 원래 판본 복구에 실패해도 마찬가지다.</p>
          <p className="mt-2">Reth와 Alloy EVM, revm, ChainSpec과 포크, 자료 제공자, 저장 구조, 작업량이나 운영 목표가 달라지면 <strong>다시 검토한다.</strong></p>
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">구현에서 확인한 사실과 장비에서 잴 값을 나눈다</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="Reth v2.8.1 · Block execution" citeKey={1} type="code" href="https://github.com/paradigmxyz/reth/blob/d763342fa185e4e90ee79dc65f6a5706168b0bcb/crates/evm/evm/src/execute.rs"><p><Label>O</Label>사전 변경과 거래 실행, 사후 변경과 BundleState 반환 순서를 확인했다.</p><p>대상 환경에서 중단 뒤 복구나 이전 판본 복귀에 성공한다는 근거는 아니다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · Ethereum validation" citeKey={2} type="code" href="https://github.com/paradigmxyz/reth/blob/d763342fa185e4e90ee79dc65f6a5706168b0bcb/crates/ethereum/consensus/src/validation.rs"><p><Label>O</Label>가스와 영수증, 로그와 포크별 해시가 다를 때 거절하는 조건을 확인했다.</p><p>실행 엔진에서 기준 체인에 반영하는 과정과 현장 운영 절차는 따로 확인해야 한다.</p></CitationBlock>
        <CitationBlock source="대상 환경 paired run" citeKey={3}><p><Label>M</Label>같은 조건에서 두 구현을 대조한 결과와 성능, 복구 측정값은 아직 없다.</p><p><Label>?</Label>장비와 시험 자료, 서비스 목표와 기록을 둘 곳을 정한 뒤 측정해야 한다.</p></CitationBlock>
      </section>

      <RethBlockExecutionMapReturn current="reth-block-execution-validation" />
      <CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={rethBlockExecutionCodeRefs} fileTrees={{ reth: rethBlockExecutionV281Tree }} projectMetas={RETH_BLOCK_EXECUTION_PROJECT_META} />
    </article>
  );
}
