import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import PluginArchViz from "./viz/PluginArchViz";
import PluginVsMcpViz from "./viz/PluginVsMcpViz";
import GenerationPinViz from "./viz/GenerationPinViz";

const ADAPTER_CONTRACT = [
  ["Definition", "qualified name · description · input/output schema"],
  ["Identity", "source kind · plugin/server ID · version · instance · generation"],
  ["Effect", "declared hint와 host가 계산한 filesystem·process·network capability"],
  ["Execution", "deadline · cancellation · credential owner · typed result/error"],
] as const;

const SOURCE_BOUNDARIES = [
  {
    source: "Plugin",
    discovery: "Local manifest와 enable/install registry",
    execution: "Plugin root에서 검증한 command·args를 subprocess로 실행",
    lifecycle: "Install · enable · init · shutdown · manifest validation",
  },
  {
    source: "MCP",
    discovery: "Server initialize 뒤 tools/list와 listChanged notification",
    execution: "Server identity에 묶인 tools/call request/response",
    lifecycle: "Transport · authorization · reconnect · server health",
  },
] as const;

const REGISTRY_SOURCES = [
  ["Built-in", "canonical built-in name", "compiled schema + required permission", "registry built-in branch"],
  ["Plugin", "plugin ID + tool name", "manifest schema + required permission", "plugin executor branch"],
  ["Runtime / MCP", "server-qualified runtime name", "tools/list schema + host-classified permission", "CLI-composed runtime/MCP branch"],
] as const;

