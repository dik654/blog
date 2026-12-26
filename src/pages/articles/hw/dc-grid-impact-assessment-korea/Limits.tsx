import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GRID_TRANSMISSION_SHORT, GRID_YEAR_2027_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const OPENED = [
  { label: "분산에너지 활성화 특별법(법률 제21941호, 2026년 12월 16일 시행본)", note: "제23조~제30조 확인" },
  { label: "분산에너지 활성화 특별법 시행령(대통령령 제36938호, 같은 날 시행본)", note: "제24조~제30조와 부칙 제1조·제3조 확인" },
  { label: "전력계통영향평가 제도 운영에 관한 규정(기후에너지환경부고시 제2026-284호)", note: "고시문 본문에서 제3조·제5조·제6조·제11조·제24조·별표·부칙 확인" },
  { label: "전기사업법 제14조와 같은 법 시행령 제5조의5(시행령은 2026년 12월 16일 시행본)", note: "제5호·제5호의2와 2023년 3월 21일 부칙 확인. 전기사업법은 2027년 3월 16일 시행 예정본이라 조 번호 아래의 항 번호는 쓰지 않았다" },
  { label: "인공지능 데이터센터 산업 진흥에 관한 특별법(법률 제21759호, 2027년 3월 10일 시행 예정)", note: "제18조·제19조 확인" },
  { label: "국가기간 전력망 확충 특별법(2026년 9월 18일 시행본)", note: "제2조 확인" },
  { label: "산업부 「데이터센터 수도권 집중 완화 방안」(2023년 3월 9일)", note: "601곳 중 40곳, 131곳 중 64곳 확인" },
  { label: "산업부 설명자료(2025년 8월 14일)", note: "통과 27건 중 수도권 33% 문장 확인" },
  { label: "산업부 보도자료 북당진-신탕정 준공식(2025년 4월 2일)", note: "2003년 착수, 2024년 11월 운전, 21년 확인" },
];

