import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CACHE_BREAKEVEN_SHORT, CACHE_LIFETIME_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 4(breakeven) → 5(lifetime). 같은 40턴 사례에 쓰기 1.25·2배, 읽기 0.1배를 대입한다. */
export default function Mechanism() {
  return (
    <>
      <section id="breakeven" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 5분 수명은 한 번만 읽혀도 이득이고, 1시간 수명은 두 번이 필요하다</h2>
        <ShortExplainer spec={CACHE_BREAKEVEN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            캐시는 쓸 때 더 내고 읽을 때 덜 낸다. 그렇다면 한 번 쓴 앞부분이 몇 번 읽혀야 손해를 메우는지가 켤지 말지의 기준이 된다.
          </p>
          <p className="leading-7">
            앞부분 P token을 기준으로 잡아 보자. 캐시 없이 r + 1번 보내면 (r + 1) × P이고, 5분 수명 캐시는 1.25 × P에 읽기 r번의 0.1 × r × P를 더한 값이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 손익분기 읽기 횟수"
          question="앞부분이 몇 번 다시 읽혀야 캐시가 캐시 없이 보내는 것보다 싸지는가?"
          scope="앞부분 하나(P token)만 본다. 쓰기는 5분 수명 1.25배와 1시간 수명 2배, 읽기는 0.1배를 쓴다. 읽기 횟수 r은 수명 안에 같은 앞부분으로 온 뒤 요청의 수다."
          steps={[
            {
              label: "5분 수명의 조건",
              expression: "1.25 + 0.1r < 1 + r  →  0.25 < 0.9r",
              result: "r > 0.28, 즉 1번",
              reason: "쓰기의 추가분 0.25를 읽을 때마다 아끼는 0.9로 갚는 계산이라 한 번만 읽혀도 갚는다.",
            },
            {
              label: "1시간 수명의 조건",
              expression: "2 + 0.1r < 1 + r  →  1 < 0.9r",
              result: "r > 1.11, 즉 2번",
              reason: "쓰기의 추가분이 1이라 한 번 읽어서는 0.9만 아껴 손해로 남는다.",
            },
            {
              label: "r = 1일 때 확인",
              expression: "5분: 1.25 + 0.1 = 1.35 대 2, 1시간: 2 + 0.1 = 2.1 대 2",
              result: "5분 이득, 1시간 손해",
              reason: "같은 한 번 읽기인데 수명에 따라 결과가 갈린다.",
            },
            {
              label: "r = 2일 때 확인",
              expression: "5분: 1.25 + 0.2 = 1.45 대 3, 1시간: 2 + 0.2 = 2.2 대 3",
              result: "둘 다 이득",
              reason: "두 번째 읽기부터는 두 수명 모두 캐시 없는 쪽보다 싸다.",
            },
          ]}
          conclusion="5분 수명은 앞부분이 한 번 재사용되면, 1시간 수명은 두 번 재사용되면 이득이다."
          caveats={["읽기 0.05배·0.025배 모델은 조건이 더 쉬워지지만 계산하지 않았다.", "OpenAI는 쓰기 가산이 문서에서 보이지 않아 한 번이라도 적중하면 이득이라고만 보았다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            40턴 사례에서 고정 앞부분 954는 39번 읽히니 기준을 한참 넘는다. 문제는 읽히는 횟수가 아니라 그 읽힘이 수명 안에 이어지느냐다.
          </p>
        </div>
      </section>

      <section id="lifetime" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 수명은 쓰고 읽을 때마다 갱신되지만 5분을 넘는 간격은 캐시를 비운다</h2>
        <ShortExplainer spec={CACHE_LIFETIME_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            Anthropic 문서에 따르면 기본 수명은 5분이고, 캐시를 쓰거나 읽을 때마다 추가 비용 없이 갱신된다. 수명을 재는 기준은 요청이 시작된 시각이며 응답이 끝난 시각이 아니다(2026-12-24 확인).
          </p>
          <p className="leading-7">
            에이전트 루프에서 이 규칙이 중요한 까닭은 턴 사이 시간이 모델 응답만이 아니기 때문이다. 요청 시작에서 다음 요청 시작까지에는 모델 생성, 도구 실행, 사람 승인 대기가 모두 들어간다.
          </p>
          <p className="leading-7">
            테스트가 평소 20초에 끝나다가 한 번 6분 걸렸다고 해 보자. 그 6분 동안 캐시가 비워져서 다음 요청은 직전까지 쌓인 기록 전부를 쓰기 값으로 다시 내야 한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 21번째 요청에서 캐시가 만료되면"
          question="20번째와 21번째 요청 사이에 6분이 걸리면 21번째 요청은 얼마나 더 드는가?"
          scope="21번째 요청 하나만 본다. 입력은 954 + 21 × 1,500 = 32,454 token이고, 직전 요청까지의 앞부분은 954 + 20 × 1,500 = 30,954 token이다."
          steps={[
            {
              label: "적중했을 때",
              expression: "30,954 × 0.1 + 1,500 × 1.25 = 3,095.4 + 1,875",
              result: "4,970.4",
              reason: "앞부분은 읽기 값, 이번에 새로 붙은 1,500은 쓰기 값이다.",
            },
            {
              label: "만료되었을 때",
              expression: "32,454 × 1.25",
              result: "40,567.5",
              reason: "읽을 것이 없어 입력 전체를 쓰기 값으로 다시 저장한다.",
            },
            {
              label: "차이",
              expression: "40,567.5 − 4,970.4",
              result: "35,597.1 (약 8.2배)",
              reason: "한 번의 긴 간격이 그 요청의 값을 8배로 키운다.",
            },
          ]}
          conclusion="한 번 만료되면 40턴 합계는 196,913.1에서 232,510.2로 늘고, 다음 요청부터 다시 적중한다."
          caveats={["21번째 이후의 쓰기는 새 캐시를 만드는 값이라 한 번의 비용으로만 셌다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            간격이 늘 5분을 넘는 작업이라면 5분 수명은 매번 쓰기만 하게 된다. 40턴 모두 6분 간격이면 1.25 × 1,268,160 = 1,585,200으로, 캐시 없이 보내는 값보다 25% 비싸다.
          </p>
          <p className="leading-7">
            이럴 때는 1시간 수명이 맞다. 같은 40턴을 쓰기 2배로 돌리면 4,908 + 117,000 + 120,720.6 = 242,628.6으로 캐시 없는 값의 약 19.1%이고, 간격이 5분 안으로 안정적이면 5분 수명이 더 싸다.
          </p>
          <p className="leading-7">
            수명은 가격표의 숫자가 아니라 작업의 리듬에 맞춰 고른다. 도구가 오래 걸리거나 사람 승인을 기다리는 구간이 있으면 1시간을, 짧은 루프면 5분을 쓴다.
          </p>
        </div>
      </section>
    </>
  );
}
