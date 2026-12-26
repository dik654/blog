import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PERMIT_SHORT } from "./viz/siting.shorts";
import { CHAIN_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(permit-chain). 날짜는 ../dc-korea-siting-permits-opposition.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 허가를 받은 건물의 착공신고가 돌아왔다</h2>
        <ShortExplainer spec={PERMIT_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            김포 구래동의 데이터센터 사업자는 2024년 5월에 착공신고를 냈고, 두 달 뒤인 7월에 김포시에서 반려 통보를 받았다. 건축허가를 이미 받은 뒤의 일이다. 고양 덕이동 사업자도 같은 해 6월 12일 신고했다가 8월 28일 같은 통보를 받았다.
          </p>
          <p className="leading-7">
            경기도 행정심판위원회는 두 건 모두 시의 반려를 뒤집었다. 김포는 10월 21일 청구가 받아들여졌다고 보도됐고, 고양은 10월 30일자 보도에서 시가 착공신고를 허가했다고 전해졌다. 시는 무슨 근거로 허가받은 건물을 막을 수 있다고 보았고, 심판위는 왜 아니라고 했을까? 이 갈림이 첫 질문이다.
          </p>
          <p className="leading-7">
            다음에는 주민이 걱정하는 전자파가 어떤 숫자로 오가는지 손으로 계산해 보고, 열·소음·지중선로 걱정과 사례를 날짜순으로 놓은 뒤, 지방으로 옮기면 풀리느냐는 논쟁을 양쪽 근거로 나란히 본다. 누구를 탓할 생각은 없어서 주민의 걱정과 사업자의 설명, 시의 처지를 각자가 낸 자료 그대로 적는다.
          </p>
          <p className="leading-7">
            기준일은 2026년 12월 25일이다. 법 조문은 국가법령정보센터에 올라온 본문으로 대조했고, 사례의 날짜는 2024년과 2026년 신문 기사를 직접 열어 맞췄으며, 열지 못한 것은 맨 끝 상자에 모았다. 센터가 전기를 받는 일정은 <Link to="/cs/gpu/dc-grid-impact-assessment-korea">전력계통영향평가</Link> 글의 몫이라 여기서는 되풀이하지 않는다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            위 그림에서 눈여겨볼 곳은 3번째 장면이다. 주민의 걱정은 시청에 닿는데 건축허가 서류에서 그 걱정을 심사하는 칸은 조문에서 찾지 못했고(이 글의 해석이다), 그래서 다음 장면에서 시가 쓴 손잡이는 착공신고 단계의 &quot;보완 요구&quot; 하나뿐이었다. 그 손잡이를 어디까지 당길 수 있는지가 2절의 주제다.
          </p>
        </div>
        <ContentBoundary article="dc-korea-siting-permits-opposition" />
      </section>

      <section id="permit-chain" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 허가와 신고는 무엇을 보는 절차인가</h2>
        <ShortExplainer spec={CHAIN_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            건축법 제11조는 건물을 지으려는 사람에게 시장·군수·구청장의 허가를 받게 하고, 제21조는 허가를 받은 건축주가 공사를 시작하기 전에 허가권자에게 공사계획을 신고하게 한다. 신고를 받은 시는 3일 안에 수리 여부(또는 처리기간 연장 여부)를 알려야 하며, 알리지 않으면 기간이 끝난 다음 날 수리한 것으로 본다.
          </p>
          <p className="leading-7">
            조문만 보면 착공신고는 허가에 딸린 후속 절차라 따질 것이 별로 없어 보인다. 구청 쪽에서는 건축허가를 기속행위라고 설명한다는 보도가 있는데(2026년 10월 주간경향), 기속행위란 법이 정한 요건을 갖추면 행정청이 재량으로 거부할 수 없는 처분을 말한다.
          </p>
          <p className="leading-7">
            그렇다면 시에 다른 길은 없을까? 답은 제18조에 있다. 건축허가나 착공을 제한할 수 있는 사람은 국토교통부장관(제1항)과 특별시장·광역시장·도지사(제2항)뿐이고, 제한하려면 주민 의견을 듣고 건축위원회 심의를 거쳐야 하며(제3항) 기간은 2년 이내에 한 번 1년 연장이 한도다(제4항).
          </p>
          <p className="leading-7">
            시장·군수·구청장은 이 열거에 들어 있지 않다.
          </p>
          <p className="leading-7">
            그래서 시가 착공신고를 반려하려면 법이 정한 형식 요건이 모자란다는 점을 들어야 하는데, 두 사례의 반려 이유는 주민과의 상생 대책이 미흡하다는 쪽에 가까웠다. 고양시는 8월 28일 보도자료에서 보완 사항이 미흡하다는 점을 이유로 들었고, 김포시장은 4차례 보완을 요구했으나 주민 우려가 충분히 줄지 않았다고 설명했다(2024년 10월 보도).
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">단계</th>
                <th className="py-2 pr-3">누가 무엇을 하나</th>
                <th className="py-2 pr-3">시가 쓸 수 있는 근거</th>
                <th className="py-2">조문</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">건축허가</td>
                <td className="py-2 pr-3">건축주가 신청하고 허가권자(시·군·구청장)가 처분</td>
                <td className="py-2 pr-3">건축 법령상 요건. 구청은 재량 없는 기속행위라고 설명(보도)</td>
                <td className="py-2">건축법 제11조</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">착공신고</td>
                <td className="py-2 pr-3">허가받은 건축주가 공사계획을 신고, 시는 3일 안에 통지</td>
                <td className="py-2 pr-3">법원·심판위가 형식 심사로 본 사례가 있음(아래)</td>
                <td className="py-2">건축법 제21조</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">허가·착공 제한</td>
                <td className="py-2 pr-3">국토부장관이나 시·도지사만, 주민 의견 청취와 건축위 심의 뒤</td>
                <td className="py-2 pr-3">시·군·구청장은 주체가 아님. 기간 2년+1년</td>
                <td className="py-2">건축법 제18조</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            같은 쟁점은 전에도 법정에 간 적이 있다. 한 법무법인이 2023년 12월 뉴스레터로 소개한 용인 사건에서 시는 주민 민원을 이유로 &quot;공익적 필요&quot;를 들어 착공신고를 반려했고, 행정심판은 기각됐다. 그러나 수원지방법원은 착공신고가 형식적 심사만 거치는 신고라서 민원이나 공익상 사유로 반려할 수 없다며 처분을 취소했다고 한다.
          </p>
          <p className="leading-7">
            다만 이 사건은 뉴스레터 요약으로만 읽었고 판결문과 사건번호는 열지 못했다. 그래도 같은 쟁점을 놓고 용인은 행정심판에서 졌고 김포·고양은 심판에서 이겼으니, 심판위의 판단이 사건마다 같다고 단정할 수는 없어 보인다.
          </p>
          <p className="leading-7">
            이런 구조에서 주민이 느끼는 답답함은 이해할 만하다. 독산동 주민처럼 건립 사실을 뒤늦게 알았다고 전해지는 경우라면 걱정을 말할 공식 절차가 이미 지나 있다. 사업자 쪽도 법이 정한 서류를 모두 갖추고 두어 달이나 공사가 막혔으니 억울할 수 있다. 두 입장 모두 현행 절차의 빈틈에서 나온다.
          </p>
        </div>
      </section>
    </>
  );
}
