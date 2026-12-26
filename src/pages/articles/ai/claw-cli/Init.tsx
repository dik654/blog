import InitViz from "./viz/InitViz";
import InitRerunViz from "./viz/InitRerunViz";
import { CitationBlock } from "@/components/ui/citation";

const ownershipRows = [
  [
    "프로젝트 설정",
    ".claw/settings.json · .claw.json",
    "Pinned init은 파일이 없을 때만 starter 값을 만들고 secret은 넣지 않는다.",
  ],
  [
    "에이전트 지침",
    "CLAUDE.md",
    "감지한 언어·검증 명령으로 초안을 만들되 기존 파일은 건너뛴다.",
  ],
  [
    "런타임 데이터",
    ".claw/sessions/ · debug/",
    "기본값은 ignore 대상이며 보존 기간은 따로 둔다.",
  ],
  [
    "인증 정보",
    "init artifact 아님",
    "환경 변수·credential subsystem이 책임지므로 repository에는 만들지 않는다.",
  ],
];
import ShortExplainer from "@/components/viz/ShortExplainer";
import { INIT_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function Init() {
  return (
    <section id="init" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        프로젝트 초기화는 create-if-missing과 안전한 변경 계획을 구분한다
      </h2>

      <div className="not-prose my-8">
        <ShortExplainer spec={INIT_HEAD_SHORT} />
      </div>

      <div className="not-prose mb-8 min-w-0">
        <InitViz />
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          <code>claw init</code>이 하려는 일은 파일 몇 개를 만드는 데서 끝나지 않는다. 기존 저장소를 조사해 필요한 설정의 초안을 제안하고, 사용자가 소유한 파일은 보존한 채 에이전트가 다시 읽을 수 있는 형태로 남기는 것이 핵심이다. 프로젝트 타입 감지는 이 과정의 입력일 뿐 자동 실행 권한은 아니다.
        </p>

        <div id="paper-claw-init-source" className="scroll-mt-24">
          <CitationBlock
            source="Claw Code repository init @ b71afdd"
            href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/rusty-claude-cli/src/init.rs"
            citeKey={4}
            type="code"
          >
            <p>
              <strong>문제:</strong> 기존 repository에 starter config·guidance·ignore entry를 반복 실행해도 되게 추가하는 일이다. <strong>기여:</strong> pinned source는 create-if-missing, gitignore entry 추가, stack detection과 structured InitReport를 구현한다.
            </p>
            <p>
              <strong>전제:</strong> commit과 실행 cwd·기존 file bytes를 고정한다. <strong>근거 범위:</strong> source와 idempotency test가 다루는 artifact까지다. <strong>일반화 금지:</strong> 전체 diff preview·transaction·atomic rename·rollback이나 실행 capability 승인까지 구현됐다는 뜻은 아니다.
            </p>
          </CitationBlock>
        </div>


        <h3 className="text-xl font-semibold mt-8 mb-3">
          Pinned source와 원하는 inspect·plan·apply를 분리한다
        </h3>
        <p>
          Pinned <code>initialize_repo</code>는 <code>.claw</code> directory와 starter setting file 두 개를 없을 때 만들고 <code>.gitignore</code>에는 필요한 entry를 더하며, 기존 <code>CLAUDE.md</code>는 덮어쓰지 않는다.
        </p>
        <p>
          artifact마다 status를 created·updated·partial·deferred·skipped로 보고하기는 해도, 모든 변경을 먼저 모아 diff로 보인 뒤 한 번에 commit하는 transaction은 아니다.
        </p>
        <p>
          설계를 더 단단히 한다면 read-only inspect가 기존 digest와 stack signal을 모으고, plan이 create·append·skip·conflict와 diff를 만든 다음, 사용자가 확인한 plan만 apply한다. 이렇게 나누는 것은 중간 실패와 concurrent edit를 다루려는 hardening 목표이지 현재 pinned source에 완료된 기능이 아니다.
        </p>
        <div className="not-prose my-6 grid gap-3 md:grid-cols-3">
          {[
            ["Inspect", "읽기만 하면서 기존 파일의 digest와 출처를 기록한다."],
            ["Plan", "create·append·skip·conflict를 구분한 diff를 보여 준다."],
            [
              "Apply",
              "확인받은 변경만 원자적으로 기록하고 결과를 다시 검증한다.",
            ],
          ].map(([title, description]) => (
            <section
              key={title}
              className="rounded-lg border border-border/70 bg-card p-4"
            >
              <h4 className="text-sm font-bold">{title}</h4>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {description}
              </p>
            </section>
          ))}
        </div>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          프로젝트 감지는 복수 결과와 불확실성을 허용한다
        </h3>
        <p>
          <code>package.json</code> 하나만 보고 저장소 전체를 JavaScript 프로젝트로 단정하면 monorepo를 잘못 읽기 쉽다. 감지 결과는 언어 하나가 아니라 workspace별 evidence 목록이어야 하고, 파일 위치와 신뢰도도 함께 남기는 편이 좋다. build·test 명령 역시 manifest에 실제로 선언된 script를 먼저 쓰고, 추정한 명령에는 ‘제안’ 표시를 붙여야 한다.
        </p>
        <div className="not-prose my-6 overflow-x-auto rounded-lg border border-border/70">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-muted/60 text-xs text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-semibold">시그널</th>
                <th className="px-4 py-3 font-semibold">알 수 있는 것</th>
                <th className="px-4 py-3 font-semibold">단정하면 안 되는 것</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {[
                [
                  "Cargo.toml",
                  "해당 경로가 Cargo package/workspace라는 점",
                  "저장소 전체가 Rust뿐이라는 점",
                ],
                [
                  "package.json",
                  "scripts와 package manager 힌트",
                  "임의 script가 안전하다는 점",
                ],
                [
                  "pyproject.toml",
                  "Python tool과 package metadata",
                  "venv 위치와 실행 환경",
                ],
                [
                  "go.mod",
                  "Go module 경계",
                  "모든 하위 디렉터리의 단일 module 소속",
                ],
              ].map(([signal, known, unknown]) => (
                <tr key={signal}>
                  <td className="px-4 py-3">
                    <code className="text-xs text-primary">{signal}</code>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{known}</td>
                  <td className="px-4 py-3 text-muted-foreground">{unknown}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          생성 파일의 소유권을 분리한다
        </h3>
        <p>
          팀이 검토하고 커밋할 설정, 사용자마다 쌓이는 런타임 데이터, 인증 정보는 같은 <code>.claw</code> 이름 아래에 있어도 수명주기가 다르다. 무엇을 생성할지보다 누가 소유하고 어디에 저장할지를 먼저 정해 두면 secret을 실수로 커밋하거나 세션 로그를 팀 설정처럼 공유하는 사고가 줄어든다.
        </p>
        <div className="not-prose my-6 overflow-x-auto rounded-lg border border-border/70">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-muted/60 text-xs text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-semibold">종류</th>
                <th className="px-4 py-3 font-semibold">예시 위치</th>
                <th className="px-4 py-3 font-semibold">기본 원칙</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {ownershipRows.map(([kind, path, rule]) => (
                <tr key={kind}>
                  <td className="px-4 py-3 font-medium">{kind}</td>
                  <td className="px-4 py-3">
                    <code className="text-xs text-primary">{path}</code>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{rule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          재실행해도 사용자 편집을 지우지 않아야 한다
        </h3>
        <InitRerunViz />
        <p>
          안전한 init은 idempotent해야 한다. 같은 버전과 같은 입력으로 다시 돌렸을 때 새 변경이 없어야 한다는 뜻인데, 도구가 만든 block에 marker와 schema version을 남기면 자기 영역만 갱신할 수 있고 marker 밖의 사용자 편집이나 알 수 없는 기존 설정은 자동으로 덮어쓰지 않고 conflict로 보고하게 된다.
        </p>
        <p>
          pinned source도 create-if-missing과 exact ignore-entry 확인으로 반복 실행의 대부분은 안정시키지만 marker 기반 block ownership이나 expected digest는 갖고 있지 않다. 임시 파일·fsync·atomic rename과 plan-wide rollback 또한 source에서 확인되지 않으므로 production hardening 항목으로 남긴다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          초기화가 곧 신뢰 승인은 아니다
        </h3>
        <p>
          clone한 저장소에서 init을 돌렸다고 프로젝트 스크립트와 MCP 서버, 플러그인까지 모두 신뢰한 셈이 되지는 않는다. init은 발견한 capability를 비활성 상태로 적어 두기만 하고, 실제 첫 실행 때 출처와 효과를 보여 준 뒤 승인을 따로 받아야 한다. 설정의 병합 순서와 secret 저장은 <a href="/cs/ai/claw-config">설정과 bootstrap 글</a>이, 실행 권한은 <a href="/cs/ai/claw-permissions">권한 모델 글</a>이 맡는다.
        </p>
      </div>
    </section>
  );
}
