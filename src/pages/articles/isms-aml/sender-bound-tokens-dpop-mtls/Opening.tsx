import { BEARER_RANGE } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BOUND_TOKEN_SHORT } from "./viz/bound.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview → bearer-weakness. 숫자는 ../sender-bound-tokens-dpop-mtls.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 앱이 받은 접근 토큰은 무엇을 보여 줄까?</h2>
        <ShortExplainer spec={BOUND_TOKEN_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            API 서버의 접근 로그에 요청 머리가 통째로 남았고, 거기에 접근 토큰이 들어 있었다고 해 보자(설명용으로 구성한 가정 사례다). 토큰의 서명은 위조된 것이 아니고 유효 기간도 남았으니, 로그를 본 사람이 그 토큰을 그대로 내밀면 자원 서버는 요청을 통과시킨다.
          </p>
          <p className="leading-7">
            이 구멍이 왜 생기는지부터 따라간다. 이어서 토큰을 받은 쪽의 키에 묶어 훔쳐도 쓰지 못하게 하는 두 방법, 곧 요청마다 서명을 붙이는 DPoP와 클라이언트 인증서에 묶는 방법이 각각 무엇을 신호로 받아 무엇을 막는지 본다.
          </p>
          <p className="leading-7">
            OAuth 2.0의 접근 토큰이 요청에 실려 가는 문자열이라는 것은 안다고 가정한다. 사람 인증은 <Link to="/cs/isms-aml/isms-auth-management">인증·계정관리</Link>가, 에이전트가 도구를 호출할 때의 토큰 검사는 <Link to="/cs/ai/mcp-server-operations">MCP 서버 운영</Link>이 다루고, 여기서는 둘 사이에서 토큰 자체를 묶는 방법만 본다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그림의 핵심은 두 가지다. 소지자 토큰은 가진 쪽을 주인으로 보니 새면 끝이고, 묶는 토큰은 요청마다 개인키로 만든 증명을 요구하니 토큰만으로는 부족하다.
          </p>
          <p className="leading-7">
            범위 밖인 것도 먼저 적어 둔다. 로그에 토큰을 남기지 않는 일, 서버에서 토큰을 폐기하는 일, 사람의 로그인 흐름은 다루지 않고, 이미 새어 나간 토큰이 쓸모없어지는 구조만 본다.
          </p>
        </div>
        <ContentBoundary article="sender-bound-tokens-dpop-mtls" />
      </section>

      <section id="bearer-weakness" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 발급자의 서명으로 요청한 앱까지 확인할 수 있을까?</h2>
        <ShortExplainer spec={BEARER_RANGE} />
        <div className={PROSE}>
          <p className="leading-7">
            RFC 6750의 정의에 따르면 소지자 토큰(bearer token)은 가진 쪽 누구나 다른 소지자와 같은 방식으로 쓸 수 있고, 쓸 때 암호 키를 가졌음을 증명하지 않아도 되는 토큰이다. 서명이 보증하는 것은 발급자가 이 토큰을 만들었다는 사실뿐이라, 요청을 보낸 쪽이 발급받은 쪽인지는 알 길이 없다.
          </p>
          <p className="leading-7">
            그래서 표준은 완화책을 권한다. 토큰을 쓸 때 반드시 TLS를 쓰고, 유효 기간을 한 시간 이하로 짧게 하고, 토큰이 쓰일 대상을 한정하라는 것이다. 모두 새는 길을 줄이거나 새어도 피해 시간을 줄이는 방법일 뿐, 새어 나간 토큰이 그동안 통하는 것은 막지 못한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 유출된 소지자 토큰이 통하는 시간"
          question="수명 60분인 토큰이 발급 10분 뒤에 유출되면 몇 초 동안 통할까?"
          scope="표준 권고의 상한인 1시간을 수명으로 둔다(가정). 유출 뒤 토큰은 폐기되지 않았다고 본다."
          steps={[
            { label: "남은 수명", expression: "60분 − 10분", result: "50분", reason: "유출 시점이 발급 10분 뒤이기 때문이다." },
            { label: "초로 바꾸기", expression: "50 × 60", result: "3,000초", reason: "이 시간 동안 토큰의 유효성 검사는 계속 통과한다." },
            { label: "수명을 5분으로", expression: "(5 − 1) × 60", result: "240초", reason: "발급 1분 뒤에 새면 남은 4분만 통하지만, 갱신 요청은 12배 늘어난다." },
            { label: "묶은 토큰일 때", expression: "증명 없는 요청", result: "0초", reason: "개인키가 없으면 증명을 만들 수 없어 토큰만으로는 거부된다." },
          ]}
          conclusion="수명을 줄여도 피해 시간이 줄 뿐 0이 되지는 않는다. 묶는 토큰만이 토큰만 훔친 경우를 0초로 만든다."
          caveats={["개인키까지 훔치면 0초가 아니다. 묶는 토큰이 막는 것은 토큰 유출이지 키 유출이 아니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그렇다면 토큰이 발급받은 쪽에 묶여 있다는 사실을 요청마다 증명하게 하면 된다. 증명은 개인키가 있어야만 만들 수 있고 토큰에는 공개키의 지문만 들어 있으니, 개인키가 새지 않는 한 토큰이 새도 쓸 수 없다. 다음 절에서 그 증명 한 장의 구성을 열어 본다.
          </p>
        </div>
      </section>
    </>
  );
}
