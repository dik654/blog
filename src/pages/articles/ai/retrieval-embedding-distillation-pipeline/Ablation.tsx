import ShortExplainer from "@/components/viz/ShortExplainer";
import { RD_ABL } from "./viz/sections.shorts";

export default function Ablation() {
  return (
    <section id="ablation" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        손실 비교 실험을 읽는 법
      </h2>
      <ShortExplainer spec={RD_ABL} />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          KL, Margin-MSE, cosine distillation 같은 손실을 비교한 표는 손실이
          달라진 효과만 보여 줄 때 의미가 있다. 그래서 먼저 student,
          teacher, learning rate, 후보 목록, 학습 step을 고정했는지 확인한다.
        </p>
        <p className="leading-7">
          한 데이터에서 나온 순위는 다른 데이터에서 뒤집힐 수 있다. 여러
          학습 데이터에서 일관되게 앞서는지, 한 곳에서만 앞서는지를
          나눠 읽어야 하고, 한 번만 실험한 손실은 열세로 단정하지 않는다.
        </p>

        <h3 className="mt-6 mb-3 text-xl font-semibold">전달 단위가 다른 손실들</h3>
        <ul>
          <li>
            낮은 τ의 listwise KL은 후보 목록 안에서 teacher가 높게 둔 상위
            후보의 차이를 더 강하게 전달한다. τ가 크면 target이 평탄해져
            supervision이 약해질 수 있다.
          </li>
          <li>
            Margin-MSE는 teacher의 pairwise score gap을 맞춘다. embedding의
            절대 좌표가 아니라 margin을 맞추므로 score scale에 민감할 수 있다.
          </li>
          <li>
            cosine distillation은 representation alignment를 직접 최적화하므로
            KL이나 Margin-MSE와 전달 단위가 다르다.
          </li>
        </ul>

        <h3 className="mt-6 mb-3 text-xl font-semibold">해석의 경계</h3>
        <ul>
          <li>
            손실 순위는 같은 model·candidate set·teacher calibration에서만
            비교할 수 있고, 조건이 바뀌면 같은 순위가 나온다고 보장하지 못한다.
          </li>
          <li>
            “기존 embedding space가 흐트러져 점수가 내려갔다”는 설명은
            representation drift를 측정하기 전까지 가설이다.
          </li>
          <li>
            종합 점수 하나가 오른 까닭이 특정 slice의 개선인지 전반적 개선인지는
            다음 절의 slice 진단으로 확인한다.
          </li>
        </ul>
      </div>
    </section>
  );
}
