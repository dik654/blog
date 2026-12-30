import ShortExplainer from "@/components/viz/ShortExplainer";
import { CF_CHECKLIST_SHORT, CF_CHECK_SHORT } from "./viz/heads.shorts";
import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES = [
  { label: "Hugging Face transformers · Chat templates (v5.27.0)", href: "https://huggingface.co/docs/transformers/chat_templating", note: "2026-12-25 확인. 같은 대화가 모델마다 다른 제어 토큰이 됨, add_generation_prompt, 학습에는 False, 문자열로 만든 뒤 토큰화할 때 add_special_tokens=False 경고, 템플릿 예시 출력" },
  { label: "Hugging Face transformers · Writing a chat template", href: "https://huggingface.co/docs/transformers/chat_templating_writing", note: "2026-12-25 확인. Jinja 템플릿 첫 예제, chat_template.jinja 저장 형식, print(tokenizer.chat_template), tool_calls·tool 역할 형태" },
  { label: "Hugging Face transformers · Tool use", href: "https://huggingface.co/docs/transformers/chat_extras", note: "2026-12-25 확인. tool_calls의 arguments는 사전이고 OpenAI API의 JSON 문자열과 다름" },
  { label: "TRL · SFT Trainer (v1.20.0)", href: "https://huggingface.co/docs/trl/sft_trainer", note: "2026-12-25 확인. 자료 형식 네 가지, assistant_only_loss·completion_only_loss의 기본값과 조건, max_length 기본 1024와 keep_start, 패딩 −100, 종료 토큰" },
  { label: "TRL · Dataset formats (v1.20.0)", href: "https://huggingface.co/docs/trl/dataset_formats", note: "2026-12-25 확인. 대화형 prompt-completion, 도구 호출 자료와 tools 열, Json 형 안내" },
  { label: "arXiv · 지시에도 손실을 거는 방법(초록)", href: "https://arxiv.org/abs/2405.14394", note: "2026-12-25 초록 확인. 지시가 길고 출력이 짧거나 학습 예가 적을 때 도움, 과적합 감소" },
] as const;

