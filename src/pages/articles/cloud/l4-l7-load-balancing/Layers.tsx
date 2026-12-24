import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LB_ALGO_SHORT, LB_L4_L7_SHORT, LB_TLS_SHORT } from "./viz/layers.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const FORWARDED = `# (예시) L7 프록시가 뒤쪽 서버로 보내는 요청의 머리 부분
GET /orders HTTP/1.1
Host: shop.example
X-Forwarded-For: 198.51.100.7
X-Forwarded-Proto: https

# (예시) L4 분산기가 연결 맨 앞에 끼우는 PROXY protocol 1판의 한 줄
PROXY TCP4 198.51.100.7 203.0.113.20 51000 443`;

/** 본문 대응: 1(l4-vs-l7) → 2(tls-client-address) → 3(algorithms, 해시 0~5의 이동 수). 숫자는 조립 파일 머리 주석의 공유 숫자. */
export default function Layers() {
  return (
    <>
      <section id="l4-vs-l7" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. L4는 연결을 넘기고 L7은 요청을 읽습니다</h2>
        <ShortExplainer spec={LB_L4_L7_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            숫자 4와 7은 네트워크 계층 번호에서 왔습니다. 4층은 TCP와 UDP, 곧 주소와 포트의 층이고, 7층은 HTTP 같은 응용의 층입니다. 이름이 말하는 것은 그 장비가 패킷의 어디까지 들여다보느냐입니다.
          </p>
        </div>
        <TermBreakdown
          title="두 종류를 가르는 세 가지"
          description="같은 요청 하나가 지날 때 무엇이 다른지로 구분합니다."
          items={[
            {
              term: "L4 부하 분산",
              description: "주소와 포트만 보고 연결 하나를 서버 한 대에 통째로 맡깁니다. 연결 안의 내용은 읽지 않습니다.",
              example: "클라이언트와 서버 사이 연결 1개, 중간에서 주소만 바꿈",
              boundary: "경로별 분기와 요청 단위 재시도를 할 수 없습니다.",
            },
            {
              term: "L7 부하 분산 (리버스 프록시)",
              description: "연결을 직접 받아 HTTP 요청의 경로와 헤더를 읽고, 요청마다 서버를 고릅니다.",
              example: "클라이언트와 프록시, 프록시와 서버 사이 연결 2개",
              boundary: "TLS를 풀어야 내용을 볼 수 있고 연결을 끝까지 들고 있어 자원을 더 씁니다.",
            },
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            연결이 하나냐 둘이냐는 생각보다 큰 차이를 만듭니다. L4는 연결을 한 번 맡기면 그 연결이 끝날 때까지 같은 서버입니다. 그래서 연결 하나로 요청을 오래 보내는 클라이언트가 있으면, 서버를 늘려도 그 클라이언트의 부하는 처음 맡은 서버에 그대로 남습니다.
          </p>
          <p className="leading-7">
            L7은 요청마다 다시 고르므로 이 문제가 없습니다. 실패한 요청을 다른 서버로 다시 보낼 수도 있고, 경로에 따라 다른 서버 묶음으로 보낼 수도 있습니다. 대신 프록시가 모든 요청을 읽고 다시 쓰므로 같은 장비로 처리할 수 있는 양은 L4보다 적습니다.
          </p>
          <p className="leading-7">
            그래서 둘은 자주 겹쳐 놓입니다. 맨 앞의 L4가 많은 양을 받아 L7 프록시 여러 대로 나누고, L7이 요청을 읽어 서버를 고릅니다. HTTP가 아닌 프로토콜, 예를 들어 데이터베이스 연결이나 UDP는 L4만 지납니다.
          </p>
          <p className="leading-7">
            L4가 주소를 바꾸는 방식은{" "}
            <Link to="/cs/cloud/firewall-policy-nat-ha#nat">주소 변환 절</Link>의 목적지 변환과 같습니다. 구분은 이것으로 충분하고, 다음 절은 L7이 내용을 읽으려고 TLS를 풀 때 생기는 일을 봅니다.
          </p>
        </div>
      </section>

      <section id="tls-client-address" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. TLS를 앞에서 풀면 서버는 클라이언트 주소를 잃습니다</h2>
        <ShortExplainer spec={LB_TLS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            L7 프록시가 경로와 헤더를 읽으려면 암호를 풀어야 합니다. 그래서 클라이언트의 TLS는 프록시에서 끝나고, 이것을 TLS 종료라고 부릅니다. 인증서가 한곳에 모이므로 갱신할 자리가 줄고, 암호화 계산도 서버에서 덜어집니다.
          </p>
          <p className="leading-7">
            대가는 서버가 받는 연결이 프록시가 새로 연 것이라는 점입니다. 서버의 접속 기록에는 프록시 주소만 찍히고, 주소별 요청 제한을 걸면 모든 사용자가 한 사람으로 세어집니다. 그래서 프록시가 원래 주소를 따로 적어 넘깁니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FORWARDED}</code>
          </pre>
          <p className="leading-7">
            HTTP를 읽는 프록시는 헤더에 적습니다. 널리 쓰이는 이름은 X-Forwarded-For이고, 표준으로 정리된 이름은 Forwarded입니다. 프록시를 여럿 거치면 각 프록시가 자기에게 연결해 온 상대의 주소를 뒤에 덧붙여서 쉼표로 이어진 목록이 됩니다.
          </p>
        </div>
        <CitationBlock
          source="RFC 7239 · Forwarded HTTP Extension, 초록"
          citeKey={1}
          type="spec"
          href="https://www.rfc-editor.org/rfc/rfc7239"
        >
          <q>This document defines an HTTP extension header field that allows proxy components to disclose information lost in the proxying process, for example, the originating IP address of a request or IP address of the proxy on the user-agent-facing interface.</q>
        </CitationBlock>
        <div className={PROSE}>
          <p className="leading-7">
            함정은 이 헤더를 클라이언트도 써 보낼 수 있다는 것입니다. 목록의 맨 앞 값을 그대로 믿으면 누구나 주소를 속일 수 있습니다. 서버는 자기가 아는 프록시가 덧붙인 값, 곧 목록의 뒤쪽부터 믿는 프록시 수만큼만 건너뛴 자리의 값을 원래 주소로 씁니다.
          </p>
          <p className="leading-7">
            TLS를 풀지 않고 그대로 넘기는 L4에서는 헤더를 고칠 수 없습니다. 이때는 PROXY protocol을 씁니다. 연결을 열자마자 원래 주소와 포트를 적은 한 줄을 먼저 보내고 그 뒤에 원래 데이터를 잇습니다. 받는 서버도 그 줄을 기대하도록 설정해야 하며, 한쪽만 켜면 연결이 깨집니다.
          </p>
          <p className="leading-7">
            프록시와 서버 사이를 다시 암호화할지는 그 구간을 누가 볼 수 있는지로 정합니다. 같은 랙 안의 전용 망이면 평문으로 두기도 하고, 여러 조직이 쓰는 망을 지나면 다시 TLS로 감쌉니다. TLS 자체의 동작은{" "}
            <Link to="/cs/p2p/tls-fundamentals#overview">TLS 1.3 기초</Link>, 인증서 만료 관리는{" "}
            <Link to="/cs/cloud/expiry-certs-secrets-backup#overview">만료 관리 글</Link>에 있습니다.
          </p>
          <p className="leading-7">
            무엇을 보는지와 무엇을 잃는지를 봤습니다. 다음 절은 본 것을 가지고 서버 한 대를 정하는 규칙으로 넘어갑니다.
          </p>
        </div>
      </section>

      <section id="algorithms" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 서버를 고르는 규칙과 서버 수가 바뀔 때</h2>
        <ShortExplainer spec={LB_ALGO_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            가장 단순한 규칙은 차례로 돌리는 것입니다. 요청이 모두 비슷한 크기면 충분합니다. 요청마다 걸리는 시간이 크게 다르면 차례로 돌려도 한 서버에 긴 요청이 쌓이므로, 지금 열린 연결이 가장 적은 서버를 고르는 쪽이 고릅니다. 서버 성능이 다르면 가중치를 줘서 몫을 다르게 합니다.
          </p>
          <p className="leading-7">
            같은 키를 늘 같은 서버로 보내야 할 때는 해시를 씁니다. 키는 출발지 주소일 수도 있고 요청 경로나 사용자 번호일 수도 있습니다. 서버마다 캐시를 따로 가진 서비스에서는 같은 키가 같은 서버로 가야 캐시가 맞습니다.
          </p>
          <p className="leading-7">
            문제는 서버 수가 바뀔 때입니다. 해시를 서버 수로 나눈 나머지로 고르면, 서버가 한 대만 빠져도 나누는 수가 바뀌어 대부분의 키가 다른 서버로 옮겨 갑니다. 아래 장부는 그림의 요청 여섯 개를 하나씩 따라갑니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 서버 C를 뺐을 때 옮겨 가는 요청"
          question="해시 0~5인 요청 여섯 개 가운데 몇 개가 다른 서버로 옮겨 갈까요?"
          scope="서버 세 대(A·B·C)에서 C를 뺍니다. 나머지 0은 A, 1은 B, 2는 C로 보냅니다."
          steps={[
            { label: "빼기 전", expression: "해시 mod 3", result: "A: 0·3, B: 1·4, C: 2·5", reason: "여섯 개가 서버마다 두 개씩 나뉩니다." },
            { label: "뺀 뒤", expression: "해시 mod 2", result: "A: 0·2·4, B: 1·3·5", reason: "서버가 두 대라 나누는 수가 2로 바뀝니다." },
            { label: "제자리", expression: "0은 A→A, 1은 B→B", result: "2개", reason: "두 계산의 결과가 같은 것은 0과 1뿐입니다." },
            { label: "옮겨 감", expression: "2·5는 C에서, 3은 A→B, 4는 B→A", result: "4개", reason: "C에 있던 2개에 더해 C와 무관한 3과 4도 옮겨 갑니다." },
            { label: "일관 해시", expression: "C의 2·5만 A·B로", result: "2개", reason: "빠진 서버의 몫만 남은 서버에 나눠 주는 방식입니다." },
          ]}
          conclusion="나머지 방식은 6개 중 4개가 옮겨 가고, 일관 해시는 꼭 옮겨야 하는 2개만 옮깁니다."
          caveats={["서버가 많을수록 차이가 커집니다. 나머지 방식은 거의 모든 키가 옮겨 가고, 일관 해시는 빠진 서버 한 대의 몫만 옮깁니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            옮겨 간 키는 새 서버에서 캐시가 비어 있고, 고정해 둔 세션도 사라집니다. 서버 한 대를 빼는 평범한 작업이 전체 캐시를 비우는 사건이 되는 까닭입니다. 일관 해시(consistent hashing)는 서버와 키를 같은 고리 위에 놓아, 서버가 빠지면 그 서버의 구간만 이웃에게 넘어가게 합니다.
          </p>
          <p className="leading-7">
            따라서 고르는 규칙은 서비스의 성질에서 정합니다. 서버에 상태가 없으면 차례로 돌리거나 덜 바쁜 쪽으로, 서버마다 캐시나 세션이 있으면 해시로 갑니다. 다음 절은 그 가운데 세션 쪽, 같은 사용자를 같은 서버로 보내는 문제를 따로 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
