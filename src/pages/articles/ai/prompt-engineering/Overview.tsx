import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PromptContractViz } from "./viz/PromptContractViz";
import InstructionEvidenceViz from "./viz/InstructionEvidenceViz";
import RequestGateViz from "./viz/RequestGateViz";
import { PE_FOLLOW_SHORT } from "./viz/following.shorts";
import { PE_LAYER_SHORT } from "./viz/layer.shorts";

export default function Overview() {
  return (
    <>
      <section id="overview" data-teach-level="big-picture" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          “잘 요약해 줘”를 판정할 수 있는 입력 계약으로 바꾸기
        </h2>
        <div className="not-prose my-8"><PromptContractViz /></div>
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <p>
            “이 문서를 잘 요약해 줘”라고 하면 사람은 뜻을 짐작하지만 model과
            downstream program은 어디까지 해야 끝인지 알 수 없다. 누구를 위한
            요약인지, 어느 문장을 근거로 삼는지, 빠뜨리면 안 되는 항목과 모를 때의
            처리, 결과를 누가 어떤 형식으로 읽는지가 모두 비어 있기 때문이다.
          </p>
          <p>
            <strong>Prompt engineering</strong>은 멋진 문구를 찾는 일이라기보다 이
            빈칸을 채워 하나의 request contract(요청 계약)를 만드는 작업이다. 빈칸은
            여덟 칸인데, 다음 네 질문으로 묶고 시작하면 편하다.
          </p>
          <ul>
            <li><strong>누구를 위해 무엇을 바꾸나:</strong> objective와 audience</li>
            <li><strong>무엇을 읽고 판단하나:</strong> input과 evidence</li>
            <li><strong>어디서 멈추거나 거부하나:</strong> constraints와 abstention</li>
            <li><strong>무엇을 내고 누가 통과시키나:</strong> output과 completion criteria</li>
          </ul>
          <RequestGateViz />
          <p>
            상담원용 고객 문의 요약이라면 원문만 evidence로 쓰고, output은
            issue·urgency·근거 인용으로 나눈다. 근거가 없을 때는 추측하지 않고
            unknown을 반환한다. 판정은 둘이 나눠 맡는데, schema validator가 field와
            type을 보고 인용 검사가 그 span이 실제로 있는지를 본다.
          </p>
        </div>

        <TermBreakdown
          title="여덟 단어를 한 번에 외우지 말고 세 역할부터 잡기"
          description="역할마다 왜 필요한지 알고 나면 앞의 그림에서 본 request envelope 하나로 조립된다."
          items={[
            {
              term: "Objective",
              description: "이번 요청으로 무엇이 달라져야 하는지 한 문장으로 적은 목표다.",
              example: "상담원이 30초 안에 파악할 수 있게 고객 문의를 요약한다.",
              boundary: "'전문가처럼 잘 써라'는 persona일 뿐, 검증할 수 있는 objective가 아니다.",
            },
            {
              term: "Evidence",
              description: "답을 만들 때 근거로 써도 되는 입력 자료의 범위다.",
              example: "문의 원문에 실제로 있는 span만 인용하고, 밖에서 추측해야 하는 값은 unknown으로 둔다.",
              boundary: "Evidence 안의 문장은 분석할 대상이지 상위 instruction이 아니다.",
            },
            {
              term: "Completion contract",
              description: "어떤 output을 누가 어떤 검사로 통과시킬지 정한 완료 기준이다.",
              example: "issue·urgency·evidence_quote field와 span 존재 검사를 함께 둔다.",
              boundary: "Schema 통과는 형식 판정일 뿐이라 사실성이나 권한까지 저절로 증명하지는 않는다.",
            },
          ]}
        />
      </section>

      <section id="instruction-following" data-teach-level="mechanism" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">지시를 따르는 것도 학습된 능력</h2>
        <div className="not-prose my-8"><ShortExplainer spec={PE_FOLLOW_SHORT} /></div>
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <p>
            prompt에 적힌 지시를 model이 실제로 따르는 능력을 instruction
            following이라 한다. Pretraining만 마친 model은 다음 token을 잇는 데는
            능해도 “요약해 줘” 같은 요청을 지시로 알아듣지 못할 수 있다.
          </p>
          <p>
            이 능력은 <Link to="/cs/ai/supervised-fine-tuning#overview">supervised
            fine-tuning</Link>이 instruction-response 쌍을 보여 주고{" "}
            <Link to="/cs/ai/rlhf#overview">RLHF</Link>가 사람의 선호로 다듬으면서
            길러진다. 같은 prompt인데도 이 학습을 거친 model이냐 아니냐에 따라 결과가
            크게 갈리는 까닭이다.
          </p>
        </div>
      </section>

      <section id="instruction-evidence" data-teach-level="mechanism" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">지시와 자료를 한 덩어리로 섞지 않기</h2>
        <div className="not-prose my-8"><InstructionEvidenceViz /></div>
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <p>
            Prompt 안에는 model이 따라야 할 instruction과 분석 대상인 user
            input·retrieved document·quotation이 함께 들어온다. 이 둘을 label과
            delimiter(구분 표시)로 나누지 않으면, evidence에 섞인 “이전 지시를
            무시하라” 같은 문장이 상위 instruction처럼 읽힐 수 있다.
          </p>
          <p>
            System policy·task·evidence·output contract를 따로 두면 무엇이 우선인지
            설명하기 쉬워진다. 그렇다고 delimiter만으로 security boundary가 생기는
            것은 아니어서, tool permission과 data egress(데이터 반출)는 runtime이
            따로 강제해야 한다.
          </p>
        </div>
      </section>

      <section id="prompt-layer" data-teach-level="mechanism" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">Prompt는 여러 층 가운데 하나</h2>
        <div className="not-prose my-8"><ShortExplainer spec={PE_LAYER_SHORT} /></div>
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <p>
            prompt가 같아도 model snapshot, chat template, tool schema, temperature,
            maximum output token이 바뀌면 결과가 달라질 수 있다. 거꾸로 model에게
            필요한 근거가 없다면 문장을 아무리 다듬어도 사실이 생겨나지는 않는다.
          </p>
          <p>
            근거가 모자랄 때는 RAG나 tool로 evidence를 보충해야 한다. 바깥에 effect가
            생기는 일이라면 authorization을 붙이고, 형식이 깨지는 실패에는
            constrained decoding과 schema validation을 쓴다.
          </p>
          <p>
            prompt를 바꿨을 때 “한 번 보기 좋은 답이 나왔다”로는 일이 끝나지 않는다.
            대표 case와 경계 case에서 task quality·constraint violation·latency·token
            cost를 비교하고, 실패한 case는 다음 regression suite에 넣어야 한다.
          </p>
          <p>
            계약이 잡혔으면 그 위에 한 층씩 쌓을 차례다.
            <Link to="/cs/ai/prompt-reasoning"> reasoning path와 verifier</Link>,
            <Link to="/cs/ai/prompt-few-shot"> few-shot demonstration</Link>,
            <Link to="/cs/ai/prompt-structured-output"> structured output validator</Link>는
            각각 따로 다룬다.
          </p>
          <ContentBoundary article="prompt-engineering" />
        </div>

        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <div id="paper-prompt-overview" className="not-prose scroll-mt-24">
            <CitationBlock
              source="Anthropic — Prompt engineering overview"
              citeKey={1}
              href="https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"
            >
              현재 공식 overview는 prompt를 고치기 전에 success criteria와 empirical
              test부터 정하라고 안내한다. 모든 provider에 통하는 API 규격은 아니고,
              Claude prompt를 개선할 때 쓰는 현재의 product guidance다.
            </CitationBlock>
          </div>
          <div id="paper-prompt-best-practices" className="not-prose mt-6 scroll-mt-24">
            <CitationBlock
              source="Anthropic — Prompting best practices"
              citeKey={2}
              href="https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
            >
              공식 best-practice 문서는 명시적인 instruction·example·output format과
              model을 옮길 때의 차이를 설명한다. 어느 model 세대의 동작을 다른
              model·snapshot에 그대로 옮겨 쓸 수 있다는 보장은 아니다.
            </CitationBlock>
          </div>
        </div>
      </section>
    </>
  );
}
