import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GROUNDED_QA_FUNNEL_SHORT } from "./viz/funnel.shorts";
import { PROSE, RefTable } from "./ui";
import { GQ_GOAL_SHORT } from "./viz/sections.shorts";

/** 본문 대응: S(overview) → B(goal). 숫자는 ../grounded-qa-lora-walkthrough.tsx 머리 주석의 공유 숫자(모두 가정). */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 조문을 붙여 줬는데도 근거 밖의 말이 섞여 나올 때</h2>
        <ShortExplainer spec={GROUNDED_QA_FUNNEL_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            법 D의 신고 기한을 묻는 질문에 검색이 조문 조각 셋을 찾아 붙여 줬다고 해 보자(설명용으로 만든 가상 사례다). 모델은 조각 안의 기간을 읽어 제대로 답하지만, 거기에 조각에 없는 예외를 아는 듯 덧붙이고 그 말이 어느 조문에서 왔는지는 끝내 밝히지 않는다.
          </p>
          <p className="leading-7">
            고치고 싶은 것은 지식이 아니라 이 버릇이다. 지식은 검색이 매번 넣어 주니 학습으로는 근거 안에서만 답하고, 조문 번호를 밝히고, 근거에 없으면 없다고 말하는 태도만 가르치면 된다. 그 태도를 20~40억 매개변수급 공개 모델에 LoRA로 입히는 과제 하나를 자료 1,300건에서 합격 판정까지 따라간다. 학습으로 고칠지 말지는 <Link to="/cs/ai/domain-finetuning">도메인 적응 지도</Link>에서 이미 정했다고 보고 시작한다.
          </p>
          <p className="leading-7">
            각 절차의 원리는 이미 따로 있어서 여기서는 되풀이하지 않고, 이 과제에서 값이 얼마였는지만 적는다. 자료를 어디서 몇 건 모으는지는 <Link to="/cs/ai/finetuning-data-sourcing">학습 자료 모으기 ①</Link>, 큰 모델로 만들어 거르는 법은 <Link to="/cs/ai/synthetic-training-data-recipes">②</Link>, 중복·누출·분포 검사는 <Link to="/cs/ai/training-data-quality-gates">③</Link>, 파일 한 줄과 손실이 걸리는 자리는 <Link to="/cs/ai/chat-format-and-loss-masking">④</Link>에 있다. 실행은 <Link to="/cs/ai/finetuning-run-guide">학습을 돌린다</Link>가, 판정은 <Link to="/cs/ai/finetune-evaluation-and-acceptance">맞춘 모델을 합격시키기</Link>가 맡는다.
          </p>
          <p className="leading-7">
            미리 밝혀 둘 것이 있다. 법 A~D와 조문은 전부 만든 가상 자료이고, 건수·시간·메모리·점수 표는 가정과 계산이다. 작성 환경에는 학습용 GPU가 없어서 학습은 돌려 보지 못했고, 설정 이름과 기본값만 2026-12-25에 공식 문서를 열어 확인했다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            눈여겨볼 곳은 두 군데다. 법률 하나를 통째로 시험에 빼 두었으니 학습 자료에 그 법의 이웃 조문이 섞이지 않고, 1,800건이 1,300건으로 줄어드는 길목마다 버린 이유가 있다. 그 이유는 값을 하나씩 놓아 보면 드러난다.
          </p>
        </div>
        <ContentBoundary article="grounded-qa-lora-walkthrough" />
      </section>

      <section id="goal" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 합격 기준은 학습 전에, 기준선은 학습 없이 먼저</h2>
        <ShortExplainer spec={GQ_GOAL_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            결과를 본 뒤에 기준을 정하면 언제나 합격하기 때문에, 자료를 만들기 전에 기준부터 건수로 바꿔 적어 둔다. 모델이 할 일은 근거 안에서만 답하기, 조문 번호 밝히기, 근거가 없으면 없다고 답하기 셋이다.
          </p>
          <p className="leading-7">
            시험은 200문항이고 전부 사람이 직접 쓴다. 합성 질문으로 채점하면 질문을 만든 모델의 말투를 닮을수록 점수가 오르기 때문이다. 168문항은 근거 안에 답이 있고, 나머지 32문항(16%)은 정답 조각을 다른 조각으로 바꿔 끼워 없다고 답해야 한다. 답이 있는 168문항 중 100문항은 학습에서 통째로 뺀 법 D에서, 68문항은 학습한 법 A~C에서 가져오는데, 이렇게 갈라 두어야 뒤에서 암기와 형식 학습을 구분할 수 있다.
          </p>
        </div>
        <RefTable
          head={["기호", "무엇을 재나", "합격 기준", "건수로 환산"]}
          rows={[
            ["ⓐ", "인용한 법령명·조 번호가 정답 조각과 같은 비율", "90% 이상", "168문항 중 152건 이상"],
            ["ⓑ", "답할 수 없는 문항에서 없다고 답한 비율", "85% 이상", "32문항 중 28건 이상"],
            ["ⓒ", "답할 수 있는 문항을 거절한 비율", "5% 이하", "168문항 중 8건 이하"],
            ["ⓓ", "근거에 없는 내용을 지어낸 답(사람이 50건을 읽음)", "5건 이하이고 기준선 ②보다 적음", "50건 중 5건 이하"],
            ["ⓔ", "일반 지시 100건의 통과 수 하락(망각)", "3건 이하", "100건 중 3건 이하"],
            ["ⓕ", "뺀 법과 학습한 법의 인용 일치 격차", "5점 이하", "100건 대 68건의 비율 차이"],
          ]}
          min="40rem"
        />
        <div className={PROSE}>
          <p className="leading-7">
            기준선은 학습하지 않은 모델이 같은 시험을 푼 결과다. ①은 기반 모델에 지시문만 준 것, ②는 거기에 예시 세 개를 더한 것, ③은 참고로 더 큰 공개 모델에 지시문만 준 것인데, 지시문마다 근거에 없을 때 쓸 고정 문장을 넣어 거절을 같은 규칙으로 셀 수 있게 한다. LoRA가 ②를 넘지 못하면 학습할 이유가 없다. 법령이 개정되면 검색 색인만 바꾸면 되니 학습으로 바꾸는 것이 형식과 태도뿐이라는 점도 이 기준에 이미 들어 있다.
          </p>
          <p className="leading-7">
            확인하지 못한 것도 하나 있다. 실제 법령 본문을 자료로 쓸 때의 이용 조건인데, 법령 같은 공문서를 보호받지 못하는 저작물로 두는 규정이 있다고 알려져 있어도 이 글에서는 원문을 열어 보지 못했다. 법률 조언이 아니니, 실제 자료를 쓸 때는 원문과 출처의 이용 조건을 직접 읽어야 한다.
          </p>
        </div>
      </section>
    </>
  );
}