/** 본문 대응: 9(transmission) → 10(2027) → 11(sources) → review(prediction-questions). */
export default function Limits() {
  return (
    <>
      <section id="transmission" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 송전망은 왜 10년씩 걸리고, 전력망 특별법은 어디까지 닿나</h2>
        <ShortExplainer spec={GRID_TRANSMISSION_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            변전소에 자리가 없는 까닭을 끝까지 따라가면 송전선에 닿는다. 산업부가 2025년 4월 2일 보도자료에서 &quot;국내 최장기 지연사업&quot;이라 부른 345kV 북당진-신탕정 송전선로는 2003년에 사업을 시작해 2024년 11월에 운전을 시작했으니, 착수부터 운전까지 21년이 걸렸다. 지연 요인으로는 입지 선정(2003~2014년)과 긴 인허가를 꼽았다.
          </p>
          <p className="leading-7">
            보도에 따르면 345kV 이상 설비의 평균 건설 기간은 10년 안팎이고 지연 중인 송변전 사업이 283건인데, 이 숫자는 신문 기사로만 확인했다. 지연 기간을 개월 수로 세는 기사는 기준 시점이 달라 숫자가 갈리므로, 이 글은 정부 보도자료의 &quot;착수부터 운전까지&quot; 표현만 쓴다.
          </p>
          <p className="leading-7">
            속도를 높이려고 만든 법이 국가기간 전력망 확충 특별법이다. 그런데 조문을 열어 보면 대상(제2조 제2호)이 주요 송전·변전설비계획에 든 34만5천 볼트 이상 설비 가운데 국가첨단전략산업 특화단지 공급용, 재생에너지 공급용, 원자력 공급용으로 한정되고 사업시행자는 송전사업자다(제3조). 데이터센터 공급용이라는 유형은 없다.
          </p>
          <p className="leading-7">
            개별 센터가 붙는 변전소와 선로가 보통 154kV 쪽이라는 점을 함께 놓으면, 이 법의 속도 특례는 센터 한 곳의 인입에 직접 닿지 않는 것으로 읽힌다(조문 해석이며 154kV 인입에 이 법이 적용된 사례는 확인하지 못했다). 2026년에 개정된 내용은 시행 전이라 원문을 읽지 못했다.
          </p>
        </div>
      </section>

      <section id="year-2027" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 2027년 3월에 달라지는 것과 아직 비어 있는 것</h2>
        <ShortExplainer spec={GRID_YEAR_2027_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            인공지능 데이터센터 산업 진흥에 관한 특별법은 2026년 6월 9일 공포(법률 제21759호)되어 2027년 3월 10일에 시행된다. 이 글의 기준일인 2026년 12월 25일에는 아직 시행 전이어서, 아래 내용은 현행 규칙이 아니라 앞으로의 규칙이다.
          </p>
          <p className="leading-7">
            가장 눈에 띄는 것은 제19조다. 수도권을 뺀 지역에서 인공지능 데이터센터를 새로 짓거나, 운영 중인 곳을 확장하거나, 기존 데이터센터를 인공지능 데이터센터로 바꾸면 전력계통영향평가 대상이 아닌 것으로 본다. 다만 면제받을 수 있는 전력 용량은 대통령령이 정하게 되어 있어 시행령이 나오기 전에는 몇 MW까지인지 알 수 없고, 시행령 입법예고 여부는 확인하지 못했다.
          </p>
          <p className="leading-7">
            수도권 사업자에게 남는 것은 제18조의 일괄처리다. 과학기술정보통신부 창구로 신청하면 국가인공지능전략위원회 심의를 거쳐 관계기관에 처리를 요청하고, 관계기관은 계통영향평가 150일, 에너지사용계획 협의·교통영향평가·경관·건축위원회 심의 90일, 건축허가·소방 동의 40일 안에 결과를 알려야 한다. 부득이한 사유가 있으면 30일 안에서 한 번 연장할 수 있고, 기한 안에 거부 통지가 없으면 다음 날 처리된 것으로 본다.
          </p>
          <p className="leading-7">
            150일을 3절의 달력에 얹을 수 있을까? 평가서 통보 기한 3개월(법 제24조)과 일괄처리 기한 150일이 어떻게 겹치는지는 시행령과 실제 운영을 보기 전에는 알 수 없다. 면제 대상이 아니고 일괄처리 대상이기만 한 수도권 센터의 기한이 짧아지는지 길어지는지는 이 글에서 단정하지 않는다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 직접 열어 본 것과 열지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            조문과 숫자는 2026년 12월 25일에 아래 원문을 직접 열어 대조해 옮겼다. 3절 달력의 주황색 막대와 100MW라는 규모, 4절의 변압기 숫자, 6절의 3·6건은 설명용 가정이며 어느 공개 자료의 값도 아니다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {OPENED.map((s) => (
            <li key={s.label} className="list-disc">
              {s.label}
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className="my-6 rounded-lg border border-dashed border-border p-4">
          <p className="text-base font-bold">확인하지 못한 것</p>
          <ul className="mt-2 space-y-2 pl-5 text-base leading-7">
            <li className="list-disc">한전 특별감사 결과보고서 원문(1,001건 중 678건은 보도 기준)과, 소유자 동의 확인·장기 미사용 용량 회수가 약관에 들어갔는지.</li>
            <li className="list-disc">통과율 보도(374건 중 20건, 수도권 4건)와 평촌 센터 사례의 신문 원문, 345kV 이상 평균 10년과 지연 283건의 신문 원문.</li>
            <li className="list-disc">시행령 제5조의5 제5호의2를 근거로 한 공급 거부 건수, 154kV 인입에 대한 한전의 공식 표준 공기, 시행령 제26조 제4호의 장관 고시.</li>
            <li className="list-disc">인공지능 데이터센터 특별법 시행령(면제 용량)과 입법예고 여부, 2026년 개정된 전력망 특별법의 조문.</li>
            <li className="list-disc">고시 제정일은 서지 정보(2026년 11월 15일)와 고시문(11월 16일)이 달라 &quot;2026년 11월&quot;로만 썼다.</li>
          </ul>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            센터를 고르는 쪽에서 이 심사의 결과를 어떻게 확인할지는 <Link to="/cs/gpu/dc-colocation-due-diligence-ai">AI 랙을 넣을 센터를 고를 때 물을 것</Link>에서 이어진다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 조건을 바꾸면 결과가 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 100MW 센터를 300MW로 키우면 공급 요청 시한은 언제로 당겨질까? (답: 30만kW 이상은 사용 4년 전이라 T−48개월, 7절)
          </p>
          <p className="leading-7">
            4절의 변전소에서 기존 부하가 70MW가 아니라 50MW라면, 변압기 한 대 고장 때 100% 아래를 지키는 신청 상한은 몇 MW일까? (답: 100 − 50 = 50MW 미만, 4절)
          </p>
          <p className="leading-7">
            통보서를 받은 사업자가 1년 안에 사용 신청을 하지 못하면 어떻게 될까? (답: 유효기간은 발급일부터 1년이다. 다만 만료 전에 천재지변이나 그 밖의 불가피한 사유로 신청하지 못했다면 장관이 1년 범위에서 한 번 연장할 수 있고, 연장을 받으려면 만료 2개월 전까지 신청해야 한다(고시 제24조 제5항). 신청 내용이 통보서와 다르면 무효가 되어 다시 신청해야 한다, 2절과 8절)
          </p>
        </div>
      </section>
    </>
  );
}
