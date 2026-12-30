import { Link } from "react-router-dom";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SNMP_SHORT, SYSLOG_SHORT, VERSION_SHORT } from "./viz/protocols.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 2(snmp, polling·trap·inform) → 3(snmp-versions, v2c와 v3) → 3(syslog, <187>과 수집). */
export default function Protocols() {
  return (
    <>
      <section id="snmp" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. SNMP는 주기적으로 묻는 폴링과 장비가 알리는 트랩을 함께 쓴다</h2>
        <ShortExplainer spec={SNMP_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            지금까지 "감시 서버가 묻는다"고 한 것의 이름이 SNMP(Simple Network Management Protocol)다. 스위치, 라우터, 방화벽, 전원 장치까지 망에 붙는 장비 대부분이 이 규약으로 값을 내주는데, 주고받는 길은 방향이 반대인 둘이다.
          </p>
          <p className="leading-7">
            polling은 감시 서버가 주기마다 장비에 묻고 장비가 답하는 길이고, 3절의 두 표본도 이렇게 얻은 값이다. 감시 서버가 주도하니 빠짐이 드러난다. 답이 안 오면 그 자체가 "장비에 닿지 않는다"는 정보가 된다.
          </p>
          <p className="leading-7">
            대신 주기 사이의 일은 모른다. 5분 주기라면 링크가 10초 끊겼다 붙은 것은 안 보일 수 있다.
          </p>
          <p className="leading-7">
            trap은 링크가 끊기거나 전원 장치 하나가 죽는 순간 장비가 먼저 감시 서버에 알리는 길이다. 주기를 기다리지 않아 빠른 대신 받았다는 확인이 없다. 알림이 가장 필요한 순간, 곧 망이 흔들릴 때 나가니 길에서 사라지기도 쉽다.
          </p>
          <p className="leading-7">
            그래서 trap만 믿지 않고 polling을 함께 돌린다. trap은 빨리 알기 위한 것이고, polling은 놓친 것을 잡는 그물이다.
          </p>
        </div>
        <TermBreakdown
          title="이 절에서 붙인 이름"
          description="그림에서 본 역할에 표준이 붙인 이름이다. 포트 번호는 RFC 3417, 동작은 RFC 3416이 정한다."
          items={[
            { term: "manager · agent", description: "묻는 쪽(감시 서버)과 답하는 쪽(장비 안의 프로그램)이다.", example: "agent는 UDP 161에서 요청을 기다린다." },
            { term: "OID · MIB", description: "OID는 값 하나를 가리키는 점으로 이은 숫자 주소이고, MIB는 그 주소마다 무엇이 들어 있는지 적은 목록 정의다.", example: "IF-MIB의 ifHCInOctets.3은 3번 인터페이스가 받은 바이트 수(64비트)다.", boundary: "장비 제조사가 따로 정한 값(온도, 팬 등)은 그 제조사의 MIB 파일이 있어야 이름으로 읽힌다." },
            { term: "GetRequest · GetBulkRequest", description: "값 하나를 묻는 요청과, 표의 여러 줄을 한 번에 달라는 요청이다.", boundary: "GetBulkRequest는 버전 2c부터 있다." },
            { term: "trap · inform", description: "장비가 먼저 보내는 알림이다. trap은 확인이 없고, inform은 받은 쪽이 응답을 돌려준다.", example: "둘 다 받는 쪽은 UDP 162다.", boundary: "inform은 장비가 답을 기다리며 기억해야 해서 지원 여부와 재시도 설정이 장비마다 다르다." },
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            두 길 모두 UDP를 쓴다. 연결을 열지 않고 바로 보내는 전송 방식이라 가볍지만 도착은 보장하지 않는다. polling은 답이 없으면 감시 서버가 다시 물으면 되어 약점을 스스로 메우는데, trap은 메울 사람이 없다. 두 길의 믿음직함이 여기서 갈린다.
          </p>
          <p className="leading-7">
            방화벽에서는 방향이 중요하다. polling은 감시 서버에서 장비의 161번으로, trap은 장비에서 감시 서버의 162번으로 가므로 허용 규칙도 두 방향으로 따로 필요하다. "그래프는 나오는데 trap만 안 온다"면 대부분 뒤쪽 규칙이 빠진 것이다.
          </p>
          <p className="leading-7">
            누가 누구에게 보내는지는 정해졌다. 그런데 장비는 묻는 쪽이 진짜 감시 서버인지 어떻게 알까?
          </p>
        </div>
      </section>

      <section id="snmp-versions" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 문자열 하나를 믿는 v2c, 사용자를 확인하는 v3</h2>
        <ShortExplainer spec={VERSION_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            버전 2c는 community라는 문자열 하나로 요청을 받아들인다(이름 끝의 c가 community다). 요청에 실린 문자열이 장비 설정과 같으면 답하는데, 암호화되지 않은 채 모든 요청에 실려 가니 같은 망에서 패킷을 보는 사람은 그대로 읽는다.
          </p>
          <p className="leading-7">
            읽기 권한뿐이니 괜찮다고 넘기기 쉽다. 하지만 읽기만으로도 인터페이스 목록, 주소, 이웃 장비, 경로표가 나오고, 침입자에게 이것은 망의 지도다. 쓰기 권한까지 같은 방식으로 열려 있으면 설정을 바꿀 수도 있다.
          </p>
          <p className="leading-7">
            그러니 v2c를 써야 한다면 관리 전용 망에서만 받게 하고, 장비의 접근 목록으로 감시 서버 주소만 허용하며, 쓰기는 꺼 둔다. 출고 때의 기본 문자열은 반드시 바꾼다.
          </p>
          <p className="leading-7">
            버전 3은 사용자 단위로 확인한다. 보안 수준은 셋인데, noAuthNoPriv는 인증도 암호화도 없고 authNoPriv는 보낸 사람과 내용이 바뀌지 않았음을 확인하지만 내용은 보이며 authPriv는 내용까지 암호화한다.
          </p>
          <p className="leading-7">
            실무에서 고르는 것은 authPriv다. 새로 구성한다면 v3 authPriv를 기본으로 하고, v2c는 v3를 지원하지 않는 오래된 장비에만 울타리와 함께 남긴다.
          </p>
        </div>
        <CitationBlock
          source="RFC 3414 · User-based Security Model (USM) for SNMPv3 (2026-12-24 확인)"
          citeKey={2}
          type="spec"
          href="https://www.rfc-editor.org/rfc/rfc3414"
        >
          사용자별 인증 키와 암호화 키로 메시지의 출처·무결성·기밀성을 지키는 모델을 정의한다. 보안 수준은 noAuthNoPriv, authNoPriv, authPriv 세 가지이며, 인증 없이 암호화만 하는 조합은 없다.
        </CitationBlock>
        <div className={PROSE}>
          <p className="leading-7">
            v3에서 흔한 실수는 인증·암호화 알고리즘이 양쪽에서 다른 것이다. 장비는 SHA와 AES인데 감시 서버가 다른 조합으로 물으면 장비가 답하지 않아 죽은 것처럼 보인다. 지원 목록은 장비와 버전마다 다르니 새 장비를 붙일 때 양쪽 설정을 한 줄씩 맞춰 본다.
          </p>
          <p className="leading-7">
            숫자를 가져오는 길은 여기까지면 완성이다. 다만 숫자는 "얼마나"만 말할 뿐 "무슨 일이었는지"는 말하지 않는데, 그 글은 다른 길로 온다.
          </p>
        </div>
      </section>

      <section id="syslog" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. syslog로 여러 장비의 기록을 한곳에 모은다</h2>
        <ShortExplainer spec={SYSLOG_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            장비는 일이 생길 때마다 한 줄씩 글을 남긴다. 어느 포트가 내려갔다, 누가 로그인했다, 설정이 바뀌었다 같은 것이고, 이 줄을 망으로 보내는 규약이 syslog다.
          </p>
          <p className="leading-7">
            장비 안에만 두지 않는 까닭은 두 가지다. 장비가 죽거나 다시 켜지면 안에 있던 로그가 함께 사라지고, 한 사건은 보통 여러 장비에 흔적을 남겨서 한 화면에 시각순으로 놓아야 앞뒤가 보인다.
          </p>
          <p className="leading-7">
            메시지 맨 앞 꺾쇠 안 숫자에 종류와 심각도가 함께 들어 있다. 종류 번호에 8을 곱하고 심각도를 더한 값이라서, 그림의 &lt;187&gt;은 23 × 8 + 3, 곧 종류 23(장비들이 흔히 쓰는 local7)에 심각도 3이다. 거꾸로 읽을 때는 8로 나눈 몫이 종류, 나머지가 심각도다.
          </p>
          <p className="leading-7">
            심각도는 0부터 7까지이고 숫자가 작을수록 심각하다. 0 Emergency, 1 Alert, 2 Critical, 3 Error, 4 Warning, 5 Notice, 6 Informational, 7 Debug 순이다.
          </p>
          <p className="leading-7">
            처음에 가장 헷갈리는 것이 이 방향이다. "심각도 3 이상을 보낸다"는 설정이 0~3인지 3~7인지는 장비 문서로 확인해야 하는데, 대부분은 "이 숫자 이하(더 심각한 쪽)"를 뜻한다.
          </p>
        </div>
        <CitationBlock
          source="RFC 5424 · The Syslog Protocol, 6.2.1절 PRI (2026-12-24 확인)"
          citeKey={3}
          type="spec"
          href="https://www.rfc-editor.org/rfc/rfc5424"
        >
          우선순위 값은 Facility 번호에 8을 곱하고 Severity 값을 더해 계산한다고 정한다. Severity는 0 Emergency부터 7 Debug까지 여덟 단계다.
        </CitationBlock>
        <div className={PROSE}>
          <p className="leading-7">
            전송은 오랫동안 UDP 514가 기본이었다. trap과 같은 약점이 있어, 망이 바쁘거나 수집 서버가 잠깐 멈추면 그 사이의 줄은 사라진다.
          </p>
          <p className="leading-7">
            잃으면 안 되는 로그는 TCP로 보내고, 망을 지나는 동안 내용이 보이면 안 되면 TLS(표준 포트 6514)로 보낸다. 어느 쪽이든 장비 안에도 일정량을 남겨 두면 수집이 끊긴 동안을 나중에 메울 수 있다.
          </p>
          <p className="leading-7">
            모은 로그의 순서는 시계에 달려 있다. 장비 둘의 시계가 3분 어긋나면 원인과 결과가 뒤집혀 보인다. 시계 맞추기는 로그 수집보다 먼저 끝내야 하는 일이다.
          </p>
          <p className="leading-7">
            모든 장비가 같은 시간 서버를 따르게 하고, 로그에 연도·시간대·밀리초가 찍히게 설정하며, 시간대는 한 가지로 통일한다.
          </p>
          <p className="leading-7">
            무엇을 보낼지는 양으로 정한다. Debug까지 모두 보내면 정작 필요한 줄이 묻히고 장비 CPU도 쓰니, 보통 Informational이나 Notice까지 수집하고 사람을 부르는 규칙은 0~3에만 건다.
          </p>
          <p className="leading-7">
            로그를 누가 볼 수 있고 얼마나 보관하는지는 보안 규정과 맞물린다.{" "}
            <Link to="/cs/isms-aml/isms-security-infra#detect-enforce-observe">보안 인프라 글</Link>이 그 관점을 다룬다.
          </p>
          <p className="leading-7">
            숫자와 글이 모두 한곳에 모였으니, 남은 것은 이 가운데 무엇에 사람을 부를지다.
          </p>
        </div>
      </section>
    </>
  );
}
