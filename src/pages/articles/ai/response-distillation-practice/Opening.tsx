import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RESPONSE_DISTILL_SHORT } from "./viz/distill.shorts";
import { RD_KINDS_SHORT, RD_STEPS_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: S(overview) → B(kinds) → 0(steps). 숫자는 ../response-distillation-practice.tsx 머리 주석의 공유 숫자(모두 가정). */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 학생이 교사의 오답까지 따라 해서 정답으로 채점됐다</h2>
        <ShortExplainer spec={RESPONSE_DISTILL_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            뉴스 단락에서 분야, 장소, 사건 유형 세 가지를 JSON으로 뽑는 일을 작은 모델에게 맡긴다고 해 보자(설명하려고 지어낸 가정 사례다). 큰 모델은 이 일을 잘해도 호출이 많으면 비싸고 느린 것이 문제. 그래서 큰 모델(교사)이 단 답을 모아 작은 모델(학생)을 가르치는데, 이렇게 교사가 쓴 답만 받아 가르치는 방식이 응답 증류다.
          </p>
          <p className="leading-7">
            학습을 마친 학생을 교사의 답으로 채점하면 300건 중 279건이 맞아 93%가 나온다. 그런데 사람이 정답을 달아 다시 채점하면 252건, 84%다. 이 9%p 차이는 교사가 틀린 36건 가운데 학생이 30건을 그대로 따라 틀리고도 정답으로 채점된 데서 온다(6절에서 손으로 따라간다).
          </p>
          <p className="leading-7">
            그래서 입력을 모으는 데서 출발해 교사에게 묻고, 거르고, 학습하고, 사람의 정답으로 채점하기까지를 한 사례의 숫자로 이어 본다. 원리는 앞선 글에 있다. 확률 분포를 따라가는 증류는 <Link to="/cs/ai/knowledge-distillation">지식 증류 글</Link>, 교사 문자열을 학생 토큰으로 다시 나누는 법은 <Link to="/cs/ai/sequence-distillation">시퀀스 증류 글</Link>, 학습 파일 한 줄의 모양과 응답 부분에만 손실을 거는 법은 <Link to="/cs/ai/chat-format-and-loss-masking">채팅 형식 글</Link>이 정본이다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            도구 판은 2026-12-25 기준으로 PyPI에서 TRL 1.20.0(2026-12-09 배포)을 확인했다. 아래 명령과 파일 모양은 그 문서에서 가져왔지만 이 서버에서 학습을 돌려 확인하지는 않았으므로 예상 형태로 표시했다. 숫자는 모두 설명용 가정이며 실제 운영 값이 아니다.
          </p>
        </div>
        <ContentBoundary article="response-distillation-practice" />
      </section>

      <section id="kinds" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 증류에는 갈래가 셋이고, 교사가 API뿐이면 응답 증류가 남는다</h2>
        <ShortExplainer spec={RD_KINDS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            어느 갈래를 고를지는 교사에게서 무엇을 받을 수 있느냐에 달려 있다. 교사를 API로만 부를 수 있다면 받는 것은 생성된 글뿐이라 응답 증류밖에 길이 없고, 가중치나 확률 출력까지 받으면 확률 분포를 따라가는 길도 열린다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">갈래</th>
                <th className="py-2 pr-3">교사에게서 받는 것</th>
                <th className="py-2 pr-3">학생이 배우는 손실</th>
                <th className="py-2">쓰는 곳</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">응답 증류</td>
                <td className="py-2 pr-3">교사가 쓴 글(정답 하나)</td>
                <td className="py-2 pr-3">보통의 다음 토큰 손실</td>
                <td className="py-2">API뿐인 교사, 작은 생성 모델이나 분류기</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">로짓 증류</td>
                <td className="py-2 pr-3">토큰마다의 확률 분포</td>
                <td className="py-2 pr-3">교사 분포와의 차이</td>
                <td className="py-2">가중치나 확률을 받는 공개 모델끼리</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">합성 입력까지</td>
                <td className="py-2 pr-3">교사가 만든 입력과 출력</td>
                <td className="py-2 pr-3">보통의 지도 학습</td>
                <td className="py-2">실제 입력도 모자랄 때</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 구분은 TRL 문서를 열어 보면 도구에도 그대로 나타난다. 응답 증류에는 지도 미세조정용 <code>SFTTrainer</code>를 그대로 쓰며, 입력과 응답이 따로 나뉜 prompt-completion 자료는 기본값으로 응답 부분에만 손실이 걸린다(2026-12-25 문서 확인).
          </p>
          <p className="leading-7">
            반대로 <code>GKDTrainer</code>(<code>trl.experimental.gkd</code> 아래에 있는 실험 영역)와 <code>DistillationTrainer</code>는 학생이 쓴 글에 대해 교사의 다음 토큰 분포를 받아야 해서, 교사 모델이 학습 환경에서 돌아가야 한다.
          </p>
          <p className="leading-7">
            GKD 문서에는 눈여겨볼 한 줄이 더 있다. 설정의 <code>seq_kd</code>를 켜고 <code>lmbda</code>를 0으로 두면 교사가 만든 글에 대한 지도 학습이 된다는 설명인데, 시퀀스 단위 증류가 응답 증류와 같은 계열이라는 말이다. 두 방식의 차이와 온폴리시 증류의 원리는 <Link to="/cs/ai/knowledge-distillation#overview">지식 증류 글</Link>에 있으니, 여기서는 API만 있는 교사를 전제로 가장 흔한 응답 증류만 따라간다.
          </p>
        </div>
      </section>

      <section id="steps" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 다섯 걸음과 걸음마다 남는 파일</h2>
        <ShortExplainer spec={RD_STEPS_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            응답 증류는 입력 모으기, 교사 호출, 거르기, 학생 학습, 채점의 다섯 걸음이고 걸음마다 파일이 하나씩 남는다. 먼저 실제 입력 6,000건을 모아 사람 정답용 300건을 따로 떼어 둔다. 평가용을 먼저 떼어야 교사가 그 입력을 보고 만든 답이 학습에 섞이지 않으며, 남은 5,700건이 학습용 입력이다.
          </p>
          <p className="leading-7">
            교사에게는 가장 좋은 프롬프트를 준다. 지시문과 예시를 넣은 긴 프롬프트가 학생이 도달할 수 있는 품질의 상한이 되므로, 교사 프롬프트 손질이 학습보다 먼저다. 호출 결과를 파일에 쌓을 때는 한 줄에 답 하나씩(지어낸 예시).
          </p>
        </div>
        <pre className={PRE}>{`# teacher_raw.jsonl — 같은 입력을 run 1, run 2로 두 번 부른 결과
{"id":"n-0412","run":1,"out":{"분야":"경제","장소":"부산","사건":"공장 가동 중단"}}
{"id":"n-0412","run":2,"out":{"분야":"경제","장소":"부산","사건":"공장 가동 중단"}}
{"id":"n-0413","run":1,"out":{"분야":"사회","장소":"서울","사건":"화재"}}
{"id":"n-0413","run":2,"out":{"분야":"사회","장소":"인천","사건":"화재"}}`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            거른 뒤에 만드는 학습 파일은 TRL 문서에 나오는 대화형 prompt-completion 모양이다. 입력 쪽에는 짧은 지시 한 줄만 두고 교사에게 줬던 긴 예시는 넣지 않는데, 지시문 없이도 그 일을 하도록 가르치는 것이 증류의 값이기 때문이다.
          </p>
        </div>
        <pre className={PRE}>{`# train.jsonl — 한 줄이 한 건(실제 파일에서는 한 줄이다. 읽기 쉽게 나눴다)
{"prompt":[{"role":"user","content":"기사에서 분야·장소·사건을 JSON으로 뽑아라.\\n\\n부산 기장군의 한 부품 공장이 ..."}],
 "completion":[{"role":"assistant","content":"{\\"분야\\":\\"경제\\",\\"장소\\":\\"부산\\",\\"사건\\":\\"공장 가동 중단\\"}"}]}

# 예상 형태: 응답 증류는 SFTTrainer 그대로(prompt-completion은 기본으로 completion에만 손실)
from trl import SFTTrainer, SFTConfig
trainer = SFTTrainer(model="(학생 모델 이름)", args=SFTConfig(output_dir="student-v1"), train_dataset=ds)`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            교사를 두 번씩 부르는 이유는 4절에서 다루고, 여기서는 그 호출에 드는 값부터 계산해 둔다. 교사에게 주는 입력은 지시문과 예시 600토큰에 기사 320토큰을 더한 920토큰, 출력은 90토큰이라고 가정한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="교사 호출 손계산 (가정)"
          question="입력 5,700건을 교사에게 두 번씩 묻는 값은 얼마일까?"
          scope="입력 단가는 백만 토큰당 2달러, 출력 단가는 8달러라고 가정했다. 실제 공급자의 가격표로 바꿔 넣어도 같은 식으로 풀린다."
          steps={[
            { label: "호출 수", expression: "5,700 × 2", result: "11,400번", reason: "입력마다 두 번씩 부른다." },
            { label: "교사 입력 토큰", expression: "600 + 320", result: "920토큰", reason: "지시문과 예시 600토큰에 기사 320토큰을 더한다." },
            { label: "전체 입력 토큰", expression: "11,400 × 920", result: "10,488,000", reason: "호출 수에 한 번의 입력 토큰을 곱한다." },
            { label: "전체 출력 토큰", expression: "11,400 × 90", result: "1,026,000", reason: "JSON 답은 짧다." },
            { label: "입력 값", expression: "10.488 × $2", result: "$20.98", reason: "백만 토큰 단위로 바꿔 단가를 곱한다." },
            { label: "출력 값", expression: "1.026 × $8", result: "$8.21", reason: "출력 단가가 입력의 4배다." },
            { label: "합계", expression: "$20.98 + $8.21", result: "약 $29.2", reason: "학생 학습용 답을 모으는 일회성 비용." },
          ]}
          conclusion="호출은 11,400번이고 값은 약 29달러다. 큰 모델 호출비는 한 번만 드는 반면 다음 걸음들에서 드는 사람 시간이 더 크다."
          caveats={["단가와 토큰 수는 설명용 가정이며, 교사가 예시를 더 길게 받으면 입력 토큰이 그만큼 늘어 값도 비례해 커진다."]}
        />
      </section>
    </>
  );
}
