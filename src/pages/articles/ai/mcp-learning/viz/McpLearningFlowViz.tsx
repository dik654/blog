import { useLayoutEffect } from "react";
import { ArrowDown, ArrowRight, CornerDownRight } from "lucide-react";
import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import "./mcp-learning-flow.css";

type Mode = "core" | "primitives" | "transport" | "operations";

const FLOWS: Record<Mode, { id: string; eyebrow: string; title: string; description: string; labels: string[]; notes: string[] }> = {
  core: {
    id: "mcp-protocol-request-viz",
    eyebrow: "TICKET REQUEST · MCP 2026-07-28",
    title: "장애 티켓 한 건이 Host에서 Server까지 간다",
    description: "메시지를 주고받을 수 있어도 승인과 권한 검사는 따로 거친다.",
    labels: ["사용자 요청", "역할 분리", "요청 내용", "응답"],
    notes: [
      "사용자가 결제 오류를 장애 티켓으로 등록해 달라고 한다. Host가 의도를 파악한다.",
      "MCP Client가 메시지를 주고받고 Ticket Server가 권한을 검사한다.",
      "tools/call에 프로토콜 버전과 클라이언트의 지원 기능, 도구 이름과 인자를 싣는다.",
      "서버가 resultType과 실행 결과를 돌려준다. 실제로 생성된 티켓의 번호는 91이다.",
    ],
  },
  primitives: {
    id: "mcp-primitives-ticket-viz",
    eyebrow: "MCP · TICKET SERVER",
    title: "티켓 생성은 Tool이 맡는다",
    description: "정책을 읽을 때는 Resource, 지시문을 불러올 때는 Prompt, 티켓을 만들 때는 Tool을 쓴다.",
    labels: ["기능 목록", "Tool 선택", "인자 검사", "결과 상태"],
    notes: [
      "서버는 정책 문서와 검토 지시문, 티켓 생성 도구를 제공한다.",
      "모델이 tickets.create를 제안해도 실행 권한은 따로 확인한다.",
      "project, title, operationId의 형식을 검사한다. 권한과 사실 여부는 따로 확인한다.",
      "입력이 더 필요하면 input_required를 돌려준다. 업무 오류와 JSON-RPC 오류는 구분한다.",
    ],
  },
  transport: {
    id: "mcp-transport-ticket-viz",
    eyebrow: "JSON-RPC · stdio · HTTP",
    title: "같은 호출을 보내는 두 경로",
    description: "티켓 생성 요청은 같다. 메시지를 나누고 주고받는 방법이 달라진다.",
    labels: ["같은 메시지", "stdio", "HTTP POST", "연결과 결과"],
    notes: [
      "어느 경로를 택해도 JSON-RPC 본문의 method, name, arguments는 같은 뜻이다.",
      "Host가 자식 프로세스를 띄운다. stdin으로 요청을 보내고 stdout으로 응답을 받는다.",
      "요청마다 POST로 보낸다. 버전과 메서드, 도구 이름은 헤더와 본문이 같아야 한다.",
      "요청을 취소해도 이미 만든 티켓은 남을 수 있다. 장기 구독은 따로 관리한다.",
    ],
  },
  operations: {
    id: "mcp-operation-receipt-viz",
    eyebrow: "WRITE TOOL · OPERATION ID",
    title: "재시도 전에 영수증을 찾는다",
    description: "같은 작업을 두 번 요청해도 티켓은 한 건만 만들어야 한다. 같은 작업 ID로 결과를 조회한다.",
    labels: ["실행 제안", "권한 검사", "한 번 실행", "영수증 확인"],
    notes: [
      "모델이 도구 호출을 제안한다. Host는 사용자 의도와 위험에 따라 승인을 받을지 정한다.",
      "서버가 실행 직전에 토큰의 발급자와 대상, 권한 범위, 테넌트와 프로젝트 접근 권한을 확인한다.",
      "서버는 티켓 91과 영수증을 함께 기록한다. 첫 응답이 사라져도 티켓은 이미 생겼다.",
      "같은 operationId로 영수증을 찾아 91을 돌려준다. 요청은 두 번이지만 만든 티켓은 한 건이다.",
    ],
  },
};

