import ProgressiveDetail from "@/components/articles/progressive-detail";
import { CitationBlock } from "@/components/ui/citation";
import ConnectorViz from "./viz/ConnectorViz";

export default function OutboundConnector() {
  return (
    <section id="outbound-connector" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">안쪽에서 먼저 연결하는 커넥터</h2>
      <ConnectorViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          안쪽에 커넥터라는 작은 프로그램을 둔다. 시작하자마자 바깥 중계망으로 연결하는 프로그램이다. 방화벽에는 평범한 나가는 연결로 보여 대부분 기본 설정에서 허용한다. 들어오는 연결을
          받기 위한 규칙은 하나도 추가하지 않는다.
        </p>

        <p className="leading-7">
          일단 연결을 맺으면 그 통로로 양방향 통신을 한다. 사용자가 중계망에 보낸 요청은 이미 맺어 둔 통로를 따라 안쪽으로 들어가고 응답도 같은 통로로 돌아온다. 안쪽 서버는 여전히
          외부 연결을 받을 포트를 하나도 열지 않은 상태다.
        </p>

        <p className="leading-7">
          앞서 오리진을 숨길 때 쓴 구조와 같다. 그때 지키려던 대상은 웹 사이트의 원 서버였다. 이번에는 사내 도구나 데이터베이스처럼 애초에 공개할 생각이 없던 자원이다.
        </p>

        <p className="leading-7">
          한 통로에 프로그램을 하나만 두지는 않는다. 여러 개를 띄워 각각 가까운 중계 지점에 붙이면 프로그램 하나가 멈추거나 한 지점에 문제가 생겨도 나머지가 트래픽을 받는다. 이 중복이
          없으면 통로 자체가 단일 장애 지점이 된다.
        </p>
      </div>

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          이제 신뢰할 대상이 하나 늘었다. 커넥터는 안쪽 네트워크에서 실행되며 바깥으로 나가는 통로를 유지한다. 프로그램이나 자격 증명을 빼앗기면 그 통로까지 남의 손에 넘어간다. 방화벽
          규칙을 없앤 대신 관리할 비밀이 생긴 셈이다.
        </p>

        <p className="leading-7">
          실무에서 점검할 항목도 달라진다. 커넥터는 어떤 계정으로 실행하며 자격 증명은 어디에 저장하고 언제 교체할까? 통로로 닿을 수 있는 안쪽 대상을 어디까지 제한했을까? 마지막 질문을
          빠뜨리면 앞 절에서 본 "네트워크를 주는" 방식과 같아진다.
        </p>

        <p className="leading-7">
          통로가 서비스 하나에만 닿으면 서비스 단위로 접근을 허용한 셈이다. 반대로 내부 대역 전체에 닿으면 사설망과 다를 바 없다. 같은 기술이라도 설정에 따라 이만큼 차이가 난다는 데
          위험이 있다.
        </p>
      </div>

      <div className="mt-6">
        <ProgressiveDetail
          title="나가는 연결만 쓰면 방화벽 관리는 필요 없을까?"
          preview="들어오는 규칙은 사라져도 나가는 규칙을 새로 관리해야 한다. 어디로든 나갈 수 있는 네트워크라면 이 구조가 오히려 통제를 약하게 만들 수 있다."
        >
          <p className="leading-7">
            나가는 연결을 모두 허용하는 환경에서는 아무 설정 없이 프로그램을 쓸 수 있다. 편하지만 다른 프로그램도 같은 자유를 누린다. 나가는 방향을 통제하지 않던 문제가 커넥터를 쓰면서
            비로소 드러난 셈이다.
          </p>
          <p className="leading-7">
            나가는 연결을 목적지별로 통제하는 환경이라면 커넥터가 붙을 목적지를 명시적으로 허용해야 한다. 이때는 허용 목록으로 통제한다. 들어오는 규칙을 챙길 때와 대상이 달라졌을 뿐 관리
            부담은 남는다.
          </p>
          <p className="leading-7">
            방화벽 관리는 여전히 필요하다. "인터넷에서 직접 두드릴 수 있는 표면"을 없애는 효과가 크기 때문에 이 방식을 쓴다.
          </p>
        </ProgressiveDetail>
      </div>

      <CitationBlock
        source="Cloudflare — Tunnel 커넥터 공식 문서 (2026-09-11 확인)"
        citeKey={1}
        href="https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/"
      >
        Cloudflare 공식 문서에 따르면 커넥터 데몬이 원본에서 방화벽을 거쳐 바깥 네트워크로 먼저 연결한다. 그래서 들어오는 트래픽을 모두 막아 둘 수 있다. 한 통로에 여러 커넥터를
        띄워 각자 가까운 데이터센터에 붙일 수도 있다. 포트와 프로토콜, 재연결 동작은 제품 구현마다 달라 여기서는 연결 방향과 중복 구성의 성질만 살핀다.
      </CitationBlock>
    </section>
  );
}
