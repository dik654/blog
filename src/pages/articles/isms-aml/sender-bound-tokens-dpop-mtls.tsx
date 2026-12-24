import Opening from "./sender-bound-tokens-dpop-mtls/Opening";
import Proof from "./sender-bound-tokens-dpop-mtls/Proof";
import Limits from "./sender-bound-tokens-dpop-mtls/Limits";

/**
 * 훔친 토큰이 다시 통하지 않게: 소지자 토큰의 약점과 보낸 사람에 묶는 토큰(DPoP·mTLS)
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고, 문단은 이유와 함정만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 장면 데이터: ./sender-bound-tokens-dpop-mtls/viz/bound.shorts.ts (spec id sender-bound-tokens, 감사: node scripts/audit-short-explainer.mjs)
 * 근거(모두 2026-12-24에 열어 확인, 요약 도구로 읽음): RFC 9449(DPoP), RFC 8705(mTLS 클라이언트 인증과 인증서에 묶은 토큰), RFC 6750(소지자 토큰 사용).
 * 공유 숫자(모두 설명용 가정, 주소와 이름은 문서용):
 *   - 접근 토큰 수명 60분, 분 10에 유출되면 소지자 토큰은 남은 50분(3,000초) 동안 누구나 쓴다.
 *   - 증명 허용 시간 60초(가정), 초당 요청 200건 → 기억할 증명 번호(jti) 200 × 60 = 12,000개. 번호의 해시 32바이트만 저장하면 12,000 × 32 = 384,000바이트 = 375KiB.
 *   - 연결 하나에 요청 100건(가정): DPoP는 증명 서명 검증 100번, 인증서에 묶은 토큰은 연결을 맺을 때 클라이언트 인증서 검증 1번(해석).
 *   - ath 예: 토큰 문자열 example-access-token-0001의 SHA-256을 base64url로 바꾸면 43글자(32바이트).
 */
export default function SenderBoundTokensArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Proof />
      <Limits />
    </div>
  );
}
