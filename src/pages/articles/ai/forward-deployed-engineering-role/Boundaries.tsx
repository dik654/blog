import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { HEAD_NEIGHBORS, HEAD_PAIR } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(neighbors) → 2(pair). 숫자는 ../forward-deployed-engineering-role.tsx 머리 주석. */
export default function Boundaries() {
  return (
    <>
      <section id="neighbors" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 비슷해 보이는 직무와 갈리는 곳</h2>
        <ShortExplainer spec={HEAD_NEIGHBORS} />
        <div className={PROSE}>
          <p className="leading-7">
            고객을 만나고 코드를 쓰는 직무는 이미 여럿 있어서 이름만으로는 구분이 안 된다. 자료들이 거듭 드는 구분선은 셋이다. 고객 인프라 위에 운영 코드를 직접 쓰는가, 산출물 목록이 아니라 고객의 업무 결과로 평가받는가, 현장에서 배운 것이 제품으로 돌아가는가.
          </p>
          <p className="leading-7">
            이 선들을 이웃 직무에 대 보면 갈리는 모양이 보인다. 영업 엔지니어는 계약을 따내는 것이 목표라 시연과 시제품에 머물고 할당량을 지는 경우가 많다. 솔루션 아키텍트는 설계와 조언이 중심이어서 고객 인프라에 코드를 거의 쓰지 않은 채 익명화했거나 오프라인으로 뽑은 자료로 개념 증명을 만든다(OpenAI의 경우를 전한 오로스의 글, 2025-08). 컨설턴트나 통합 업체는 고객이 정한 명세를 받아 만들기 때문에 결과를 약속하기가 어렵다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">직무</th>
                <th className="py-2 pr-3">운영 코드</th>
                <th className="py-2 pr-3">책임지는 것</th>
                <th className="py-2">제품으로 돌아가는 선</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">현장 배치 엔지니어</td>
                <td className="py-2 pr-3">고객 환경에서 직접 씀</td>
                <td className="py-2 pr-3">고객의 운영 채택과 업무 영향</td>
                <td className="py-2">구조상 있음(실제로는 회사마다 다름)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">영업(솔루션) 엔지니어</td>
                <td className="py-2 pr-3">시연·시제품</td>
                <td className="py-2 pr-3">계약 성사, 할당량이 있는 경우가 많음</td>
                <td className="py-2">가끔</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">솔루션 아키텍트</td>
                <td className="py-2 pr-3">드묾. 개념 증명 수준</td>
                <td className="py-2 pr-3">설계와 조언</td>
                <td className="py-2">드묾</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">컨설턴트·통합 업체</td>
                <td className="py-2 pr-3">고객이 쓴 명세대로</td>
                <td className="py-2 pr-3">납품물과 시간(과금 기준)</td>
                <td className="py-2">없음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">제품 엔지니어(핵심 제품)</td>
                <td className="py-2 pr-3">제품 코드</td>
                <td className="py-2 pr-3">제품 전체</td>
                <td className="py-2">직접</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표의 근거는 서로 다른 글이라 무게가 다르다. 컨설턴트 칸은 제품 전문가 마티 케이건이 2025-09에 쓴 글(고객이 명세를 주고 값을 정하면 결과를 약속할 수 없다는 설명)을 따랐고, 영업 엔지니어 칸의 "할당량"은 KDnuggets 비교표(2026-10)가 "자주"라고 적은 것이다. 같은 글은 FDE 공고 1,000건을 분석했더니 영업 할당량을 진 공고가 0건이었다는 다른 분석을 소개하는데, 그 원 분석은 열지 못했다.
          </p>
          <p className="leading-7">
            그래서 0건이라는 이 이야기는 이 직무가 영업과 다르다는 신호로만 읽고, 이웃 직무의 실태로 확정하지는 않는다.
          </p>
          <p className="leading-7">
            경계가 늘 선명한 것도 아니다. 소프트웨어 개발자 뉴스레터를 쓰는 게르게이 오로스는 2025년 글에서 OpenAI와 Ramp의 FDE가 제품에 기여한다는 점을 들어 구분했다가, 2026년에 덧붙인 글에서는 대부분의 회사에서 기여가 드물고 지금의 직무가 "AI에 밝은 솔루션 아키텍트와 제품 엔지니어의 혼합"에 가깝다고 고쳐 썼다. 세 번째 선이 실제로 지켜지느냐가 이름을 가르는 열쇠인 셈이다.
          </p>
        </div>
      </section>

      <section id="pair" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 혼자 가지 않는다: 엔지니어와 전략가</h2>
        <ShortExplainer spec={HEAD_PAIR} />
        <div className={PROSE}>
          <p className="leading-7">
            현장 일은 엔지니어 한 사람의 몫이 아니다. 맥그루는 에코 팀을 현장에 붙는 분석가와 계정 담당으로 설명하면서 이들이 델타 팀의 소프트웨어 엔지니어와 짝으로 일했다고 말하고, 가네시도 사업 쪽 조직에 기술 인력인 FDE와 비기술 인력인 내장 분석가·배포 전략가가 함께 있었다고 적는다. 배포 전략가 공고(Palantir, 팀 분류 Echo)는 지금도 게시판에 올라와 있다.
          </p>
          <p className="leading-7">
            맥그루의 설명을 풀어 보면 에코는 고객 분야 출신으로 현장 사용자와 이야기하며 어떤 문제를 풀지 정하고 관계도 챙기는 사람이고, 델타는 그 아이디어를 빠르게 작동하는 시제품으로 만들어 배포하는 사람이다. 그는 에코에게 현재 방식이 부족하다는 것을 알아보는 반골 기질이 필요하다고 덧붙인다. 몇 달 일한 뒤 경영진에게 진행을 보여 주고 잘 되면 조직 전체로 넓히는 것이 흐름이었으며, 쿠레시는 고객사 한 곳에 네댓 명이 붙었다고 쓴다.
          </p>
          <p className="leading-7">
            작은 회사에서는 이 짝이 한 사람 안으로 들어온다. 독자 24명이 응한 설문(FDE Hub, 2026-10, 표본이 작아 저자도 "패턴이지 증명은 아니다"라고 쓴 것)에서 한 주의 80%가 발견과 맥락 수집이라고 답한 네 사람은 모두 운영 코드를 쓰지 않았고, 80%가 구축이라고 답한 네 사람은 모두 썼다. 같은 이름 아래 두 가지 일이 있다는 이야기라서, 직무를 읽을 때는 "이 회사의 FDE는 어느 쪽을 가리키는가"부터 따져야 한다.
          </p>
          <p className="leading-7">
            그러니 한 사람의 하루가 어떤 모양인지는 고객이 누구냐에 달려 있다. 고객이 기계 학습 엔지니어라면 엔지니어링이 대부분이고, 운영 관리자나 부서장이라면 회의 비중이 커진다. 이 차이를 실제 한 주로 보여 주는 장면은 <Link to="/cs/ai/forward-deployed-field-cases">현장 사례집</Link>에서 이어진다.
          </p>
        </div>
      </section>
    </>
  );
}
