import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import { OpenClawPathLocator, OpenClawPathReturn } from "./OpenClawPathLocator";
import OpenClawRequestTraceViz from "./viz/OpenClawRequestTraceViz";
import OpenClawSessionViz from "./viz/OpenClawSessionViz";
import OpenClawRuntimeViz from "./viz/OpenClawRuntimeViz";
import OpenClawToolDeliveryViz from "./viz/OpenClawToolDeliveryViz";
import BindingPriorityViz from "./viz/BindingPriorityViz";
import WaitTimeoutViz from "./viz/WaitTimeoutViz";
import ToolGateViz from "./viz/ToolGateViz";
import AmbiguousSendViz from "./viz/AmbiguousSendViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { OPENCLAW_PATHS } from "./viz/section-flows.shorts";

function Evidence({
  id,
  citeKey,
  title,
  href,
  scope,
  boundary,
}: {
  id: string;
  citeKey: number;
  title: string;
  href: string;
  scope: string;
  boundary: string;
}) {
  return (
    <div id={id} className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
      <p className="text-xs font-bold text-primary">공식 근거 · {title}</p>
      <CitationBlock source={`OpenClaw Docs — ${title}`} citeKey={citeKey} type="paper" href={href}>
        <div className="space-y-2 font-sans">
          <p><strong>확인한 범위:</strong> {scope}</p>
          <p><strong>해석 경계:</strong> {boundary}</p>
        </div>
      </CitationBlock>
    </div>
  );
}

const FAILURE_ROWS = [
  ["채널에서 거부", "pairing·allowlist·mention 정책", "binding과 model 실행 전 종료", "채널 정책 로그"],
  ["Agent를 못 고름", "binding과 기본 owner가 없음", "AGENT_SELECTION_REQUIRED", "binding 결과"],
  ["대기 시간 초과", "agent.wait deadline", "실행은 계속될 수 있음", "같은 runId로 다시 조회"],
  ["Tool 거부", "allow/deny policy", "side effect 없음", "tool-policy audit"],
  ["답장 결과가 모호", "전송 뒤 응답 유실", "무조건 재전송하지 않음", "receipt·대화 조회·제한된 복구"],
] as const;

