import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FROZEN_HEAD_SHORT, COMPARE_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const ROWS = [
  ["느린 복사본 교사 + 기울기 차단", "학생 가중치의 이동 평균", "목표가 학생을 따라오는 속도(m)", "매개변수 한 벌의 메모리, m의 일정표", "왜 막아지는지 이론이 약하고 m이 어긋나면 불안정"],
  ["분산·공분산 규제", "배치 표현의 표준편차와 상관", "차원별 퍼짐과 차원 간 중복", "d×d 공분산 행렬, 가중치 셋과 기준 1", "평균·분포 모양은 못 건드리고 배치가 작으면 추정이 흔들림"],
  ["분포 규제(SIGReg)", "무작위 방향 투영의 분포 모양", "표현 전체 분포가 가우시안에 가까운 정도", "방향 M개의 투영 d×M, 검정 계산", "정리는 특정 읽기 도구에 한정, 제안자 밖의 평가가 아직 안 보임"],
  ["사전학습 인코더 고정", "없음(인코더는 학습하지 않음)", "예측기만 조절", "앞선 학습 비용을 이미 치른 인코더가 필요", "표현이 과제에 안 맞아도 고칠 수 없음"],
];

/** 본문 대응: frozen-encoder, compare. */
export default function Frozen() {
  return (
    <>
      <section id="frozen-encoder" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 인코더를 얼리면 붕괴할 자리가 없다</h2>
        <ShortExplainer spec={FROZEN_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            네 번째 방법은 붕괴를 막는 것이 아니라 피하는 쪽이다. 이미 잘 학습한 인코더를 가져와 가중치를 고정하고, 그 위에 예측기만 새로 학습한다. 인코더가 움직이지 않으므로 목표 표현을 함께 끌어내려 오차를 0으로 만들 길이 없다.
          </p>
          <p className="leading-7">
            2절의 표로 확인하면 이렇다. 인코더가 얼어 있으니 목표 열은 (1.2, 0.6), (0.6, 1.2), (−0.6, −1.2), (−1.2, −0.6)에 고정된다. 예측기가 (0, 0)을 내면 오차가 조각마다 1.8로 크므로 손실을 줄이려면 네 조각을 구별해 맞히는 수밖에 없고, 오차가 0에 가까워져도 그것은 붕괴가 아니라 맞힌 것이다. </p>
          <p className="leading-7">
            반대로 얼린 인코더가 두 조각을 거의 같은 점으로 보냈다면 예측기가 아무리 좋아도 그 둘을 가려내지 못하고, 이 한계는 예측기를 더 키워도 풀리지 않는다.
          </p>
          <p className="leading-7">
            DINO-WM은 사전학습한 DINOv2를 관측 모델로 쓰고 학습과 시험 내내 고정한다고 적었다. 예측기가 다음 관측의 패치 단위 특징을 맞히고, 손실은 예측과 다음 관측 인코딩의 제곱 오차이며, 정답인 이전 표현을 넣고 다음을 맞히는 teacher forcing으로 배운다. 학습에 픽셀 복원은 쓰이지 않고 시각화용 디코더가 따로 있을 뿐이다. 이 논문은 붕괴 방지 항을 두지 않았고 붕괴를 따로 논하지도 않았다.
          </p>
          <p className="leading-7">
            V-JEPA 2-AC도 같은 구도다. 논문은 사후 학습 동안 인코더를 고정해 두며 행동을 받는 예측기의 가중치만 최소화한다고 밝혔다. 행동을 넣은 예측기와 계획의 세부는 <Link to="/cs/ai/jepa-action-conditioned-planning">이 묶음의 셋째 글</Link>이 맡는다.
          </p>
          <p className="leading-7">
            이 방법이 공짜는 아니다. 붕괴 문제는 사라진 것이 아니라 앞선 학습으로 넘어가서, 얼리기 전에 그 인코더를 학습한 방법(예를 들어 V-JEPA 2의 EMA 교사)이 이미 해결했어야 한다. 또 표현이 목표 과제에 맞지 않아도 인코더를 고칠 수 없다. DINO-WM 저자들도 큰 오프라인 자료와 정답 행동이 필요하다는 점을 한계로 적었다.
          </p>
        </div>
      </section>

      <section id="compare" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 네 방법은 무엇을 신호로 받아 무엇을 조절하는가</h2>
        <ShortExplainer spec={COMPARE_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            지금까지 본 것을 한 표로 모은다. 교사 방식은 학생 가중치를 받아 목표의 움직임을 조절한다. 분산·공분산 규제는 배치 표현의 두 번째 통계량을 받아 퍼짐을, 분포 규제는 투영한 값의 분포 모양을 받아 전체 분포를 조절한다. 인코더 고정은 신호 자체를 없앤다.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="my-4 min-w-[860px] w-full text-left text-base">
            <thead>
              <tr>
                <th className="p-2">방법</th>
                <th className="p-2">받는 신호</th>
                <th className="p-2">조절하는 것</th>
                <th className="p-2">추가 비용</th>
                <th className="p-2">깨지는 곳·한계</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) => (
                    <td key={i} className="min-w-[140px] p-2 align-top">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표에서 하나를 골라 달라는 질문은 열린 질문이다. 교사 방식은 규제 항이 없는 대신 이유를 모르고, 규제 방식은 항의 뜻이 투명한 대신 가중치와 기준을 정해야 한다. 서로 배타적이지도 않아서, V-JEPA 2는 교사와 기울기 차단으로 사전학습한 인코더를 얼려 계획 쪽에 쓴다.
          </p>
        </div>
      </section>
    </>
  );
}
