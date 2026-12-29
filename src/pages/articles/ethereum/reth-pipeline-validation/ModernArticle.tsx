import ShortExplainer from "@/components/viz/ShortExplainer";
import { SETUP, OWNER, RECORD, STOP, COST, DECIDE, SOURCE } from "./viz/sectionHeads.shorts";
import type { ReactNode } from "react";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import { rethPipelineTree } from "../reth-pipeline/fileTree";
import { RETH_PIPELINE_PROJECT_META, rethPipelineCodeRefs } from "../reth-pipeline/modernCodeRefs";
import RethPipelineLocator, { RethPipelineMapReturn } from "../reth-pipeline/RethPipelineLocator";
import RethPipelineValidationViz from "./viz/RethPipelineValidationViz";
import RangeParityViz from "./viz/RangeParityViz";

const LABEL = ({ children }: { children: ReactNode }) => <span className="mr-2 inline-block border border-primary/40 px-1.5 py-0.5 align-middle text-[9px] font-black text-primary">{children}</span>;

export default function ModernArticle() {
  const sidebar = useCodeSidebar();
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">163번까지 저장했다는데 130번까지만 읽힌다면?</h2>
        <RethPipelineValidationViz />
        <p className="text-lg leading-8"><LABEL>A</LABEL>노드를 다시 켜자 163번까지 마쳤다는 기록이 보인다. 그런데 처리 결과는 130번에서 끝난다. 이대로 164번부터 시작하면 131번부터 163번까지 33개가 빈다.</p>
        <RethPipelineLocator current="reth-pipeline-validation" />
        <p className="leading-7">Reth가 과거 블록을 처리하는 코드를 바꿨을 때 이런 틈이 생기는지 확인하려 한다. 격리한 사본에서만 프로그램을 멈추고 잘못된 입력과 기준 체인의 변경을 재현한다. 단계별 결과와 진행 지점, 상태 루트가 기존 구현과 같은지 대조하는 계획이다. 아직 운영에 적용하기로 결정하지 않았다.</p>
      </section>

      <section id="environment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">두 프로그램에 같은 블록과 저장 자료를 준다</h2>
        <ShortExplainer spec={SETUP} />
        <div className="not-prose overflow-x-auto border-y border-border"><table className="w-full min-w-[45rem] border-collapse text-left text-xs leading-5"><thead><tr className="text-muted-foreground"><th className="px-3 py-3">영역</th><th className="px-3 py-3">고정할 값</th><th className="px-3 py-3">비교에서 맡는 역할</th></tr></thead><tbody>{[
          ["프로그램", "Reth v2.8.1 · 소스 d763342… · 빌드 기능", "실제 실행기와 단계별 코드"],
          ["단계 구성", "단계 목록과 처리 한도, 삭제 설정", "처리 순서와 묶음 크기, 돌아갈 수 있는 범위"],
          ["시험 입력", "100번부터 250번까지의 블록과 잘못된 입력, 공통 조상 140번", "기존 프로그램과 새 프로그램에 같은 입력"],
          ["저장 자료", "데이터베이스와 정적 파일, 저장 방식의 사본", "재시작과 이전 판본 복구의 출발점"],
          ["실행 환경", "파일 시스템, CPU와 메모리, 캐시, 작업 수", "결과를 맞춘 뒤 비용 비교"],
        ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody></table></div>
        <p><LABEL>O</LABEL>기준 판본은 Reth v2.8.1이고 소스의 커밋은 <code>d763342fa185e4e90ee79dc65f6a5706168b0bcb</code>다. 예전 v2.2.0의 단계 구성과 장애 시험 결과는 이 판본의 자료로 쓰지 않는다.</p>
        <p>실험 번호마다 위 조건을 모두 남긴다.</p>
      </section>

      <section id="ownership" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">누가 쓰고 누가 확인하는지 먼저 정한다</h2>
        <ShortExplainer spec={OWNER} />
        <div className="not-prose overflow-x-auto border-y border-border"><table className="w-full min-w-[44rem] border-collapse text-left text-xs leading-5"><thead><tr className="text-muted-foreground"><th className="px-3 py-3">상태</th><th className="px-3 py-3">기록 담당</th><th className="px-3 py-3">확인할 자료와 담당</th></tr></thead><tbody>{[
          ["단계별 결과", "각 단계의 구현", "요약값과 기준 구현의 실제 결과"],
          ["단계별 진행 지점", "실행기가 여는 트랜잭션", "앞 단계가 준비한 범위와 대조"],
          ["처리 목표", "동기화 제어기의 최대 번호 또는 앞 단계의 지점", "이벤트가 일어난 순서"],
          ["복구 목표", "기준 체인이 바뀌었다는 판단과 실행기", "공통 조상을 아는 시험 자료"],
          ["저장 확정", "읽고 쓰는 자료 제공자", "다시 열거나 재시작한 뒤의 값"],
          ["채택 여부", "설계 결정 기록과 배포 절차", "서비스 담당 팀"],
        ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody></table></div>
        <p><LABEL>A</LABEL>기록을 모으는 도구에는 체크포인트를 쓸 권한을 주지 않는다. 별도 복구 도구가 같은 값을 바꾸면 실행기가 실제로 무엇을 썼는지 알 수 없다. 관측과 복구를 나누는 이유다.</p>
        <div className="not-prose flex flex-wrap items-center gap-2"><CodeViewButton onClick={() => sidebar.open("execute-commit", rethPipelineCodeRefs["execute-commit"])} /><span className="text-xs text-muted-foreground">저장 지점과 결과를 확정하는 코드 · pipeline/mod.rs L486–554</span></div>
      </section>

      <section id="baseline" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">단계별로 남긴 기록에서 처음 달라진 블록을 찾는다</h2>
        <ShortExplainer spec={RECORD} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">{[
          ["입력", "블록 해시와 범위, 적용 규칙"], ["출력", "표와 파일의 요약값, 행 수"], ["진도", "처리 전후의 체크포인트"], ["검사", "영수증과 상태 루트, 이벤트"],
        ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></div>)}</div>
        <p><LABEL>A</LABEL>먼저 기존 구현에 올바른 자료를 넣고 끝까지 실행한다. 두 프로그램이 똑같이 250번에 도달해도 중간 결과는 다를 수 있다. 단계마다 입력과 출력의 범위, 진행 지점과 상태 루트를 남기면 처음 달라진 곳을 찾을 수 있다.</p>
        <p>이 기록은 실험에서 직접 모은다. Reth가 한 파일로 제공하는 형식은 따로 가정하지 않는다.</p>
      </section>

      <section id="experiment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">저장을 확정하기 전과 후에 각각 멈춰 본다</h2>
        <ShortExplainer spec={STOP} />
        <ol className="not-prose grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-2">{[
          ["01 · 실행 전", "99번까지 저장한 상태에서 종료하고 다시 켜면 100번부터 시작해야 한다."],
          ["02 · 저장 확정 전", "결과와 진행 지점을 트랜잭션에 쓴 뒤 확정하기 전에 멈춘다. 두 기록 모두 공개되지 않아야 한다."],
          ["03 · 저장 확정 직후", "100번부터 163번까지의 결과와 진행 지점 163이 함께 남고 164번부터 이어야 한다."],
          ["04 · 잘못된 입력", "본문 누락, 잘못된 거래 발신자, 상태 루트 불일치를 따로 시험한다. 첫 오류에서 뒤 단계의 진행도 멈춰야 한다."],
          ["05 · 기준 체인 변경", "250번에서 140번으로 뒤 단계부터 되돌린다. 140번 이후 이전 갈래의 결과와 진행 지점이 남아서는 안 된다."],
          ["06 · 복구할 자료 부족", "오래된 자료를 지워 복구할 수 없다면 일부만 복구한 채 성공으로 처리하지 않고 오류를 알려야 한다."],
        ].map(([title, body]) => <li key={title} className="bg-background p-4"><strong>{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></li>)}</ol>
        <p><LABEL>?</LABEL>어느 지점에서 몇 번 멈출지, 복구에 얼마까지 허용할지는 대상 환경에 맞게 정한다. 운영 노드의 프로그램을 강제로 종료하거나 데이터베이스를 손상시키는 시험은 하지 않는다.</p>
        <div className="not-prose flex flex-wrap items-center gap-2"><CodeViewButton onClick={() => sidebar.open("unwind-order", rethPipelineCodeRefs["unwind-order"])} /><span className="text-xs text-muted-foreground">시험 전에 확인할 복구 범위 · L365–420</span><CodeViewButton onClick={() => sidebar.open("unwind-commit", rethPipelineCodeRefs["unwind-commit"])} /><span className="text-xs text-muted-foreground">복구 지점 저장 · L420–463</span></div>
      </section>

      <section id="recovery" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">마지막 결과와 진행 지점이 다르면 동기화를 멈춘다</h2>
        <RangeParityViz />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-5">{[
          ["발견", "범위나 루트가 다름"], ["격리", "새 프로그램 동기화 중단"], ["보존", "저장 자료와 진행 지점, 로그"], ["복구", "검사한 사본이나 이전 판본"], ["재개", "모든 단계 일치"],
        ].map(([title, body]) => <div key={title} className="bg-background p-3"><strong className="text-xs">{title}</strong><p className="mt-2 text-[10px] leading-4 text-muted-foreground">{body}</p></div>)}</div>
        <p><LABEL>A</LABEL>저장 구조와 단계별 결과의 형식이 같다면 이전 프로그램과 검증한 사본으로 돌아갈 수 있다. 저장 자료를 변환했거나 삭제 설정이 바뀌었다면 프로그램만 되돌려서는 부족하다. 필요한 자료와 설정을 함께 복원하거나 신뢰할 수 있는 체인 자료에서 해당 단계의 결과를 다시 만든다.</p>
      </section>

      <section id="metrics" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">결과와 복구를 확인한 뒤 처리 속도를 잰다</h2>
        <ShortExplainer spec={COST} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">{[
          ["결과 일치", "처리 결과와 진행 지점, 상태 루트"], ["복구", "재시작과 되돌리기, 이전 판본 복귀의 목표 시간"], ["처리 속도", "단계별 초당 블록 수와 동기화 지연"], ["자원", "CPU, 메모리, 읽고 쓴 바이트"],
        ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></div>)}</div>
        <p><LABEL>M</LABEL>대상 장비에서 얻은 측정값은 아직 없다. v2.8.1이나 변경한 프로그램이 더 빠르다고 결론 내릴 수 없다.</p>
      </section>

      <section id="decision" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">범위가 한 번이라도 어긋나면 변경을 기각한다</h2>
        <ShortExplainer spec={DECIDE} />
        <div className="not-prose border-y border-border py-4 text-sm leading-6">
          <p><strong>현재는 제안 단계다.</strong> 아직 시험을 실행하지 않았다.</p>
          <p className="mt-2"><strong>채택하려면</strong> 모든 종료 시점과 잘못된 입력, 되돌리기 시험에서 각 단계의 결과와 진행 지점, 상태 루트가 기준 구현과 같아야 한다. 이전 판본으로 돌아갈 수 있고 운영 목표도 충족해야 한다.</p>
          <p className="mt-2">결과와 진행 지점이 어긋나거나 잘못된 구간이 뒤 단계에 남거나 안전하게 이전 판본으로 돌아갈 수 없으면 <strong>기각한다.</strong></p>
          <p className="mt-2">Reth 판본, 단계 구성, 저장 버전, 삭제 정책, 파일 시스템이나 작업량이 <strong>바뀌면 다시 시험한다.</strong></p>
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">공식 시험이 보여 주는 범위와 직접 확인할 조건</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="Reth v2.8.1 · Pipeline runner" citeKey={1} href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/stages/api/src/pipeline/mod.rs"><p><LABEL>O</LABEL>단계별 목표를 정하고 처리 뒤 진행 지점을 저장하는 순서와 저장 확정, 역순 복구 과정을 확인했다.</p><p><LABEL>M</LABEL>대상 파일 시스템에서 프로그램을 멈춘 시험 결과는 따로 필요하다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · Stage tests" citeKey={2} href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/stages/stages/tests/pipeline.rs"><p><LABEL>O</LABEL>공식 저장소의 시험이 어떤 자료로 전진과 복구를 확인하는지 살폈다.</p><p>대상 장비에서의 강제 종료, 파일 시스템과 이전 판본 복원은 따로 시험해야 한다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 release" citeKey={3} href="https://github.com/paradigmxyz/reth/releases/tag/v2.8.1"><p><LABEL>O</LABEL>비교할 기준 판본은 Reth v2.8.1이다.</p><p><LABEL>?</LABEL>대상 노드에서 쓰는 실제 빌드와 기능 설정, 오래된 자료를 지우는 설정은 실행 기록에서 확인해야 한다.</p></CitationBlock>
      </section>

      <RethPipelineMapReturn current="reth-pipeline-validation" />
      <CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={rethPipelineCodeRefs} fileTrees={{ reth: rethPipelineTree }} projectMetas={RETH_PIPELINE_PROJECT_META} />
    </article>
  );
}
