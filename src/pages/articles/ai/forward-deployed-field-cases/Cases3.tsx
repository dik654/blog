import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import SourceLine from "./SourceLine";
import { FDE_EXIT_LAYERS_SHORT } from "./viz/exit.shorts";
import { FDE_NINE_SECONDS_SHORT } from "./viz/nine.shorts";
import { HEAD_LOOP, HEAD_BAD } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 5(production) → 5(product-loop) → 6(bad-ends) → 6(exit). 숫자는 ../forward-deployed-field-cases.tsx 머리 주석. */
export default function Cases3() {
  return (
    <>
      <section id="production" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 시연에 없던 것이 운영에 있었다: 9초와 챗봇의 약속</h2>
        <ShortExplainer spec={FDE_NINE_SECONDS_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            자동차 소프트웨어 회사 PocketOS의 창업자 제러미 크레인은 2026년 4월의 한 금요일에 겪은 일을 글로 남겼고, The Register가 2026-04-27에 호스팅 업체의 반응과 함께 전했다. 코딩 에이전트(본인이 적기로는 Cursor에서 Claude Opus 4.6을 쓰는 중이었다)가 시험 환경의 자격 증명 불일치를 고치다가 관련 없는 파일에서 API 토큰을 찾아 운영 볼륨을 삭제하는 호출을 보냈고, 걸린 시간은 9초였다고 한다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            토큰은 원래 도메인을 추가하고 지우는 용도로 만든 것이었지만 권한 범위는 모든 작업이었고, 삭제 전에 확인 절차도 없었다. 게다가 이 호스팅 업체는 볼륨 단위 백업을 같은 볼륨에 저장하는 방식이라 백업도 함께 사라졌다고 한다. 업체 대표는 처음에는 인증된 호출이면 받아들이는 것이 설계라고 답했다가, 일요일 저녁에 직접 나서 한 시간 안에 데이터를 복구했고 오래된 엔드포인트에 빠져 있던 지연 삭제 장치를 붙였다고 밝혔다.
          </p>
          <p className="leading-7">
            책임을 두고는 말이 엇갈린다. 창업자는 에이전트 도구 제공사와 호스팅 업체를 함께 지적하면서 범위 없는 토큰이 자기 쪽 노출이었다는 점은 인정했고, 한 외부 경영자는 사람의 실수가 여럿이라 "AI 탓"으로 돌리면 안 된다고 논평했다. 현장 엔지니어가 한 일이 아니라 고객이 직접 겪은 사고다. 그래도 권한 범위와 삭제 유예와 백업 위치를 시연이 아니라 운영 기준으로 다시 보는 일이 현장 배치의 몫임을 보여 주는 장면으로 읽는다.
          </p>
        </div>
        <SourceLine kind="2차 보도(당사자 글과 업체 해명의 재인용)">
          The Register, 2026-04-27, 2026-12-25에 직접 읽음. 에이전트가 무엇을 했는지는 창업자의 서술이고 업체는 일부를 다르게 설명했다.
        </SourceLine>
        <div className={PROSE}>
          <p className="leading-7">
            말 한 줄이 회사의 공식 약속이 된 사례도 있다. 2022-11-11, 할머니를 잃은 한 승객이 항공사 웹사이트의 챗봇에게 사별 할인 운임을 물었고, 챗봇은 이미 여행했어도 발권 후 90일 안에 서식으로 신청하면 된다고 답했다. 승객은 그 말을 믿고 정가 항공권을 샀지만, 같은 사이트의 다른 페이지에는 이미 끝난 여행에 사별 운임이 적용되지 않는다고 적혀 있었던 것이다.
          </p>
          <p className="leading-7">
            항공사는 환불을 거절했고 분쟁 해결 재판소에서는 챗봇이 별개의 법적 주체라서 자기 행동에 스스로 책임이 있다고 주장했다. 재판소 위원은 이를 놀라운 주장이라 평하며 챗봇도 웹사이트의 일부이고 정적 페이지든 챗봇이든 사이트에 있는 정보에 책임이 있다고 판단해, 정가 운임 1,630.36달러와 사별 운임의 차액 812달러를 배상하라고 명했다. 앞 사례처럼 이 일도 현장 엔지니어의 일이 아니라 고객 접점에 모델을 놓은 회사의 일이다.
          </p>
        </div>
        <SourceLine kind="2차 보도">
          CBC News, 2024-02-15, 2026-12-25에 직접 읽음. 판정문 원문은 접속이 막혀 열지 못했고 금액과 인용은 이 기사의 서술을 따랐다.
        </SourceLine>
      </section>

      <section id="product-loop" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 우회가 제품이 되는 길과 사라지는 길</h2>
        <ShortExplainer spec={HEAD_LOOP} />
        <div className={PROSE}>
          <p className="leading-7">
            첫 장면에서 현장 엔지니어가 마지막으로 한 일은 한 문단을 올리는 것이었는데, 이를 글로 정리한 제품 쪽 필자의 권고는 단순하다. 우회를 만들었으면 그것을 제품으로 만들 이유를 한 문단으로 PM에게 보내라는 것이다. 이 패턴을 처음 보는 사람은 대개 현장의 그 엔지니어이니 다른 사람이 알아채 주기를 기다리면 안 된다는 이유를 붙인다. 대신 제품 쪽도 곧 나올 기능을 알려 줘서 현장이 같은 것을 두 번 만들지 않게 해야 한다.
          </p>
          <p className="leading-7">
            이 올림이 제도가 아니라 사람에게 달려 있던 때도 있었다. 가네시가 적은 초기 Palantir에서는 현장에서 쓴 기능이 제품 개발 쪽에 닿는 길이 정해진 절차가 아니라 관계였다. 어느 현장 엔지니어가 어느 제품 엔지니어를 아느냐에 따라 현장의 좋은 발견이 플랫폼에 들어가기도 하고 버려지기도 했다고 한다.</p>
          <p className="leading-7">
            가네시는 그 뒤 소프트웨어 엔지니어를 현장 엔지니어로 순환시키는 Frontline 제도를 이끌었고(250명가량이 거쳤다고 적는다), 글은 이 사건에서 그 제도로 이어지는 흐름으로 쓰였다.
          </p>
          <p className="leading-7">
            두 쪽을 나란히 놓아 보자. 방산 스타트업 Vannevar Labs는 시제품 14개 중 3개를 제품팀으로 옮기고 2개를 접었다고 하고, PostHog의 현장팀은 질문을 참조와 교훈과 절차서로 올려 제품 수정으로 이었다고 한다. 반대편에는 24명 설문에서 운영 코드를 쓰는 17명 중 코드가 핵심 제품으로 돌아간다고 답한 사람이 4명뿐이었다는 결과가 맞서 있다. 세 가지 모두의 자세한 숫자와 한계는 <Link to="/cs/ai/forward-deployed-engineering-role">직무 글</Link>의 6절과 8절에 있다.
          </p>
          <p className="leading-7">
            Bazyl Horsey가 쓴 기준이 가장 현실적이다. 같은 것을 세 번 만들면 안정된 제품으로 넘기라는 것이고, 고객에게서 들은 컴플라이언스와 지표와 가동 책임도 제품이 풀어야 할 요구로 받았다고 한다. 이 규칙이 모든 회사에 맞지는 않겠지만, 올릴지 말지를 감이 아니라 횟수로 정한 예다.
          </p>
        </div>
        <SourceLine kind="당사자 1인칭 세 건과 회사 글 둘">
          FDE Hub 게스트 글(2026-08-25), 가네시 기고(2026-09-12), Bazyl Horsey 블로그, Vannevar Labs(2024-08)와 PostHog(2026-12-10) 회사 글, FDE Hub 설문(2026-10). 모두 2026-12-25에 직접 읽음.
        </SourceLine>
      </section>

      <section id="bad-ends" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 끝이 좋지 않았던 프로젝트들</h2>
        <ShortExplainer spec={HEAD_BAD} />
        <div className={PROSE}>
          <p className="leading-7">
            이 직무를 알리는 글에는 성공 사례가 많으니 반대쪽도 같은 비중으로 두어야 균형이 잡힌다. 버즈피드 뉴스는 2016-05에 Palantir의 내부 문서와 관계자 인터뷰를 바탕으로 이 회사가 놓친 고객들을 보도했고, 아래 두 장면이 거기서 온 것이다. 문서가 유출된 것이라 "보도된 내부 자료"로 읽어야 하며 회사가 일부를 다르게 설명한 대목도 있다. 고객의 이름과 계약 금액 같은 세부는 당사자가 밝힌 것이 아니어서 적지 않았다.
          </p>
          <p className="leading-7">
            첫 장면은 한 카드사의 보안 프로젝트다. 2015-04에 Palantir 직원들에게 돌았던 내부 메일은 이 카드사가 6개월 시범을 포함한 18개월의 사이버 보안 작업 끝에 떠났다고 알린다. 영업개발 담당자는 "첫날부터 사용자가 붙는 제품을 만들고 성과를 내기가 힘들었다"고 적었다.
          </p>
          <p className="leading-7">
            토요타에서 빌린 "왜를 다섯 번 묻는" 사후 분석의 결론은 그 카드사 자신의 하드웨어와 경영진의 지원 부족이었고 담당 관리자들은 "시야가 좁다"고 평가했다. 원인이 전부 고객 쪽에 있다는 결론은 다음에 무엇을 바꿀지 알려 주지 않는다는 것이 이 장면의 한계다(이 글의 해석).
          </p>
          <p className="leading-7">
            둘째 장면은 소비재 회사들의 데이터 공유 연합이다. 그중 한 회사는 2014-07에 시범에 들어갔고, 2016-01에 해마다 가격이 오르는 5년 계약에 서명하지 않았다.
          </p>
          <p className="leading-7">
            같은 연합의 다른 소비재 회사는 2015년 초 12주 시범을 마치고도 1년 뒤에 구속력 있는 계약을 망설였는데, 내부 메모가 전하는 이유 중 하나는 직접 더 싸게 할 수 있는지 보려는 것이었다. 기사에는 이 연합에서 2015년에는 가치를 보지 못했다고 말한 회사 임원도 나온다.
          </p>
          <p className="leading-7">
            Palantir 쪽은 이 연합이 여전히 살아 있는 프로젝트이고 올해 새 고객이 있다고 답했고, 연합에 참여한 소비재 회사 한 곳의 대변인은 지금도 거래하는 좋은 관계라고 밝혔다. 이 장면에서 읽히는 것은 시범의 성공 기준과 본계약의 가격을 시범 전에 맞추지 않으면 시범이 끝난 날 협상이 다시 시작된다는 점이다(이 글의 해석). 시범을 어떤 조건으로 끝낼지를 시작 전에 정하는 일은 <Link to="/cs/ai/field-project-twelve-weeks">12주 글</Link>이 12주 일정 속에서 다룬다.
          </p>
        </div>
        <SourceLine kind="2차 보도(유출된 내부 자료 기반)">
          BuzzFeed News "Inside Palantir, Silicon Valley's Most Secretive Company"(2016-05), 2026-12-25에 직접 읽음. 회사의 반론이 같은 기사에 실려 있다.
        </SourceLine>
      </section>

      <section id="exit" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 나갈 때 무엇이 따라 나오는가</h2>
        <ShortExplainer spec={FDE_EXIT_LAYERS_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            2017년 버즈피드 뉴스는 뉴욕 경찰청과 Palantir 사이의 분쟁을 단독 보도했다. 경찰청은 이 회사와 계약을 끊고 IBM 제품과 자체 소프트웨어를 묶은 새 시스템으로 옮기려 했는데, 업체가 지난 몇 년간 쌓은 분석을 새 시스템으로 옮기는 일에서 틀어졌다. 위 그림의 세 층을 놓고 오간 요청을 따라가 보자.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            보도에 따르면 경찰청은 2월에 분석 사본과 그것을 새 시스템 형식으로 바꾸는 "변환 열쇠"를 요청했다. 5월에 업체가 파일을 보냈지만 변환법은 자기 지식재산이 드러난다며 주지 않았고, 경찰청이 번역을 대신 해 달라고 하자 6월에 읽을 수 있는 파일이 왔다.
          </p>
          <p className="leading-7">
            그러나 경찰청이 검토해 보니 그 파일에는 원래 넣은 데이터뿐이고 분석이 빠져 있었다고 한다. 업체는 데이터와 분석을 열린 형식으로 언제든 제공한다고 밝혔고 경찰청은 논평을 거절했으며, 기사 시점에는 다툼이 해결되지 않았다.
          </p>
          <p className="leading-7">
            이 장면의 쟁점은 경찰청이 넣은 원자료가 아니라 그 위에 쌓인 분석과 연결·규칙의 소유와 반출 형식이다. 계약 후에도 영구 라이선스로 옛 소프트웨어를 볼 수는 있지만 두 시스템을 오가야 하고 업그레이드와 지원을 못 받는 불편이 남는다고 기사는 짚는다.
          </p>
          <p className="leading-7">
            같은 기사에는 이 업체가 경찰청 계정에 배치한 현장 인력이 로스앤젤레스 경찰청보다 훨씬 적었고 경찰 고위층과의 접점도 거의 없었다는 내부 이메일이 있다. 나갈 때의 분쟁이 현장 관계가 얕았던 사정과 이어진다고 읽을 수도 있지만 기사가 그렇게 이은 것은 아니다.
          </p>
        </div>
        <SourceLine kind="2차 보도(한쪽 주장과 업체 반론)">
          BuzzFeed News, 2017-06-28, 2026-12-25에 직접 읽음. 해결 여부는 기사 이후를 확인하지 못했다.
        </SourceLine>
        <div className={PROSE}>
          <p className="leading-7">
            떠난 뒤에도 고객이 혼자 돌릴 수 있게 하는 방법 하나가 에어갭(폐쇄망) 환경의 신뢰성 자문 글에 있다. 알렉스 에베를뢰프는 방산 고객 여러 팀과 9시간, 20명 넘는 엔지니어와 한 워크숍을 정리했는데, 그 시스템은 개발팀이 지표와 로그를 볼 수 없어 문제를 보안 전화로만 해결한다. 일주일짜리 장애 뒤에 자문가가 합류해 나온 아이디어는 운영자가 직접 보는 상태 화면, 이메일 경보, 미리 만든 복구 스크립트, 자주 나는 오류의 자동 복구였다.
          </p>
          <p className="leading-7">
            전화로 풀어야 한다는 제약은 오류 코드를 바꿨다. "작업 실패" 대신 모듈과 동작을 가리키는 짧은 코드를 달아, 운영자가 불러 주면 곧바로 원인을 말할 수 있게 한다. 실시간 모니터링이 안 되니 압축한 지표 묶음을 운영자가 USB로 내보내고, 로그는 정규식으로 가명 처리해 필요하면 되돌릴 수 있게 하자는 안이다. 자문가가 쓴 워크숍 정리라서 실제로 구현해 얼마나 나아졌는지는 글에 없다.
          </p>
          <p className="leading-7">
            PostHog의 현장팀이 쓰는 인계 방식도 같은 쪽을 향한다. 무엇을 만들었고 누가 승인했으며 다음은 무엇이고 고객 쪽 핵심 인물은 누구인지를 고정된 질의로 뽑아 인계 보고서로 쓰는데, 한 엔지니어가 휴가를 가자 다른 엔지니어가 이 보고서로 그 고객을 이어받았다고 한다(회사 글의 한 구성원 인용이다).
          </p>
        </div>
        <SourceLine kind="자문가 회고와 회사 글">
          알렉스 에베를뢰프 "Reliability Engineering for Air-Gapped Systems"(2026-04-03), PostHog(2026-12-10). 2026-12-25에 직접 읽음. 앞의 것은 비밀 유지 계약 아래의 자문이라 고객 이름이 없다.
        </SourceLine>
      </section>
    </>
  );
}
