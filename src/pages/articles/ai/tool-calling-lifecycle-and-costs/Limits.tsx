import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "Claude Platform Docs, Tool use with Claude",
    href: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview",
    note: "클라이언트 도구와 서버 도구의 실행 자리, 도구 사용 토큰 표",
  },
  {
    label: "Claude Platform Docs, Define tools",
    href: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools",
    note: "정의 세 칸, 설명 작성 지침, tool_choice 네 값",
  },
  {
    label: "Claude Platform Docs, Handle tool calls",
    href: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls",
    note: "결과 블록 규칙, is_error, 오류 메시지 지침",
  },
  {
    label: "Claude Platform Docs, Parallel tool use",
    href: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use",
    note: "실행 순서 비규정, 결과를 한 메시지에 담는 규칙, 병렬 끄기",
  },
  {
    label: "Claude Platform Docs, Strict tool use",
    href: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use",
    note: "strict의 보장 범위와 불일치 때의 처리",
  },
  {
    label: "Anthropic Engineering, Writing tools for agents",
    href: "https://www.anthropic.com/engineering/writing-tools-for-agents",
    note: "작업 단위 묶기, 응답 길이, 오류 메시지, 설명 작성",
  },
  {
    label: "OpenAI, Function calling guide",
    href: "https://developers.openai.com/api/docs/guides/function-calling",
    note: "호출 흐름, call_id, strict 조건, parallel_tool_calls, 토큰 과금",
  },
];

/** 본문 대응: 7(sources) → review(prediction-questions). 질문은 공유 숫자(여섯 번 요청, 954·5,724, 160·80ms, 5.5초)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            제품 동작을 말한 문장은 아래 문서를 2026-12-24에 직접 열어 확인한 것입니다. 사례의 틀린 호출, 여섯 번의 요청, 읽기 80ms, 도구 정의 150 token은 설명을 위해 구성한 가정이고 측정한 값이 아닙니다.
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
        <div className={PROSE}>
          <p className="leading-7">
            확인하지 못한 것도 있습니다. 문서는 모델과 버전에 따라 계속 바뀌므로 토큰 표의 값과 강제 호출을 지원하는 모델 목록은 쓰는 시점에 다시 봐야 합니다. strict가 지원하는 JSON 스키마의 범위는 별도 문서에 있어 이 글에서 열어 확인하지 않았습니다. OpenAI 문서는 원문 전체가 아니라 요약해 읽는 도구로 확인했습니다. 응답 형식에 따른 206 대 72 token은 Anthropic이 제시한 값이며 직접 재현하지 않았습니다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 도구 호출의 주변"
          preview="MCP 연결, 비동기로 오래 걸리는 도구, 도구 검색과 지연 로딩, 호출 전 사람 승인은 이 글의 범위 밖입니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              외부 도구 서버를 표준 방식으로 붙이는 MCP, 결과가 늦게 오는 비동기 도구, 정의를 필요할 때만 불러오는 지연 로딩은 이 글이 여는 질문 뒤에 있습니다. 호출 전에 사람의 승인을 받는 일은 승인과 샌드박스 글이 다룹니다. 도구 결과에 섞인 외부 글이 모델을 조종하려는 위험은 결과를 시스템 지시와 구분해 담으라는 안내가 문서에 있다는 점만 적어 둡니다.
            </p>
          </div>
        </ProgressiveDetail>
        <div className={PROSE}>
          <p className="leading-7">
            여기서 멈춰도 계약의 윤곽은 잡혔습니다. 마지막 절의 질문으로 사례의 숫자를 바꿔 보면 어느 칸이 어떤 값을 움직이는지 직접 확인할 수 있습니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            edit_file 정의에서 strict를 켜고 필수 칸을 지정했는데도 모델이 path에 cart.py를 넣었습니다. 이 호출은 어디서 통과하고 어디서 실패하며, 모델은 무엇을 받고 다음에 무엇을 할까요? (답: 5절, 7절)
          </p>
          <p className="leading-7">
            읽기 호출 ①과 ②가 한 응답에 왔는데 ②의 실행만 실패했습니다. 결과 블록은 몇 개를 어떻게 돌려줘야 하고, 읽기를 80ms씩 순차로 했을 때와 함께 했을 때의 시간은 각각 얼마일까요? (답: 6절)
          </p>
          <p className="leading-7">
            도구가 다섯으로 늘어 정의 합이 750 token이 되고 안내가 354 token일 때, 요청 6번의 정의 입력은 얼마일까요? 도구 선택을 강제해 안내가 474 token이 되면 얼마가 늘까요? (답: 9절)
          </p>
        </div>
      </section>
    </>
  );
}
