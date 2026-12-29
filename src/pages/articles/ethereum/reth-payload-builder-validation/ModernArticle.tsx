import ShortExplainer from "@/components/viz/ShortExplainer";
import { FIX, ONE, FAIL, RETURN, TIME, DECIDE, SOURCE } from "./viz/sectionHeads.shorts";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import RethPayloadBuilderLocator, {
  RethPayloadBuilderMapReturn,
} from "../reth-payload-builder/RethPayloadBuilderLocator";
import { rethPayloadBuilderV281Tree } from "../reth-payload-builder/fileTree";
import {
  RETH_PAYLOAD_BUILDER_PROJECT_META,
  rethPayloadBuilderCodeRefs,
} from "../reth-payload-builder/modernCodeRefs";
import IsolatedPairViz from "./viz/IsolatedPairViz";
import RethPayloadBuilderValidationViz from "./viz/RethPayloadBuilderValidationViz";
import SameHashBundleViz from "./viz/SameHashBundleViz";

const Label = ({ children }: { children: React.ReactNode }) => (
  <span className="mr-2 inline-flex border border-primary/40 px-1.5 py-0.5 font-mono text-[9px] font-black text-primary">{children}</span>
);

export default function ModernArticle() {
  const sidebar = useCodeSidebar();
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">같은 해시를 받았는데 한쪽만 조립에 실패했다면?</h2>
        <RethPayloadBuilderValidationViz />
        <p className="text-lg leading-8">
          <Label>A</Label>기준판과 변경판이 돌려준 후보의 해시가 모두 0xa1…이라고 하자. 기준판은 이번에 조립한 후보를 내줬다. 변경판은 조립 도중 오류가 나서 전에 만든 후보를 내줬다. 해시 하나만 남겼다면 이 차이를 어떻게 알아낼 수 있을까?
        </p>
        <RethPayloadBuilderLocator current="reth-payload-builder-validation" />
        <p className="leading-7">운영 중인 검증 노드는 그대로 두고 서로 격리한 시험 노드 두 대를 준비한다. 같은 부모 위에 같은 속성으로 블록을 만들도록 요청하고 똑같은 거래를 같은 일정에 맞춰 보낸다. 장애를 하나씩만 더해 결과와 복구 과정을 비교하는 실험 계획이다.</p>
      </section>

      <section id="environment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">두 번의 실행에서 같은 조건을 어떻게 맞출까?</h2>
        <ShortExplainer spec={FIX} />
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[52rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="text-muted-foreground"><th className="px-3 py-3">고정 영역</th><th className="px-3 py-3">기록할 값</th><th className="px-3 py-3">빠지면 설명할 수 없는 차이</th></tr></thead>
            <tbody>{[
              ["실행 파일", "Reth 태그와 커밋, 기능 설정과 파일 요약값", "서비스와 작업, 조립기의 구현"],
              ["체인 규칙", "최초 블록, ChainSpec 요약값과 포크 적용 시각", "블록 속성과 자원 한도"],
              ["부모 블록", "헤더와 상태 사본, 기준 체인의 해시", "가상 머신 실행 환경과 상태 루트"],
              ["블록 속성", "JSON 원문, 메서드 버전과 payloadId", "작업 번호와 포크별 형식"],
              ["대기할 거래", "거래 원본과 첨부 자료, 도착 일정", "거래를 살피는 순서와 후보의 가치"],
              ["시각", "조립 주기, getPayload 호출과 재시작 시각", "최선의 후보와 대체 후보, 마감"],
            ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p><Label>O</Label>기준판은 Reth v2.8.1의 커밋 <code>d763342fa185e4e90ee79dc65f6a5706168b0bcb</code>이다. 계속 바뀌는 main 브랜치나 v1.x를 본떠 만든 코드는 기준에서 뺀다. 비교할 두 판의 정보와 공통 입력을 한 실행 번호로 묶는다.</p>
      </section>

      <section id="ownership" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">두 노드가 거래 대기열을 함께 쓰면 비교할 수 없다</h2>
        <IsolatedPairViz />
        <div className="not-prose overflow-x-auto border-y border-border"><table className="w-full min-w-[48rem] border-collapse text-left text-xs leading-5"><thead><tr className="text-muted-foreground"><th className="px-3 py-3">상태</th><th className="px-3 py-3">상태를 바꾸는 곳</th><th className="px-3 py-3">검증기가 하는 일</th></tr></thead><tbody>{[
          ["체인 선택과 끝 블록", "엔진 트리", "입력 해시와 응답 상태를 적는다."],
          ["payloadId와 작업의 연결", "PayloadBuilderService", "조회와 중복 요청, 제거 시점을 남긴다."],
          ["최선의 후보", "BasicPayloadJob", "Better와 Aborted, Freeze로 후보가 어떻게 바뀌는지 적는다."],
          ["임시 상태와 영수증", "EthereumPayloadBuilder와 EVM", "루트와 영수증, 수수료를 비교한다."],
          ["기준 블록", "합의 결과를 반영한 체인 상태", "시험에서 후보를 임의로 기준 블록으로 삼지 않는다."],
          ["배포 상태", "설계 결정 기록(ADR)과 배포 절차", "관측 자료를 모으는 프로그램은 직접 복구를 실행하지 않는다."],
        ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody></table></div>
        <p><Label>A</Label>두 판이 같은 대기열과 작업 목록에 기록하면 한쪽이 바꾼 값을 다른 쪽에서 읽을 수 있다. 각각 별도 프로세스와 데이터 디렉터리를 쓰고 시험 입력을 공급하는 곳만 공유한다.</p>
      </section>

      <section id="baseline" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">해시 0xa1…과 함께 남겨야 할 기록</h2>
        <SameHashBundleViz />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">{[
          ["엔진", "후보의 상태와 번호, 오류의 종류"],
          ["작업", "생성 시점과 시도 횟수, 각 결과와 마감"],
          ["후보", "거래 순서와 블록 원본, 루트와 영수증, 수수료"],
          ["자원", "가스 사용량과 블롭 수, RLP 바이트 수와 조립 시간"],
        ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></div>)}</div>
        <p><Label>A</Label>앞의 0xa1… 예에서는 같은 해시 아래에 서로 다른 시도 결과가 남는다. 기준판은 더 나은 후보를 얻었다. 변경판에서는 오류가 났고 이전 후보를 반환했다. 먼저 정상 입력으로 이 기록을 모두 남겨 둬야 오류의 종류와 대체 후보를 썼는지까지 비교할 수 있다.</p>
      </section>

      <section id="experiment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">한 번에 한 조건만 바꿔 처음 달라진 결과를 찾는다</h2>
        <ShortExplainer spec={ONE} />
        <ol className="not-prose grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-2">{[
          ["01 · 속성", "시각이 현재 끝 블록과 같거나 이른 경우, 포크 필드가 모자라거나 남는 경우, 메서드 버전이 맞지 않는 경우를 나눈다. 거절 사유가 같고 조립도 시작하지 않는지 본다."],
          ["02 · 부모", "모르는 부모 해시로 작업을 만들지 못한 경우와 상태를 읽다가 오류가 나서 조립을 중단한 경우를 구분한다."],
          ["03 · 거래 순번", "같은 계정의 거래 순번이 연속일 때와 중간에 빌 때, 순번이 너무 낮거나 잔액이 부족할 때를 나눈다. 포함 순서와 뒤따르는 거래의 처리를 비교한다."],
          ["04 · 자원", "가스 한도와 블롭 수 상한의 앞뒤(±1), 첨부 자료가 없거나 다른 포크 형식인 경우, Osaka의 RLP 크기 한도를 시험한다."],
          ["05 · 실행", "정상 실행과 상태 변경을 되돌린 실행, 합의 규칙 위반과 자료 제공자 오류를 구분한다. 영수증과 가스, 건너뛴 거래의 범위와 기존 후보의 보존 여부를 비교한다."],
          ["06 · 조회 시점", "첫 조립 전과 도중, 최선의 후보를 얻은 뒤에 getPayload를 부른다. 대체 후보를 썼는지와 응답 시간을 기록한다."],
          ["07 · 번호", "같은 번호로 중복 요청할 때, 모르는 번호를 보낼 때, 응답을 받은 뒤 다시 조회할 때와 재시작 뒤의 결과를 확인한다."],
          ["08 · 복구", "변경판을 멈추고 원래 파일과 설정으로 돌아간다. 시험 자료를 모두 다시 적용해 기준판과 같은 영수증을 얻는지 확인한다."],
        ].map(([title, body]) => <li key={title} className="bg-background p-4"><strong>{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></li>)}</ol>
        <p><Label>?</Label>한 슬롯 안에 조립을 마칠 시간과 허용할 지연의 95백분위수(p95)와 99백분위수(p99), 일부 요청으로 시험할 범위는 아직 정하지 않았다. 운영 중인 메인넷 노드의 프로세스를 끄거나 잘못된 포크 속성을 보내지 않는다.</p>
      </section>

      <section id="failure" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">어디서 실패했느냐에 따라 다시 시작할 곳이 달라진다</h2>
        <ShortExplainer spec={FAIL} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">{[
          ["요청 거절", "번호와 작업이 없다.", "속성을 고쳐 다시 요청한다."],
          ["한 거래 제외", "작업과 최선의 후보가 남는다.", "다음 거래나 다음 시도로 넘어간다."],
          ["시도 중 실패", "오류를 기록한다. 기존 후보가 남을 수 있다.", "다음 주기에 다시 시도한다."],
          ["모르는 번호", "다른 후보를 내주지 않는다.", "합의 클라이언트가 체인 선택 요청을 새로 보낸다."],
        ].map(([title, state, recovery]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5">{state}</p><p className="mt-2 text-[10px] leading-4 text-muted-foreground">복구 · {recovery}</p></div>)}</div>
        <div className="not-prose flex flex-wrap items-center gap-2"><CodeViewButton onClick={() => sidebar.open("job-poll", rethPayloadBuilderCodeRefs["job-poll"])} /><span className="text-xs text-muted-foreground">조립 결과별 후보 변경</span><CodeViewButton onClick={() => sidebar.open("resolve", rethPayloadBuilderCodeRefs.resolve)} /><span className="text-xs text-muted-foreground">모르는 번호의 처리</span></div>
      </section>

      <section id="recovery" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">변경본으로 가는 요청을 끊고 기준판을 복구한다</h2>
        <ShortExplainer spec={RETURN} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-5">{[
          ["발견", "처음 달라진 영수증"], ["격리", "변경판에 보내는 요청 0건"], ["경로 유지", "기준판의 서비스 주소"], ["복구", "실행 파일과 설정 복원"], ["재개", "전체 시험 재통과"],
        ].map(([title, body]) => <div key={title} className="bg-background p-3"><strong className="text-xs">{title}</strong><p className="mt-2 text-[10px] leading-4 text-muted-foreground">{body}</p></div>)}</div>
        <p><Label>A</Label>실행 파일과 함께 조립기 설정, ChainSpec, 기능 선택과 요청 경로를 기준판의 기록과 일치하도록 되돌린다. 요약값도 대조한다. 재시작한 뒤 예전 payloadId에 UnknownPayload로 응답하는지를 포함해 모든 시험을 다시 한다.</p>
      </section>

      <section id="metrics" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">결과와 복구를 확인한 뒤에야 성능을 잰다</h2>
        <ShortExplainer spec={TIME} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">{[
          ["정확성", "블록 원본 바이트와 루트, 영수증"],
          ["작업 처리", "응답 상태와 번호, 대체 후보 사용 여부"],
          ["복구", "되돌리는 데 걸린 시간과 재실행 결과의 일치 여부"],
          ["비용", "시도별 CPU와 메모리 사용량, 조회 시간의 95백분위수"],
        ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></div>)}</div>
        <p><Label>M</Label>실제 장비와 작업량에서 조립 시간, 후보의 가치, CPU와 메모리 사용량, 이전 판으로 복구하는 시간은 아직 재지 않았다. 변경판이 더 빠르거나 수익이 더 크다고 판단할 근거도 없다.</p>
      </section>

      <section id="decision" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">어떤 차이가 한 번만 나와도 변경을 기각할까?</h2>
        <ShortExplainer spec={DECIDE} />
        <div className="not-prose border-y border-border py-4 text-sm leading-6">
          <p><strong>아직 제안 단계다.</strong> 기록한 상태는 proposed다.</p>
          <p className="mt-2"><strong>채택하려면</strong> 정상 입력과 실패 사례에서 후보와 루트, 영수증, 응답 상태와 재시작 결과가 모두 같아야 한다. 이전 판으로 복구한 뒤 전체 시험을 통과하고 미리 정한 슬롯 시간과 자원 한도도 지켜야 한다.</p>
          <p className="mt-2"><strong>한 번만 나와도 기각하는 경우가 있다.</strong> 합의 규칙을 어긴 거래를 넣거나 루트나 영수증이 달라질 때다. 모르는 번호에 다른 후보를 내주거나 마감 뒤에 부분 상태를 공개하거나 복구에 실패해도 기각한다.</p>
          <p className="mt-2">Reth 버전과 Engine API의 포크, ChainSpec, 조립 설정, EVM, 대기 순서, 상태 루트 계산 과정이나 운영 목표가 바뀌면 <strong>다시 검토한다.</strong></p>
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">코드에서 확인한 동작과 현장에서 잴 값</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="Reth v2.8.1 · Basic payload job and service" citeKey={1} type="code" href="https://github.com/paradigmxyz/reth/tree/d763342fa185e4e90ee79dc65f6a5706168b0bcb/crates/payload"><p><Label>O</Label>작업을 만들고 조립을 반복한 뒤 조회에 응답하는 과정과 모르는 번호의 처리를 확인했다.</p><p>실제 장비의 응답 시간과 복구 성공 여부는 별도로 확인해야 한다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · Ethereum payload builder" citeKey={2} type="code" href="https://github.com/paradigmxyz/reth/blob/d763342fa185e4e90ee79dc65f6a5706168b0bcb/crates/ethereum/payload/src/lib.rs"><p><Label>O</Label>거래 선택과 EVM 실행, 수수료 비교와 한도 근처에서의 처리를 확인했다.</p><p><Label>M</Label>같은 조건에서 두 판의 결과를 아직 측정하지 않았다.</p></CitationBlock>
        <CitationBlock source="Ethereum Execution APIs snapshot" citeKey={3} href="https://github.com/ethereum/execution-apis/tree/3d627c95a4d3510a8187dd02e0250ecb4331d27e/src/engine"><p><Label>O</Label>forkchoiceUpdated와 getPayload로 주고받는 값을 버전별로 확인했다.</p><p>이 규격은 Reth 내부의 작업 순서와 배포 방식을 정하지 않는다.</p></CitationBlock>
      </section>

      <RethPayloadBuilderMapReturn current="reth-payload-builder-validation" />
      <CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={rethPayloadBuilderCodeRefs} fileTrees={{ reth: rethPayloadBuilderV281Tree }} projectMetas={RETH_PAYLOAD_BUILDER_PROJECT_META} />
    </article>
  );
}