export default function OpenClawAssistantArticle() {
  return (
    <article className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20 space-y-7">
        <h2 className="text-2xl font-bold">한 메시지가 같은 대화로 돌아오는 경로</h2>

        <OpenClawRequestTraceViz />

        <OpenClawPathLocator />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            사용자가 Telegram에서 “월말 보고서 초안을 만들어 줘”라고 보내도 OpenClaw는 곧바로 모델부터 부르지 않는다. 채널이 메시지를 받아들이면 담당 Agent와 대화 상태를 정해 준비한 turn을 runtime에 맡기고, 실행이 끝나면 보존해 둔 원래 대화 경로로 답장을 보낸다.
          </p>
          <p className="leading-8">
            이 흐름에서 <strong>Gateway는 모델의 다른 이름이 아니다.</strong> 오래 떠 있는 Gateway가 메시징 접점과 typed API를 소유하고, Agent runtime은 준비된 model loop 한 번을 실행할 뿐이다. 같은 OpenAI 모델을 써도 runtime은 바꿀 수 있으며, 바꾼다고 Telegram 답장 경로가 runtime 소유가 되지는 않는다.
          </p>
        </div>

        <div className="not-prose grid gap-3 border-y border-border py-5 sm:grid-cols-3">
          <div className="border-l border-primary pl-3">
            <p className="text-xs font-bold">접수 완료</p>
            <p className="mt-2 text-xs leading-5 text-muted-foreground"><code>runId</code>와 <code>acceptedAt</code>이 생긴 상태. 답변 생성은 아직 끝나지 않았다.</p>
          </div>
          <div className="border-l border-border pl-3">
            <p className="text-xs font-bold">실행 완료</p>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">같은 <code>runId</code>의 terminal outcome이 생긴 상태. 채널 전달은 별도 결과다.</p>
          </div>
          <div className="border-l border-border pl-3">
            <p className="text-xs font-bold">외부 전달 완료</p>
            <p className="mt-2 text-xs leading-5 text-muted-foreground"><code>sourceReplyDelivered: true</code>가 원래 외부 대화 도착을 확인해 준다.</p>
          </div>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>그림을 본 뒤 답해 볼 질문</h3>
          <ol>
            <li>Binding이 사용자의 접근을 허용할까?</li>
            <li><code>agent.wait</code>가 timeout이면 실행도 취소된 것일까?</li>
            <li>Runtime이 끝났다면 Telegram 전달도 성공한 것일까?</li>
          </ol>
          <p>
            세 답은 모두 <strong>아니다.</strong> Binding은 이미 허용된 메시지의 Agent만 고르고, 대기 timeout은 실행 취소가 아니며, Runtime 완료와 외부 채널 전달은 별도 상태이기 때문이다. 각 경계는 뒤에서 확대해 본다.
          </p>
        </div>

        <ContentBoundary article="openclaw-assistant" />

        <aside className="not-prose border border-border bg-muted/20 p-4 text-xs leading-6 text-muted-foreground">
          <strong className="text-foreground">버전 경계</strong>
          <p className="mt-1">
            이 글은 2026-10-25에 공식 문서와 최신 안정 릴리스 <a href="https://github.com/openclaw/openclaw/releases/tag/v2026.10.7" target="_blank" rel="noreferrer" className="font-semibold text-primary hover:underline">v2026.10.7</a>을 대조했다. 설치한 버전의 config·protocol·plugin 계약이 다르면 해당 릴리스 문서를 우선해야 한다.
          </p>
        </aside>

        <Evidence
          id="paper-openclaw-gateway-architecture"
          citeKey={1}
          title="Gateway architecture"
          href="https://docs.openclaw.ai/concepts/architecture"
          scope="하나의 장기 실행 Gateway가 메시징 접점과 typed WebSocket request·response·event를 소유하는 구조를 확인했다."
          boundary="Gateway가 sender 권한, 모델 답변의 사실성, 외부 side effect의 정확성까지 자동 보장한다는 뜻은 아니다."
        />
      </section>

      <section id="routing-sessions" data-teach-level="0" className="scroll-mt-20 space-y-7">
        <h2 className="text-2xl font-bold">Agent 선택과 대화 선택</h2>

        <OpenClawSessionViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            채널 정책을 통과한 메시지에 binding을 적용하면 <code>agentId</code>가 정해지고, 이 Agent가 workspace와 model policy, resulting session을 소유한다. 어느 transcript를 읽고 쓸지는 그다음에 DM scope가 정한다.
          </p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>Binding은 접근 제어가 아니다</h3>
        </div>

        <BindingPriorityViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Binding은 channel·account·peer·guild·team·role처럼 이미 확인된 사실을 비교해 Agent를 고른다. 더 구체적인 match가 앞서고, 구체성이 같으면 config에 먼저 나온 binding이 이긴다. 채널이 메시지를 받아들일지는 그보다 먼저 pairing·allowlist·account 정책이 결정한다.
          </p>
          <p>
            Agent가 여럿인데 일치하는 binding도 소유자 기본값도 없으면 <code>AGENT_SELECTION_REQUIRED</code>가 된다. 없는 Agent를 가리킨다고 해서 다른 Agent로 조용히 우회하는 일은 없다.
          </p>
          <h3>여러 사람이 DM한다면 기록부터 나눈다</h3>
          <p>
            기본 <code>main</code>은 모든 DM을 session 하나에 모은다. 혼자 쓰는 비서라면 편리하지만 여러 사람이 접근하면 한 사람의 내용이 다른 사람의 문맥에 섞일 수 있어서, 공식 문서는 이 경우 <code>per-channel-peer</code>를 권장한다.
          </p>
        </div>

        <pre className="not-prose min-w-0 overflow-x-auto border border-border bg-muted/20 p-4 text-xs leading-6"><code>{`{
  // 채널과 발신자 조합마다 대화 기록을 따로 선택한다.
  session: {
    dmScope: "per-channel-peer"
  }
}`}</code></pre>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            같은 사람의 Telegram과 Slack 대화를 합치고 싶다면 검증된 <code>identityLinks</code>로 두 신원을 peer 하나에 연결한다. 어디까지나 대화 연속성을 위한 명시적 설정이므로, session key를 bearer token처럼 다루거나 서로 적대적인 tenant를 한 Gateway에 넣는 보안 경계로 삼아서는 안 된다.
          </p>
        </div>

        <Evidence
          id="paper-openclaw-agent-bindings"
          citeKey={2}
          title="Agent bindings"
          href="https://docs.openclaw.ai/concepts/agent-bindings"
          scope="Binding이 채널 수락 뒤 Agent를 선택하고, specificity와 config order로 우선순위를 정하는 현재 규칙을 확인했다."
          boundary="Binding은 채널 계정을 만들지도 sender 접근을 승인하지도 않는다."
        />
        <Evidence
          id="paper-openclaw-session-management"
          citeKey={3}
          title="Session management"
          href="https://docs.openclaw.ai/concepts/session"
          scope="main·per-peer·per-channel-peer·per-account-channel-peer의 DM 상태 분리와 identityLinks 경계를 확인했다."
          boundary="대화 상태를 나눠도 host 관리자, credential, tool 권한이 서로 적대적인 tenant 사이에서 격리되는 것은 아니다."
        />
      </section>

      <section id="runtime-resources" data-teach-level="1" className="scroll-mt-20 space-y-7">
        <h2 className="text-2xl font-bold">접수와 실행</h2>

        <OpenClawRuntimeViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Agent와 session을 찾고 나면 Gateway의 <code>agent</code> RPC가 실행을 접수한다. 이 호출은 완료까지 연결을 붙잡지 않고 <code>runId</code>와 <code>acceptedAt</code>을 바로 돌려주며, 실행 결과는 event stream이나 같은 <code>runId</code>의 <code>agent.wait</code>로 확인한다.
          </p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>Provider, model, runtime 차례로 읽기</h3>
          <p>
            Provider는 인증·모델 목록·요청 전송을 담당하고, Model은 이번 turn이 쓸 구체적인 추론 대상이다. Agent runtime은 준비된 prompt를 받아 모델 출력과 native tool call을 진행하는 loop인데, 그 runtime을 구현한 코드가 harness다.
          </p>
        </div>

        <div className="not-prose overflow-x-auto">
          <table className="w-full min-w-[42rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="border-y border-border"><th className="px-3 py-3">층</th><th className="px-3 py-3">소유하는 것</th><th className="px-3 py-3">소유하지 않는 것</th><th className="px-3 py-3">이번 요청에서 남는 값</th></tr></thead>
            <tbody>
              <tr className="border-b border-border"><td className="px-3 py-3 font-bold">Provider</td><td className="px-3 py-3">인증·catalog·transport</td><td className="px-3 py-3">Session routing</td><td className="px-3 py-3">선택된 provider</td></tr>
              <tr className="border-b border-border"><td className="px-3 py-3 font-bold">Model</td><td className="px-3 py-3">추론 대상과 request 설정</td><td className="px-3 py-3">Tool 권한</td><td className="px-3 py-3">선택된 model</td></tr>
              <tr className="border-b border-border"><td className="px-3 py-3 font-bold">Runtime</td><td className="px-3 py-3">준비된 model loop</td><td className="px-3 py-3">Channel delivery</td><td className="px-3 py-3">선택된 runtime</td></tr>
              <tr className="border-b border-border"><td className="px-3 py-3 font-bold">Gateway</td><td className="px-3 py-3">Run 추적·event·답장 경로</td><td className="px-3 py-3">Model 내부 계산</td><td className="px-3 py-3 font-mono">runId</td></tr>
            </tbody>
          </table>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>같은 runId를 끝까지 들고 간다</h3>
          <p>아래는 공식 호출 순서를 줄인 의사코드로, 특정 SDK 함수명이나 wire frame을 복사한 것은 아니다.</p>
        </div>

        <pre className="not-prose min-w-0 overflow-x-auto border border-border bg-muted/20 p-4 text-xs leading-6"><code>{`// 선택된 session의 실행을 Gateway에 접수한다.
accepted = agent(sessionKey, message)

// 접수 응답에 담긴 실제 추적 키를 보관한다.
runId = accepted.runId

// 같은 runId의 최종 상태와 답장 증거를 기다린다.
terminal = agent.wait(runId)

// wait timeout은 실행 취소가 아니므로 같은 runId를 다시 조회한다.
if terminal.status == "timeout":
    terminal = agent.wait(runId)`}</code></pre>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Runtime은 준비된 prompt와 허용된 tool 목록을 받아 실행한다. 모델이 tool call을 만들어도 실제로 부를 수 있는지, 어디서 실행할지는 다음 절의 policy가 따로 판단한다.
          </p>
        </div>

        <WaitTimeoutViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <code>agent.wait</code>의 기본 대기 시간 안에 결과가 없으면 <code>status: timeout</code>만 돌아올 수 있다. 끝난 것은 기다림뿐이니 같은 <code>runId</code>를 다시 조회하면 된다. 반대로 runtime의 실행 예산 초과나 명시적 취소는 실제 실행을 끝내는 별도 상태다.
          </p>
        </div>

        <Evidence
          id="paper-openclaw-agent-loop"
          citeKey={4}
          title="Agent loop"
          href="https://docs.openclaw.ai/concepts/agent-loop"
          scope="agent RPC의 즉시 접수, runId event stream, agent.wait terminal outcome과 wait-only timeout을 확인했다."
          boundary="접수에 성공했다고 모델 실행·tool effect·외부 채널 전달까지 성공한 것은 아니다."
        />
        <Evidence
          id="paper-openclaw-agent-runtimes"
          citeKey={5}
          title="Agent runtimes"
          href="https://docs.openclaw.ai/concepts/agent-runtimes"
          scope="Provider·model·runtime·channel의 분리와 OpenClaw embedded runtime·Codex app-server의 서로 다른 loop ownership을 확인했다."
          boundary="Runtime을 골랐다는 것만으로 모델 품질, tool 호환성, 외부 전달 성공이 보장되지는 않는다."
        />
      </section>

      <section id="security-reply" data-teach-level="2" className="scroll-mt-20 space-y-7">
        <h2 className="text-2xl font-bold">도구 효과와 답장 전달</h2>

        <OpenClawToolDeliveryViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            모델이 <code>exec</code>를 제안해도 먼저 tool policy가 부를 수 있는지를 판단하고, 허용된 뒤에야 sandbox policy가 실행 위치를 정한다. 실행 결과가 생겼더라도 최종 답장이 원래 대화에 도착했는지는 다시 확인해야 한다.
          </p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>세 제어가 답하는 서로 다른 질문</h3>
          <ul>
            <li><strong>Tool policy:</strong> 어떤 tool이 보이고 호출될 수 있는가?</li>
            <li><strong>Sandbox:</strong> 허용된 tool을 sandbox backend와 host 중 어디에서 실행하는가?</li>
            <li><strong>Elevated:</strong> 보통 sandbox에서 실행할 <code>exec</code>를 승인 조건 아래 host나 node에서 실행해도 되는가?</li>
          </ul>
        </div>

        <ToolGateViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <code>deny</code>는 언제나 우선한다. Elevated는 <code>exec</code>에만 적용하는 실행 위치 예외라서 금지된 tool을 되살리지 못하고, sandbox를 써도 Gateway 프로세스는 host에 남는다. 기본 sandbox mode는 off이므로 “OpenClaw를 설치했다”는 사실만으로 tool이 container 안에서 돈다고 가정해서도 안 된다.
          </p>
        </div>

        <pre className="not-prose min-w-0 overflow-x-auto border border-border bg-muted/20 p-4 text-xs leading-6"><code>{`# 현재 session에 실제로 적용된 실행 위치와 tool 정책을 확인한다.
openclaw sandbox explain --session <session-key>

# 전체 결과를 자동 검사에 쓸 JSON으로 확인한다.
openclaw sandbox explain --json`}</code></pre>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>실패 상태를 한 칸으로 뭉치지 않기</h3>
          <p>
            “응답 없음”만 적어 두면 채널 거부, Agent 선택 실패, 아직 실행 중, tool 거부, 답장 전송 모호성을 구분할 길이 없다. 같은 요청이라도 현재 상태에 따라 다음 행동이 아래처럼 달라진다.
          </p>
        </div>

        <div className="not-prose overflow-x-auto">
          <table className="w-full min-w-[46rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="border-y border-border"><th className="px-3 py-3">관찰</th><th className="px-3 py-3">판정 주체</th><th className="px-3 py-3">현재 상태</th><th className="px-3 py-3">다음 확인</th></tr></thead>
            <tbody>{FAILURE_ROWS.map((row) => <tr key={row[0]} className="border-b border-border">{row.map((cell, index) => <td key={cell} className={`px-3 py-3 ${index === 0 ? "font-bold" : ""}`}>{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>

        <AmbiguousSendViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Telegram처럼 전송 뒤 응답이 사라지면 실제 메시지는 이미 도착했을 수 있다. 그래서 현재 retry 정책은 이런 모호한 전송을 무조건 replay하지 않고, 대화와 delivery receipt를 먼저 확인한 뒤 안전하게 반복할 수 있는 동작만 제한적으로 다시 시도한다.
          </p>
          <p>
            OpenClaw는 기본적으로 한 operator, 또는 서로 신뢰하는 팀이 관리하는 Gateway 하나를 경계로 가정한다. Session 분리와 sandbox는 피해 범위를 줄일 뿐 서로 신뢰하지 않는 조직을 위한 완전한 multi-tenant 경계는 아니어서, 그런 경우에는 Gateway·credential을 나누고 가능하면 OS 사용자나 host까지 분리한다.
          </p>
        </div>

        <Evidence
          id="paper-openclaw-sandboxing"
          citeKey={6}
          title="Sandbox vs tool policy vs elevated"
          href="https://docs.openclaw.ai/gateway/sandbox-vs-tool-policy-vs-elevated"
          scope="Tool 허용, 실행 위치, exec 전용 elevated 예외가 서로 다른 판정이라는 현재 규칙을 확인했다."
          boundary="Sandbox가 Gateway 전체나 적대적 tenant를 자동으로 격리하지는 않으며, shell 내부의 side effect를 tool 이름만으로 분석하지도 않는다."
        />
        <Evidence
          id="paper-openclaw-channel-routing"
          citeKey={7}
          title="Channel routing"
          href="https://docs.openclaw.ai/channels/channel-routing"
          scope="답장은 메시지가 들어온 채널로 돌아가고 model이 channel을 선택하지 않는 고정 routing 규칙을 확인했다."
          boundary="Runtime 완료와 실제 외부 전달 성공은 같은 상태가 아니므로 terminal receipt를 따로 확인해야 한다."
        />
        <Evidence
          id="paper-openclaw-retry"
          citeKey={8}
          title="Retry policy"
          href="https://docs.openclaw.ai/concepts/retry"
          scope="채널 send의 제한된 재시도, 그리고 전송 결과가 모호한 Telegram text send를 자동 replay하지 않는 현재 동작을 확인했다."
          boundary="이 정책이 모든 외부 tool side effect에 exactly-once를 보장하는 것은 아니다."
        />
      </section>

      <section id="boundary" data-teach-level="B" className="scroll-mt-20 space-y-7">
        <h2 className="text-2xl font-bold">네 경로</h2>

        <ShortExplainer spec={OPENCLAW_PATHS} />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <ol>
            <li><strong>요청 경로:</strong> Channel policy → binding → session → run 접수</li>
            <li><strong>실행 경로:</strong> Provider/model 해석 → runtime loop → tool event</li>
            <li><strong>효과 경로:</strong> Tool policy → sandbox 위치 → tool result와 외부 효과 증거</li>
            <li><strong>전달 경로:</strong> Terminal outcome → 원래 source route → delivery receipt</li>
          </ol>
          <p>
            구성요소 하나가 네 경로를 모두 소유한다고 여기면 원인과 복구 행동이 뒤섞인다. <code>agentId</code>, session 상태, <code>runId</code>, tool result와 외부 효과 증거, delivery receipt를 구분해 두면 같은 요청을 놓고 “어디까지 끝났는가”를 말할 수 있다.
          </p>
          <p>
            실제 설치·업그레이드·canary·rollback은 이 개념 글의 범위 밖이다. 그런 판단은 설치 버전, 채널 구성, 신뢰 경계, 허용한 tool과 복구 목표를 입력으로 받는 별도 실무 글의 몫이다.
          </p>
          <p>
            일반적인 loop와 checkpoint를 먼저 보고 싶다면 <Link to="/cs/ai/agent-frameworks#overview">에이전트 실행 수명</Link>으로, OS·container 격리를 더 깊게 보려면 <Link to="/cs/ai/agent-sandbox-security#overview">에이전트 sandbox 보안</Link>으로 이동하면 된다.
          </p>
        </div>
        <OpenClawPathReturn />
      </section>
    </article>
  );
}
