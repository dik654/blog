import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LB_HEALTH_SHORT, LB_PATH_SHORT, LB_VIP_SHORT } from "./viz/opening.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const HEALTH_CONFIG = `# (예시 설정) 어느 분산기든 이름만 다를 뿐 같은 다섯 값이 있다. 숫자는 가정이다.
검사 방법      HTTP GET /healthz  (200이면 성공)
검사 간격      5초
응답 제한      2초
실패 판정      연속 3회   → 목록에서 제외
복귀 판정      연속 2회   → 목록에 복귀
연결 비우기    30초`;

/** 본문 대응: S(overview, 요청 한 건의 길) → B(vip, 주소 하나의 주인) → 0(health-drain, 검사와 비우기 숫자). 숫자는 조립 파일 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 서버 한 대를 점검할 때 기존 연결은 어떻게 유지할까?</h2>
        <ShortExplainer spec={LB_PATH_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            웹 서버 세 대 가운데 한 대의 메모리를 갈아야 하는데, 그냥 끄면 거기 붙어 있던 사용자가 오류를 본다. 며칠 뒤에는 반대로 감시 화면은 세 대 모두 초록인데 사용자 일부가 실패한다는 연락이 온다. 두 장면을 풀 열쇠는 무엇일까? 서버 앞에 선 장비 하나가 하는 일이다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그 장비의 일은 넷으로 줄일 수 있다. 주소 하나를 대신 갖고, 요청마다 서버 한 대를 고르고, 서버가 살아 있는지 따로 확인하며, 뺄 서버는 비운 뒤에 뺀다. 뒤의 절들은 이 넷 가운데 하나를 자세히 여는 셈이다.
          </p>
          <p className="leading-7">
            특정 제품의 설정법보다는 어느 제품에나 있는 구조를 따라간다. 무엇을 보고 고르는지에 따라 종류가 갈리고, 그 선택이 서버가 받는 정보와 장애 때의 증상까지 바꾸기 때문이다. 끝에서는 "초록인데 실패"를 좁혀 가는 순서를 명령과 함께 정리한다.
          </p>
          <p className="leading-7">
            분산기 앞의 방화벽과 주소 변환은{" "}
            <Link to="/cs/cloud/firewall-policy-nat-ha#overview">방화벽 글</Link>이, 클라우드에서 이 장비가 놓이는 자리는{" "}
            <Link to="/cs/cloud/cloud-networking-request-path#names">요청 경로 글</Link>이 다룬다. Kubernetes가 같은 일을 하는 방식은{" "}
            <Link to="/cs/cloud/kubernetes-network-packet-path#service-path">Service 경로</Link>에 있다.
          </p>
          <p className="leading-7">
            지금은 네 가지 일의 이름만 기억해 두고, 첫째 일인 주소를 누가 갖고 있는지부터 보자.
          </p>
        </div>
        <ContentBoundary article="l4-l7-load-balancing" />
      </section>

      <section id="vip" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 사용자가 아는 주소는 누구의 것일까</h2>
        <ShortExplainer spec={LB_VIP_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            사용자가 접속하는 주소는 어느 서버에도 붙어 있지 않다. 그 주소를 갖는 쪽은 서버 앞에 선 장비이고, 거기로 온 것을 받아 뒤의 서버에게 넘기는 일도 이 장비가 맡는 셈이다. 실제 장비에 묶이지 않은 주소라는 뜻으로 가상 IP, 줄여서 VIP라고 부르는 주소다.
          </p>
          <p className="leading-7">
            이 장비가 있는 까닭은 주소를 한 단계 떼어 놓아 얻는 여유에 있다. 서버를 늘리고 줄이고 통째로 바꿔도 바깥에 알린 주소는 그대로다. DNS에 서버 주소 세 개를 직접 적어 두면 사정이 달라서, 한 대를 뺄 때마다 옛 기록이 퍼져 남아 있는 시간만큼 사용자가 죽은 주소로 간다.
          </p>
          <p className="leading-7">
            대신 앞의 장비 자신이 한 점이 되므로, 분산기도 두 대를 묶어 한 대가 죽으면 다른 한 대가 VIP를 넘겨받게 한다. 넘겨받는 방식과 그때 끊기는 것은{" "}
            <Link to="/cs/cloud/firewall-policy-nat-ha#ha">방화벽 이중화 절</Link>과 같은 원리다.
          </p>
          <p className="leading-7">
            주소의 주인이 정해졌으니 이번에는 숫자를 넣어, 서버 한 대가 죽었을 때 분산기가 언제 알아채는지 세어 본다.
          </p>
        </div>
      </section>

      <section id="health-drain" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 고장 뒤 15초가 걸리는 예와 점검 전에 연결을 비우는 이유</h2>
        <ShortExplainer spec={LB_HEALTH_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            분산기는 서버마다 작은 요청을 주기적으로 보내는데, 이것이 상태 검사다. 포트에 연결만 해 보는 방식도 있고 정해진 주소의 HTTP 응답을 보는 방식도 있다. 어느 쪽이든 한 번 실패로는 빼지 않고 연달아 몇 번 실패해야 뺀다. 한 번 느렸다고 뺐다 넣었다 하면 오히려 흔들리기 때문이다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{HEALTH_CONFIG}</code>
          </pre>
          <p className="leading-7">
            이 다섯 값은 곧 시간이다. 간격에 실패 판정 횟수를 곱한 만큼은 죽은 서버로 요청이 계속 가고, 그동안의 실패를 사용자가 본다. 서버 세 대에 요청이 고르게 갈 때 그 구간이 얼마나 큰지 아래 장부에서 세어 보자.
          </p>
        </div>
        <CalculationWalkthrough
          title="고장 난 서버가 목록에서 빠지기까지 걸리는 시간"
          question="검사 5초 간격, 연속 3회 실패로 판정하면 그동안 몇 건이 실패할까?"
          scope="서버 세 대에 초당 300건이 고르게 간다고 둔다(가정). 재시도와 응답 제한 시간은 빼고 센다."
          steps={[
            { label: "알아채는 시간", expression: "5초 × 3회", result: "15초", reason: "세 번 연달아 실패해야 목록에서 뺀다." },
            { label: "죽은 서버 몫", expression: "초당 300건 ÷ 3대", result: "초당 100건", reason: "한 대가 전체의 3분의 1을 받고 있었다." },
            { label: "그동안의 실패", expression: "초당 100건 × 15초", result: "1,500건", reason: "빠지기 전까지 그 서버로 간 요청은 실패한다." },
            { label: "돌아오는 시간", expression: "5초 × 2회", result: "10초", reason: "연속 2회 성공을 본 뒤에 목록에 되돌린다." },
          ]}
          conclusion="서버가 죽으면 약 15초 동안 1,500건이 실패하고, 살아난 뒤에도 10초가 지나야 다시 요청을 받는다."
          caveats={["15초는 마지막 성공 직후에 죽고 실패가 곧바로 돌아올 때의 값이다. 응답이 없어 2초를 다 기다리면, 검사를 5초마다 시작하는 방식에서는 마지막 2초가 붙어 17초가 되고 검사가 끝난 뒤부터 5초를 세는 방식에서는 (5초 + 2초) × 3회 = 21초까지 늘어난다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            간격을 줄이면 빨리 알아채지만 검사 자체가 부하가 되고 순간 지연에도 서버가 빠진다. 그래서 이 숫자는 "실패를 얼마까지 받아들일 것인가"에서 거꾸로 정한다. 검사가 무엇을 확인해야 하는지와 실패가 이어질 때 요청을 끊는 장치는{" "}
            <Link to="/cs/ai/rate-limiting-and-reliability-patterns#circuit-breaker-health-check">회로 차단기와 상태 검사</Link>에서 다룬다.
          </p>
          <p className="leading-7">
            처음 장면을 푸는 열쇠는 검사가 아니라 연결 비우기다. 멀쩡한 서버를 빼면서 검사 실패를 기다리면 위의 15초를 일부러 겪는 셈이다. 비우기를 걸면 분산기가 그 서버에 새 연결만 보내지 않고, 열려 있던 연결은 끝날 때까지 둔다.
          </p>
          <p className="leading-7">
            비우는 시간에는 상한을 둔다. 내려받기나 긴 연결은 30초 안에 끝나지 않을 수 있고, 그런 연결은 상한에서 끊긴다. 서버 쪽도 종료 신호를 받으면 하던 요청을 마치고 내려가야 하는데, 그 짝은{" "}
            <Link to="/cs/cloud/kubernetes-rollout-termination-pdb-drain-hpa#termination-flow">Pod 종료 흐름</Link>에 자세히 있다.
          </p>
          <p className="leading-7">
            이제 손에 든 숫자는 15초, 1,500건, 10초, 30초 네 개다. 다음 절부터는 분산기가 요청의 무엇을 보고 서버를 고르는지로 들어간다.
          </p>
        </div>
      </section>
    </>
  );
}