// 정적 읽기에서는 그림이 숨겨지므로 그림에만 남은 이름과 값도 목록에 싣는다.
const STATIC_DETAILS: Partial<Record<Mode, Partial<Record<number, string>>>> = {
  primitives: {
    0: "정책 문서는 ticket://policy, 검토 지시문은 incident-review다.",
    2: "인자 형식은 inputSchema와 대조한다.",
    3: "성공은 complete, 업무 오류는 tool error로 표시한다.",
  },
  transport: {
    0: "tools/call로 tickets.create를 호출한다. 작업 ID는 create-ticket:tenant7:request42다.",
    1: "로그는 stderr로 보낸다.",
    2: "POST /mcp로 보내고 응답은 JSON 또는 요청별 SSE로 받는다.",
    3: "응답 종료와 요청 취소는 다르다. 티켓 생성 여부는 영수증으로 확인한다.",
  },
  operations: {
    0: "제안한 도구는 tickets.create다.",
    1: "tenant7의 프로젝트 PAY에 티켓을 만들 수 있는지 확인한다.",
    2: "이 작업의 ID는 create-ticket:tenant7:request42다.",
  },
};

type Phase = { active: number };

function CoreDiagram({ active }: Phase) {
  return (
    <>
      <div className="mcp-line">
        <div data-mcp-step={0} aria-current={active === 0 ? "step" : undefined}>
          <b>Host</b><span>사용자 요청과 승인</span>
        </div>
        <ArrowRight />
        <div data-mcp-step={1} aria-current={active === 1 ? "step" : undefined}>
          <b>MCP Client</b><span>서버와 메시지 교환</span>
        </div>
      </div>
      <ArrowDown />
      <div data-mcp-step={2} aria-current={active === 2 ? "step" : undefined}>
        <b>tools/call</b>
        <span>2026-07-28 · 지원 기능</span><span>tickets.create · 인자</span>
      </div>
      <ArrowDown />
      <div data-mcp-step={3} aria-current={active === 3 ? "step" : undefined} className="mcp-receipt">
        <b>Ticket Server</b><span>complete · ticketId 91</span>
      </div>
    </>
  );
}

function PrimitiveDiagram({ active }: Phase) {
  return (
    <>
      <div className="mcp-catalog" data-mcp-step={0} aria-current={active === 0 ? "step" : undefined}>
        <b>Resource</b><span>ticket://policy</span>
        <b>Prompt</b><span>incident-review</span>
        <b>Tool</b><span>tickets.create</span>
      </div>
      <ArrowDown />
      <div className="mcp-line">
        <div data-mcp-step={1} aria-current={active === 1 ? "step" : undefined}>
          <b>모델 제안</b><span>tickets.create</span>
        </div>
        <ArrowRight />
        <div data-mcp-step={2} aria-current={active === 2 ? "step" : undefined}>
          <b>inputSchema</b><span>인자 형식 확인</span>
        </div>
      </div>
      <ArrowDown />
      <div className="mcp-results" data-mcp-step={3} aria-current={active === 3 ? "step" : undefined}>
        <b>성공</b><span>complete</span>
        <b>추가 입력</b><span>input_required</span>
        <b>업무 오류</b><span>tool error</span>
      </div>
    </>
  );
}

function TransportDiagram({ active }: Phase) {
  return (
    <>
      <div data-mcp-step={0} aria-current={active === 0 ? "step" : undefined}>
        <b>JSON-RPC · tools/call</b><span>tickets.create · 작업 ID …42</span>
      </div>
      <div className="mcp-fork" aria-hidden="true"><span>또는</span></div>
      <div className="mcp-lanes" role="group" aria-label="stdio 또는 HTTP POST 중 한 경로">
        <div data-mcp-step={1} aria-current={active === 1 ? "step" : undefined}>
          <b>stdio</b><span>stdin → stdout</span><span>로그는 stderr</span>
        </div>
        <div data-mcp-step={2} aria-current={active === 2 ? "step" : undefined}>
          <b>HTTP POST</b><span>/mcp</span><span>JSON 또는 요청별 SSE</span>
        </div>
      </div>
      <div className="mcp-lifetime" data-mcp-step={3} aria-current={active === 3 ? "step" : undefined}>
        <span>응답 종료</span><span>요청 취소</span><span>장기 구독</span>
        <b>티켓 생성 여부는 영수증으로 확인</b>
      </div>
    </>
  );
}

