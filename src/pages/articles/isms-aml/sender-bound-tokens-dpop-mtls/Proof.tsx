import ShortExplainer from "@/components/viz/ShortExplainer";
import { REQUEST_CHECK, PROOF_WINDOW } from "./viz/sectionHeads.shorts";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import TermBreakdown from "@/components/articles/term-breakdown";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const PROOF_SHAPE = `# (설명용) DPoP 증명 한 장은 JWT 하나다. 값은 가정이고 서명은 생략했다.
머리   typ  = "dpop+jwt"                 # 증명이라는 표시
       alg  = "ES256"                    # 비대칭 서명(none·MAC 불가)
       jwk  = {클라이언트 공개키}         # 개인키는 절대 넣지 않음
본문   jti  = "7c1f..."                  # 이 증명의 고유 번호
       htm  = "GET"                      # 보내는 HTTP 메서드
       htu  = "https://api.example/orders"   # 목적지(쿼리·조각 제외)
       iat  = 1766563200                 # 만든 시각
       ath  = "rfI0oPh8aLNT...GGs"       # 접근 토큰의 SHA-256, base64url(43글자)`;

/** 본문 대응: dpop-proof → dpop-replay. 숫자는 ../sender-bound-tokens-dpop-mtls.tsx 머리 주석의 공유 숫자. */
export default function Proof() {
  return (
    <>
      <section id="dpop-proof" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. DPoP는 요청마다 앱의 서명을 확인한다</h2>
        <ShortExplainer spec={REQUEST_CHECK} />
        <div className={PROSE}>
          <p className="leading-7">
            DPoP(Demonstrating Proof of Possession, RFC 9449)는 두 군데에서 일한다. 토큰을 받을 때 클라이언트가 증명을 붙여 보내면 인가 서버는 접근 토큰 안에 그 공개키의 지문(JWK 지문의 SHA-256, 확인 정보의 jkt)을 넣어 발급하고 토큰 응답의 종류도 DPoP로 표시한다.
          </p>
          <p className="leading-7">
            토큰을 쓸 때는 요청마다 새 증명을 만들어 DPoP 머리에 붙이고, 접근 토큰은 Authorization 머리에 DPoP 방식으로 싣는다. 증명은 클라이언트의 개인키로 서명한 작은 JWT이며, 요청 하나에 하나씩 새로 만들어야 한다는 것이 표준이 못 박은 요구다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{PROOF_SHAPE}</code>
          </pre>
        </div>
        <TermBreakdown
          title="증명 한 장에 들어가는 값"
          items={[
            { term: "jti", description: "증명의 고유 번호. 서버가 기억해 두었다가 같은 번호의 재사용을 막는 데 쓴다." },
            { term: "htm · htu", description: "이 증명이 허락하는 HTTP 메서드와 목적지. 다른 주소나 다른 메서드로 복사해 쓰지 못하게 묶는다." },
            { term: "iat", description: "만든 시각. 서버가 허용하는 시간 창 안에서만 받아 오래된 증명을 거부한다." },
            { term: "ath", description: "접근 토큰의 SHA-256. 이 증명이 이 토큰과 함께 쓰이도록 묶는다." },
            { term: "jwk(머리)", description: "서명을 확인할 공개키. 서버는 이 키의 지문이 토큰 안의 jkt와 같은지 대조한다." },
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            요청을 받은 자원 서버가 확인할 것은 여섯 가지다. 증명이 올바른 JWT인지, 서명이 머리의 공개키로 검증되는지, htm과 htu가 실제 요청과 같은지, iat가 허용 시간 안인지, ath가 받은 토큰의 해시와 같은지, 증명의 공개키 지문이 토큰 안의 jkt와 같은지를 본다. 하나라도 틀리면 접근을 허용하지 않는다.
          </p>
          <p className="leading-7">
            묶음의 핵심은 마지막 대조다. 공격자가 자기 키로 서명한 증명을 만들어도 그 키의 지문은 토큰 안의 jkt와 다르다. 증명 없이 소지자 방식으로 DPoP에 묶인 토큰을 내미는 경우도 막혀 있어서, 표준은 서버가 DPoP 토큰을 소지자로 쓰는 요청을 거부해야 한다고 정한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 훔친 토큰으로 요청하는 다섯 번의 시도"
          question="공격자가 토큰을 훔쳤을 때 자원 서버의 검사는 각각 무엇에서 걸릴까?"
          scope="토큰은 정당한 클라이언트의 공개키 지문(jkt)에 묶여 있고, 공격자에게는 개인키가 없다. 증명 허용 시간은 60초로 둔다(가정)."
          steps={[
            { label: "토큰만 내밀기", expression: "Authorization: Bearer <토큰>", result: "거부", reason: "DPoP에 묶인 토큰을 소지자 방식으로 쓰는 것은 허용되지 않는다." },
            { label: "자기 키로 증명 만들기", expression: "증명 공개키 지문 ≠ 토큰의 jkt", result: "거부", reason: "공격자의 키는 토큰이 묶인 키가 아니다." },
            { label: "정당한 증명을 복사해 같은 주소로 다시 보내기", expression: "htm·htu·ath·서명 모두 맞음", result: "시간 창 안이면 통과 가능", reason: "서버가 증명 번호를 기억하지 않으면 막지 못한다. 다음 절에서 다룬다." },
            { label: "복사한 증명을 다른 주소로 보내기", expression: "htu가 다름", result: "거부", reason: "증명이 만들어진 주소와 요청 주소가 다르다." },
            { label: "복사한 증명을 다른 토큰과 함께 보내기", expression: "ath가 다름", result: "거부", reason: "증명 안의 토큰 해시가 새 토큰의 해시와 다르다." },
          ]}
          conclusion="토큰만 훔쳐서는 다섯 번 가운데 넷이 곧바로 걸린다. 남은 하나는 증명 재전송이라 서버가 따로 막아야 한다."
          caveats={["이 다섯 번의 시도는 글에서 정리한 표본일 뿐 가능한 공격의 전부가 아니다. 개인키가 함께 유출된 경우는 이 장부 밖이다."]}
        />
      </section>

      <section id="dpop-replay" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 같은 증명을 두 번 받았는지 어떻게 알까?</h2>
        <ShortExplainer spec={PROOF_WINDOW} />
        <div className={PROSE}>
          <p className="leading-7">
            표준은 증명 재전송을 정면으로 다룬다. 서버는 증명을 만든 직후의 짧은 시간(몇 초에서 몇 분) 동안만 받아야 하고, 그 안에서도 같은 증명 번호(jti)가 같은 주소로 다시 오면 거부할 수 있다. ath만으로는 재전송을 막지 못한다는 점도 표준에 분명히 적혀 있다.
          </p>
          <p className="leading-7">
            서버가 여러 대이고 상태를 공유하지 않으면 번호를 기억하는 방법은 실행하기 어려울 수 있다고 표준도 인정한다. 그래서 둘째 길이 열려 있다. 서버가 DPoP-Nonce 머리로 예측하기 어려운 값을 주고, 클라이언트가 그 값을 다음 증명의 nonce에 넣게 하는 방식이다.
          </p>
          <p className="leading-7">
            이 값은 미리 만들어 둔 증명을 막는 데도 쓰인다. 클라이언트를 장악한 공격자는 앞으로 쓸 증명을 먼 미래의 시각까지 미리 만들어 둘 수 있지만, 서버가 준 nonce를 알아야 하는 증명은 미리 만들 수 없기 때문이다. 한편 표준에 따르면 ath는 미리 만든 증명이 통하는 기간을 토큰 수명 안으로 제한한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 증명 번호를 기억하는 데 드는 메모리"
          question="증명 허용 시간 60초, 초당 요청 200건일 때 몇 개를 얼마나 기억해야 할까?"
          scope="증명 번호의 해시 32바이트만 저장한다고 둔다. 번호 대신 해시를 저장하면 메모리 소진을 막을 수 있다는 것이 표준의 설명이다. 숫자는 가정이다."
          steps={[
            { label: "기억할 개수", expression: "200건/초 × 60초", result: "12,000개", reason: "허용 시간 안에 도착한 증명은 모두 다시 올 수 있기 때문이다." },
            { label: "저장 크기", expression: "12,000 × 32바이트", result: "384,000바이트 ≈ 375KiB", reason: "번호의 해시만 저장하기 때문이다." },
            { label: "서버가 열 대일 때", expression: "각자 기억하면", result: "한 증명이 다른 서버로 가면 통과", reason: "공유 저장소를 쓰거나 같은 연결로 붙여 두는 방법이 필요하다." },
            { label: "시간 창을 10초로", expression: "200 × 10", result: "2,000개, 62.5KiB", reason: "창이 짧을수록 기억할 양과 재전송 기회가 함께 줄지만, 시계 오차를 견딜 여유도 줄어든다." },
          ]}
          conclusion="증명 번호를 기억하는 비용은 메모리보다 서버 사이의 상태 공유에 있다."
          caveats={["표준은 시계 오차를 감안해 가까운 미래의 iat도 허용할 수 있다고 하므로, 창의 양쪽 길이를 함께 정해야 한다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이렇게 DPoP는 훔친 토큰을 쓸모없게 만들지만 공짜는 아니다. 요청마다 클라이언트가 서명을 만들고 서버가 검증해야 하며, 재전송을 막으려면 서버가 번호를 기억하거나 nonce를 발급하는 상태까지 떠안는다. 이 비용을 줄이는 다른 길이 인증서에 토큰을 묶는 방법이다.
          </p>
        </div>
      </section>
    </>
  );
}
