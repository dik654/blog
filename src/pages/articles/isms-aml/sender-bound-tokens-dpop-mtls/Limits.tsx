import { OPERATIONS_CHECK } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MTLS_BOUND_SHORT } from "./viz/mtls.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "RFC 9449, OAuth 2.0 Demonstrating Proof of Possession (DPoP)",
    href: "https://www.rfc-editor.org/rfc/rfc9449",
    note: "증명 JWT의 머리·본문 값(jti, htm, htu, iat, ath, nonce), 서버 검사 목록(4.3), jkt 묶음(6.1), 재전송과 미리 만든 증명(11.1, 11.2), 목적(2절). 전체 11만 자 중 앞 10만 자를 요약 도구로 읽음",
  },
  {
    label: "RFC 8705, OAuth 2.0 Mutual-TLS Client Authentication and Certificate-Bound Access Tokens",
    href: "https://www.rfc-editor.org/rfc/rfc8705",
    note: "토큰을 클라이언트 인증서에 묶는 cnf의 x5t#S256(3.1), 자원 서버의 대조와 401 invalid_token(3절), 핸드셰이크가 키 소유 증명(2절), TLS 종료 지점은 범위 밖(6.5), 인증서 교체는 토큰 무효(6.3). 요약 도구로 읽음",
  },
  {
    label: "RFC 6750, The OAuth 2.0 Authorization Framework: Bearer Token Usage",
    href: "https://www.rfc-editor.org/rfc/rfc6750",
    note: "소지자 토큰의 정의(1.2), TLS 사용, 한 시간 이하의 짧은 수명, 대상 한정 권고(5절). 요약 도구로 읽음",
  },
];

