import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LIMITS_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES = [
  {
    label: "V-JEPA 2 논문(arXiv 2506.09985) 본문 HTML",
    href: "https://arxiv.org/html/2506.09985",
    note: "2-AC의 구조·두 손실(식 2~4)·계획 설정(식 5와 부록 B.2)·표 2와 표 3·4.3절 한계·부록 B.1과 B.4를 직접 열어 확인. 열람한 판의 머리에는 2026-08-24가 적혀 있었다",
  },
  {
    label: "V-JEPA 2 공개 저장소(MIT 라이선스)",
    href: "https://github.com/facebookresearch/vjepa2",
    note: "2026-12-25에 main을 받아 app/vjepa_droid/train.py, configs/train/vitg16/droid-256px-8f.yaml, notebooks/utils/mpc_utils.py, world_model_wrapper.py를 읽었다. 코드는 옮기지 않았다",
  },
];

/** 본문 대응: limits → sources → prediction-questions. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 저자들이 스스로 적은 한계 셋: 카메라, 긴 계획, 사진으로 된 목표</h2>
        <ShortExplainer spec={LIMITS_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            첫째는 카메라 위치다. 예측기는 보정 정보 없이 화면만 보고 행동의 좌표축을 짐작해야 하는데, 로봇 받침이 화면에 안 보이면 이 짐작은 문제 자체가 불분명해진다. 저자들은 여러 카메라 위치를 손으로 시도해 잘 되는 곳 하나를 골라 모든 실험에 썼다고 적었다.
          </p>
          <p className="leading-7">
            부록에서는 이를 재 보았는데, 학습에 쓴 왼쪽 시점을 기준으로 카메라를 약 35도에서 85도까지 옮기며 무작위 움직임 201스텝의 행동을 모델이 거꾸로 추정하게 했더니, 평균 절대 오차가 약 1.6cm였고 실제 한 스텝 이동량은 약 5cm다. 오차가 제각각이 아니라 한 방향으로 쏠린 회전이었고, 회전각은 카메라 위치에 거의 선형으로 늘었다.
          </p>
          <p className="leading-7">
            이 결과가 시험의 해석을 바꾼다. 성공률 표의 숫자는 카메라를 잘 골라 놓은 조건에서 나온 것이다. 저자들은 로봇에게 무작위 움직임을 시킨 뒤 추정 행동과 실제 행동의 회전을 맞추면 보정할 수 있다고 제안했지만, 그 보정을 적용한 성공률은 이 글에서 확인하지 못했다.
          </p>
          <p className="leading-7">
            둘째는 긴 계획이다. 자기 출력을 이어 붙이며 예측하면 오차가 쌓여 표현이 점점 부정확해지고, 행동 열이 길어질수록 가능한 궤적이 지수적으로 늘어난다. 한 스텝에서 구별하는 방향이 10가지라고 가정하면 후보는 한 스텝 10개, 세 스텝 1,000개, 다섯 스텝 100,000개로 불어난다. 행동 하나에 8,000개를 평가하는 설정으로는 네 스텝만 되어도 전수 탐색이 안 된다.
          </p>
          <p className="leading-7">
            CEM은 표본으로 공간을 줄이지만 공간이 커질수록 같은 표본 수가 더 성기게 훑는다는 사실은 그대로다. 이 글이 덧붙이는 해석으로, 실험의 계획 길이가 1이었다는 점은 이 한계가 실험에서 풀린 것이 아니라 피해 간 것임을 보여 준다. 중간 사진 세 장이 긴 과제를 짧은 계획 셋으로 쪼갠 장치였다.
          </p>
          <p className="leading-7">
            셋째는 목표를 사진으로 줘야 한다는 점이다. 현재의 설정은 목표가 사진이라고 가정하지만, 실제 현장에서는 말로 목표를 주는 것이 자연스럽다고 저자들이 적었고 언어 모델과의 정렬은 앞으로의 과제로 남겼다. 목표 사진을 찍으려면 일이 끝난 모습을 누군가 먼저 연출해야 한다는 부담도 있다.
          </p>
          <p className="leading-7">
            이 셋 말고 표에서 읽히는 한계도 있다. 행동 하나에 16초가 걸려 실시간 제어와는 거리가 멀고, 시행이 과제당 열 번이며, 평가는 모두 저자들이 했다. 이 방식이 더 긴 계획과 더 많은 과제에서 얼마나 버티는지, 그리고 후속 연구가 이 한계를 어떻게 다뤘는지는 <Link to="/cs/ai/jepa-followups-and-open-questions">다음 글</Link>에서 이어 본다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            성공률, 표본 수, 계획 시간, 한계 서술은 모두 논문 저자들이 보고한 값이며 이 글에서 재현한 것이 아니다. 손계산의 표현 값과 예측값, 후보당 시간의 환산, 방향 10가지 가정은 설명을 위한 값이다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <ProgressiveDetail
          title="확인하지 못한 것"
          preview="굴리기 손실의 효과, 행동 입력 시험의 정량 결과, 논문 숫자를 낸 설정, 독립 재현."
        >
          <div className={PROSE}>
            <ul className="space-y-2 pl-5 leading-7">
              <li className="list-disc">굴리기 손실을 뺀 비교는 찾지 못했다. 계획 길이가 1이라 이 손실이 성공률에 얼마나 기여했는지 모른다.</li>
              <li className="list-disc">같은 시작 장면에 다른 행동을 넣었을 때 예측이 갈리는 정도를 숫자로 보인 곳은 확인하지 못했다. 복원기로 그린 그림이 있을 뿐이다.</li>
              <li className="list-disc">공개 설정 파일(8프레임)과 논문 본문(16프레임)의 관계, 그리고 논문의 로봇 실험을 돌린 코드의 공개 여부.</li>
              <li className="list-disc">저자가 아닌 쪽의 재현이나 비교. 이 글을 쓴 시점에 열어 본 것은 논문과 저장소뿐이다.</li>
              <li className="list-disc">CEM의 초기 분산 외 세부(분포를 고칠 때의 평활화 같은 값)가 논문 본문에 있는지는 끝까지 읽지 못했다.</li>
            </ul>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과가 어떻게 달라질지 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            인코더도 함께 학습시키면 어떤 위험이 생길까? (답: 예측 오차를 줄이려 표현이 한 점으로 무너질 수 있어서 붕괴를 막을 별도 장치가 필요해진다. 이 모델은 인코더를 얼려 이 문제를 피했다, 2절)
          </p>
          <p className="leading-7">
            굴리기 손실 없이 한 스텝 손실만으로 학습하면 계획 때 어디가 약해질까? (답: 둘째 스텝부터 입력이 자기 출력인데 그런 입력을 본 적이 없어 오차가 더 크게 쌓일 수 있다, 4절)
          </p>
          <p className="leading-7">
            카메라를 학습 때의 위치에서 크게 옮기면 같은 목표 사진으로도 행동이 비껴가는 이유는? (답: 행동 좌표축을 화면에서 짐작하는데 그 추정에 회전 오차가 생기기 때문이다, 9절)
          </p>
          <p className="leading-7">
            표본 800개와 되풀이 10번으로 행동 하나를 고를 때 평가하는 후보는 몇 개이고, 16초라면 후보당 평균은? (답: 8,000개, 2밀리초, 8절)
          </p>
        </div>
      </section>
    </>
  );
}
