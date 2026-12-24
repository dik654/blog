import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CONTEXT_SHORT } from "./viz/context.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const TABLE_WRAP = "my-6 overflow-x-auto rounded-md border";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 ../context-engineering.tsx 머리 주석의 공유 숫자표. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 테스트 고치기가 40턴을 넘기자 요청 하나가 6만 토큰이 됐습니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            실패한 테스트 하나를 고쳐 달라는 일이 길어졌습니다. 파일을 읽고, 고치고, 테스트를 돌리고, 다른 곳이 깨져 다시 읽는 일이 마흔 번 이어졌습니다. 토큰 장부를 찍어 보니 다음 요청에 실리는 입력이 60,954토큰이고, 그 가운데 48,000토큰이 지난 도구 결과였습니다.
          </p>
          <p className="leading-7">
            그 무렵부터 모델이 초반에 정한 결정을 어기기 시작했습니다. 이 글은 두 가지를 묻습니다. 40턴째에 창에는 무엇이 얼마나 들어 있는지, 그리고 덜어 낸다면 무엇부터 덜어 내는지입니다. 아래 그림이 숫자를 따라 여섯 장면으로 답합니다.
          </p>
        </div>
        <ShortExplainer spec={CONTEXT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            사례는 <Link to="/cs/ai/agent-loop-foundations#overview">1장</Link>과 <Link to="/cs/ai/tool-calling-lifecycle-and-costs#overview">2장</Link>의 실패한 테스트 고치기가 이어진 것입니다. 숫자는 모두 설명을 위한 가정입니다. 고정 앞부분 954토큰은 2장에서 센 값이고, 턴마다 모델 출력 300토큰과 도구 결과 1,200토큰이 쌓인다고 두었습니다.
          </p>
          <p className="leading-7">
            읽는 순서는 창이 무엇인지(2절), 40턴 장부(3절), 지우기(4절), 요약(5절), 요약이 잃는 것(6절), 식별자만 들기(7절), 세 수단을 고르는 기준(8절), 큰 창(9절)입니다. 같은 앞부분을 다시 내지 않아 값을 줄이는 방법은 다음 장인 프롬프트 캐시와 비용에서 다룹니다.
          </p>
          <p className="leading-7">
            토큰 예산과 위치 효과는 <Link to="/cs/ai/context-window-optimization">창 예산 글</Link>이 이미 다루므로 여기서는 다시 쓰지 않습니다.
          </p>
        </div>
        <ContentBoundary article="context-engineering" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 창은 요청에 실린 전부이고 매 턴 통째로 다시 보내는 상태입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            모델은 호출 사이에 아무것도 기억하지 않습니다(1장). 그래서 내 코드가 매 요청에 지금까지의 기록을 전부 다시 보내고, 그 요청에 실린 것이 곧 창입니다. 모델이 학습으로 가진 지식이나 디스크에 놓인 파일은 창에 실리기 전까지 이번 답에 쓰이지 않습니다.
          </p>
          <p className="leading-7">
            Claude 문서는 창에 들어가는 것을 이렇게 적습니다. 시스템 프롬프트, 도구 결과·이미지·문서를 포함한 messages의 모든 메시지, 도구 정의가 들어가고, 모델이 이번에 내는 출력도 같은 창을 씁니다. 이전 턴은 그대로 보존되어 다음 입력의 일부가 됩니다(Context windows, 2026-12-24 확인).
          </p>
          <p className="leading-7">
            사례의 창은 네 덩어리입니다. 시스템 지시와 도구 정의 넷은 합쳐 954토큰으로 고정입니다. 나머지 둘은 턴마다 늘어나는 모델 출력(도구 호출 포함 300토큰)과 도구 결과(1,200토큰)이고, 덜어 낼 수 있는 쪽은 이 둘입니다.
          </p>
          <p className="leading-7">
            창이 길어지면 두 일이 같이 일어납니다. 요청마다 입력 값을 치르는 양이 늘고, 앞쪽에 있던 내용을 모델이 덜 정확히 떠올립니다. 다음 절은 첫 일을 40턴치 장부로 세고, 둘째 일은 9절에서 문서를 열어 확인합니다.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 40턴 뒤의 장부에서 도구 결과가 창의 79%를 차지합니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            40턴을 마친 뒤 다음 요청에 실리는 입력은 954에 40×1,500을 더한 60,954토큰입니다. 어느 덩어리가 얼마를 차지하는지가 무엇부터 덜어 낼지를 정합니다.
          </p>
        </div>
        <div className={TABLE_WRAP}>
          <table className="w-full min-w-[560px] border-collapse text-base">
            <thead>
              <tr className="border-b bg-muted/50 text-left">
                <th className="p-3">덩어리</th>
                <th className="p-3">계산(가정)</th>
                <th className="p-3">토큰</th>
                <th className="p-3">몫</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b"><td className="p-3">시스템 지시와 도구 정의</td><td className="p-3">150×4에 안내 354</td><td className="p-3">954</td><td className="p-3">1.6%</td></tr>
              <tr className="border-b"><td className="p-3">모델 출력</td><td className="p-3">300×40</td><td className="p-3">12,000</td><td className="p-3">19.7%</td></tr>
              <tr className="border-b"><td className="p-3">도구 결과</td><td className="p-3">1,200×40</td><td className="p-3">48,000</td><td className="p-3">78.7%</td></tr>
              <tr><td className="p-3">합계</td><td className="p-3">954+12,000+48,000</td><td className="p-3">60,954</td><td className="p-3">100%</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            읽은 파일 전문은 고친 뒤에는 거의 쓸모가 없는데도 40턴 내내 창에 남아 매 요청에 실립니다. 앞으로 다룰 수단은 대체로 이 48,000토큰을 겨냥하고, 고정 앞부분은 건드리지 않습니다.
          </p>
          <p className="leading-7">
            값은 요청마다 치릅니다. k번째 요청의 입력은 954에 (k−1)×1,500을 더한 값이라 1번째는 954, 40번째는 59,454토큰입니다. 마흔 번의 입력을 모두 더하면 1,208,160토큰이고, 캐시를 쓰지 않는다는 가정입니다.
          </p>
          <p className="leading-7">
            60,954토큰은 100만 토큰 창의 6%라서 아직 넘치는 일은 아닙니다. 그런데도 덜어 낼 이유가 있는지는 9절에서 따지고, 먼저 가장 가벼운 수단부터 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