function OperationDiagram({ active }: Phase) {
  return (
    <>
      <div className="mcp-line">
        <div data-mcp-step={0} aria-current={active === 0 ? "step" : undefined}>
          <b>모델 제안</b><span>tickets.create</span>
        </div>
        <ArrowRight />
        <div data-mcp-step={1} aria-current={active === 1 ? "step" : undefined}>
          <b>승인과 권한</b><span>tenant7 · PAY</span>
        </div>
      </div>
      <ArrowDown />
      <div data-mcp-step={2} aria-current={active === 2 ? "step" : undefined} className="mcp-receipt">
        <b>Ticket API</b><span>티켓 91 생성</span>
        <span>create-ticket:tenant7:request42</span>
      </div>
      <div className="mcp-retry"><CornerDownRight />응답이 없으면 같은 작업 ID로 조회</div>
      <div data-mcp-step={3} aria-current={active === 3 ? "step" : undefined} className="mcp-receipt">
        <b>기존 영수증</b><span>ticketId 91</span>
        <span>요청 2회 · 생성 1건</span>
      </div>
    </>
  );
}

const DIAGRAMS = { core: CoreDiagram, primitives: PrimitiveDiagram, transport: TransportDiagram, operations: OperationDiagram };

export default function McpLearningFlowViz({ mode }: { mode: Mode }) {
  const flow = FLOWS[mode];
  const controls = useAnimatedScenes(flow.labels.length, 6200, { playbackId: flow.id });
  const Diagram = DIAGRAMS[mode];
  useLayoutEffect(() => {
    // 공통 조작부가 맨 위로 돌린 뒤, 짧은 화면에서 가려진 현재 칸만 안쪽으로 올린다.
    if (controls.controlActive !== undefined) return;
    const root = document.getElementById(flow.id);
    const canvas = root?.closest<HTMLElement>("[data-viz-canvas]");
    const step = root?.querySelector('[aria-current="step"]')?.getBoundingClientRect();
    const bar = root?.querySelector("[data-viz-controls]")?.getBoundingClientRect();
    if (!canvas || !step || !bar || step.bottom <= bar.top) return;
    const end = controls.active === flow.labels.length - 1
      ? root?.querySelector(".mcp-ticket-notes")?.getBoundingClientRect().bottom ?? step.bottom
      : step.bottom;
    const top = canvas.getBoundingClientRect().top;
    const gap = Math.max(0, Math.min(8, (bar.top - top - step.height) / 2));
    canvas.scrollTop += Math.max(0, Math.min(step.top - top - gap, end - bar.top + gap));
  }, [controls.active, controls.controlActive, flow.id, flow.labels.length]);
  return (
    <VizFrame eyebrow={flow.eyebrow} title={flow.title} description={flow.description}
      className="my-8 viz-room-for-steps" canvasClassName="sm:p-4">
      <div id={flow.id} data-viz-scene={flow.id} data-story-index={controls.active} tabIndex={0}
        role="group" aria-label={flow.title} aria-describedby={`${flow.id}-heading`}
        onKeyDown={controls.onKeyDown} className="mcp-ticket focus-visible:outline-2 focus-visible:outline-ring">
        <div data-viz-live-only className="mcp-ticket-stage">
          <div className="mcp-ticket-heading" id={`${flow.id}-heading`}>
            <span>{String(controls.active + 1).padStart(2, "0")} / {String(flow.labels.length).padStart(2, "0")}</span>
            <h3 data-toc-ignore>{flow.labels[controls.active]}</h3>
          </div>
          <div data-mcp-diagram={mode}>
            <Diagram active={controls.active} />
          </div>
          {/* 설명 길이가 달라도 장면을 넘길 때 재생 버튼이 움직이지 않는다. */}
          <div className="mcp-ticket-notes">
            {flow.notes.map((note, index) => (
              <p key={note} aria-hidden={index !== controls.active}>{note}</p>
            ))}
          </div>
        </div>
        <AnimatedSceneControls labels={flow.labels} {...controls} />
        <ol className="static-reading-only mt-4 space-y-3 text-sm leading-6">
          {flow.labels.map((label, index) => (
            <li key={label}>
              <strong>{String(index + 1).padStart(2, "0")} · {label}</strong>
              <span className="mt-1 block text-muted-foreground">
                {flow.notes[index]} {STATIC_DETAILS[mode]?.[index]}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </VizFrame>
  );
}
