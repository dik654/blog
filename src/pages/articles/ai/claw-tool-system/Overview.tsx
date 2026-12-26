import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import Pipeline5StepViz from "./viz/Pipeline5StepViz";
import RegistryLayersViz from "./viz/RegistryLayersViz";

const TRACE_STEPS = [
  ["1 · 제안", "모델이 로그인 401을 조사하려고 read_file이나 grep_search 호출과 JSON 인자를 제안한다."],
  ["2 · 조회", "Host가 turn 시작 때 고정한 registry snapshot에서 이름, schema, source identity를 찾는다."],
  ["3 · 구조 검사", "그 snapshot의 JSON Schema로 required field, type, enum, 허용되지 않은 field를 검사한다."],
  ["4 · 의미·영향 분석", "Path를 정규화하고 read·write·process·network 중 실제로 생길 effect를 arguments에서 계산한다."],
  ["5 · 권한 판정", "현재 policy가 canonical effect를 allow·deny·ask 중 하나로 판정하고, ask면 승인 전까지 멈춘다."],
  ["6 · 실행", "허용된 call만 executor와 sandbox 경계로 넘어가 file을 읽거나 수정하고 login test를 실행한다."],
  ["7 · 결과·반영", "Typed result, artifact reference, effect receipt를 runtime에 돌려주면 session owner가 observation을 commit한다."],
] as const;

const TOOL_ROLES = [
  ["읽기·탐색", "read_file · glob_search · grep_search", "원인을 찾되 workspace를 바꾸지 않는다."],
  ["변경", "edit_file · write_file", "Canonical target과 before/after evidence가 필요한 side effect다."],
  ["실행·검증", "bash · deterministic login test", "Process와 filesystem effect를 분리해 기록하고 exit code로 완료 조건을 확인한다."],
  ["확장", "plugin · MCP runtime tool", "서로 다른 lifecycle을 공통 definition으로 노출하되 source identity는 잃지 않는다."],
] as const;

