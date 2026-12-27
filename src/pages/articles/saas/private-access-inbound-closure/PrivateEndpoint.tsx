import { CitationBlock } from "@/components/ui/citation";
import EndpointViz from "./viz/EndpointViz";

export default function PrivateEndpoint() {
  return (
    <section id="private-endpoint" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">소비자 네트워크 안에 둔 사설 주소</h2>
      <EndpointViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          두 번째 방법은 서비스에 닿을 주소를 옮기는 것이다. 소비자 네트워크 안에 서비스를 대신하는 인터페이스를 만들고 소비자 자신의 주소 대역에서 뽑은 사설 주소를 붙인다. 소비자 눈에는
          자기 네트워크 안에 있는 주소 하나로 보인다.
        </p>

        <p className="leading-7">
          우선 인터넷을 거치지 않는다. 트래픽이 제공자의 내부망에 머물기 때문에 인터넷 게이트웨이나 주소 변환 장치, 공인 주소가 필요 없다. 바깥으로 나갈 경로를 아예 만들지 않은 사설
          구간에서도 그 서비스에는 닿는다.
        </p>

        <p className="leading-7">
          주소 대역이 겹쳐도 문제가 없다. 두 네트워크를 직접 이어 붙이려면 양쪽 대역이 겹치지 않아야 한다. 여기서는 인터페이스 하나만 연결하므로 상대 네트워크가 어떤 주소 체계를 쓰는지
          알 필요가 없다.
        </p>

        <p className="leading-7">
          두 네트워크를 붙이는 방식과 가장 큰 차이는 접근 방향이다. 소비자는 제공자의 서비스에 닿을 수 있지만 제공자가 소비자 네트워크 안을 볼 수 있게 되지는 않는다. 노출은 한쪽
          방향으로만 일어난다.
        </p>
      </div>

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          제공자가 먼저 누구에게 이 서비스를 쓸 자격을 줄지 정한다. 소비자가 연결을 요청하면 제공자는 그 요청을 받아들이거나 거절한다. 이렇게 연결 요청과 승인을 서로 다른 쪽에 맡겨 접근을 통제하는 구조다.
        </p>

        <p className="leading-7">
          이미 만든 인터페이스에 정책을 붙여 누가 어떤 작업을 할 수 있는지도 제한할 수 있다. 앞의 승인이 "이 네트워크가 이 서비스에 붙어도 되는가"를 정한다면 정책은 "붙은 뒤에
          무엇이 허용되는가"를 정한다.
        </p>

        <p className="leading-7">
          같은 도메인 이름을 조회해도 사설 구간 안에서는 인터페이스의 사설 주소가, 바깥에서는 원래의 공개 주소가 나오게 설정할 수 있다. 그러면 애플리케이션 설정을 바꾸지 않고 경로만
          바꿀 수 있다. 장애를 조사할 때는 어디서 조회했느냐에 따라 주소가 달라진다는 점을 꼭 기억해야 한다.
        </p>
      </div>

      <CitationBlock
        source="AWS — PrivateLink 개념 문서 (2026-09-11 확인)"
        citeKey={2}
        href="https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html"
      >
        AWS 공식 문서에 따르면 소비자는 서브넷마다 엔드포인트 네트워크 인터페이스를 만들어 공개 인터넷을 거치지 않고 사설 주소로 서비스에 닿는다. 소비자가 연결을 요청하면 제공자가
        수락하거나 거절한다. 인터페이스 정책으로 사용 주체를 제한하고 같은 도메인 이름도 위치에 따라 다르게 풀 수 있다. 다른 클라우드에도 비슷한 기능이 있지만 승인 절차와 정책 모델의
        세부가 달라 여기서는 구조의 성질만 다룬다.
      </CitationBlock>
    </section>
  );
}
