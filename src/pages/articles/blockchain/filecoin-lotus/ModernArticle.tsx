import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import { curioTree, lotusTree } from "./fileTrees";
import {
  CurioTaskLifecycleViz,
  LotusCompletionBoundaryViz,
  LotusOwnershipMapViz,
  LotusReleaseBundleViz,
  LotusSuiteTraceViz,
} from "./viz/ModernLotusSuiteViz";
import RecoveryCheckViz from "./viz/RecoveryCheckViz";

const LOTUS_RELEASE = "https://github.com/filecoin-project/lotus/releases/tag/v1.38.3";
const LOTUS_SOURCE = "https://github.com/filecoin-project/lotus/tree/29d72bdf77d13e6e3e20264d7a9167feb2a41ab0";
const CURIO_RELEASE = "https://github.com/filecoin-project/curio/releases/tag/v1.29.0";
const CURIO_DESIGN = "https://github.com/filecoin-project/curio/blob/409a2ab3510d65f22ae31ba1afddc911f4b315d7/documentation/en/design/README.md";
const CURIO_TASK = "https://github.com/filecoin-project/curio/blob/409a2ab3510d65f22ae31ba1afddc911f4b315d7/harmony/harmonytask/task_type_handler.go";

export default function ModernFilecoinLotusArticle() {
  const sidebar = useCodeSidebar();

  return <>
    <article className="min-w-0 space-y-14 wrap-anywhere">
      <section id="overview" className="scroll-mt-24 space-y-6">
          <p className="text-sm font-semibold text-primary">파일 D7의 경로</p>
          <h2 className="text-3xl font-bold tracking-tight">Curio가 보관 작업을 맡고 Lotus가 체인 상태를 확인한다</h2>
        <LotusSuiteTraceViz />
        <p className="text-lg leading-8 text-foreground/90">
          사용자가 파일 D7을 올리면 Curio는 데이터 조각(piece)을 받는다. 이 조각을 담을 저장 구역을 섹터(sector)라고 한다. Curio는 섹터 42를 준비하는 작업 701을 데이터베이스(DB)에 등록하고 노드 27에 맡긴다. 계산이 끝나면 Lotus의 원격 호출(RPC)로 메시지 M42를 제출한다. Lotus는 블록을 검증하고 메시지를 실행해 체인 상태를 갱신하고 영수증을 남긴다. 나중에 사용자가 파일을 요청하면 파일 전달 서비스가 저장한 바이트를 찾아 돌려준다.
        </p>
        <p>
          <strong>파일 D7을 어느 단계까지 처리했는지 알려면 누구의 기록을 봐야 할까?</strong> 업로드 영수증으로는 메시지 M42가 체인에 들어갔는지, 사용자가 지금 파일을 내려받을 수 있는지 알 수 없다. 각 단계에서 남긴 기록을 다음 단계의 기록과 대조해야 한다.
        </p>
        <ContentBoundary article="filecoin-lotus" />
      </section>

      <section id="process-map" className="scroll-mt-24 space-y-6">
          <p className="text-sm font-semibold text-primary">01 · 기록 담당</p>
          <h2 className="mt-2 text-2xl font-bold">한 서버에서도 프로그램마다 갱신하는 기록이 다르다</h2>
        <LotusOwnershipMapViz />
        <p>
          Lotus의 <code>ChainStore</code>와 <code>StateManager</code>는 검증한 블록 묶음(tipset)을 읽고 실행 결과를 상태 루트와 영수증 루트로 확인한다. Curio의 작업 관리 기능인 HarmonyTask는 HarmonyDB에 작업을 한 행씩 등록하고 담당 노드의 번호(<code>owner_id</code>), 재시도 횟수와 실행 이력을 기록한다. 계산 노드는 데이터 조각과 임시 파일(scratch), 섹터를 저장하는 경로에 산출물을 쓴다. 계약을 받는 서비스와 파일을 돌려주는 서비스는 사용자 요청과 전달 결과를 관리한다.
        </p>
        <p>
          어느 기록을 볼지 정하면 장애가 생긴 곳을 좁힐 수 있다. Curio에 작업 성공 기록이 있어도 메시지가 현재 채택한 체인에 들어갔는지는 알 수 없다. Lotus에서 섹터를 관리하는 액터의 상태가 보여도 사용자가 당장 파일을 받을 수 있다는 보장은 없다. 여러 프로그램을 한 서버에서 실행하더라도 각 상태의 원본을 갱신하는 주체는 하나여야 한다.
        </p>
        <p>
          Curio v1.29.0에서는 Market 2.0으로 새 저장 계약을 받는다. 모든 저장 제공자가 Boost를 따로 설치해야 하는 것은 아니다. Boost도 운영한다면 별도 서비스로 구분하고 계약 제안과 데이터 조각, 메시지의 영수증을 연결해 둔다.
        </p>
        <div className="not-prose flex flex-wrap gap-3">
          <CodeViewButton label="Lotus FilecoinEC" onClick={() => sidebar.open("lotus-filecoin-ec", codeRefs["lotus-filecoin-ec"])} />
          <CodeViewButton label="Lotus ChainStore" onClick={() => sidebar.open("lotus-chainstore", codeRefs["lotus-chainstore"])} />
          <CodeViewButton label="Lotus StateManager" onClick={() => sidebar.open("lotus-statemgr", codeRefs["lotus-statemgr"])} />
          <CodeViewButton label="Curio TaskInterface" onClick={() => sidebar.open("curio-task-interface", codeRefs["curio-task-interface"])} />
        </div>
        <div id="paper-curio-design">
          <CitationBlock type="code" citeKey={1} source="Curio design · v1.29.0 commit 409a2ab" href={CURIO_DESIGN}>
            <p><strong>문제</strong> 저장 제공자의 여러 노드가 섹터 봉인(sealing), 증명 생성과 메시지 제출을 나눠 맡는다. 노드가 꺼져도 작업 상태가 남아야 한다.</p>
            <p><strong>핵심 기여</strong> 이 버전의 설계 문서는 HarmonyDB, 작업 엔진, 저장 경로와 체인에 연결하는 작업의 역할을 설명한다.</p>
            <p><strong>중요 가정</strong> Curio v1.29.0 코드에 맞는 DB 구조와 설정, Lotus 연결을 사용한다.</p>
            <p><strong>근거 범위</strong> 해당 버전의 설계 문서와 소스에서 확인한 구조를 다룬다.</p>
            <p><strong>일반화 금지</strong> 이 문서가 저장 제공자의 처리량이나 높은 가용성을 보장하지는 않는다. 저장 장치의 구성도 제공자마다 다를 수 있다.</p>
          </CitationBlock>
        </div>
        <div id="paper-lotus-release">
          <CitationBlock type="code" citeKey={2} source="Lotus v1.38.3 release" href={LOTUS_RELEASE}>
            <p><strong>문제</strong> 실제 노드의 소스 버전과 실행 파일을 빌드할 때 쓴 Go의 보안 패치 버전을 고정해야 한다.</p>
            <p><strong>핵심 기여</strong> v1.38.3에서는 노드·채굴기·작업자 프로그램을 Go 1.26.10으로 다시 빌드했다. 이 패치에서 <code>crypto/x509</code>는 손상이 알려진 중간 인증서를 거부한다.</p>
            <p><strong>중요 가정</strong> 배포할 네트워크, 액터 묶음, 증명 매개변수와 DB 이전 조건을 함께 맞춘다.</p>
            <p><strong>근거 범위</strong> 공식 릴리스와 태그에서 확인한 기능만 다룬다.</p>
            <p><strong>일반화 금지</strong> 최신 태그만 보고 현재 장비의 안정성이나 처리량을 판단할 수 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="artifact-handoff" className="scroll-mt-24 space-y-6">
          <p className="text-sm font-semibold text-primary">02 · 작업</p>
          <h2 className="mt-2 text-2xl font-bold">작업 701을 맡은 노드 번호는 owner_id에 남는다</h2>
        <CurioTaskLifecycleViz />
        <p>
          처음에 작업 701은 담당자가 없는 대기 행(<code>owner_id=NULL</code>)이다. 각 노드는 동시에 실행할 수 있는 작업 수, CPU·RAM·GPU와 저장 경로를 확인하고 작업별 <code>CanAccept</code> 조건을 검사한다. 조건을 통과한 노드 중 하나가 <code>FOR UPDATE SKIP LOCKED</code>로 행을 잠그고 자신의 번호를 기록한다. 그때부터 이 노드만 <code>Do</code>를 실행한다.
        </p>
        <p>
          작업 중에는 <code>stillOwned</code>로 여전히 실행 권한이 있는지 확인한다. 권한을 잃은 노드가 계속 일하면 같은 메시지를 또 보내거나 파일을 두 번 바꿀 수 있다. 성공한 작업은 진행 중인 작업 표에서 지우고 실행 이력에 남긴다. 실패한 작업을 다시 시도할 수 있다면 <code>owner_id</code>를 비우고 재시도 횟수를 올린다.
        </p>
        <RecoveryCheckViz />
        <p>
          노드 27이 TreeR 계산을 마친 직후 꺼졌다고 하자. 작업 배정 프로그램이 다시 시작해 DB 행을 읽어도 증명을 만들었는지, 메시지를 제출했는지까지는 알 수 없다. 저장 경로에 남은 산출물의 요약값(digest), 제출한 메시지의 내용 식별자(CID), Lotus의 영수증을 차례로 대조한다. 빠진 단계부터 재개하면 이미 처리한 일을 반복하지 않아도 된다.
        </p>
        <div className="not-prose flex flex-wrap gap-3">
          <CodeViewButton label="Curio TaskInterface · stillOwned" onClick={() => sidebar.open("curio-task-interface", codeRefs["curio-task-interface"])} />
          <CodeViewButton label="Curio SQL 작업 배정과 완료 기록" onClick={() => sidebar.open("curio-task-claim", codeRefs["curio-task-claim"])} />
        </div>
        <div id="paper-curio-task">
          <CitationBlock type="code" citeKey={3} source="Curio HarmonyTask · v1.29.0 commit 409a2ab" href={CURIO_TASK}>
            <p><strong>문제</strong> 여러 프로세스가 같은 작업을 맡으려 해도 한 노드만 메시지를 보내거나 파일을 바꿔야 한다. 그 노드가 종료된 뒤에도 작업을 안전하게 재개할 수 있어야 한다.</p>
            <p><strong>핵심 기여</strong> 자원과 CanAccept 조건을 검사한 뒤 SQL로 작업을 배정한다. 담당 노드와 성공 이력을 기록하고 실패하면 재시도 상태를 갱신한다.</p>
            <p><strong>중요 가정</strong> HarmonyDB 트랜잭션과 노드 식별자가 정상이고 각 작업이 <code>stillOwned</code>의 결과를 따른다고 가정한다.</p>
            <p><strong>근거 범위</strong> 지정한 버전의 HarmonyTask 처리기가 작업을 배정하고 완료를 기록하는 과정만 다룬다.</p>
            <p><strong>일반화 금지</strong> 작업 엔진만으로는 증명 산출물이 정확한지, 메시지가 제대로 제출됐는지, 저장한 자료가 계속 남아 있는지 보장할 수 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="operations" className="scroll-mt-24 space-y-6">
          <p className="text-sm font-semibold text-primary">03 · 완료</p>
          <h2 className="mt-2 text-2xl font-bold">업로드부터 파일 전달까지 다섯 단계의 영수증을 확인한다</h2>
        <LotusCompletionBoundaryViz />
        <p>
          업로드 영수증은 데이터 조각의 바이트와 CID를 받았다는 기록이다. 계산 영수증이 있으면 데이터에 대응하는 값인 커미트먼트(commitment)과 증명 산출물이 생긴 것이다. 제출 영수증으로는 메시지를 Lotus에 보낸 사실을 확인한다. 현재 체인이 채택한 블록 묶음에서 액터 상태와 실행 결과를 확인해야 체인 영수증을 얻는다. 마지막으로 사용자에게 파일을 돌려주고 받은 바이트의 CID가 원래 값과 일치해야 전달이 끝난다.
        </p>
        <ExplainedFormula
          question="파일 D7을 사용할 수 있다고 표시하려면 어떤 기록이 맞아야 할까?"
          idea={<>같은 섹터와 메시지를 기준으로 체인 영수증, 저장 제공자의 현재 버전과 설정, 산출물 이력, 작업 담당 기록을 대조한다. 파일 전달까지 완료했다고 표시하려면 받은 바이트의 CID도 확인해야 한다.</>}
          formula={String.raw`A_{ready}=A_{chain}\land A_{profile}\land A_{lineage}\land A_{owner}`}
          mobileFormula={String.raw`\begin{aligned}A_{ready}&=A_{chain}\\&\land A_{profile}\\&\land A_{lineage}\\&\land A_{owner}\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}\underbrace{A_{ready}}_{\text{사용 가능 판정}}&=\underbrace{A_{chain}}_{\text{체인 영수증}}\land\underbrace{A_{profile}}_{\text{버전·설정}}\\&\land\underbrace{A_{lineage}}_{\text{산출물 이력}}\land\underbrace{A_{owner}}_{\text{담당 노드 한 곳}}\end{aligned}`}
          operations={[
            { expression: String.raw`A_{chain}=1`, annotation: ["같은 메시지 CID의 영수증과 액터 상태를 확인한다.", "제출 응답만으로는 1이 되지 않는다."] },
            { expression: String.raw`A_{profile}\land A_{lineage}`, annotation: ["Lotus·Curio와 증명 설정을 고정한다.", "데이터 조각·섹터·증명의 요약값이 같은 작업에서 이어졌는지 본다."] },
            { expression: String.raw`A_{owner}=1`, annotation: ["현재 담당자와 완료 이력이 일치해야 한다.", "권한을 잃은 노드가 요청한 변경은 거부한다."] },
          ]}
          terms={[
            { symbol: "Aready", name: "서비스 사용 가능", description: "확인하려는 단계까지 필요한 증거가 모두 맞으면 1이다." },
            { symbol: "Achain", name: "체인 영수증", description: "정책에서 정한 확인 수준을 채운 뒤에도 메시지 실행 결과와 액터 상태가 현재 체인에 남아 있으면 1이다." },
            { symbol: "Aprofile", name: "버전과 설정", description: "Lotus·Curio·액터·증명 설정이 검증한 조합과 같으면 1이다." },
            { symbol: "Alineage", name: "산출물 이력", description: "PieceCID, 섹터, 커미트먼트, 증명과 메시지가 같은 요청에서 이어졌으면 1이다." },
            { symbol: "Aowner", name: "작업 담당자", description: "현재 실행자와 이력이 DB에서 한 번에 한 노드에만 작업을 맡긴 기록과 일치하면 1이다." },
          ]}
          assumptions={[
            "모든 영수증은 같은 데이터 조각 D7, 섹터 42와 메시지 M42를 가리킨다.",
            "체인에서 요구하는 확인 수준과 체인 재구성 처리 기준은 배포 정책에서 따로 정한다.",
            "파일 전달이 성공했는지 판단할 때는 이 식을 적용한 뒤 받은 바이트의 CID도 확인한다.",
          ]}
          interpretation="Achain이 1이어도 산출물 이력이 끊겼거나 현재 담당자가 기록과 다르면 완료로 표시하지 않는다. 어긋난 단계의 담당자부터 확인하고 이미 반영한 변경은 되풀이하지 않는다."
        />
      </section>

      <section id="release-gate" className="scroll-mt-24 space-y-6">
          <p className="text-sm font-semibold text-primary">04 · 배포</p>
          <h2 className="mt-2 text-2xl font-bold">Lotus·Curio와 증명 설정을 한 묶음으로 시험한다</h2>
        <LotusReleaseBundleViz />
        <p>
          여기서 살펴본 소스의 태그는 Lotus v1.38.3과 Curio v1.29.0이다. 태그가 두 개 다 있어도 서로 호환되는지, 지금 쓰는 장비에서 안전한지 알 수 없다. 일부 장비에 먼저 배포해 시험할 때는 액터와 네트워크 버전, Curio DB를 옮기는 절차, 증명 매개변수, 섹터 크기와 저장 경로 설정을 함께 기록한다.
        </p>
        <p>
          같은 작은 데이터 조각을 올리고 작업을 배정한 뒤 CommD·CommR와 증명을 만든다. 메시지가 체인에 포함되고 사용자가 파일을 돌려받을 때까지 확인한다. 작업 노드 종료, Lotus RPC 응답 시간 초과, DB의 실행 권한 회수, 체인 재구성을 단계별로 재현한다. 같은 메시지를 두 번 보냈는지, 연결이 끊긴 산출물이 남았는지, 완료 표시가 잘못됐는지 살핀다. 이 글에서는 이 조합의 처리량이나 가용성을 측정하지 않았다.
        </p>
        <p>
          이전 버전으로 되돌릴 때는 실행 파일과 함께 Lotus DB와 네트워크 이전 절차의 역호환 조건, Curio의 DB 구조를 저장한 사본, 이전 증명 매개변수 묶음과 라우팅 설정을 확인한다. 이미 체인에 포함된 메시지는 다시 제출하지 않는다. 영수증을 보고 아직 확인하지 못한 로컬 단계만 재개한다.
        </p>
        <div id="paper-lotus-source">
          <CitationBlock type="code" citeKey={4} source="Lotus source · v1.38.3 commit 29d72bd" href={LOTUS_SOURCE}>
            <p><strong>문제</strong> ChainStore·StateManager·기대 합의(Expected Consensus)의 구현을 다시 확인할 수 있도록 소스 버전을 고정해야 한다.</p>
            <p><strong>핵심 기여</strong> 이 글에서 인용한 Lotus의 체인·상태 처리 코드가 어느 버전인지 명시한다.</p>
            <p><strong>중요 가정</strong> 해당 태그의 의존성, 액터 묶음, 네트워크와 빌드 설정을 함께 고정한다.</p>
            <p><strong>근거 범위</strong> 커밋 29d72bd의 코드에서 확인한 동작만 설명한다.</p>
            <p><strong>일반화 금지</strong> 소스만으로는 운영 환경의 가용성이나 일정한 처리량, 앞으로의 네트워크 동작까지 보장할 수 없다.</p>
          </CitationBlock>
        </div>
        <div id="paper-curio-release">
          <CitationBlock type="code" citeKey={5} source="Curio v1.29.0 release" href={CURIO_RELEASE}>
            <p><strong>문제</strong> Curio가 요구하는 네트워크와 Lotus 버전, 새 계약을 받는 방식의 변화를 릴리스에서 확인해야 한다.</p>
            <p><strong>핵심 기여</strong> NV29 지원, Lotus v1.37.0 의존성, 새 DDO 계약을 Market 2.0으로 받는 절차와 기존 접수 경로의 중단을 명시한다.</p>
            <p><strong>중요 가정</strong> 배포할 네트워크와 DB 이전 경로가 릴리스 조건을 충족한다고 가정한다.</p>
            <p><strong>근거 범위</strong> 공식 릴리스 노트에 명시된 기능과 호환 범위만 다룬다.</p>
            <p><strong>일반화 금지</strong> 릴리스 노트만으로는 현재 저장 장비와 DB, 운영 절차가 안전한지 알 수 없다.</p>
          </CitationBlock>
        </div>
      </section>
    </article>

    <CodeSidebar
      codeRefKey={sidebar.codeRefKey}
      codeRef={sidebar.codeRef}
      onClose={sidebar.close}
      onNavigate={sidebar.navigate}
      codeRefs={codeRefs}
      fileTrees={{ lotus: lotusTree, curio: curioTree }}
      projectMetas={{
        lotus: {
          id: "lotus",
          label: "Lotus v1.38.3 · Go",
          badgeClass: "border-blue-500 bg-blue-500/10 text-blue-700",
        },
        curio: {
          id: "curio",
          label: "Curio v1.29.0 · Go",
          badgeClass: "border-emerald-500 bg-emerald-500/10 text-emerald-700",
        },
      }}
    />
  </>;
}