const LOGIN_TOOL_SPECS = [
  {
    name: "read_file",
    schema: '{path: string} · required: ["path"] · additionalProperties: false',
    hint: "read-only",
    domain: "Canonical path가 허용된 workspace/read scope 안인지 확인",
  },
  {
    name: "grep_search",
    schema: '{pattern: string, path?: string} · required: ["pattern"]',
    hint: "read-only",
    domain: "Pattern budget과 search root, binary/secret 제외 규칙 확인",
  },
  {
    name: "edit_file",
    schema: '{path: string, old_text: string, new_text: string} · 세 field required',
    hint: "workspace-write",
    domain: "Canonical target, before hash와 old_text의 현재 일치 여부 확인",
  },
  {
    name: "bash · login test",
    schema: '{command: string, cwd?: string} · required: ["command"]',
    hint: "arguments에서 재분류",
    domain: "Canonical cwd, command effect와 deterministic test identity 확인",
  },
] as const;

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        Tool call은 모델의 제안을 검증 가능한 host operation으로 바꾸는 과정
      </h2>

      <div className="not-prose my-8 min-w-0">
        <Pipeline5StepViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          사용자가 “로그인 버튼을 누르면 401이 납니다, 원인을 찾아 최소 수정한 뒤 test해 주세요”라고 요청했다고 하자. 모델은 먼저 인증 설정과 error 처리 코드를
          읽거나 검색하자고 제안할 수 있지만, 그 제안이 곧 파일 접근 권한은 아니다. Host가 등록된 tool contract와 실제 arguments를 확인해 권한을 허용한 뒤에야
          executor가 움직인다.
        </p>
        <h3>그림을 보기 전에 결과를 짐작해 보자</h3>
        <ol>
          <li><code>edit_file</code> 인자가 JSON Schema를 통과하면 workspace 쓰기 권한까지 통과한 걸까?</li>
          <li>모델이 schema를 본 뒤에 plugin이 reload되면 같은 이름의 최신 executor를 바로 불러도 될까?</li>
          <li>edit timeout은 파일이 전혀 바뀌지 않았다는 뜻이니 같은 call을 곧바로 재시도해도 될까?</li>
        </ol>
        <p>
          세 답은 모두 <strong>아니요</strong>다. 구조 검증과 권한은 서로 다른
          경계이고, call은 모델이 본 registry generation에 고정해야 한다.
          Timeout 뒤에는 effect receipt를 조회해 이미 생긴 변경부터 확인한다.
        </p>
      </div>


      <ContentBoundary article="claw-tool-system" />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          이 글에서 registry는 실행 가능한 tool definition을 이름으로 찾는 색인이고, schema는 JSON input의 모양을 검사하는 규칙이다. executor는
          허용된 operation을 실제 filesystem이나 process로 옮기는 component다. Runtime은 이 셋을 직접 갖지 않고, 돌려받은 observation을
          session에 반영한 뒤 다음 model call을 할지 끝낼지 정한다.
        </p>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>로그인 오류 한 건을 일곱 경계로 따라가기</h3>
        <p>
          첫 read부터 마지막 regression test까지 같은 call identity와 registry
          snapshot을 따라가면 “모델이 무엇을 원했는가”와 “host가 실제로 무엇을
          허용하고 실행했는가”가 갈린다. 각 단계가 남기는 artifact는
          다음 단계의 입력이 된다.
        </p>
      </div>

      <ol className="not-prose my-7 grid min-w-0 gap-3 sm:grid-cols-2">
        {TRACE_STEPS.map(([title, body]) => (
          <li key={title} className="min-w-0 rounded-lg border border-border/70 bg-background p-4">
            <h3 className="break-words text-sm font-semibold">{title}</h3>
            <p className="mt-2 break-words text-xs leading-5 text-muted-foreground">{body}</p>
          </li>
        ))}
      </ol>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          이 흐름을 재현하려면 같은 call ID로 묶을 것이 많다. 원 request와 registry snapshot 또는 digest, schema validation 결과,
          canonical effect, permission decision부터 executor result와 workspace diff, test receipt, session
          exit state까지다.
        </p>
        <p>
          Final response만 남기면 denied call이 정말 실행되지 않았는지, test가 수정 뒤에 돌았는지 확인할 수 없다.
          Artifact에는 stable run ID를 두되 token·credential과 source의 secret은 redaction하고, 원문은 접근을 통제하는 저장소의
          digest/reference로 잇는다.
        </p>

        <h3>Tool 이름은 기능 분류일 뿐 risk 등급이 아니다</h3>
        <p>
          <code>bash</code>처럼 같은 이름이라도 <code>git status</code>와 데이터를 밖으로
          보내는 command는 effect가 다르고, <code>read_file</code>도
          workspace 안 source와 credential path를 같은 위험으로 볼 수 없다.
          그래서 registry metadata는 후보를 찾는 데 쓰고, 최종 risk는 canonical
          arguments와 실행 환경을 놓고 다시 계산한다.
        </p>
      </div>

      <div className="not-prose my-7 grid min-w-0 gap-3 sm:grid-cols-2">
        {TOOL_ROLES.map(([title, examples, boundary]) => (
          <article key={title} className="min-w-0 rounded-lg border border-border/70 bg-background p-4">
            <h3 className="break-words text-sm font-semibold">{title}</h3>
            <p className="mt-1 break-words font-mono text-xs text-primary">{examples}</p>
            <p className="mt-3 break-words text-xs leading-5 text-muted-foreground">{boundary}</p>
          </article>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>최소 ToolSpec이 약속하는 것은 구조와 permission hint까지</h3>
        <p>
          아래는 로그인 사례에 쓰는 최소 contract다. Name·description,
          input schema, required permission hint를 model-facing definition으로
          내주되, schema가 잡는 실패와 domain·authorization이 잡는 실패는
          가른다.
        </p>
        <p>
          숫자 <code>path</code>는 schema error이고,
          존재하지 않는 old text는 domain error이며, workspace 밖을 가리키는 정상 문자열
          path는 authorization error다.
        </p>
      </div>

      <div className="not-prose my-7 min-w-0 space-y-3">
        {LOGIN_TOOL_SPECS.map((item) => (
          <article key={item.name} className="grid min-w-0 gap-4 rounded-lg border border-border/70 bg-background p-4 md:grid-cols-[9rem_minmax(0,1.25fr)_minmax(0,.7fr)_minmax(0,1fr)]">
            <h3 className="break-words font-mono text-xs font-semibold text-primary">{item.name}</h3>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Input schema</p>
              <p className="mt-1 break-words text-xs leading-5 text-muted-foreground">{item.schema}</p>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Permission hint</p>
              <p className="mt-1 break-words text-xs leading-5 text-muted-foreground">{item.hint}</p>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Domain check</p>
              <p className="mt-1 break-words text-xs leading-5 text-muted-foreground">{item.domain}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="not-prose my-8 min-w-0">
        <RegistryLayersViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>Pinned source의 사실과 이 글이 제안하는 hardening</h3>
        <p>
          이 글이 고정한 Claw Code commit의 <code>GlobalToolRegistry</code>는
          built-in, plugin, runtime tool 이름이 충돌하면 등록을 거부하고, 모델에
          보낼 name·description·input schema definition을 만든다.
        </p>
        <p>
          Built-in과
          plugin 실행은 registry 경로에서 갈리고, runtime/MCP tool의 발견과
          실행 state는 CLI composition에서 따로 이어진다. 그러니 “모든
          source가 완전히 같은 lifecycle로 합쳐졌다”고 말하면 실제 code보다
          넓은 주장이 된다.
        </p>
        <p>
          반면 call마다 source identity, schema digest, registry generation을 고정하는 방식은 reload 중에 계약이 바뀌는 문제를 막으려고 이
          글이 요구하는 hardening contract다. Pinned source가 그만큼 풍부한 snapshot envelope를 이미 다 구현했다는 주장은 아니며, release
          test에서 gap으로 따로 확인한다.
        </p>
      </div>

      <div
        id="paper-claw-tool-snapshot"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">근거 읽기 · Claw Code tool registry snapshot</p>
        <CitationBlock
          source="ultraworkers/claw-code — pinned tools/src/lib.rs"
          citeKey={1}
          type="code"
          href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/tools/src/lib.rs"
        >
          <div className="space-y-2 font-sans">
            <p><strong>문제:</strong> Built-in, plugin, runtime source가 tool 이름과 schema를 함께 노출할 때 충돌·dispatch·permission 책임이 어디에 있는지 source로 확인해야 한다.</p>
            <p><strong>핵심 아이디어·기여:</strong> Pinned file은 ToolSpec·RuntimeToolDefinition·GlobalToolRegistry, source 간 이름 충돌 거부, definition 합성, allowed-tool normalization, 실행 분기를 공개한다.</p>
            <p><strong>전제·조건:</strong> Commit b71afddae100ced324457337925a694686b8fef2의 Rust implementation snapshot이며 이름·구조·지원 tool은 이후에 바뀔 수 있다.</p>
            <p><strong>근거 범위:</strong> 이 절의 project-specific registry composition, name/schema exposure, 충돌 거부 behavior를 뒷받침한다.</p>
            <p><strong>비주장:</strong> 고정된 tool 개수, 모든 source의 동일 lifecycle, schema generation pin·풍부한 receipt·일반 병렬 실행이 이미 구현됐다거나 이 공개 project가 실서비스 적합성을 보장한다는 뜻은 아니다.</p>
          </div>
        </CitationBlock>
      </div>

      <nav aria-label="도구 시스템 정본 경계" className="not-prose my-7 grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[
          ["전체 harness", "/cs/ai/claw-overview", "tool result를 session과 최종 response로 잇는 owner"],
          ["Permission", "/cs/ai/claw-permissions", "mode·rule·override와 approval의 정본"],
          ["Bash", "/cs/ai/claw-bash", "command parsing·process·cancellation의 세부 경계"],
          ["Plugin", "/cs/ai/claw-plugin", "발견·설치·활성화·health lifecycle"],
          ["MCP", "/cs/ai/claw-mcp", "initialize·tools/list·tools/call·transport lifecycle"],
          ["Sandbox security", "/cs/ai/agent-sandbox-security", "OS·credential·filesystem·egress enforcement"],
        ].map(([label, href, note]) => (
          <Link key={href} to={href} className="min-w-0 rounded-lg border border-border/70 bg-background p-4 hover:border-primary/50">
            <span className="break-words text-sm font-semibold text-foreground">{label}</span>
            <span className="mt-1 block break-words text-xs leading-5 text-muted-foreground">{note}</span>
          </Link>
        ))}
      </nav>
    </section>
  );
}
