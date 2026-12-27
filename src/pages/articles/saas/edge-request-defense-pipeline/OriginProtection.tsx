import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import OriginViz from "./viz/OriginViz";

export default function OriginProtection() {
  return (
    <section id="origin-protection" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">원 서버는 누구의 연결을 받아야 할까?</h2>
      <OriginViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          모든 층을 잘 갖춰도 외부에서 원 서버 주소로 직접 연결할 수 있다면 방어가 통째로 무력해진다. 엣지에서 방어하려면 마지막으로 원 서버가 인터넷에서 직접 보이지 않게 해야 한다.
        </p>

        <p className="leading-7">
          주소가 새는 경로는 여럿이다. 과거 공개 기록이나 메일 발송 서버, 같은 호스트에서 돌던 다른 서비스에 흔적이 남는다. 인증서 투명성 로그에 기록된 도메인 목록에도 앞단을 붙이기
          전 흔적이 남기 쉽다.
        </p>

        <p className="leading-7">
          주소만 바꿔서는 부족하다. 원 서버가 앞단에서 온 연결만 받도록 방화벽에서 앞단 대역만 허용하는 편이 확실하다. 원 서버가 먼저 바깥으로 연결해 앞단과 터널을 맺으면 외부 연결을
          받는 인바운드 포트를 아예 열지 않아도 된다.
        </p>

        <p className="leading-7">
          두 번째 방식에서는 연결 방향이 바뀐다. 원 서버가 먼저 나가서 붙으니 방화벽에 들어오는 연결을 따로 허용할 필요가 없고 주소가 알려져도 직접 연결할 대상이 없다. 대신 터널을
          유지하는 구성요소가 새 장애 지점이 되므로 이중화해야 한다.
        </p>
      </div>

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          앞단 대역만 허용하면 어떤 문제가 남을까? 같은 앞단 서비스를 쓰는 다른 사용자도 그 대역을 쓴다. 대역만으로는 "우리 앞단을 거친 요청"과 "같은 서비스를 쓰는 제3자의 요청"을
          구분하지 못한다. 그래서 앞단과 원 서버 사이에 상호 인증을 추가해야 한다.
        </p>

        <p className="leading-7">
          안쪽에서 바깥으로 먼저 연결하는 구조는 사설 접근에서도 널리 쓴다. 뒤에서 이 원리를 원격 접근과 내부 서비스 공개에 어떻게 적용하는지 살펴본다.
        </p>
      </div>

      <div className="mt-6">
        <ProgressiveDetail
          title="주소가 이미 알려진 경우의 순서"
          preview="주소를 바꾸기 전에 새 주소가 같은 길로 다시 새지 않도록 유출 경로부터 막는다."
        >
          <p className="leading-7">
            새 주소를 받아도 같은 경로로 노출되면 문제가 반복된다. 메일 발송을 별도 서비스로 분리하고 같은 호스트에서 돌던 관리 도구를 옮긴다. 과거 기록에 남은 항목도 미리 정리해 둔다.
          </p>
          <p className="leading-7">
            그다음 인바운드를 닫는다. 앞단 대역만 허용하는 방법보다 터널로 전환하는 쪽이 더 확실하지만 운영할 구성요소가 하나 늘어난다. 어느 쪽이든 예외로 열어 둔 관리 포트가 남아 있지
            않은지 확인해야 한다.
          </p>
          <p className="leading-7">
            브라우저가 실제로 받은 코드의 무결성은 별도로 따져야 한다. 앞단이 중간에서
            내용을 다룰 수 있다는 점과 그 검증 방법은{" "}
            <Link to="/cs/blockchain/webcat-frontend-integrity">프런트엔드 무결성</Link>에서 다룬다.
          </p>
        </ProgressiveDetail>
      </div>
    </section>
  );
}
