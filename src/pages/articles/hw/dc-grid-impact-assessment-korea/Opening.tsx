import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GRID_ASSESSMENT_SHORT } from "./viz/grid.shorts";
import { GRID_PAPER_TRAIL_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(paper-trail). 숫자는 ../dc-grid-impact-assessment-korea.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 90MW로 지은 건물에 45MW만 들어왔다</h2>
        <ShortExplainer spec={GRID_ASSESSMENT_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            보도에 따르면 평촌의 한 데이터센터는 수전 용량 90MW로 건물을 지어 놓고도 계약은 45MW밖에 못 했다. 나머지 45MW가 2025년 6월 20일 심의 분과위원회를 넘지 못해 건물은 그 뒤로도 반쪽으로 돌았다고 한다(2025년 7월 보도이며 이번에 원문을 다시 열어 보지는 않았다).
          </p>
          <p className="leading-7">
            건물을 먼저 올리고 전기를 나중에 신청했다는 이야기로 읽으면 곤란하다. 10MW 이상의 전기는 서류와 심사를 통과해야 들어오는데, 그 심사의 일정은 건물 설계와 따로 돌아가기 때문에 어느 한쪽이 늦으면 다른 쪽이 기다린다.
          </p>
          <p className="leading-7">
            그렇다면 심사는 어떤 서류로 이어지고, 사업자의 점수와 상관없이 떨어지는 곳은 어디이며, 일정은 어느 날에서 거꾸로 세어야 할까? 변전소에서 랙까지 전기가 지나는 설비는 <Link to="/cs/gpu/dc-power-intake-path">전기 인입 경로</Link> 글에 있으니 여기서는 되풀이하지 않는다.
          </p>
          <p className="leading-7">
            법령 값은 모두 2026년 12월 25일에 국가법령정보센터 원문을 열어 확인했고, 한전 감사나 통과율처럼 언론 보도로만 본 값에는 그렇게 적어 두었다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            서류는 한 방향으로 흐르지만 갈림길은 변전소에 있다. 서류가 아무리 완벽해도 공급할 변전소에 여유가 없으면 거기서 끝나고, 여유를 만드는 일은 서류가 아니라 선로의 몫이다.
          </p>
          <p className="leading-7">
            서류 순서(2절), 일정을 거꾸로 세는 법(3절), 점수와 상관없이 떨어지는 조건(4절)을 먼저 본다. 이어 10MW가 어느 조문에 적혀 있는지(5절), 통과율 숫자가 왜 엇갈리는지(6절), 한전이 공급을 거부할 근거(7절)와 선점 대응(8절)을 거쳐 송전망과 2027년의 변화(9~10절)까지 넓혀 간다.
          </p>
        </div>
        <ContentBoundary article="dc-grid-impact-assessment-korea" />
      </section>

      <section id="paper-trail" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 한 줄로 이어지는 서류 다섯 장</h2>
        <ShortExplainer spec={GRID_PAPER_TRAIL_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            전기를 받기까지의 순서를 서류로 세면 다섯 장이다. 첫 장은 사용 예정일 몇 년 전에 한전에 내는 공급 요청이고, 한전은 여기에 기술검토 결과로 답한다. 그 회신을 붙여 기후에너지환경부에 평가서를 내면 심의를 거쳐 심의결과 통보서가 나오고, 끝으로 통보서와 같은 내용으로 전기사용을 신청한다.
          </p>
          <p className="leading-7">
            헷갈리기 쉬운 곳이 둘 있다. 평가서는 한전의 기술검토 회신을 받은 뒤에야 낼 수 있어서(고시 부칙 제2조), 평가서를 먼저 내고 한전이 검토하는 순서가 아니다. 또 평가서를 냈다고 곧바로 인허가를 신청할 수 있는 것도 아닌데, 건축허가 같은 인허가를 신청하기 3개월 전까지는 내야 한다(시행령 제28조 제1항).
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">서류</th>
                <th className="py-2 pr-3">누구에게</th>
                <th className="py-2 pr-3">기한</th>
                <th className="py-2">근거</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">① 공급 요청</td>
                <td className="py-2 pr-3">한전</td>
                <td className="py-2 pr-3">10MW 이상 100MW 미만은 사용 2년 전, 100MW 이상 300MW 미만은 3년 전</td>
                <td className="py-2">전기사업법 시행령 제5조의5 제5호</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">② 기술검토 회신</td>
                <td className="py-2 pr-3">한전이 사업자에게</td>
                <td className="py-2 pr-3">접수한 날부터 90일 안, 결과는 1년 유효</td>
                <td className="py-2">고시 부칙 제2조, 제5조 제6항</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">③ 평가서</td>
                <td className="py-2 pr-3">기후에너지환경부장관</td>
                <td className="py-2 pr-3">인허가 신청 3개월 전까지</td>
                <td className="py-2">분산에너지법 시행령 제28조</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">④ 심의결과 통보서</td>
                <td className="py-2 pr-3">장관이 사업자에게</td>
                <td className="py-2 pr-3">평가서 접수 뒤 3개월 안에 검토 결과 통보, 통보서는 1년 유효</td>
                <td className="py-2">분산에너지법 제24조 제6항, 고시 제24조</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">⑤ 전기사용 신청</td>
                <td className="py-2 pr-3">한전</td>
                <td className="py-2 pr-3">통보서 유효기간 안, 전압·용량·장소·예정일은 통보서와 같게</td>
                <td className="py-2">고시 제24조 제6항·제7항</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            ③과 ④ 사이에서는 장관 혼자 일하지 않는다. 법은 평가서 검토를 한전 같은 전문기관에 맡길 수 있게 했고(법 제24조 제3항, 시행령 제28조 제2항), 고시에 따르면 장관은 평가서를 받은 날부터 7일 안에 검토를 요청하며 전문기관은 40일 안에 결과를 낸다. 최종 판단은 전력정책심의회 심의를 거친다(법 제24조 제4항).
          </p>
          <p className="leading-7">
            왜 이렇게 겹겹일까? 한 변전소의 여유는 사업자 한 곳이 정할 수 없고 그 변전소에 줄 선 모든 신청이 나눠 쓰는 공유 자원이어서, 한전은 설비를 알고 정부는 순서를 정하며 사업자는 계획을 숨김없이 내는 구조가 된 것으로 읽힌다(이 해석은 조문의 구조에서 끌어낸 것이며 법이 이유를 밝혀 놓지는 않았다).
          </p>
          <p className="leading-7">
            ①의 시한을 어기면 한전에게 공급을 거부할 정당한 사유가 생기고, ⑤의 신청 내용이 통보서와 다르면 통보서가 무효가 될 수 있다(고시 제24조 제9항). 서류 다섯 장이 한 줄이라는 말은 앞 장의 값을 뒤 장이 그대로 물려받는다는 뜻이기도 하다.
          </p>
        </div>
      </section>
    </>
  );
}
