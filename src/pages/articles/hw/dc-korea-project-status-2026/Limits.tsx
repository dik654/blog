const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const OPENED = [
  { label: "SK텔레콤 뉴스룸 · 울산 AI 데이터센터 기공식(2025-08-29)", note: "건설 계약 2025-06, GW급 확장 MOU, 공랭·수랭 혼합, 랙당 전력 설명 확인. MW·투자액은 없음" },
  { label: "관계부처 합동 · 현장중심 기업투자·혁신 지원방안(2026-12-09)", note: "울산 평가 신속 처리, 인허가는 평가서 제출 뒤 신청 가능, 당진 석문산단 업종·용적률 변경 목표 확인" },
  { label: "과학기술정보통신부 · 국가 AI 컴퓨팅 센터 착공 보도자료(2026-08-03)", note: "해남 착공식, 2028년까지 AI 반도체 1.5만 장 확인. MW·전력·용수는 이 자료에 없음" },
  { label: "삼성SDS 뉴스룸 · 국가 AI 컴퓨팅 센터 착공(2026-08-03), 구미 MOU 소식(2026-01-08 게시)", note: "총사업비 2조 5천억·2028년 준공 목표, 구미 60MW·4,273억·2029-03 확인" },
  { label: "지디넷코리아 · 국가 AI 컴퓨팅 센터 착공 현장(2026-08-03)", note: "수전 40MW·전기 사용 신청·용수 관로 계획·2027년 기존 센터 선제공 확인(보도 기준)" },
  { label: "새만금개발청 보도자료 2건(2026-12-18 투자협약, 2026-12-23 건축허가)", note: "100MW→165MW, 건물·GPU 투자액, 약 10조, 착공 2027-03, 대지·연면적 확인" },
  { label: "코리아중앙데일리 · 동해 GS AI 데이터센터 착공(2026-11-29)", note: "2.4GW, 첫 100MW 2028 2분기, 1차분 15조 원, 평가 완료 설명 확인(보도 기준)" },
  { label: "산업통상부 · 3대 메가프로젝트 국민보고회 자료(2026-06-29)", note: "8.4GW, 18.4GW, 약 550조 원 확인" },
  { label: "코리아중앙데일리 · 스타게이트 코리아 1년째 제자리(2026-09-07)", note: "삼성SDS·SK텔레콤·오픈AI의 진술과 익명 업계 관계자 진술 확인(보도 기준)" },
  { label: "LG유플러스 보도자료(2026-06-08)", note: "파주 200MW 확정, 1동 2027-06 예정, 완판, 직접 수랭 24% 확인(사업자 주장)" },
  { label: "뉴시스 · 포항 광명산단 AI 데이터센터 착공(2026-07-20)", note: "40MW, 약 2조 원, 2027 준공 예정, 260MW 2차분, 투자사·시공사 확인(보도 기준)" },
  { label: "주간경향 · 아파트 옆 데이터센터(2026-10-26)", note: "독산동 4.98MW·분쟁 경과, 영등포 양평동, 무안 오룡지구 확인(보도 기준)" },
];

/** 본문 대응: 10(sources) → 11(prediction-questions). */
export default function Limits() {
  return (
    <>
      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 직접 열어 본 것과 열지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            2026년 12월 25일에 아래 자료를 직접 열어 날짜와 숫자를 대조했습니다. 일부 페이지는 요약 도구를 거쳐 읽었기 때문에 핵심 숫자는 표의 설명에 적은 범위까지만 믿어야 하고, 3~8절의 계산에 쓴 숫자는 이 자료의 값을 그대로 옮겼으며 나눗셈과 비율만 직접 한 계산입니다.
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
            <li className="list-disc">울산 사업의 MW와 가동 목표, 정부 대책의 울산 사업이 SK 사업의 확장분인지.</li>
            <li className="list-disc">해남 센터의 전기 사용 신청 이후 상태와 용수 관로 공정, 동해의 계통영향평가 결과 문서.</li>
            <li className="list-disc">구미 센터의 착공 여부, 포항 사업의 오픈AI·삼성과의 관계, 스타게이트 코리아의 2026년 9월 이후 변화.</li>
            <li className="list-disc">파주 외 수도권 사업의 현황(고양·김포의 착공신고 반려와 행정심판은 기사마다 연도가 어긋나 쓰지 않았습니다), 마이크로소프트·구글·AWS의 국내 투자 발표 원문.</li>
            <li className="list-disc">인공지능 데이터센터 특별법 시행령(면제 용량)과 입법예고 여부.</li>
            <li className="list-disc">이 글의 MW는 대부분 수전 용량인지 IT 부하인지 구분이 없어서 서로 더하거나 비교하지 않았습니다.</li>
          </ul>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과가 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            새만금의 건물 투자액만 보고 MW당 비용을 구했는데, 같은 사업의 GPU 투자 약 2.2조 원을 더하면 값은 어떻게 되나요? (답: 건물과 GPU 합 약 4.879조 ÷ 165MW로 약 296억 원/MW가 되고, 무엇을 포함했는지에 따라 같은 사업이 두 배 가까이 다른 값이 나옵니다, 8절)
          </p>
          <p className="leading-7">
            동해 첫 100MW 건물이 2028년 2분기로 한 해 늦어지면 첫 건물이 계획 2,400MW에서 차지하는 비율은 바뀌나요? (답: 비율은 약 4.2%로 그대로이고 바뀌는 것은 가동 날짜이며, 계획 전체의 일정은 이 글에서 단정하지 않습니다, 6절)
          </p>
          <p className="leading-7">
            2027년 3월 특별법이 시행되면 표의 사업들이 모두 평가를 면제받나요? (답: 면제는 수도권을 뺀 지역의 인공지능 데이터센터에 한정되고 면제 용량은 시행령이 정하는데 이번에 시행령을 확인하지 못해 알 수 없습니다, 9절)
          </p>
        </div>
      </section>
    </>
  );
}
