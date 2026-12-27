import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LB_LIMITS_SHORT } from "./viz/limits.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(15초·1,500건·10초·30초, 해시 0~5)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 제품마다 다른 것과 이 글이 다루지 않은 것</h2>
        <ShortExplainer spec={LB_LIMITS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            앞의 숫자들은 구조를 보이려고 고른 값이다. 검사 간격 5초와 판정 3회, 비우기 30초는 어느 제품의 기본값이 아니고, 기본값은 제품마다 다르다. 그러니 맡은 장비에서 다섯 값을 직접 읽어 3절의 장부에 넣고 다시 계산한다.
          </p>
          <p className="leading-7">
            동작이 갈리는 지점도 있다. 모든 서버가 검사에 실패하면 요청을 전부 거절하는 제품이 있는가 하면 그래도 어딘가로는 보내는 제품이 있다. 비우는 시간이 끝난 뒤 남은 연결을 끊는 방식, 쿠키의 이름과 수명, 원래 주소를 넘기는 헤더의 기본 동작도 제각각이다.
          </p>
        </div>
        <ProgressiveDetail
          title="L4는 정말 내용을 하나도 못 볼까?"
          preview="TLS를 풀지 않아도 연결의 첫 인사에 적힌 서버 이름은 읽을 수 있어, 그 이름으로 나누는 L4가 있다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              TLS 연결의 첫 메시지에는 클라이언트가 접속하려는 서버 이름이 암호화되지 않은 채 들어 있다. 이 값을 읽어 이름별로 다른 서버 묶음에 넘기는 L4 분산기가 있는데, 암호는 풀지 않으므로 경로나 헤더는 여전히 볼 수 없다.
            </p>
            <p className="leading-7">
              HTTP/2와 gRPC처럼 연결 하나에 요청 여럿을 겹쳐 보내는 프로토콜에서는 4절의 차이가 더 커진다. L4는 연결 단위로만 나누니 연결 수가 적으면 부하가 한쪽으로 쏠리고, 요청 단위로 나누려면 L7이 필요하다.
            </p>
          </div>
        </ProgressiveDetail>
        <ProgressiveDetail
          title="Linux 커널과 Kubernetes에서는 어디에 해당할까?"
          preview="커널의 IPVS와 Kubernetes Service는 L4, Ingress와 Gateway는 L7 자리에 있다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              Linux 커널에는 IPVS라는 L4 부하 분산 기능이 있어서, 주소를 바꿔 넘기는 방식과 8절의 직접 응답 방식을 모두 지원한다. Kubernetes의 Service도 연결을 서버(Pod) 한 곳에 맡기는 L4 동작이고, 경로로 나누는 일은 그 앞의 Ingress나 Gateway가 맡는다.
            </p>
            <p className="leading-7">
              Service가 뒤쪽 주소를 고르고 바꾸는 과정은{" "}
              <Link to="/cs/cloud/kubernetes-network-packet-path#service-path">Kubernetes 패킷 경로</Link> 글에 있다. 구현 방식은 커널 판과 설정에 따라 달라지므로, 그 글의 확인 명령으로 실제 동작을 확인한다.
            </p>
          </div>
        </ProgressiveDetail>
        <div className={PROSE}>
          <p className="leading-7">
            다루지 않은 범위도 적어 둔다. DNS나 경로 광고로 가까운 곳에 보내는 것처럼 여러 지역에 걸친 분산, 요청 수를 제한하거나 과부하 때 일부를 버리는 장치, 서비스 메시는 범위 밖이다. 과부하 때의 대응은{" "}
            <Link to="/cs/ai/rate-limiting-and-reliability-patterns#load-shedding-and-admission">부하 차단과 수용 제어</Link>에 있다.
          </p>
          <p className="leading-7">
            여기서 멈춰도 처음의 두 장면은 풀 수 있다. 다음 절의 질문에서 숫자를 바꿔 보면 어느 값이 어떤 시간을 정하는지 확인할 수 있다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과는 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            검사 간격을 5초에서 2초로 줄이고 판정 횟수는 그대로 두었다. 서버 한 대가 죽었을 때 실패하는 요청은 1,500건에서 몇 건으로 줄고, 대신 무엇이 늘어날까? (답: 3절)
          </p>
          <p className="leading-7">
            L4 분산기 뒤에서 서버가 TLS를 직접 처리하고 있다. 서버 기록에 클라이언트 주소를 남기려고 X-Forwarded-For를 켜 달라고 요청하면 왜 안 되고, 대신 무엇을 써야 할까? (답: 5절)
          </p>
          <p className="leading-7">
            6절의 요청 여섯 개에서 서버를 빼는 대신 네 번째 서버 D를 더해 해시를 4로 나눈 나머지로 바꿨다. 몇 개가 옮겨 가고, 그 가운데 꼭 옮겨야 하는 것은 몇 개일까? (답: 6절)
          </p>
        </div>
      </section>
    </>
  );
}
