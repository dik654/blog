import ShortExplainer from "@/components/viz/ShortExplainer";
import { DIVERSITY_BOTTLENECK } from "./viz/sections.shorts";
const PROSE = "prose prose-neutral max-w-none dark:prose-invert";

export default function DistillationBottleneck() {
  return (
    <section id="distillation-bottleneck" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">어휘 탓인지 가중치 탓인지 가르는 실험 설계</h2>
        <ShortExplainer spec={DIVERSITY_BOTTLENECK} />
      <div className={PROSE}>
        <p className="text-lg leading-8">
          묘사를 바꿔도 얼굴이 달라지지 않을 때 원인 후보는 둘이다. 문장에 그 차이를 표현할 단어가 없는 어휘의 천장이거나, 모델 가중치가 그 단어를 얼굴로 옮기는 법을 배우지 못한 것이다.
        </p>
        <p className="leading-7">
          두 후보는 처방이 정반대라서 가려야 한다. 어휘가 문제라면 묘사를 더 세밀하게 쓰면 되고, 가중치가 문제라면 어떤 문장도 소용없으니 모델이나 참조를 바꿔야 한다.
        </p>
        <p className="leading-7">
          가르려면 문장을 고정하고 가중치를 바꾸는 실험과, 가중치를 고정하고 문장을 바꾸는 실험을 둘 다 한다. 같은 문장 묶음을 두 모델에 넣고 각 모델의 재현 오차를 기준으로 삼는다. 한 모델에서만 인물 간 차이가 뚜렷하게 커진다면 문장만으로 결과를 설명하기 어렵다.
        </p>
        <p className="leading-7">
          증류본을 비교 대상에 넣을 때는 더 조심해야 한다. 증류는 적은 단계로 선생 모델의 출력을 따라 하도록 학습하는 것이므로, 같은 문장·같은 시드에서 선생과 학생의 쌍 유사도 분포를 따로 재야 다양성이 줄었는지 알 수 있다.
        </p>
        <p className="leading-7">
          이 글은 증류가 다양성을 줄인다는 문장을 근거와 함께 쓰지 못했다. 그런 방향의 보고는 있지만 일반 규칙으로 인용할 1차 자료를 열어 확인하지 못했으며, 위 설계로 쓰려는 모델 쌍에서 직접 재는 편이 정확하다.
        </p>
        <p className="leading-7">
          비교할 때는 가이던스 값, 단계 수, 샘플러를 모델끼리 맞추지 말고 모델마다 권장값을 쓰되 표에 적어 둔다. 설정이 다르면 차이의 원인이 가중치인지 설정인지 다시 섞인다.
        </p>
      </div>
    </section>
  );
}
