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
        <h2 className="mb-6 text-2xl font-bold">1. 접근 토큰이 로그에 찍혔습니다. 토큰을 폐기하기 전까지 누가 써도 통합니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            API 서버의 접근 로그에 요청 머리가 통째로 남아 있었고, 거기에 접근 토큰이 들어 있었다고 해 봅시다(설명용으로 구성한 가정 사례입니다). 토큰의 서명은 위조되지 않았고 유효 기간도 남았으니, 로그를 본 사람이 그 토큰을 그대로 내밀면 자원 서버는 요청을 통과시킵니다.
          </p>
          <p className="leading-7">
            이 글은 그 구멍이 왜 생기는지, 그리고 토큰을 만든 쪽의 키에 묶어 훔쳐도 쓸 수 없게 하는 두 방법(요청마다 서명을 붙이는 DPoP, 클라이언트 인증서에 묶는 방법)이 무엇을 신호로 받아 무엇을 막는지를 다룹니다.
          </p>
          <p className="leading-7">
            OAuth 2.0의 접근 토큰이 요청에 실려 가는 문자열이라는 것을 아는 독자를 가정합니다. 사람 인증 쪽은 <Link to="/cs/isms-aml/isms-auth-management">인증·계정관리</Link>, 에이전트가 도구를 호출할 때의 토큰 검사는 <Link to="/cs/ai/mcp-server-operations">MCP 서버 운영</Link>이 다루며, 이 글은 둘 사이에서 토큰 자체를 묶는 방법을 봅니다.
          </p>
        </div>
        <ShortExplainer spec={BOUND_TOKEN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림의 핵심은 두 점입니다. 소지자 토큰은 가진 쪽을 주인으로 보므로 새면 끝이고, 묶는 토큰은 요청마다 개인키로 만든 증명을 요구하므로 토큰만으로는 부족합니다.
          </p>
          <p className="leading-7">
            이 글이 다루지 않는 것도 먼저 밝힙니다. 로그에 토큰을 남기지 않는 일, 토큰을 서버 쪽에서 폐기하는 일, 사람의 로그인 흐름은 범위 밖이고, 여기서는 이미 새어 나간 토큰이 쓸모없어지는 구조만 봅니다.
          </p>
        </div>
        <ContentBoundary article="sender-bound-tokens-dpop-mtls" />
      </section>

      <section id="bearer-weakness" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 서명은 위조를 막을 뿐, 지금 내미는 쪽이 주인인지는 말해 주지 않습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            RFC 6750은 소지자 토큰(bearer token)을 이렇게 정의합니다. 토큰을 가진 쪽 누구나 다른 소지자와 같은 방식으로 쓸 수 있고, 쓸 때 암호 키를 가졌음을 증명하지 않아도 되는 토큰입니다. 서명은 발급자가 이 토큰을 만들었다는 것만 보증하고, 요청을 보낸 쪽이 발급받은 쪽인지는 보증하지 않습니다.
          </p>
          <p className="leading-7">
            그래서 표준은 완화책을 권합니다. 토큰을 쓸 때 반드시 TLS를 쓰고, 유효 기간을 한 시간 이하로 짧게 하고, 토큰이 쓰일 대상을 한정하라고 합니다. 모두 새는 길을 줄이거나 새어도 피해 시간을 줄이는 방법이고, 새어 나간 토큰이 그동안 통하는 것은 막지 못합니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 유출된 소지자 토큰이 통하는 시간"
          question="수명 60분인 토큰이 발급 10분 뒤에 유출되면 몇 초 동안 통할까요?"
          scope="표준 권고의 상한인 1시간을 수명으로 둡니다(가정). 유출 뒤 토큰은 폐기되지 않았다고 둡니다."
          steps={[
            { label: "남은 수명", expression: "60분 − 10분", result: "50분", reason: "유출 시점은 발급 10분 뒤입니다." },
            { label: "초로 바꾸기", expression: "50 × 60", result: "3,000초", reason: "이 시간 동안 토큰의 유효성 검사는 계속 통과합니다." },
            { label: "수명을 5분으로", expression: "(5 − 1) × 60", result: "240초", reason: "발급 1분 뒤에 새면 남은 4분만 통하지만 갱신 요청이 12배 늘어납니다." },
            { label: "묶은 토큰일 때", expression: "증명 없는 요청", result: "0초", reason: "개인키가 없으면 증명을 만들 수 없어 토큰만으로는 거부됩니다." },
          ]}
          conclusion="수명을 줄이면 피해 시간이 줄 뿐 0이 되지 않고, 묶는 토큰은 토큰만 훔친 경우를 0초로 만듭니다."
          caveats={["개인키까지 훔치면 0초가 아닙니다. 묶는 토큰은 토큰 유출을 막는 것이지 키 유출까지 막지는 않습니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그러면 토큰이 발급받은 쪽에 묶여 있다는 사실을 요청마다 증명하게 하면 됩니다. 증명은 개인키가 있어야만 만들 수 있고 토큰은 공개키의 지문만 담으므로, 토큰이 새도 개인키는 새지 않는 한 쓸 수 없습니다. 다음 절은 그 증명 한 장의 구성을 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