/** 본문 대응: mtls → choosing → sources → prediction-questions. 숫자는 ../sender-bound-tokens-dpop-mtls.tsx 머리 주석의 공유 숫자. */
export default function Limits() {
  return (
    <>
      <section id="mtls" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 상호 TLS는 연결을 맺을 때 앱의 인증서를 확인한다</h2>
        <ShortExplainer spec={MTLS_BOUND_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            RFC 8705는 토큰을 클라이언트 인증서에 묶는다. 클라이언트가 인가 서버에 상호 TLS(mutual TLS, 서로 인증서를 내는 TLS)로 접속해 토큰을 받으면, 인가 서버는 토큰 안(또는 점검 응답)에 인증서의 SHA-256 지문을 cnf의 x5t#S256 값으로 넣는다. 이 지문은 인증서를 DER로 인코딩한 바이트의 해시다.
          </p>
          <p className="leading-7">
            자원 서버는 같은 방식의 TLS 연결에서 클라이언트 인증서를 TLS 계층으로부터 받아 토큰의 지문과 비교하고, 다르면 401과 invalid_token을 돌려준다. 키를 가졌다는 증명은 TLS 핸드셰이크가 이미 끝냈으므로(클라이언트가 인증서와 그 개인키로 서명한 메시지를 보낸다) 요청마다 따로 서명할 일이 없다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 서명 검증이 몇 번 일어나는가"
          question="연결 하나로 요청 100건을 보낼 때 두 방식의 서명 검증 횟수는 얼마일까?"
          scope="연결 하나에 요청 100건을 보낸다고 둔다(가정). 요청 하나에 증명 하나, 연결마다 핸드셰이크 한 번으로 센다. 서명 검증 한 번의 시간은 재지 않았다."
          steps={[
            { label: "DPoP", expression: "요청 100건 × 증명 1개", result: "서명 검증 100번", reason: "요청 하나에 증명 하나가 필요하다." },
            { label: "인증서에 묶은 토큰", expression: "핸드셰이크 1번", result: "클라이언트 인증서 검증 1번(해석)", reason: "연결이 유지되는 동안 같은 키 증명을 재사용한다." },
            { label: "연결이 요청 1건짜리일 때", expression: "요청 1건 = 연결 1개", result: "둘 다 1번", reason: "연결을 재사용하지 못하면 이 차이가 사라진다." },
          ]}
          conclusion="연결을 오래 쓰는 서비스일수록 인증서에 묶는 쪽의 서명 검증 횟수가 적다."
          caveats={["횟수만 비교한 것이다. 상호 TLS는 핸드셰이크가 무겁고 인증서를 발급·갱신하는 운영 비용이 따로 드는데, 시간은 재지 않았다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            대가는 구조에 있다. 자원 서버는 상호 TLS가 필요하다는 것을 토큰을 보기 전에 알고 있어야 하고, 그 연결에서 클라이언트 인증서를 받을 수 있어야 한다. TLS를 끝내는 부하 분산기나 프록시가 인증서 정보를 앱 서버에 안전하게 전달하는 방법은 표준이 정하지 않고 범위 밖에 둔다.
          </p>
          <p className="leading-7">
            <Link to="/cs/cloud/l4-l7-load-balancing#tls-client-address">TLS를 앞에서 풀면 서버가 클라이언트 주소를 잃는 것</Link>과 같은 모양의 문제다. 앞단이 TLS를 끝내면 클라이언트 인증서도 그 자리에서 사라지니, 그것을 어떻게 다시 전하고 믿을지를 따로 설계해야 한다. 인증서를 새로 바꾸면 이전 인증서에 묶인 토큰도 무효가 되어 새 토큰을 받아야 한다.
          </p>
        </div>
      </section>

      <section id="choosing" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 키를 보호하고 운영할 방법까지 살핀다</h2>
        <ShortExplainer spec={OPERATIONS_CHECK} />
        <div className={PROSE}>
          <p className="leading-7">
            두 방식의 공통 전제는 개인키를 지키는 것이다. 개인키까지 털리면 어느 쪽도 막지 못하며, DPoP 표준은 브라우저의 추출할 수 없는 키가 이 위험을 줄인다고 설명한다. 클라이언트 앱 안에서 도는 악성 코드(XSS)는 클라이언트가 접속 중일 때 올바른 증명을 만들 수 있으므로 이 표준의 범위 밖이고, 콘텐츠 보안 정책 같은 다른 방어가 필요하다.
          </p>
          <p className="leading-7">
            요청이 다른 곳에서 복사되는 경로도 서로 다르다. DPoP의 증명은 응용 계층 머리라 TLS를 끝내는 중간 장비를 그대로 지나가는 값이다. 다만 목적지 주소(htu) 검사에는 요청의 원래 주소가 필요하고(해석), 인증서는 TLS 계층에 있어 중간 장비가 TLS를 끝내면 사라진다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">구분</th>
                <th className="py-2 pr-3">DPoP</th>
                <th className="py-2">인증서에 묶은 토큰</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">묶는 대상</td>
                <td className="py-2 pr-3">공개키 지문(jkt)</td>
                <td className="py-2">인증서 지문(x5t#S256)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">증명하는 때</td>
                <td className="py-2 pr-3">요청마다</td>
                <td className="py-2">연결을 맺을 때</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">서버가 기억할 것</td>
                <td className="py-2 pr-3">증명 번호나 nonce(재전송을 막으려면)</td>
                <td className="py-2">없음(인증서 지문 대조)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">TLS를 끝내는 장비</td>
                <td className="py-2 pr-3">증명이 머리라 통과</td>
                <td className="py-2">인증서 전달 방식이 표준 밖</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">운영 부담</td>
                <td className="py-2 pr-3">키 보관과 요청마다의 서명</td>
                <td className="py-2">인증서 발급·갱신과 상호 TLS 설정</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그래서 선택은 서비스의 모양에서 나온다. 브라우저나 모바일 앱처럼 인증서를 배포하기 어렵고 연결 앞에 장비가 많으면 DPoP, 서버끼리 부르고 인증서 체계가 이미 있으면 인증서에 묶는 쪽이 맞다. 토큰 자체를 묶는다는 목표는 같으니 한 서비스 안에서 둘을 구분해 쓸 수도 있다.
          </p>
          <p className="leading-7">
            DPoP의 검증 비용과 서버 상태가 부담이라 이를 줄이려는 다른 설계 제안도 있지만, 원문을 열지 못해 다루지 않았다. 묶는 방식을 고를 때는 표준이 정한 검사 항목을 줄이는 대신 어떤 공격을 열어 두는지부터 따져야 한다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            표준의 동작을 말한 문장은 아래 자료를 2026-12-24에 직접 열어 읽은 것이다. 토큰 수명 60분, 증명 허용 시간 60초, 초당 요청 200건, 연결당 요청 100건은 설명을 위해 구성한 가정이지 측정이 아니다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            확인하지 못한 것이 몇 가지 있다. RFC 9449는 뒷부분 약 1만 자(부록 등)를 읽지 못했으며, 위에 쓴 절 번호는 읽은 부분의 것이다. 요청마다의 서명 검증 비용을 줄이는 대안 연구는 원문을 열지 못했다. 서명 검증의 실제 시간과 처리량 차이는 재지 않아서 숫자로 쓰지 않았다.
          </p>
          <p className="leading-7">
            인가 서버와 자원 서버는 제품마다 지원 범위와 기본값이 다르다. 쓰기 전에 사용하는 제품의 문서에서 DPoP와 인증서 묶음 지원, 증명 번호 기억과 nonce 지원 여부를 직접 확인해야 한다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 조건을 바꾸면 결과는 어떻게 달라질까?</h2>
        <div className={PROSE}>
          <p className="leading-7">
            수명 60분 토큰이 발급 20분 뒤에 유출되면 소지자 토큰은 몇 초 동안 통할까? (답: 40 × 60 = 2,400초, 2절)
          </p>
          <p className="leading-7">
            공격자가 정당한 증명을 복사해 다른 주소로 보내면 어느 검사에서 걸릴까? (답: 증명의 htu가 요청 주소와 달라 걸린다, 3절)
          </p>
          <p className="leading-7">
            증명 허용 시간 30초, 초당 300건이면 기억할 증명 번호는 몇 개이고 해시 32바이트로 몇 KiB일까? (답: 9,000개, 288,000바이트 ≈ 281.25KiB, 4절)
          </p>
          <p className="leading-7">
            연결 하나에 요청 50건을 보내면 DPoP의 서명 검증은 몇 번이고 인증서에 묶은 토큰은 몇 번일까? (답: 50번 대 연결 맺을 때 1번, 5절)
          </p>
        </div>
      </section>
    </>
  );
}