/** 본문 대응: 8(checklist) → 9(sources) → review. 숫자는 Practice.tsx·Template.tsx 머리 주석과 같다. */
export default function Close() {
  return (
    <>
      <section id="checklist" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 학습을 시작하기 전에 해 볼 점검 다섯</h2>
        <ShortExplainer spec={CF_CHECKLIST_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            학습 한 번은 짧아도 몇 시간이라, 돌리기 전에 학습 예 한 건으로 5분 안에 끝나는 점검을 해 두면 헛돌리는 일을 줄일 수 있다. 아래 다섯은 앞 절의 실수를 그대로 뒤집은 것이고, 모두 학습 예 한 건을 풀어 읽는 일이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[38rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">차례</th>
                <th className="py-2 pr-3">할 일</th>
                <th className="py-2">맞는 모양</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">1</td>
                <td className="py-2 pr-3">학습 문자열의 마지막 30자를 찍는다</td>
                <td className="py-2">응답 뒤가 끝 표지로 닫히고, 빈 assistant 머리말이 없다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">2</td>
                <td className="py-2 pr-3">토큰 번호 앞 세 개를 찍는다</td>
                <td className="py-2">시작 토큰이 한 번만 나온다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">3</td>
                <td className="py-2 pr-3">라벨이 살아 있는 칸만 글자로 되돌려 읽는다</td>
                <td className="py-2">응답 본문과 끝 표지만 나온다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">4</td>
                <td className="py-2 pr-3">파일 전체의 토큰 길이 최대를 max_length와 견준다</td>
                <td className="py-2">넘는 예가 없거나, 넘는 비율을 알고 있다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">5</td>
                <td className="py-2 pr-3">같은 대화를 서빙 엔진에도 넣어 문자열을 대조한다</td>
                <td className="py-2">글자 하나까지 같다</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            다섯 중 셋째가 가장 많은 것을 알려 준다. 라벨이 살아 있는 칸을 글자로 되돌려 읽으면 질문이 섞여 있는지, 끝 표지가 빠졌는지, 여러 차례 대화의 앞 답까지 들어갔는지가 한눈에 보이기 때문이다. 결론은 단순해서, 이 파일로 학습했고 이 라벨의 칸을 읽어 확인했다고 말할 수 있는 상태에서 학습을 시작하는 것이다.
          </p>
          <p className="leading-7">
            학습 설정과 메모리 견적은 「<Link to="/cs/ai/finetuning-run-guide">학습을 돌린다</Link>」에서, 학습 뒤 어댑터를 내보낼 때 템플릿 판을 함께 기록하는 일은 <Link to="/cs/ai/lora-training-and-release#data">LoRA 학습·배포</Link>에서 이어진다. 점검 전에 자료 자체를 거르는 일은 <Link to="/cs/ai/training-data-quality-gates">자료 모으기 ③</Link>이 다룬다.
          </p>
        </div>
      </section>

      <section id="sources-check" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={CF_CHECK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            도구와 옵션에 대한 문장은 아래 문서를 2026-12-25에 직접 열어 확인한 것이다. 파일 한 줄과 대화, 학습 예 220토큰, 길이 720과 1,450은 설명을 위한 가정이고, 템플릿 렌더링은 Jinja 3.1.2로 직접 돌린 값이며 토큰 47개와 손실 9칸은 이 글이 정한 장난감 분절의 값이다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">{s.label}</a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            확인하지 못한 것도 있는데, 작성 환경에는 transformers와 TRL이 없어 토크나이저와 학습기가 내놓는 출력은 직접 얻지 못해 문서에 나온 형태만 옮겼다. 또 generation 키워드를 템플릿 어디에 두는지, 끝 표지와 패딩이 같은 토큰일 때 라벨이 어떻게 처리되는지, Unsloth·Axolotl·LLaMA-Factory·MLX-LM의 응답 전용 손실 설정 이름과 기본값은 열어 보지 못했다.
          </p>
          <p className="leading-7">
            4비트 LoRA 논문의 부록 실험(응답에만 건 쪽이 약간 높았다)과 시스템 프롬프트 변형의 효과는 이번에 다시 열거나 측정하지 않아 숫자를 쓰지 않았다. 옵션 이름과 기본값은 주 개발 가지의 문서와 배포판이 다를 수 있으니 쓰는 판의 문서를 다시 열어 확인해야 한다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 것"
          preview="새 특수 토큰을 더하는 일, 선호 학습 자료의 모양, 추론용 생성 설정은 다른 글의 몫이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              새 특수 토큰을 어휘에 더하고 임베딩을 초기화하는 일은 토크나이저를 다루는 글에서, 선택·거절 쌍 자료의 모양은 선호 학습 글에서 따로 다룬다. 답을 만들 때의 생성 설정은 서빙 글에 있다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            시스템 40, 사용자 120, 응답 60토큰인 예에 손실을 응답에만 걸면 평균을 내는 위치는 몇 개이고, 전체에 걸 때 질문 위치의 몫은 얼마일까? (답: 60개, 160 ÷ 220 ≈ 73퍼센트, 6절)
          </p>
          <p className="leading-7">
            max_length가 기본 1,024인데 토큰 1,450짜리 예가 있다면 몇 토큰이 사라지고 무엇이 같이 사라질까? (답: 1,450 − 1,024 = 426토큰이 뒤에서 잘리고 응답의 끝 표지도 함께 사라진다, 5절)
          </p>
          <p className="leading-7">
            학습 문자열을 만들 때 add_generation_prompt를 켜 두면 무엇이 달라질까? (답: 끝에 비어 있는 assistant 머리말이 붙는다. 이 옵션은 추론용이다, 5절)
          </p>
          <p className="leading-7">
            마지막 답에만 손실을 걸려면 줄을 어떤 모양으로 바꿔야 할까? (답: 앞 차례를 prompt에 넣고 마지막 답만 completion에 두는 대화형 prompt-completion, 7절)
          </p>
          <p className="leading-7">
            장난감 분절의 47토큰에서 손실이 걸리는 칸은 몇 개이고 그중 끝 표지는 몇 개일까? (답: 9칸, 끝 표지는 그중 1칸, 4절)
          </p>
        </div>
      </section>
    </>
  );
}
