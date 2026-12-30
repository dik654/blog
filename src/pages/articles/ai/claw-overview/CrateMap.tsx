import { CitationBlock } from "@/components/ui/citation";
import CrateGraphViz from "./viz/CrateGraphViz";
import DependencyDirectionViz from "./viz/DependencyDirectionViz";
import PermissionBranchViz from "./viz/PermissionBranchViz";

const CRATE_ROLES = [
  {
    names: "rusty-claude-cli",
    role: "입력·출력과 composition root",
    scenario: "로그인 실패 요청을 받고 runtime, provider client, tool executor를 조립한다.",
    mustNotOwn: "provider protocol이나 permission rule의 정본",
  },
  {
    names: "runtime",
    role: "turn과 session state",
    scenario: "message를 append하고 provider↔tool 왕복을 성공·실패 종료까지 잇는다.",
    mustNotOwn: "terminal rendering과 concrete file tool 구현",
  },
  {
    names: "api",
    role: "provider transport adapter",
    scenario: "HTTP request와 SSE를 typed response/event로 바꾼다.",
    mustNotOwn: "login bug를 어떻게 고칠지와 tool 실행 승인",
  },
  {
    names: "tools · commands",
    role: "built-in capability와 dispatch",
    scenario: "read·search·edit·test 요청을 registry에서 찾아 structured result를 돌려준다.",
    mustNotOwn: "전체 conversation state와 최종 response",
  },
  {
    names: "plugins",
    role: "외부 capability 등록",
    scenario: "plugin tool metadata를 registry에 연결하되 built-in과 같은 schema·permission 경로를 쓴다.",
    mustNotOwn: "host policy 우회와 session 직접 변경",
  },
  {
    names: "telemetry",
    role: "관측 artifact",
    scenario: "turn·provider·tool·test event를 상관관계 ID로 기록한다.",
    mustNotOwn: "성공 여부를 바꾸는 제어 흐름",
  },
  {
    names: "mock-anthropic-service · compat-harness",
    role: "결정론적 test support",
    scenario: "고정한 stream과 expected behavior를 재생해 주 실행 경로를 검사한다.",
    mustNotOwn: "정본 Rust runtime의 dependency나 실제 provider truth",
  },
] as const;
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CRATE_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function CrateMap() {
  return (
    <section id="crate-map" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        Crate map은 폴더 목록이 아니라 책임과 의존 방향을 읽는 도구다
      </h2>

      <div className="not-prose my-8">
        <ShortExplainer spec={CRATE_HEAD_SHORT} />
      </div>

      <div className="not-prose mb-8 min-w-0">
        <CrateGraphViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Rust에서 독립적으로 컴파일하는 단위를 크레이트(crate)라고 한다. 여러 패키지를 Cargo 작업 공간으로 묶어 관리할 수 있다. 각 패키지의 <code>Cargo.toml</code>에 적힌 의존 관계를 보면 다른 패키지의 어떤 기능을 가져다 쓸 수 있는지 짐작할 수 있다.
        </p>
        <p>
          따라서 코드를 수정하기 전에는 어느 크레이트가 상태를 바꾸고 다른 크레이트가 그 상태에 어떻게 의존하는지부터 살펴보면 좋다. 변경이 어디까지
          영향을 미칠지 가늠하기 쉽다.
        </p>
        <p>
          고정 사례에서 UI는 로그인 실패 요청을 받지만 agent loop를 직접 구현하지는 않는다. CLI가 runtime을 구성하면 runtime이 session과 turn을 진행하고 API adapter가 provider stream을 해석하며, tool registry와 executor는 허용된 file edit와 test만 수행한다.
        </p>
        <p>
          이 책임이 섞이면 같은 permission check나 session update가 여러 경로에 복제돼 어느 한쪽에서 빠지기 쉽다.
        </p>
      </div>


      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>이 버전에서 일곱 묶음이 맡은 일</h3>
        <p>
          저장소에는 아래 묶음 외에도 <code>claw-analog</code>, <code>claw-rag-service</code> 같은 구성 요소가 있다. 로그인 버그를 다루는 대화 한 차례에 모든 크레이트가 참여하지는 않는다. 예시에서 직접 쓰는 패키지와 시험할 때만 쓰는 패키지를 구분한 뒤 필요할 때 주변 서비스까지 살펴본다.
        </p>
      </div>

      <div className="not-prose my-7 min-w-0 space-y-3">
        {CRATE_ROLES.map((item) => (
          <article
            key={item.names}
            className="grid min-w-0 gap-4 rounded-lg border border-border/70 bg-background p-4 md:grid-cols-[minmax(0,.9fr)_minmax(0,1.2fr)_minmax(0,1fr)]"
          >
            <div className="min-w-0">
              <p className="break-words font-mono text-xs font-semibold text-primary">{item.names}</p>
              <h3 className="mt-1 break-words text-sm font-semibold">{item.role}</h3>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">로그인 사례에서 하는 일</p>
              <p className="mt-1 break-words text-xs leading-5 text-muted-foreground">{item.scenario}</p>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">다른 곳에서 맡아야 할 일</p>
              <p className="mt-1 break-words text-xs leading-5 text-muted-foreground">{item.mustNotOwn}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>의존 관계의 화살표를 읽는 법</h3>
        <p>
          이 커밋의 Cargo 설정을 보면 명령줄 프로그램(CLI)은 <code>api</code>, <code>runtime</code>, <code>tools</code>, <code>commands</code>, <code>plugins</code>를 조합한다. <code>tools</code>는 runtime이 정한 인터페이스를 쓰지만 runtime 크레이트는 tools 크레이트에 의존하지 않는다. 이 덕분에 실제 도구 실행기와 시험용 대역이 runtime의 범용 <code>ToolExecutor</code> 인터페이스를 각각 구현할 수 있다.
        </p>
      </div>

      <div className="not-prose my-8 min-w-0">
        <DependencyDirectionViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          실행할 때는 runtime이 도구를 호출한다. 그런데 컴파일할 때는 반대로 tools가 runtime의 타입을 가져다 쓴다. 앞쪽은 제어가
          넘어가는 순서이고 뒤쪽은 코드가 다른 코드를 필요로 하는 방향이다.
        </p>
        <p>
          runtime은 구체적인 도구를 직접 가져오지 않고 인터페이스를 통해 호출한다. 이런 의존성 역전 덕분에 시험 프로그램도 같은 인터페이스로 연결할 수 있다.
        </p>
        <p>
          거꾸로 된 의존 관계를 따라가다 보면 역할이 뒤섞인 곳을 찾을 수도 있다. 예를 들어 runtime이 CLI의 화면 표시 타입을 가져오면
          다른 화면에서 대화 처리 코드를 재사용하기 어렵다. 모델 제공자나 도구가 세션 저장소를 직접 갱신하면 상태를 바꾸는 주체가 둘이 된다.
        </p>
        <p>
          실제 실행에 쓰는 크레이트가 비교 시험용 자료의 타입을 가져오면 프로그램을 실행할 때도 시험 코드가 필요해진다. 이때는 어느 쪽이 다른 쪽의
          코드를 참조해야 할지 다시 정한다.
        </p>

        <h3>요청 하나가 여러 크레이트를 거치는 과정</h3>
        <ol>
          <li><code>rusty-claude-cli</code>가 prompt, cwd, model, permission mode를 파싱해 composition root를 만든다.</li>
          <li><code>runtime</code>의 conversation/session 책임이 user message를 commit하고 다음 model request를 시작한다.</li>
          <li><code>api</code>가 provider stream을 text와 tool-use event로 바꾼다.</li>
          <li><code>tools</code> registry가 read·edit·test capability와 schema를 찾고 host permission 경계를 통과시킨다.</li>
          <li>Executor가 workspace diff와 deterministic test receipt를 돌려주면 runtime이 이를 다음 observation으로 commit한다.</li>
          <li>마지막 provider response는 CLI가 rendering하되, 화면 문자열이 session의 정본 상태를 대신하지 않는다.</li>
        </ol>
        <p>
          어느 단계에서 실패하느냐에 따라 owner도 달라진다. 잘린 SSE JSON은 API/parser 문제, 거부됐는데 file이 바뀌면 permission enforcement 문제, test가 실패했는데 “완료”로 끝나면 runtime exit condition 문제로 봐야 한다. Crate map은 이런 진단 순서를 알려 주는 지도일 뿐 package가 많을수록 설계가 좋다는 순위표는 아니다.
        </p>

        <h3>Registry, permission, executor는 이어져 있어도 같은 판정이 아니다</h3>
      </div>

      <div className="not-prose my-8 min-w-0">
        <PermissionBranchViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Registry discovery는 <code>edit_file</code>이라는 이름이 실제로 등록됐는지, input이 schema에 맞는지를 확인한다. 그다음 permission layer가 현재 mode, user approval, canonical target path를 보고 allow·deny·ask를 정한다.
        </p>
        <p>
          <code>ask</code>라면 approval 전까지 run을 멈추고 <code>deny</code>라면 executor를 만들거나 process를 시작하거나 file handle을 열어서는 안 되며, <code>allow</code>된 canonical operation만 executor가 workspace 안에서 실행한다.
        </p>
        <p>
          실행기는 정해진 형식에 맞춰 결과를 runtime에 돌려준다. 이를 세션에 반영하는 쪽은 runtime이다. 로그인 테스트에서는 모델이
          얼마나 자신 있어 하는지와 관계없이 수정한 코드가 정해진 대로 동작하는지 확인한다. 테스트가 실패하면 종료 상태와 근거 자료에 실패를 그대로
          남긴다.
        </p>

        <h3>버전이 바뀌어도 지켜야 할 조건</h3>
        <p>
          크레이트 이름과 개수, 공개 타입은 커밋마다 달라질 수 있다. 분석을 갱신할 때는 버전이나 Git SHA와 함께 Cargo 의존 관계, 공개
          인터페이스, 상태가 바뀌는 경로를 기록한다.
        </p>
        <p>
          반면 regression test로 오래 지켜야 할 invariant가 있는데, 주 실행 경로가 test harness에 의존하지 않고 denied tool이 executor에 도달하지 않으며 tool이 session을 몰래 수정하지 않는다는 조건이 그렇다.
        </p>
      </div>

      <div
        id="paper-cargo-workspaces"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">근거 읽기 · Cargo 작업 공간</p>
        <CitationBlock
          source="The Cargo Book — Workspaces"
          citeKey={3}
          type="code"
          href="https://doc.rust-lang.org/cargo/reference/workspaces.html"
        >
          <div className="space-y-2 font-sans">
            <p><strong>문제:</strong> 한 저장소에 패키지가 여러 개일 때 빌드와 의존 관계, 버전을 고정하는 파일과 공통 설정을 어디까지 함께 관리할지 기준이 필요하다.</p>
            <p><strong>핵심 아이디어·기여:</strong> Cargo가 한 작업 공간의 패키지를 함께 관리하는 방식을 정의한다. 최상위 설정 파일에서 구성원 목록과 의존성 해석 방식, 패키지와 의존 관계의 공통 설정을 공유하는 방법을 설명한다.</p>
            <p><strong>전제·조건:</strong> 이 공식 문서는 Rust와 Cargo에서 패키지가 어떻게 연결되는지 설명한다. 응용 프로그램이 맡은 일을 나누는 기준은 각 저장소에서 따로 정한다.</p>
            <p><strong>근거 범위:</strong> 크레이트와 패키지, 작업 공간의 차이를 파악하고 설정 파일에 나타난 의존 관계를 컴파일 단계에서 해석할 때 참고할 수 있다.</p>
            <p><strong>비주장:</strong> Cargo는 Claw Code의 크레이트 이름과 역할을 정하지 않는다. 패키지를 많이 나눌수록 설계가 좋아진다는 뜻도 아니다. 실제 연결 구조는 해당 커밋의 코드에서 확인한다.</p>
          </div>
        </CitationBlock>
      </div>
    </section>
  );
}
