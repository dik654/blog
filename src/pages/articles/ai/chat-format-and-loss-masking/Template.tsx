import { CF_READ_SHORT } from "./viz/heads.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FORMAT_SHORT } from "./viz/format.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/**
 * 본문 대응: 3(template) → 4(read-back).
 * 템플릿 렌더링은 transformers 문서의 예제 템플릿을 jinja2 3.1.2로 직접 렌더링한 값이고, 토큰 분절은 이 글이 정한 장난감 규칙(특수 표지 1토큰, 낱말·문장부호·줄바꿈 1토큰)이다.
 * 숫자: 장난감 분절 47토큰 = 시스템 12 + 사용자 22 + 응답 머리 3 + 응답 8 + 끝 표지 1 + 마지막 줄바꿈 1, 손실 자리 9칸.
 */
export default function Template() {
  return (
    <>
      <section id="template" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 같은 대화가 모델마다 다른 문자열이 된다</h2>
        <ShortExplainer spec={FORMAT_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            transformers 문서(v5.27.0, 2026-12-25 확인)가 짚는 핵심은 채팅 모델도 결국 토큰을 이어 쓰는 언어 모델이라는 점이다. 역할과 내용의 목록은 제어 토큰이 낀 토큰 열로 바뀌어 모델에 들어가고, 같은 기반 모델에서 미세조정한 모델끼리도 제어 토큰이 다를 수 있다.
          </p>
          <p className="leading-7">
            그 변환을 맡는 것이 토크나이저에 들어 있는 채팅 템플릿이라, 문서 예시에서는 같은 대화가 한 모델에서는 <code>&lt;|user|&gt;</code>로, 다른 모델에서는 <code>&lt;|im_start|&gt;user</code>로 시작하는 문자열이 된다. 템플릿은 Jinja로 쓴 짧은 프로그램이고 chat_template.jinja 파일로 저장되며, print(tokenizer.chat_template)으로 열어 볼 수 있다고 문서가 안내한다.
          </p>
          <p className="leading-7">
            문서가 템플릿 쓰기의 첫 예로 드는 가장 단순한 템플릿을 이 서버의 Jinja로 직접 렌더링해 봤다. transformers가 없어 템플릿 엔진만 쓴 것이므로 토크나이저 호출 결과가 아니라 템플릿이 만드는 문자열만 보는 셈이다.
          </p>
        </div>
        <pre className={PRE}>{`{%- for message in messages %}
    {{- '<|' + message['role'] + '|>\\n' }}
    {{- message['content'] + eos_token }}
{%- endfor %}
{%- if add_generation_prompt %}
    {{- '<|assistant|>\\n' }}
{%- endif %}`}</pre>
        <pre className={PRE}>{`# 위 템플릿에 가상 대화(시스템·사용자·응답)를 넣고 eos_token="</s>"로 렌더링한 문자열
<|system|>
근거 문단 밖의 내용은 답하지 않는다.</s><|user|>
근거: [1] 환불은 구매 후 7일 이내 신청. 질문: 환불 기한은?</s><|assistant|>
구매 후 7일 이내입니다 [1].</s>`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            읽어 보면 역할 머리와 줄바꿈, 내용, 차례 끝 표지(여기서는 eos_token)가 역할마다 반복된다. 이 모양이 모델이 사전학습 뒤 미세조정에서 본 모양과 같아야 하므로, 템플릿을 내 입맛대로 고치는 것은 모델을 다시 가르치는 일에 가깝다. 위 그림으로 한 줄이 토큰 열과 손실 자리로 바뀌는 길을 따라가 보자.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그림의 세 번째 장면이 이 글의 중심이다. 모델은 문자열이 아니라 토큰 번호를 읽고 손실은 라벨이 −100이 아닌 칸에서만 계산되니, 학습이 의도대로 되는지는 파일을 읽어서는 알 수 없고 이 토큰 열과 라벨을 눈으로 읽어야 한다.
          </p>
        </div>
      </section>

      <section id="read-back" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 문자열을 토큰으로, 토큰을 라벨로 풀어 읽는다</h2>
        <ShortExplainer spec={CF_READ_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            풀어 읽을 때는 학습 예 한 건에서 템플릿이 만든 문자열이 어떻게 끝나는지, 그 문자열을 토큰으로 바꿨을 때 앞쪽 토큰이 무엇인지, 라벨이 살아 있는 칸만 글자로 되돌리면 무엇이 나오는지의 세 가지를 확인한다. 호출은 transformers 문서가 말하는 그대로 따랐다.
          </p>
        </div>
        <pre className={PRE}>{`text = tok.apply_chat_template(msgs, tokenize=False, add_generation_prompt=False)
ids  = tok(text, add_special_tokens=False)["input_ids"]   # 템플릿이 이미 특수 토큰을 넣었다

print(repr(text[-30:]))                        # 끝이 차례 끝 표지로 닫히는가
print(ids[:3])                                 # 시작 토큰이 두 번 들어가지 않았는가
live = [t for t, l in zip(ids, labels) if l != -100]
print(tok.decode(live))                        # 손실이 걸리는 칸만 글자로`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 조각은 문서의 호출 규칙(문자열로 만든 뒤 토큰화할 때는 add_special_tokens=False, 학습용에는 add_generation_prompt=False)을 따른 것인데, 이 서버에 transformers가 없어 실행하지 못했으니 출력도 적지 않았다. 대신 앞 절의 가상 대화를 ChatML 모양 템플릿으로 렌더링하고 낱말·문장부호·줄바꿈을 한 토큰으로 세는 장난감 분절로 쪼개 라벨을 붙였으므로, 진짜 토크나이저의 토큰 수와는 다르다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">구간</th>
                <th className="py-2 pr-3">토큰 수</th>
                <th className="py-2 pr-3">라벨</th>
                <th className="py-2">내용</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">시스템 머리·본문·끝</td>
                <td className="py-2 pr-3">3 + 7 + 2 = 12</td>
                <td className="py-2 pr-3">−100</td>
                <td className="py-2"><code>&lt;|im_start|&gt;</code> system, 줄바꿈, 지침 문장, <code>&lt;|im_end|&gt;</code>, 줄바꿈</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">사용자 머리·본문·끝</td>
                <td className="py-2 pr-3">3 + 17 + 2 = 22</td>
                <td className="py-2 pr-3">−100</td>
                <td className="py-2">근거 문단과 질문</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">응답 머리</td>
                <td className="py-2 pr-3">3</td>
                <td className="py-2 pr-3">−100</td>
                <td className="py-2"><code>&lt;|im_start|&gt;</code> assistant, 줄바꿈</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">응답 본문</td>
                <td className="py-2 pr-3">8</td>
                <td className="py-2 pr-3">살아 있음</td>
                <td className="py-2">구매 후 7일 이내입니다 [1].</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">응답 끝 표지</td>
                <td className="py-2 pr-3">1</td>
                <td className="py-2 pr-3">살아 있음</td>
                <td className="py-2"><code>&lt;|im_end|&gt;</code></td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">마지막 줄바꿈</td>
                <td className="py-2 pr-3">1</td>
                <td className="py-2 pr-3">−100</td>
                <td className="py-2">끝 표지 뒤의 줄바꿈</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            합계는 12 + 22 + 3 + 8 + 1 + 1 = 47토큰이고, 손실이 걸리는 칸은 응답 본문 8과 끝 표지 1을 더한 9칸이다. 끝 표지가 이 9칸 안에 들어 있다는 점이 핵심인데, 응답 머리의 assistant 표지는 추론 때 입력으로 주는 것이라 손실에서 빼고, 끝 표지는 모델이 직접 내놓아야 하니 손실에 넣기 때문이다.
          </p>
          <p className="leading-7">
            그래서 풀어 읽을 때 가장 먼저 볼 곳은 맨 끝이다. 문자열이 끝 표지로 닫히는지, 그 위치의 라벨이 −100이 아닌지만 맞아도 멈추지 않는 증상의 큰 원인은 지나가고, 나머지는 다음 절의 표에서 증상별로 따라가면 된다.
          </p>
        </div>
      </section>
    </>
  );
}
