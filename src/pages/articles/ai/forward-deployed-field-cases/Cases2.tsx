import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import SourceLine from "./SourceLine";
import { FDE_PHOENIX_1970_SHORT } from "./viz/phoenix.shorts";
import { HEAD_OBJECTORS, HEAD_EIGHTY, HEAD_LOGS } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(real-data) → 2(objectors) → 3(eighty-percent) → 4(read-logs). 숫자는 ../forward-deployed-field-cases.tsx 머리 주석. */
export default function Cases2() {
  return (
    <>
      <section id="real-data" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 첫 실데이터가 설계를 깨는 날, 그리고 데이터가 없는 날</h2>
        <ShortExplainer spec={FDE_PHOENIX_1970_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            비누 가네시는 2013년에 Palantir에서 거래 저장소 Phoenix를 만드는 팀에 있었고, 이 일을 자기 실수담으로 적었다. 설계만 보면 말끔한 편이었다. 보존 기간이 지난 자료를 쉽게 지우도록 시간을 10분 단위 구간으로 나눠 쌓는 방식인데, 필요한 보존 기간은 전해 들은 요구에서 따온 것이다. 팀이 통제하는 모든 환경에서는 명세대로 움직였다고 한다.
          </p>
          <p className="leading-7">
            그런데 한 대형 금융기관에 올리자 실제 금융 데이터에는 시험 자료에 없던 구멍이 있었다. 시각이 비어 있는 행이 컴퓨터가 시각 0으로 읽는 기준일인 1970년 1월 1일로 읽혔고, 보존 로직은 그날부터 지금까지의 10분 구간을 전부 요청했다. 본인이 기억하는 숫자는 키 공간 약 230만 개, 파일 핸들당 약 5MB, 서버가 메모리 부족으로 죽은 뒤 다시 띄우려면 필요한 램 14TB다.
          </p>
          <p className="leading-7">
            다만 이 숫자는 본인의 기억이라 크기보다 방향으로만 읽는다. 강연을 요약한 페이지가 230만에 5MB를 곱하면 약 11.5TB라 나머지는 설명이 안 된다고 직접 짚어 두었기 때문이다.</p>
          <p className="leading-7">
            가네시가 꼽는 원인은 사용자 조사 부족이 아니다. 명세도 있었고 금융기관이 자료를 어떻게 두는지도 읽어 두었지만, 시스템이 고객의 실제 데이터로 도는 동안 한 번도 그 건물 안에 서 보지 못했다는 것이다. 고객 쪽 운영이 멎은 뒤 수습하러 비행기를 타고 다니다가 그는 현장 엔지니어가 되었는데, 복구에 걸린 기간은 글에 나오지 않는다.
          </p>
        </div>
        <SourceLine kind="당사자 1인칭(본인 실수담)">
          비누 가네시, Latent Space 기고(2026-09-12)와 같은 내용의 강연 요약 페이지, 2026-12-25에 직접 읽음. 숫자는 본인 기억이고 강연 영상 원문은 열지 못함.
        </SourceLine>
        <div className={PROSE}>
          <p className="leading-7">
            값이 같은 두 열도 같은 종류의 문제다. 콘스탄틴은 두 열이 완전히 같은 값을 가졌을 때, 같은 센서 출력의 복사본이라면 하나를 지워도 되지만 서로 다른 센서가 이번 실행에서 우연히 같은 값을 냈다면 지우면 안 된다고 쓴다. 그 차이는 데이터에 없고 기계를 아는 사람에게 물어야만 알 수 있다는 것이 그녀의 결론이다.</p>
          <p className="leading-7">
            같은 글에는 항공우주 제조사가 품질 시험 결과를 손으로 쓴 서식의 스캔 PDF로 보관한다는 전언도 나오는데, 직접 본 것이 아니라 들은 이야기라고 밝힌다.
          </p>
          <p className="leading-7">
            데이터가 아예 없으면 만드는 수밖에 없다. 창고 카메라 영상으로 안전과 점검을 감시하는 스타트업의 첫 기술 직원이던 Bazyl Horsey는 정부 인접 프로젝트에서 폭발성 가루를 영상으로 감지해 달라는 요구를 받았다. 연습 삼아 쏟아 볼 물질이 아니니 색 모래 100파운드를 사서 바닥에 뿌리고 하루 종일 쓸고 다녔고, 그동안 팀원들이 카메라 스트림을 녹화해 그날 안에 학습용 데이터가 생겼다고 한다.
          </p>
          <p className="leading-7">
            안전 사고 장면은 더 직접적이었다. 실제처럼 보이는 사고 영상이 필요하자 본인이 박스를 높이 쌓아 들고 일부러 넘어져 갈비뼈에 멍이 들었다고 쓴다. 같은 글에 따르면 사고의 90% 넘게가 고객 현장의 전원과 망과 장비에서 나왔는데도 가동 책임은 전부 그가 졌고, 보안 담당과 팀 육성과 코드 검토와 전략까지 한꺼번에 맡아 힘들었다. 기능을 세 번 만들면 안정된 제품으로 넘긴다는 원칙도 같은 글에서 나온다.
          </p>
        </div>
        <SourceLine kind="당사자 1인칭 두 건">
          콘스탄틴(2024-09)과 Bazyl Horsey의 블로그 글, 둘 다 2026-12-25에 직접 읽음. 사건의 시기와 숫자는 본인 서술이다.
        </SourceLine>
      </section>

      <section id="objectors" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 반대하는 사람에게는 이유가 있었다</h2>
        <ShortExplainer spec={HEAD_OBJECTORS} />
        <div className={PROSE}>
          <p className="leading-7">
            가네시가 이전에 다닌 스타트업에서 겪은 일이다. 한 고객이 하루에 약 1TB를 S3에 쌓았고, 엔지니어링 팀은 파이프라인과 계산과 데이터 비용을 줄이려고 CSV 대신 Parquet을 쓰자는 안을 냈는데 데이터 품질 담당자 한 사람이 약 1년 동안 이전을 막았고 반대 이유는 번번이 바뀌었다. 저장 비용이 준다, 계산이 준다, 파이프라인이 빨라진다는 논거를 들이밀어도 소용이 없었다.
          </p>
          <p className="leading-7">
            그러다 FDE 한 사람이 그녀 옆자리에서 일하는 모습을 보게 됐다. 그녀는 S3의 CSV를 윈도 노트북으로 받아 더블클릭해서 열고 눈으로 행을 훑었는데, 그것이 그 회사의 데이터 품질 검사였다. 그때 Parquet에는 그렇게 열어 볼 기본 뷰어가 없었으니, 제안은 그녀의 유일한 검사 도구를 빼앗고 아무것도 돌려주지 않는 일이었던 셈이다. 팀은 그날 밤 Parquet 뷰어를 만들었고 이전은 이틀 뒤에 승인되었다.
          </p>
          <p className="leading-7">
            가네시는 기억을 더듬어 파이프라인 실행이 17시간에서 약 2시간이 되었다고 적지만 확실하지는 않다고 덧붙인다. 이 장면에서 포기한 것은 논리로 이기려던 일이었다. 반대하는 사람은 고집을 부린 것이 아니라 일을 하게 해 주는 한 가지를 지키려 했던 것이다. 다만 본인에게는 너무 당연해서 면담에서 말할 필요를 느끼지 못했으니 이유가 나오지 않았다.
          </p>
        </div>
        <SourceLine kind="당사자 1인칭(기고와 강연 요약 둘이 같은 내용)">
          가네시 Latent Space 기고(2026-09-12), 2026-12-25에 직접 읽음. 이 일은 Palantir가 아닌 이전 스타트업의 일화다.
        </SourceLine>
        <div className={PROSE}>
          <p className="leading-7">
            결과물이 쓰이지 않은 반대 방향의 예도 같은 시기의 글에 있다. 콘스탄틴이 파견된 고객사에는 데이터 과학 부서가 있었는데, 열 명쯤이 일해서 만드는 것이 위험 점수 하나였고 그 점수는 다른 부서로 넘어갔다. 그 부서장은 확률을 믿지 않아서(그녀의 표현으로는 모든 일을 "그렇거나 아니거나"로만 말했다고 한다) 점수를 쓰레기통에 던졌고, 열 명의 산출물은 회사에 아무 영향도 주지 못했다고 한다. 이 일이 어떻게 풀렸는지는 글에 없다.
          </p>
        </div>
        <SourceLine kind="당사자 1인칭">
          콘스탄틴(2024-09), 2026-12-25에 직접 읽음.
        </SourceLine>
      </section>

      <section id="eighty-percent" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 80% 완료가 가리키는 것</h2>
        <ShortExplainer spec={HEAD_EIGHTY} />
        <div className={PROSE}>
          <p className="leading-7">
            밀로스 만디치는 스타트업에서 고객 열 곳을 병렬로 맡은 현장 엔지니어로서 2025-12 뉴스레터에 한 주를 적었다. 그 주 구축 중이던 것 하나가 보험사의 문서 처리 파이프라인이었고 "80% 완료"였지만, 그 80%는 정상 경로의 이야기였다. 남은 것은 형식이 틀린 문서, 있다가 없다가 하는 필드, 손으로 쓴 주석에 약한 OCR, 해상도가 낮은 스캔 PDF 같은 것들이다.
          </p>
          <p className="leading-7">
            그 주에 그가 한 일은 지시문을 조정하는 데 몇 시간을 쓰고 시험 표본을 늘려 아직 못 본 실패를 찾는 것이었고, 스스로는 "개념 증명은 마술이고 운영은 배관"이라고 말한다. LinkedIn의 제품 개발팀도 생성형 AI 제품을 만든 회고(2024-04)에서 같은 모양을 숫자로 적는데, 첫 달에 기본 경험의 80%를 만들고 그다음 넉 달을 95%를 넘기려는 싸움에 썼으며 품질 점수는 처음에 급히 오르다가 곧 정체되었다고 한다.
          </p>
          <p className="leading-7">
            같은 글에서 눈에 띄는 대목은 출력 형식이다. 모델이 도구 호출용 변수를 YAML로 내놓게 했더니 약 10%가 형식이 틀렸고, 다시 시키면 지연과 GPU 비용이 늘어서, 틀린 흔적을 유형별로 분석해 고쳐 주는 방어적 파서를 직접 만들어 오류를 약 0.01%로 줄였다고 한다. 평가는 사내 언어학자 팀이 하루 최대 500건의 대화를 채점하는 체계로 돌렸는데, 이쪽은 현장 엔지니어가 아니라 제품 팀의 회고다.
          </p>
        </div>
        <SourceLine kind="당사자 1인칭 + 제품팀 회고">
          FDE Hub "What FDEs Actually Do All Week"(2025-12-09)와 LinkedIn Engineering "Musings on building a Generative AI product"(2024-04-25), 둘 다 2026-12-25에 직접 읽음.
        </SourceLine>
        <div className={PROSE}>
          <p className="leading-7">
            이 장면을 다온부품유통에 대입해 진척을 어떻게 보고할지 손으로 따라가 보자. 이 숫자는 모두 지어낸 것이고 실제 사례의 모양만 빌렸다.
          </p>
        </div>
        <CalculationWalkthrough
          title="진척을 정답률이 아니라 예외 유형 수로 보고하기 (가정, 다온부품유통)"
          question="시연 20건에서는 다 맞던 추천이 정답 사례 60건에서는 22건 틀렸다면 진척은 몇 %이고 어떻게 보고하나?"
          scope="건수와 유형별 분포는 모두 설명용 가정이다. 실제 사례(보험사 문서 처리, LinkedIn)에서 가져온 것은 정상 경로가 80%였다는 모양뿐이다."
          steps={[
            { label: "시연 20건 정답률", expression: "20 ÷ 20", result: "100%", reason: "시연에 쓴 건수는 모두 정상 경로였다고 가정한다." },
            { label: "정답 사례 60건 정답률", expression: "(60 − 22) ÷ 60", result: "63.3%", reason: "표본을 늘리자 처음 보는 예외가 나왔다." },
            { label: "틀린 22건을 유형으로 나눔", expression: "9 + 8 + 5", result: "세트 품번 9, 부분 입고 8, 금지 공급사 메모 5", reason: "유형 셋이 22건을 모두 설명한다고 가정한다." },
            { label: "세트 품번 유형만 해결한 뒤", expression: "(60 − 13) ÷ 60", result: "78.3%", reason: "틀린 건이 22에서 8 + 5 = 13으로 줄었다." },
            { label: "유형 기준 진척", expression: "1 ÷ 3", result: "33.3%", reason: "예외 유형 셋 중 하나를 풀었다는 말이 정답률보다 남은 일의 크기를 잘 알려 준다." },
          ]}
          conclusion="정답률 78%라고만 말하면 나머지 22%가 얼마나 어려운지 알 수 없다. 예외 유형 셋 중 하나를 풀었다고 보고하면 남은 일이 무엇이고 몇 개인지가 같이 전해진다."
          caveats={["유형마다 풀기 어려운 정도가 같지 않다. 33.3%는 일의 양이 아니라 가짓수이므로 진척 보고의 시작점으로만 쓴다."]}
        />
      </section>

      <section id="read-logs" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 평가 지표는 대화를 읽는 데서 나왔다</h2>
        <ShortExplainer spec={HEAD_LOGS} />
        <div className={PROSE}>
          <p className="leading-7">
            평가 자문가 하멜 후세인이 자기 고객의 일로 소개한 사례다. 아파트 임대 안내 AI 비서를 만드는 회사의 창업자 팀은 AI와 이용자의 대화를 한 건씩 보여 주는 간단한 열람 화면을 만들고 그 옆에 자유 메모 칸을 두었다. 수십 건을 읽고 나니 "2주 뒤에 투어 일정 잡자" 같은 날짜 표현에서 번번이 틀리고 있었고 실패율이 66%였다.
          </p>
          <p className="leading-7">
            그다음은 새 도구 없이 이어졌다. 메모를 스프레드시트 한 줄씩에 옮기고 실패 유형을 붙여 세었더니 대화 흐름, 사람에게 넘겨야 할 때 못 넘기는 것, 일정 변경 세 가지가 문제의 60% 이상이었다. 날짜 처리에 전용 시험을 붙여 고쳤더니 날짜 성공률이 33%에서 95%로 올랐는데, 고칠 거리가 많아 고치는 데만 몇 주가 걸렸다고 한다.
          </p>
          <p className="leading-7">
            포기한 것은 "도움이 되는가" 같은 일반 지표 대시보드를 올리는 일이었고, 후세인은 그런 대시보드가 근거 없는 측정의 안도감만 준다고 말한다. 평가가 지표 목록을 고르는 일이 아니라 기록을 읽는 일에서 시작한다는 순서가 이 장면에 그대로 보인다. 원문은 실패율 66%와 성공률 33%를 그대로 적었는데, 합이 100이 아닌 것은 반올림 차이로 보이니 숫자는 대략으로 받는다.
          </p>
        </div>
        <SourceLine kind="자문가 회고(고객 사례를 자문가가 서술)">
          하멜 후세인 "A Field Guide to Rapidly Improving AI Products"(2025-03-24), 2026-12-25에 원문을 직접 읽음. 고객 팀이 직접 쓴 글이 아니고 숫자는 자문가의 소개다.
        </SourceLine>
        <ProgressiveDetail
          title="이 장면이 위 사례와 같은 쪽을 가리키는 이유"
          preview="요구서 대신 현장을 읽었다는 점에서 앞의 조립 라인, Parquet 장면과 같다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              조립 라인 옆에 앉는 것, 반대하는 사람의 노트북을 보는 것, 대화 기록을 한 건씩 읽는 것은 모두 설명하기에는 너무 당연해서 아무도 말하지 않는 사실을 눈으로 확인하는 방법이다. 어느 쪽도 새 모델이나 새 도구가 필요하지 않았고, 다음 일을 정한 것은 읽고 나서 세어 본 숫자였다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>
    </>
  );
}
