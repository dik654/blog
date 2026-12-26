import CleanupOrderViz from "./viz/CleanupOrderViz";
import InitGenerationViz from "./viz/InitGenerationViz";
import BootTimingViz from "./viz/BootTimingViz";
import BootstrapViz from "./viz/BootstrapViz";
import { CitationBlock } from "@/components/ui/citation";

const readiness = [
  ["설정", "최종 값과 provenance를 검증했다"],
  ["신뢰", "workspace와 plugin 권한을 결정했다"],
  ["외부 연결", "필수 provider·tool 연결이 준비됐다"],
  ["정리 경로", "취소·실패 시 자원을 회수할 수 있다"],
] as const;
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BOOT_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function Bootstrap() {
  return (
    <section id="bootstrap" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        현재 BootstrapPlan과 production readiness를 구분해서 읽는다
      </h2>

      <div className="not-prose my-8">
        <ShortExplainer spec={BOOT_HEAD_SHORT} />
      </div>

      <div className="not-prose mb-8 min-w-0">
        <BootstrapViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          bootstrap은 프로그램이 요청을 받기 전에 필요한 구성요소를 준비하는 과정이다. 여기서 <strong>plan</strong>은 어떤 작업을 어떤 순서로 시도할지 적은 목록이고, <strong>readiness</strong>는 실제 구성요소를 쓸 수 있는 상태라는 관찰 결과라서 둘은 같지 않다.
        </p>
        <p className="leading-7">
          pinned <code>bootstrap.rs</code>의 <code>BootstrapPlan</code>은 enum 단계의 순서를 보관하고 중복을 없앤다. 이 파일만 봐서는 plugin을 실제로 spawn했는지, trust가 검증됐는지, health check가 통과했는지, 실패한 resource를 정리했는지 증명할 수 없다. 위 그림은 이 gap을 메우려는 production hardening 목표다.
        </p>

        <div id="paper-claw-bootstrap-source" className="scroll-mt-24">
          <CitationBlock
            source="Claw Code BootstrapPlan @ b71afdd"
            href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/runtime/src/bootstrap.rs"
            citeKey={2}
            type="code"
          >
            <p>
              <strong>문제:</strong> startup 단계의 순서와 중복을 결정적으로 표현하는 일이다. <strong>기여:</strong> pinned source는 bootstrap step enum, ordered plan과 deduplication을 제공한다.
            </p>
            <p>
              <strong>전제:</strong> commit과 plan 입력을 고정한다. <strong>근거 범위:</strong> 계획의 구조와 순서까지다. <strong>일반화 금지:</strong> trust-aware 실행, 병렬 startup, readiness probe, cancellation과 역순 cleanup을 이미 구현했다는 증거는 아니다.
            </p>
          </CitationBlock>
        </div>


        <h3 className="text-xl font-semibold mt-8 mb-3">
          외부 process는 trust 결정 뒤에 시작한다
        </h3>
        <p className="leading-7">
          hardening된 실행기라면 먼저 config를 병합하고 canonical workspace path와 source provenance를 계산한 다음, project config, plugin manifest와 executable을 믿을 수 있는지 평가한다. 여기까지는 되도록 process 생성이나 network 요청 없이 끝내는 편이 좋다.
        </p>
        <InitGenerationViz />
        <p className="leading-7">
          provider 연결, plugin enable, MCP spawn과 hook 등록은 신뢰 결정이 끝난 뒤에야 시작한다. 서로 독립적인 작업은 병렬로 돌릴 수 있지만 취소 signal과 initialization generation을 함께 써야 이전 실행에서 늦게 도착한 결과가 새 runtime에 섞이지 않는다.
        </p>
      </div>

      <div className="not-prose my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {readiness.map(([title, body]) => (
          <article
            key={title}
            className="min-w-0 rounded-lg border border-border/70 bg-card p-4"
          >
            <h4 className="text-sm font-bold text-foreground">{title}</h4>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              {body}
            </p>
          </article>
        ))}
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3 className="text-xl font-semibold mt-8 mb-3">
          Ready는 필수 capability가 준비됐다는 뜻이다
        </h3>
        <p className="leading-7">
          health check 하나가 통과했거나 LLM 요청이 성공했다고 runtime 전체가 준비된 것은 아니다. 지금 명령에 필요한 provider, permission engine, tool과 persistence를 required capability로 선언하고, 이것들이 검증된 뒤에만 <code>Ready</code>를 공개해야 한다.
        </p>
        <p className="leading-7">
          optional MCP나 telemetry가 실패했다면 해당 기능만 unavailable로 표시하면 된다. 다만 사용자가 바로 그 기능을 요청할 때는 degraded 상태를 숨기지 말고 재연결하거나 분명하게 실패해야 하며, 필수 구성요소의 실패를 optional처럼 다뤄서는 안 된다.
        </p>

        <div className="not-prose my-8">
          <BootTimingViz />
        </div>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          부분 초기화에는 역순 cleanup이 필요하다
        </h3>
        <CleanupOrderViz />
        <p className="leading-7">
          MCP process를 시작한 뒤 provider 인증이 실패하면 이미 열린 child process, socket, 임시 callback server를 닫아야 한다. initializer마다 cleanup handle을 돌려주게 하고 실패나 cancellation 때 생성의 역순으로 정리하면 누락이 줄어든다. credential과 callback code는 진단 로그에 남기지 않는다.
        </p>
        <p className="leading-7">
          부분적으로 채운 <code>Option&lt;T&gt;</code> 묶음을 여러 component에 내보이기보다 검증을 통과한 최종 object를 한 번에 publish하는 편이 안전하다. 초기화 중인 state와 요청을 처리할 수 있는 state가 타입과 lifecycle에서 갈라지기 때문이다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          timing은 숫자보다 critical path를 보여줘야 한다
        </h3>
        <p className="leading-7">
          MCP 시작 시간처럼 환경에 따라 크게 달라지는 값을 고정된 정상 범위로 내걸면 오히려 잘못된 기준이 된다. phase별 elapsed time, cache 여부, source, timeout과 cleanup 결과를 기록하고 실제 배포의 percentile로 baseline을 잡아야, 느린 시작이 network, 인증, plugin discovery 가운데 어디에서 생겼는지 설명할 수 있다.
        </p>
      </div>
    </section>
  );
}