export default function PluginTools() {
  return (
    <section id="plugin-tools" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        Plugin과 MCP, 같은 tool surface에 서로 다른 source lifecycle
      </h2>

      <div className="not-prose my-8 min-w-0">
        <PluginArchViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          로그인 오류를 조사하는 동안 local plugin 하나와 MCP server 둘이 모두{" "}
          <code>lookup_login_policy</code>라는 tool을 내놓았다고 하자.
        </p>
        <p className="text-lg leading-8">
          Model
          context에는 name과 schema가 필요하지만, host는 어느 code·server가
          실행되는지, 어떤 credential과 lifecycle을 쓰는지까지 알아야 한다.
          마지막에 등록된 definition으로 덮어써 버리면 config 순서에 따라
          전혀 다른 effect가 실행된다.
        </p>
        <p>
          Adapter가 하는 일은 source 차이를 숨기는 것이 아니라 공통 dispatch contract로 번역하는 것이다. Name·schema·typed result는 통일하되
          source identity와 instance, permission hint, timeout, reconnect owner는 telemetry와 receipt에 남겨야
          장애·보안 판단을 되짚을 수 있다.
        </p>
      </div>


      <div className="not-prose my-7 grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {ADAPTER_CONTRACT.map(([title, body]) => (
          <article key={title} className="min-w-0 rounded-lg border border-border/70 bg-background p-4">
            <h3 className="break-words text-sm font-semibold">{title}</h3>
            <p className="mt-2 break-words text-xs leading-5 text-muted-foreground">{body}</p>
          </article>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>충돌은 등록 시점에 거부하고 identity를 정규화한다</h3>
        <p>
          한 registry snapshot 안에서 model-visible name 하나는 executor 하나만 가리켜야 한다. Pinned Claw source는 built-in과
          plugin 사이, 여러 plugin 사이, 이어 붙인 runtime tool 사이의 duplicate name을 거부하고 있다.
        </p>
        <p>
          여러 MCP server의 같은 local name을 함께
          쓰려면 server identity를 넣은 qualified name을 만들고, 사용자에게 보이는 title과 실행 identity를 분리한다.
        </p>
        <p>
          Source label만 붙여서는 모자란다. Plugin ID와 artifact
          version, MCP server instance와 authorization scope, schema digest를 registry
          entry에 묶어야 한다. 그러지 않으면 같은 <code>lookup_login_policy</code> 문자열이
          reload 전후에 서로 다른 code와 권한을 가리켜도 trace에서 가려낼 수 없다.
        </p>
      </div>

      <div className="not-prose my-7 min-w-0 space-y-3">
        {REGISTRY_SOURCES.map(([source, identity, schema, executor]) => (
          <article key={source} className="grid min-w-0 gap-4 rounded-lg border border-border/70 bg-background p-4 md:grid-cols-[8rem_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
            <h3 className="break-words text-sm font-semibold text-primary">{source}</h3>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Canonical identity</p>
              <p className="mt-1 break-words text-xs leading-5 text-muted-foreground">{identity}</p>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Model-facing contract</p>
              <p className="mt-1 break-words text-xs leading-5 text-muted-foreground">{schema}</p>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Actual path</p>
              <p className="mt-1 break-words text-xs leading-5 text-muted-foreground">{executor}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Canonical alias가 같은 name으로 정규화되더라도 source 충돌을
          last-write-wins로 풀지 않는다. Registry visibility는 model이 call을
          제안할 수 있다는 뜻일 뿐이고 required permission과 실제 executor health는
          따로 판정한다.
        </p>
        <p>
          Adapter error에는 <code>source_unavailable</code> 같은 stable
          public code와 retryable 여부를 주되, 원래의 transport cause는 secret을
          redaction한 provenance로 보존한다.
        </p>

        <h3>N세대 call은 N세대 schema와 executor로 끝낸다</h3>
      </div>

      <div className="not-prose my-8 min-w-0">
        <GenerationPinViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Turn을 시작하며 모델에 schema N을 보여 줬는데 <code>tools/list_changed</code>나
          plugin reload로 N+1이 나왔다면, 이미 만들어진 call을 N+1 validator와
          executor에 그대로 넘겨서는 안 된다.
        </p>
        <p>
          안전한 contract는 call을 N의
          name·schema digest·source instance에 pin하고, 그 instance가 남아 있으면
          N으로 끝내며, 그럴 수 없으면 <code>stale_registry_generation</code>으로
          취소한 뒤 N+1 definition을 넣어 model에 다시 요청하는 것이다.
        </p>
        <p>
          Pinned Claw source가 이런 generation-pinned call envelope를 완성했다고 주장하지는 않는다. reload 중의 schema drift와
          stale executor handle을 찾으려는 hardening/evaluation requirement다.
        </p>
        <p>
          In-flight N call의 deadline까지 old
          instance를 drain할지 바로 reject할지는 미리 정하고, stale rejection·re-discovery·재계획은 audit receipt에 남긴다.
        </p>
        <p>
          N+1
          registry가 unhealthy하면 이전 registry snapshot과 executor instance로 atomic rollback할 수 있어야 한다. release
          fixture에서는 N세대 call이 N+1 schema로 조용히 다시 해석되지 않는지 확인한다.
        </p>
      </div>

      <div className="not-prose my-8 min-w-0">
        <PluginVsMcpViz />
      </div>

      <div className="not-prose my-7 min-w-0 space-y-3">
        {SOURCE_BOUNDARIES.map((item) => (
          <article key={item.source} className="grid min-w-0 gap-4 rounded-lg border border-border/70 bg-background p-4 md:grid-cols-[7rem_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
            <h3 className="break-words text-sm font-semibold text-primary">{item.source}</h3>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Discovery</p>
              <p className="mt-1 break-words text-xs leading-5 text-muted-foreground">{item.discovery}</p>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Execution</p>
              <p className="mt-1 break-words text-xs leading-5 text-muted-foreground">{item.execution}</p>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Lifecycle owner</p>
              <p className="mt-1 break-words text-xs leading-5 text-muted-foreground">{item.lifecycle}</p>
            </div>
          </article>
        ))}
      </div>

      <div
        id="paper-mcp-tools"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">근거 읽기 · MCP Tools specification</p>
        <CitationBlock
          source="Model Context Protocol — Tools, 2026-07-28"
          citeKey={3}
          href="https://modelcontextprotocol.io/specification/2026-07-28/server/tools"
        >
          <div className="space-y-2 font-sans">
            <p><strong>문제:</strong> Remote server가 tool의 발견·호출·변경 알림·결과를 제공할 때 client와 server가 함께 쓸 protocol contract가 필요하다.</p>
            <p><strong>핵심 아이디어·기여:</strong> Spec은 tools capability, tools/list·tools/call·listChanged, name, input/output schema, annotations, result 구조, 여러 server를 합칠 때의 name collision 경계를 정의한다.</p>
            <p><strong>전제·조건:</strong> Protocol version 2026-07-28과 negotiated capability를 기준으로 하며, server별 name uniqueness와 client가 여러 server를 합친 뒤의 uniqueness는 별개다.</p>
            <p><strong>근거 범위:</strong> MCP adapter의 discovery/call lifecycle, schema 변화와 source-qualified name, annotation을 untrusted hint로 취급하는 일반 경계를 뒷받침한다.</p>
            <p><strong>비주장:</strong> MCP server annotation이 실제 effect를 보장한다거나, spec이 Claw의 plugin architecture·permission precedence·generation pinning을 구현하고 모든 call에 사람 승인을 강제한다는 뜻은 아니다.</p>
          </div>
        </CitationBlock>
      </div>

      <div
        id="paper-claw-plugin-source"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">근거 읽기 · Claw Code plugin source snapshot</p>
        <CitationBlock
          source="ultraworkers/claw-code — pinned plugins/src/lib.rs"
          citeKey={5}
          type="code"
          href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/plugins/src/lib.rs"
        >
          <div className="space-y-2 font-sans">
            <p><strong>문제:</strong> Local plugin manifest의 tool definition, command path, required permission이 어떤 검증을 거쳐 executable tool로 바뀌는지 확인해야 한다.</p>
            <p><strong>핵심 아이디어·기여:</strong> Pinned file은 plugin/tool manifest, duplicate, empty field, schema-object, permission label, command path validation, resolved PluginTool, registry lifecycle을 공개한다.</p>
            <p><strong>전제·조건:</strong> 지정 commit의 local plugin implementation이며 manifest declaration·path 존재 검사가 command 무해성과 sandbox 안전성까지 보장하지는 않는다.</p>
            <p><strong>근거 범위:</strong> 이 절의 project-specific plugin discovery/validation/executor identity와 MCP와 다른 lifecycle을 뒷받침한다.</p>
            <p><strong>비주장:</strong> Plugin manifest가 믿을 만하다거나 MCP와 같은 transport·credential·restart semantics를 가지며, schema generation pin·receipt envelope가 모두 구현됐다는 뜻은 아니다.</p>
          </div>
        </CitationBlock>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>Release는 같은 login fixture의 paired evidence로 결정한다</h3>
        <p>
          Base와 candidate의 full commit SHA를 고정하고, registry definition과 schema digest, plugin artifact,
          MCP config, workspace, user request, permission mode, fixture, normalizer를 모두 같게 둔다.
        </p>
        <p>
          그런 다음 built-
          in/plugin/MCP name collision과 N→N+1 schema drift, deny, timeout, partial write, login test failure를
          하나씩 주입해 trace·typed result·workspace effect·session exit를 비교한다.
        </p>
        <p>
          Candidate가 collision을 조용히 덮거나, deny 뒤에 effect를 만들거나, ambiguous timeout을 success로 기록하거나, test failure를 완료로
          보고하면 즉시 rollback 대상이다.
        </p>
        <p>
          Canary는 미리 등록한 latency와 context size, error rate, effect invariant
          threshold를 모두 만족해야 하고, 실패하면 이전 binary와 registry/schema, plugin/MCP config, fixture 묶음으로 되돌린다. 이
          paired test가 찾는 것은 선택한 call contract의 회귀일 뿐, project의 실서비스 적합성까지 보장하지는 않는다.
        </p>
        <p>
          Plugin 설치·활성화와 local artifact trust는 <Link to="/cs/ai/claw-plugin">Plugin
          시스템</Link>에서, MCP transport·authorization·reconnect는{" "}
          <Link to="/cs/ai/claw-mcp"> MCP lifecycle</Link>에서 이어서 볼 수
          있다.
        </p>
      </div>
    </section>
  );
}
