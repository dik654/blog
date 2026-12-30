import Overview from "./supervised-fine-tuning/Overview";
import DataContract from "./supervised-fine-tuning/DataContract";
import Objective from "./supervised-fine-tuning/Objective";
import TeacherForcing from "./supervised-fine-tuning/TeacherForcing";
import Packing from "./supervised-fine-tuning/Packing";
import Evaluation from "./supervised-fine-tuning/Evaluation";
import { LlmTrainingLocator, LlmTrainingMapReturn } from "./shared/LlmTrainingLocator";

export default function SupervisedFineTuningArticle() {
  return (
    <div className="space-y-16">
      <LlmTrainingLocator
        current="sft"
        question="프롬프트와 응답을 이은 토큰 중 무엇을 정답으로 채점할까?"
        fixture="메시지에 대화 형식을 적용하고 응답에만 채점 표시를 붙인다. 정답 토큰을 입력으로 쓸 때와 여러 예시를 묶을 때 입력과 정답의 경계를 살핀다."
        parentHref="/cs/ai/llm-training-stages#post-training"
        parentLabel="모범 응답을 보여 주는 사후 학습"
      />
      <Overview />
      <DataContract />
      <Objective />
      <TeacherForcing />
      <Packing />
      <Evaluation />
      <LlmTrainingMapReturn
        title="SFT는 prompt 전체를 외우는 과정이 아니라 지정한 response token의 likelihood를 높이는 학습이다."
        detail="Chat template·loss mask·packing boundary가 달라지면 같은 대화 데이터도 다른 학습 sample이 된다. 다음 글에서는 정답 response 하나가 아니라 같은 prompt의 두 응답에 대한 선호를 학습 신호로 바꾼다."
        nextHref="/cs/ai/rlhf"
        nextLabel="선호 feedback이 reward와 policy update가 되는 과정"
      />
    </div>
  );
}
