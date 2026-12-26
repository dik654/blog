import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import TaskStatusViz from "./viz/TaskStatusViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TASK_PACKET_SHORT } from "./viz/flows.shorts";

const packetParts = [
  ["Goal", "무엇이 달라져야 하는지 결과 중심으로 적는다."],
  ["Scope", "읽고 바꿀 수 있는 저장소·경로·서비스 범위를 정한다."],
  [
    "Constraints",
    "건드리면 안 되는 파일, 시간, 권한과 호환성 조건을 남긴다.",
  ],
  ["Acceptance", "테스트, 명령, 관측값처럼 완료를 판정할 기준을 적는다."],
  ["Ownership", "담당 worker와 팀, 생성자, 의존 작업을 연결한다."],
];

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        TaskPacket은 작업 지시를 검증 가능한 계약으로 바꾼다
      </h2>
      <ShortExplainer spec={TASK_PACKET_SHORT} />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="text-lg leading-8">
          작업 <code>auth-401-17</code>을 생각해 보자. 목표는 로그인 401을 최소한의 수정으로 고치는 것이고, 손댈 수 있는 범위는 <code>src/auth.ts</code>와 결정론적 인증 테스트뿐이다. credential과 network 접근은 금지하며, 허용된 diff가 나오고 login fixture가 exit code 0으로 끝나야 완료다. worker <code>w-3</code>은 attempt 2와 lease version 7을 받아 이 계약 안에서만 움직인다.
        </p>
        <h3>설명을 읽기 전에 결과를 예상해 보자</h3>
        <ol>
          <li>유효한 TaskPacket의 scope에 파일을 적으면 worker의 파일 접근 권한도 자동으로 생길까?</li>
          <li>worker가 “완료”라고 보고하면 verifier receipt 없이도 Completed로 바꿔도 될까?</li>
          <li>이전 요청이 timeout된 동안 같은 idempotency key로 재시도하면 새 task를 하나 더 만들어야 할까?</li>
        </ol>
        <p>
          세 답은 모두 <strong>아니요</strong>다. Packet은 작업 계약일 뿐 권한을 주지 않고, 완료를 인정하려면 acceptance evidence가 있어야 한다. 같은 생성 요청이 다시 오면 기존 task와 맞춰 봐야 중복 실행을 막는다.
        </p>
      </div>

      <ContentBoundary article="claw-task-team" />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          worker에게 “로그인 버그를 고쳐줘”라고만 넘기면 어디까지 고쳐도 되는지, 무엇을 통과해야 끝난 것인지 알기 어렵다. Claw Code의 <code>TaskPacket</code>은 목표, 범위, 제약, 완료 조건, 소유권을 작업 명세 하나로 묶어 Task 도구와 팀, 스케줄러가 같은 기준을 보게 한다.
        </p>
        <p>
          <code>TaskPacket</code>이라는 이름과 세부 enum은 이 저장소의 내부 모델이다. 업계 표준 용어로 외우기보다는 자연어 작업을 상태 머신과 검증 루프가 읽는 구조로 바꾼다는 역할에 주목하면 된다.
        </p>
        <p>
          이 글에서 <strong>PINNED</strong>는 commit <code>b71afdd…</code>의 TaskPacket·registry·cron source에서 확인한 범위를 가리킨다. Distributed compare-and-set, durable lease, transactional outbox, exactly-once schedule은 source가 이미 보장하는 기능처럼 쓰지 않고 <strong> HARDENING</strong> 계약으로 따로 구분한다.
        </p>

        <div id="paper-claw-task-packet-source" className="scroll-mt-24">
          <CitationBlock
            source="Claw Code task_packet.rs @ b71afdd"
            href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/runtime/src/task_packet.rs"
            citeKey={1}
            type="code"
          >
            <p>
              <strong>문제:</strong> 자연어 작업을 scope·resource·acceptance·권한·검증 field가 있는 typed packet으로 전달한다. <strong>기여:</strong> pinned source에는 legacy field를 보존한 richer schema와 validation error가 있다.
            </p>
            <p>
              <strong>전제:</strong> commit과 serialized packet을 고정한다. <strong>근거 범위:</strong> schema·serde·validation 동작이다. <strong>일반화 금지:</strong> packet이 좋은 계획을 만든다거나 resource authorization과 acceptance 실행을 자동으로 강제한다는 뜻은 아니다.
            </p>
          </CitationBlock>
        </div>
      </div>

      <div className="not-prose my-8 min-w-0">
        <TaskStatusViz />
      </div>

      <div className="not-prose my-6 grid gap-3 lg:grid-cols-5">
        {packetParts.map(([title, description]) => (
          <div key={title} className="rounded-xl border bg-card p-4">
            <code className="text-sm font-semibold text-primary">{title}</code>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {description}
            </p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3 className="text-xl font-semibold mt-8 mb-3">
          Goal과 acceptance criteria는 다른 질문에 답한다
        </h3>
        <p>
          Goal이 원하는 결과를 말한다면 acceptance criteria는 그 결과를 어떻게 확인할지를 정한다. “인증 로직을 미들웨어로 분리한다”가 목표일 때 완료 조건은 특정 테스트 통과, 공개 API 호환성 유지, 금지된 파일 미변경 같은 것들이다. 되도록 명령이나 파일 diff처럼 결정론적으로 확인할 수 있게 적는 편이 좋다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          Registry와 Team은 작업의 소유권을 관리한다
        </h3>
        <p>
          registry는 작업 ID와 상태, 의존성, 결과를 추적하고 team은 여러 worker의 역할과 전달 경계를 관리한다. Cron은 같은 작업을 반복해 만들기 때문에 중복 실행과 끝나지 않은 이전 실행을 함께 확인해야 한다. 어느 경로로 만들든 같은 validation을 거치게 하면 제약 없는 작업이 우회해 등록되는 일을 막는다.
        </p>
        <p>
          다음 절의 <strong>registry</strong>에서 상태와 의존성 갱신을 보고, <strong>team·cron</strong>에서 담당자 배정과 반복 실행을 확인한다. 마지막 <strong>validation</strong>에서는 작업을 시작하기 전과 완료를 판정할 때 어떤 불변식을 검사해야 하는지 다룬다.
        </p>
      </div>
    </section>
  );
}
