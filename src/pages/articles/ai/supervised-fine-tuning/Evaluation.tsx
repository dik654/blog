import ShortExplainer from "@/components/viz/ShortExplainer";
import { EVAL_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";

export default function Evaluation() {
  return (
    <section id="evaluation" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">SFT 손실이 줄었을 때 실제 응답도 좋아졌는지 따로 평가한다</h2>
      <ShortExplainer spec={EVAL_HEAD_SHORT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          학습에서 빼 둔 예시의 음의 로그 우도(NLL)는 모델이 모범 답안의 분포를 얼마나 잘 따라 하는지 보여 준다. 사실성, 유용성, 안전성과 낯선 과제에서의 성능은 이 값 하나로 판단하기 어렵다.
        </p>
        <p>
          기본 모델과 미세 조정한 모델에 같은 질문을 주고 같은 방식으로 답을 생성한다. 과제 성공률과 출력 형식 준수율을 재고, 사실에 맞는 답을 내는지와 거절이 적절한지 살핀다. 기존 능력이 떨어졌는지도 확인한다.
        </p>
        <p>SFT는 원하는 response의 absolute likelihood를 높인다. 두 response의 상대 선호, reference policy에서의 drift, 현재 policy가 새로 만든 rollout을 다루려면 <Link to="/cs/ai/rlhf">RLHF와 DPO를 비교하는 글</Link>로 넘어간다. Preference stage가 SFT의 data 품질 문제를 자동으로 고쳐 주지는 않으므로 demonstration provenance와 독립 평가는 계속 유지한다.</p>
      </div>
      <div id="paper-instructgpt-sft" className="not-prose mt-8 scroll-mt-24 border-l border-border/80 pl-4">
        <p className="text-xs font-bold text-primary">논문 해설 · InstructGPT의 SFT 단계</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          InstructGPT 연구진은 평가자가 쓴 모범 답안으로 GPT-3를 지도 미세 조정했다. 이때 저장한 모델에서 보상 모델 학습과 PPO 단계를 시작했다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          논문의 SFT 결과는 연구에 쓰인 질문의 분포와 평가자 집단, 모델 계열에서 얻었다. SFT만으로 사람의 의도에 맞추는 작업이 끝났다거나 모범 답안이 사람의 모든 의도를 대표한다고 볼 수 없다.
        </p>
      </div>
    </section>
  );
}
