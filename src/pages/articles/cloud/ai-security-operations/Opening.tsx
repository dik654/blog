import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import TriageSplitViz from "./viz/TriageSplitViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 ai-security-operations.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 검색 결과가 비었다는 이유로 공격 알림이 닫혔습니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            보안 알림 하나가 들어옵니다. 언어 모델이 주변 활동을 찾으려고 로그를 검색했는데 결과가 0건입니다. 모델은 수상한 흔적이 없다며 알림을 닫습니다. 그런데 그 알림은 실제 공격이었습니다.
          </p>
          <p className="leading-7">
            지어낸 장면이 아닙니다. 2026년 10월에 나온 한 프리프린트는 나흘짜리 공격 시나리오의 알림 1,247건으로 모델 기반 판정 방식 다섯 개를 시험했습니다. 그중 네 방식은 주변 검색이 0건으로 끝난 조사에서 공격 알림의 88% 이상을 종결했습니다.
          </p>
          <p className="leading-7">
            논문은 이렇게 정리합니다. 빈 결과는 그 검색이 아무것도 못 찾았다는 뜻일 뿐입니다. 로그가 정말 없는지, 로그를 모으는 길이 끊겼는지, 권한이 없어 못 읽었는지는 0건이라는 숫자만으로는 구별되지 않습니다.
          </p>
          <p className="leading-7">
            국내 한 보안 컨퍼런스에서 발표자는 같은 결론을 운영 규칙으로 바꿨습니다. "'모르겠다'도 정식 결과입니다. 애매한 건을 조용히 닫는 순간 자동화는 미탐을 만드는 장치가 되는데요."(발표)
          </p>
          <p className="leading-7">
            이 글은 AI가 보안 알림을 판정하고, 패키지를 받아 오고, 사내 도구를 부르는 세 자리에서 운영자가 실제로 무엇을 정하는지 따라갑니다. 항목마다 왜 그렇게 하는지를 함께 적습니다.
          </p>
          <p className="leading-7">
            지금은 0건과 확인 못 함이 다르다는 한 문장만 들고 가도 됩니다. 에이전트에게 승인과 격리를 어떻게 나눠 주는지는{" "}
            <Link to="/cs/ai/agent-approval-and-sandbox#why-two">에이전트 승인과 샌드박스</Link>에서 다뤘고, 이 글은 그 위에서 보안팀이 돌리는 운영을 봅니다.
          </p>
        </div>
        <ContentBoundary article="ai-security-operations" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. AI는 보안 운영의 세 자리에 들어옵니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            바깥에서 보면 AI가 들어오는 자리는 셋입니다. 셋 모두 무언가를 받아서 들여보낼지, 닫을지, 사람에게 넘길지 고릅니다.
          </p>
          <ol>
            <li>알림을 읽고 판정 의견을 내는 자리: 들어오는 것은 보안 장비의 알림, 나가는 것은 판정입니다.</li>
            <li>바깥에서 받아 오는 코드 꾸러미를 검사하는 자리: 들어오는 것은 새 버전, 나가는 것은 허용이나 차단입니다.</li>
            <li>사내 AI가 업무 시스템을 부르는 자리: 들어오는 것은 사람의 요청, 나가는 것은 실제 조회와 변경입니다.</li>
          </ol>
          <p className="leading-7">
            세 자리 모두 AI의 판단이 틀릴 수 있다는 점은 같습니다. 다른 것은 틀렸을 때 무엇이 남느냐입니다. 알림을 잘못 닫으면 공격이 조용히 지나가고, 꾸러미를 잘못 들이면 악성 코드가 사내에 깔리고, 도구를 잘못 부르면 요청한 사람에게 없던 권한이 쓰입니다.
          </p>
          <p className="leading-7">
            그래서 운영의 질문도 셋입니다. 판정이 애매할 때 어디로 보내나, 새로 나온 것을 언제 들이나, AI가 누구의 권한으로 움직이나. 이 글은 첫 질문에 가장 많은 지면을 쓰고, 나머지 둘은 8절에서 같은 원리로 묶습니다.
          </p>
          <p className="leading-7">
            큰 그림은 이 정도면 충분합니다. 다음 절은 첫 자리에 하루치 알림을 넣어, 판정을 두 갈래로 둘 때와 세 갈래로 둘 때 사람이 보는 양과 놓치는 것이 어떻게 달라지는지 셉니다.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 하루 1,000건을 두 갈래와 세 갈래로 나눠 봅니다</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            하루 알림이 1,000건이고 그중 한 건이 검색 0건으로 끝난 공격이라면(가정), 판정을 몇 갈래로 둬야 그 한 건이 사람 앞에 올까요?
          </p>
        </div>
        <TriageSplitViz />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            두 갈래 판정은 사람에게 넘길 것과 닫을 것만 있습니다. 근거가 뚜렷한 10건만 사람에게 가고 나머지 990건은 닫힙니다(가정). 검색이 0건이던 공격 알림은 뚜렷한 근거가 없으니 990건 쪽에 섞입니다.
          </p>
          <p className="leading-7">
            세 갈래 판정은 그 사이에 보류를 둡니다. 즉시 확인 10건, 근거가 부족해 닫지 않은 보류 40건, 다음 날 보고서 한 장으로 정리할 자동 확인 950건입니다(가정). 검색이 0건이었던 알림은 근거 부족이므로 보류로 갑니다.
          </p>
          <p className="leading-7">
            대가는 사람이 보는 양입니다. 하루 10건이던 것이 50건이 되고, 건당 5분이면(가정) 하루 200분이 더 듭니다. 그래도 전수 확인 1,000건과 비교하면 95%가 줄어듭니다. 발표에서 세 갈래로 바꾼 팀은 확인할 건이 약 97% 줄었다고 했습니다(발표).
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 판정 갈래와 사람의 몫"
          question="하루 알림 1,000건을 두 갈래와 세 갈래로 나누면 사람이 보는 양과 공격 알림의 위치는 어떻게 달라지나요?"
          scope="하루치 알림 1,000건과 그 판정만 셉니다. 건수와 건당 5분은 계산을 보이려고 정한 값입니다(가정)."
          steps={[
            {
              label: "두 갈래의 사람 몫",
              expression: "10건 ÷ 1,000건",
              result: "1%",
              reason: "근거가 뚜렷한 것만 사람에게 가고 나머지 990건은 닫힙니다. 0건 검색으로 끝난 공격 알림도 990건 안에 있습니다.",
            },
            {
              label: "세 갈래의 사람 몫",
              expression: "즉시 확인 10건 + 보류 40건",
              result: "50건 (5%)",
              reason: "근거가 부족한 건은 닫지 않고 따로 안내하므로, 0건 검색으로 끝난 공격 알림은 보류 40건 안으로 옮겨 옵니다.",
            },
            {
              label: "전수 확인 대비 감소",
              expression: "1 − 50건 ÷ 1,000건",
              result: "95%",
              reason: "보류를 더해도 사람이 보는 양은 전수 확인의 20분의 1입니다.",
            },
            {
              label: "보류가 더하는 시간",
              expression: "40건 × 5분",
              result: "하루 200분",
              reason: "보류는 공짜가 아닙니다. 이 시간이 감당되지 않으면 보류가 쌓이고 결국 아무도 보지 않게 됩니다.",
            },
          ]}
          conclusion="세 갈래는 하루 200분(가정)을 더 쓰는 대신 근거 없이 닫힐 뻔한 알림을 사람 앞으로 옮깁니다. 보류가 많은 것은 실패가 아니라 설계한 결과입니다."
          caveats={[
            "1,000건, 10·40·950건, 건당 5분은 계산용 가정입니다. 발표의 약 97%는 측정 방법이 공개되지 않은 숫자입니다.",
            "보류는 근거가 부족하다는 표시일 뿐 공격이라는 뜻이 아닙니다. 보류 40건 대부분은 정상일 수 있습니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            남은 문제는 자동 확인 950건입니다. 발표에 따르면 자동 종결된 건 가운데 약 1천 건당 한 건은 담당자가 봐야 할 것이 섞여 있었습니다(발표). 하루 950건이면 거의 매일 한 건입니다.
          </p>
          <p className="leading-7">
            이제 두 숫자가 손에 있습니다. 보류로 옮긴 40건과 자동 확인 950건에 섞인 약 한 건입니다. 다음 절은 무엇을 보류로 보내야 하는지, 곧 판정 근거의 상태를 어떻게 나누는지 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
