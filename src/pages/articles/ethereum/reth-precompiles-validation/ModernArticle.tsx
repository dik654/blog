import ShortExplainer from "@/components/viz/ShortExplainer";
import { SETUP, OWNER, RECORD, FAIL, RESTORE, TIME, DECIDE, SOURCE } from "./viz/sectionHeads.shorts";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import RethPrecompilesLocator, { RethPrecompilesMapReturn } from "../reth-precompiles/RethPrecompilesLocator";
import { rethPrecompilesV281Tree } from "../reth-precompiles/fileTree";
import { RETH_PRECOMPILES_PROJECT_META, rethPrecompilesCodeRefs } from "../reth-precompiles/modernCodeRefs";
import RethPrecompilesValidationViz from "./viz/RethPrecompilesValidationViz";
import GasBoundaryProbeViz from "./viz/GasBoundaryProbeViz";

const Label = ({ children }: { children: ReactNode }) => (
  <span className="mr-2 inline-flex border border-primary/40 px-1.5 py-0.5 font-mono text-[9px] font-black text-primary">{children}</span>
);

export default function ModernArticle() {
  const sidebar = useCodeSidebar();
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">남은 가스가 0이면 두 호출의 결과도 같을까?</h2>
        <RethPrecompilesValidationViz />
        <p className="text-lg leading-8"><Label>A</Label>abc를 해시하는 호출에 가스 71을 넘겨도 72를 넘겨도 남는 가스는 0이다. 71이면 출력이 비지만 72면 32바이트가 돌아온다. 남은 양만 비교하면 이 차이가 보이지 않는다.</p>
        <RethPrecompilesLocator current="reth-precompiles-validation" />
        <p className="leading-7">앞 글에서 본 <Link to="/cs/blockchain/reth-precompiles#registry">주소 목록</Link>과 <Link to="/cs/blockchain/reth-precompiles#gas-gate">가스 비용</Link>, <Link to="/cs/blockchain/reth-precompiles#execution">결과 변환</Link>과 <Link to="/cs/blockchain/reth-precompiles#failure-boundaries">실패 조건</Link>을 두 프로그램에서 대조한다.</p>
        <p>Reth나 revm, 연산 라이브러리를 바꿀 때는 기존 프로그램과 변경한 프로그램을 별도 프로세스에서 실행한다. 올바른 입력과 형식이 맞지 않는 입력, 중단과 원래 판본으로의 복구를 같은 실험에 기록한다. 결과와 복구가 모두 맞아야 성능을 비교한다.</p>
      </section>

      <section id="environment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">같은 호출을 두 프로그램에 따로 보낸다</h2>
        <ShortExplainer spec={SETUP} />
        <div className="not-prose overflow-x-auto border-y border-border"><table className="w-full min-w-[52rem] border-collapse text-left text-xs leading-5"><thead><tr className="text-muted-foreground"><th className="px-3 py-3">고정 영역</th><th className="px-3 py-3">기록할 값</th><th className="px-3 py-3">빠지면 생기는 혼동</th></tr></thead><tbody>{[
          ["Reth", "v2.8.1 태그와 커밋, 실행 파일의 요약값", "입력 변환과 실행 절차의 차이"],
          ["의존 패키지", "revm과 처리기, 내장 함수 패키지 판본과 기능 설정", "주소 목록과 가스, 연산 구현의 차이"],
          ["체인", "ChainSpec의 요약값과 포크, 블록 헤더", "등록된 주소와 규칙의 차이"],
          ["시험 자료", "주소와 입력 바이트, 가스 한도와 기대 결과", "정상 입력과 경계에 걸친 입력의 차이"],
          ["연산 구현", "제공자와 라이브러리, CPU 기능 설정", "같은 인터페이스를 쓰는 구현의 차이"],
          ["실행 환경", "운영체제와 CPU, 프로세스와 재시작 일정", "성능과 복구의 차이"],
        ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody></table></div>
        <p><Label>O</Label>기준은 Reth v2.8.1의 커밋 <code>d763342fa185e4e90ee79dc65f6a5706168b0bcb</code>다. 이 판본이 고정한 revm-precompile과 revm-handler는 모두 43.0.3이다. 개발 중인 브랜치와 섞지 않는다.</p>
      </section>

      <section id="ownership" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">주소를 고르는 코드와 결과를 돌려주는 코드를 나눈다</h2>
        <ShortExplainer spec={OWNER} />
        <div className="not-prose overflow-x-auto border-y border-border"><table className="w-full min-w-[50rem] border-collapse text-left text-xs leading-5"><thead><tr className="text-muted-foreground"><th className="px-3 py-3">상태</th><th className="px-3 py-3">권위 있는 writer</th><th className="px-3 py-3">검증기가 기록할 증거</th></tr></thead><tbody>{[
          ["적용할 포크", "Reth의 EthEvmConfig와 ChainSpec", "SpecId와 헤더, ChainSpec의 요약값"],
          ["주소 목록", "고정한 revm-precompile 판본", "규칙별 주소와 함수 구현"],
          ["가스와 상태, 출력 바이트", "주소에서 찾은 내장 함수", "입력 해시와 한도, 비용과 결과"],
          ["인터프리터에 넘길 결과", "revm-handler", "명령의 반환 상태와 남은 가스, 출력"],
          ["채택 여부", "설계 결정 기록과 배포 절차", "새 구현 격리, 이전 판본 복구와 재개 승인"],
        ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody></table></div>
        <p><Label>A</Label>수집 도구가 두 구현의 반환 상태나 가스, 출력을 직접 고치면 비교할 근거가 사라진다. 시험 자료만 읽기 전용으로 공유하고 각 프로그램의 실행 공간과 결과 저장소는 분리한다.</p>
      </section>

      <section id="baseline" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">호출마다 주소와 사용한 가스, 반환 상태와 출력을 남긴다</h2>
        <ShortExplainer spec={RECORD} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-5">{[
          ["주소 조회", "규칙과 주소, 선택한 함수"], ["가스", "한도와 사용량, 잔량"], ["상태", "정상 반환과 되돌림, 중단"], ["출력", "길이와 내용의 요약값"], ["실행", "패닉과 오류, 소요 시간"],
        ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-xs">{title}</strong><p className="mt-2 text-[10px] leading-4 text-muted-foreground">{body}</p></div>)}</div>
        <p><Label>A</Label>최종 블록 해시만으로는 주소 조회와 비용 계산 중 어디서 차이가 났는지 찾기 어렵다. 호출마다 실험 번호인 <code>run_id</code>와 포크, 주소와 입력 해시, 가스 한도와 실제 구현, 반환 결과를 함께 남긴다.</p>
        <div className="not-prose flex flex-wrap items-center gap-2"><CodeViewButton onClick={() => sidebar.open("provider", rethPrecompilesCodeRefs.provider)} /><span className="text-xs text-muted-foreground">처리기가 돌려준 값 기록</span></div>
      </section>

      <section id="experiment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">가스 71과 72, 73에서 무엇이 달라질까?</h2>
        <GasBoundaryProbeViz />
        <ol className="not-prose grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-2">{[
          ["01 · 함수 목록", "포크를 적용하기 직전과 적용한 첫 블록에서 주소와 함수 구현을 비교한다."],
          ["02 · 가스", "필요한 가스보다 1 적을 때와 정확히 같을 때, 1 많을 때의 반환 상태와 사용량을 대조한다."],
          ["03 · 정상 입력", "SHA-256과 RIPEMD, 입력을 그대로 돌려주는 함수와 곡선 연산에서 공식 시험 입력에 대한 출력이 바이트마다 같은지 확인한다."],
          ["04 · 입력 형식", "짧은 입력과 틀린 필드, 경계에 맞춘 길이에서 빈 출력과 되돌림, 실행 중단을 구분한다."],
          ["05 · 연산 구현", "같은 자료를 지원하는 제공자별로 실행하고 반환 상태와 가스, 출력과 치명적 오류를 비교한다."],
          ["06 · 중단과 재시작", "시험용 프로세스의 종료와 제공자 오류, 패닉 격리와 재시작에서 일부 결과가 성공으로 노출되지 않는지 확인한다."],
          ["07 · 성능", "정확성과 복구가 확인된 실행에서만 지연 시간과 초당 호출 수, CPU와 메모리 사용량을 잰다."],
          ["08 · 원래 판본", "기준 프로그램과 의존 패키지, 기능 설정, ChainSpec과 실행 설정으로 돌아가 모든 입력을 다시 처리한다."],
        ].map(([title, body]) => <li key={title} className="bg-background p-4"><strong>{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></li>)}</ol>
        <p><Label>?</Label>준비할 입력 수와 허용 지연 시간, 일부에 먼저 적용할 범위와 복구 목표는 아직 정하지 않았다. 운영 중인 검증 노드나 고객 요청에 장애를 일으키는 시험은 하지 않는다.</p>
      </section>

      <section id="failure" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">출력 1바이트의 차이도 놓치지 않는다</h2>
        <ShortExplainer spec={FAIL} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">{[
          ["주소 목록", "필요한 주소가 없거나 너무 일찍 등록됐다.", "즉시 기각"],
          ["가스", "비용 경계에서 반환 상태나 사용량이 다르다.", "즉시 기각"],
          ["출력", "1바이트라도 다르다.", "즉시 기각"],
          ["치명적 오류", "패닉이 번지거나 일부 결과가 노출되거나 재시작 뒤 값이 다르다.", "격리하고 원래 판본 복원"],
        ].map(([title, signal, effect]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5">{signal}</p><p className="mt-2 text-[10px] leading-4 text-muted-foreground">판정 · {effect}</p></div>)}</div>
        <p><Label>A</Label>주소를 찾았는지와 반환 상태, 사용한 가스와 출력 길이를 따로 적는다. 그래야 가스 부족으로 중단된 경우와 규칙에 따라 빈 값을 정상 반환한 경우, 제공자 자체의 오류를 가릴 수 있다.</p>
        <div className="not-prose flex flex-wrap items-center gap-2"><CodeViewButton onClick={() => sidebar.open("ecrecover", rethPrecompilesCodeRefs.ecrecover)} /><span className="text-xs text-muted-foreground">빈 출력의 정상 반환과 가스 부족</span></div>
      </section>

      <section id="recovery" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">라이브러리와 설정까지 복원하고 다시 비교한다</h2>
        <ShortExplainer spec={RESTORE} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-5">{[
          ["발견", "처음 다른 호출 기록"], ["격리", "새 구현의 요청 0건"], ["보존", "실행 파일과 입력, 결과"], ["복원", "라이브러리와 설정, 규칙"], ["재개", "모든 입력의 결과 일치"],
        ].map(([title, body]) => <div key={title} className="bg-background p-3"><strong className="text-xs">{title}</strong><p className="mt-2 text-[10px] leading-4 text-muted-foreground">{body}</p></div>)}</div>
        <p><Label>A</Label>Reth 실행 파일과 함께 revm 패키지와 기능 설정, 연산 라이브러리와 ChainSpec, 실행 설정을 기준 기록에 맞춰 복원한다. 재시작 뒤 주소 목록과 가스, 모든 시험 입력의 결과가 다시 일치해야 복구가 끝난다.</p>
      </section>

      <section id="metrics" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">결과와 복구를 확인한 뒤 소요 시간을 잰다</h2>
        <ShortExplainer spec={TIME} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4">{[
          ["정확성", "주소 목록과 상태, 가스와 바이트"], ["복구", "재시작과 원래 판본 복귀, 재실행"], ["성능", "지연 시간 p50·p95·p99와 초당 호출 수"], ["비용", "CPU와 메모리 사용량, 메모리 할당"],
        ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></div>)}</div>
        <p><Label>M</Label>대상 장비에서 지연 시간과 처리량, CPU와 메모리 사용량, 재시작과 이전 판본 복귀 시간을 아직 측정하지 않았다. 새 구현이 더 빠르거나 안전하다고 판단할 근거도 없다.</p>
      </section>

      <section id="decision" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">어떤 경우에 변경을 기각하고 다시 검토할까?</h2>
        <ShortExplainer spec={DECIDE} />
        <div className="not-prose border-y border-border py-4 text-sm leading-6">
          <p><strong>아직 제안 단계다.</strong> 포크별 주소 목록과 가스 경계, 정상 입력과 형식 오류, 구현별 출력과 장애, 재시작과 복구 결과가 기준과 같아야 한다.</p>
          <p className="mt-2">그 뒤에 미리 정한 성능 목표를 만족하면 <strong>채택한다.</strong></p>
          <p className="mt-2">주소 누락과 조기 등록, 가스와 반환 상태 또는 출력의 차이, 패닉 전파, 잘못된 성공 처리나 복구 뒤 재실행 실패가 <strong>한 번이라도 있으면 기각한다.</strong></p>
          <p className="mt-2">Reth와 revm 판본, 기능 설정, ChainSpec과 포크, 라이브러리와 CPU 구조, 작업량이나 운영 목표가 바뀌면 <strong>다시 검토한다.</strong></p>
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">판본을 확인할 자료와 아직 없는 측정값</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="revm-precompile 43.0.3" citeKey={1} type="code" href="https://docs.rs/crate/revm-precompile/43.0.3/source/src/"><p><Label>O</Label>주소 목록과 가스 확인 순서, 반환값의 규칙이 들어 있는 패키지다.</p><p>실제 장비의 장애 복구와 성능은 따로 확인해야 한다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · Dependency receipt" citeKey={2} type="code" href="https://github.com/paradigmxyz/reth/blob/d763342fa185e4e90ee79dc65f6a5706168b0bcb/Cargo.lock"><p><Label>O</Label>기준 프로그램이 쓰는 Reth 커밋과 revm 관련 패키지 43.0.3을 확인한다.</p><p>바꾼 쪽의 빌드와 기능 설정, 연산 제공자는 별도 실행 기록에 남긴다.</p></CitationBlock>
        <CitationBlock source="대상 환경 paired run" citeKey={3}><p><Label>M</Label>두 구현에서 실제로 나온 값과 성능, 원래 판본 복원 자료는 아직 없다.</p><p><Label>?</Label>장비와 시험 자료, 서비스 목표, 결과를 저장할 위치를 확정한 뒤 격리한 시험 노드에서 측정해야 한다.</p></CitationBlock>
      </section>

      <RethPrecompilesMapReturn current="reth-precompiles-validation" />
      <CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={rethPrecompilesCodeRefs} fileTrees={{ reth: rethPrecompilesV281Tree }} projectMetas={RETH_PRECOMPILES_PROJECT_META} />
    </article>
  );
}
