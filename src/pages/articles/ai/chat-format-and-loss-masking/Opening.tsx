import ShortExplainer from "@/components/viz/ShortExplainer";
import { CF_OPENING_SHORT, CF_LINE_SHORT } from "./viz/heads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: 1(overview) → 2(file-line). 파일 한 줄은 모두 직접 만든 가상 데이터이고, 필드 이름은 TRL v1.20.0 문서(2026-12-25)의 형태다. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 학습이 끝났는데 답이 멈추지 않는다</h2>
        <ShortExplainer spec={CF_OPENING_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            LoRA로 문답 모델을 맞췄다고 해 보자(설명용으로 구성한 가정 사례다). 학습 손실은 잘 내려갔고 질문에 맞는 답도 내놓는데, 답을 마치고도 멈추지 않고 다음 사용자 차례를 지어내며 계속 이어 쓴다.
          </p>
          <p className="leading-7">
            파일을 열어 보면 대화는 멀쩡하다. 문제는 파일과 모델 사이의 채팅 템플릿에 있다. 학습 문자열의 끝에 차례를 끝내는 표지가 빠졌거나, 최대 길이에서 뒤가 잘렸거나, 그 위치의 손실이 꺼져 있었다면 모델은 멈추는 법을 한 번도 배우지 못한 셈이다.
          </p>
          <p className="leading-7">
            모델이 배우는 것은 파일에 적힌 글이 아니라 템플릿을 지나 나온 토큰 열이고, 그중 어느 칸에 손실을 걸었느냐에 따라 무엇을 배우는지가 정해진다. 그래서 파일 한 줄이 어떻게 생겼는지부터 보고, 템플릿이 만든 문자열을 풀어 읽은 다음, 손실이 걸리는 자리를 하나씩 확인해 간다.
          </p>
          <p className="leading-7">
            손실을 응답에만 거는 이유 자체는 <Link to="/cs/ai/supervised-fine-tuning#response-loss">지도 미세조정</Link>에, 토크나이저의 동작은 <Link to="/cs/ai/tokenizer">토크나이저</Link>에 있으니 여기서는 파일과 토큰 열 사이에서 실제로 무엇을 눈으로 확인하는지만 다룬다. 자료를 어디서 얼마나 모을지는 <Link to="/cs/ai/finetuning-data-sourcing">자료 모으기 ①</Link>에서, 점검을 지난 자료를 학습에 넘기는 일은 「<Link to="/cs/ai/finetuning-run-guide">학습을 돌린다</Link>」에서 이어진다.
          </p>
        </div>
        <ContentBoundary article="chat-format-and-loss-masking" />
      </section>

      <section id="file-line" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 파일 한 줄은 이렇게 생겼다</h2>
        <ShortExplainer spec={CF_LINE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            학습 파일은 보통 JSONL이라 한 줄이 학습 예 하나이고, 가장 흔한 대화형은 역할과 내용을 가진 메시지 목록이다. 아래 예는 근거 문단을 보고 답하는 문답 한 쌍을 가상으로 만든 것이며, TRL 문서(v1.20.0, 2026-12-25 확인)는 이런 모양을 대화형 언어 모델링 자료로 분류한다.
          </p>
        </div>
        <pre className={PRE}>{`{"messages":[{"role":"system","content":"근거 문단 밖의 내용은 답하지 않는다."},{"role":"user","content":"근거: [1] 환불은 구매 후 7일 이내 신청. 질문: 환불 기한은?"},{"role":"assistant","content":"구매 후 7일 이내입니다 [1]."}]}`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            질문 쪽과 답 쪽을 처음부터 나눠 두는 모양도 있다. 프롬프트와 완성을 따로 적는 이 형식에서는 완성 쪽에만 손실이 걸리는 것이 기본이라, 응답만 학습한다는 뜻을 파일 모양이 대신 말해 준다.
          </p>
        </div>
        <pre className={PRE}>{`{"prompt":[{"role":"system","content":"근거 문단 밖의 내용은 답하지 않는다."},{"role":"user","content":"근거: [1] 환불은 구매 후 7일 이내 신청. 질문: 환불 기한은?"}],"completion":[{"role":"assistant","content":"구매 후 7일 이내입니다 [1]."}]}`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            역할이 없는 줄글은 text 필드 하나로 적고, 이 형식은 계속 사전학습이나 문체 학습처럼 문장 전체가 학습 대상일 때 쓴다. 반대로 도구를 부르는 모델이라면 assistant 메시지에 호출을 담고, 사용할 수 있는 도구 목록을 tools 열로 따로 준다.
          </p>
        </div>
        <pre className={PRE}>{`{"text":"환불은 구매 후 7일 이내에 신청할 수 있다."}

{"messages":[{"role":"user","content":"주문 A-1의 상태는?"},
             {"role":"assistant","tool_calls":[{"type":"function","function":{"name":"lookup","arguments":{"id":"A-1"}}}]},
             {"role":"tool","name":"lookup","content":"배송 중"},
             {"role":"assistant","content":"주문 A-1은 배송 중입니다."}],
 "tools":[{"type":"function","function":{"name":"lookup","description":"주문 상태를 조회한다.","parameters":{"type":"object","properties":{"id":{"type":"string","description":"주문 번호"}},"required":["id"]}}}]}`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            도구 호출 예에서 주의할 곳은 두 군데다. transformers 문서는 tool_calls의 arguments를 JSON 문자열이 아니라 사전으로 받는다고 못 박으며 OpenAI API와 다르다고 경고한다. TRL 문서는 이런 자료를 datasets로 만들 때 arguments가 제각각인 JSON이라 Json 형을 써야 하며 datasets 4.7.0 아래 판에서는 tools를 JSON 문자열로 저장하라고 안내한다.
          </p>
          <p className="leading-7">
            필드 이름은 학습 도구마다 조금씩 달라 위 모양은 TRL 기준이고, 다른 도구는 자기 문서를 열어 확인해야 한다. 어느 모양이든 학습 도구가 이 줄을 모델에 넣기 전에 템플릿을 한 번 거친다는 점은 같으며, 그 템플릿이 만드는 것이 다음 절의 주제다.
          </p>
        </div>
      </section>
    </>
  );
}
