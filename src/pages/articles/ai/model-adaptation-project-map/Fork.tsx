import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MAP_FORK_SHORT, MAP_MATERIALS_SHORT } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE =
  "not-prose my-6 overflow-x-auto rounded-lg border border-border bg-muted/30 p-4 text-sm leading-6";

/** 본문 대응: 3(fork) → 4(materials). 숫자는 ../model-adaptation-project-map.tsx 머리 주석. 자료 줄은 모두 직접 만든 가상 데이터. */
export default function Fork() {
  return (
    <>
      <section id="fork" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 결핍마다 갈리는 수단, 사다리가 아니다</h2>
        <ShortExplainer spec={MAP_FORK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            수단을 비용 순으로 세우면 프롬프트, 검색, LoRA, 전체 미세조정, 계속 사전학습, 증류, 처음부터 작은 모델 학습이 된다. 이 줄을 사다리로 읽어 "검색으로 안 되면 LoRA"처럼 올라가기 쉬운데, 수단마다 고치는 대상이 다르므로 틀린 읽기다.
          </p>
          <p className="leading-7">
            한 비교 실험은 7B급 공개 모델에 새 지식을 넣을 때 문서를 이어 읽히는 비지도 미세조정보다 검색을 붙이는 쪽이 기존 지식과 완전히 새로운 지식 모두에서 일관되게 앞섰다고 보고한다(저자 평가, 지식 문답 과제 조건).
          </p>
          <p className="leading-7">
            반대 방향의 증거도 있다. 감성·입장·감정 분류 네 과제를 견준 비교에서는 사람이 라벨을 붙인 데이터로 미세조정한 작은 BERT류 모델이, 예시 없이 지시문만 받은 대형 생성 모델보다 시험한 모든 경우에 높았다(저자 평가, 영어·독일어 텍스트 분류). 지식은 문서로 주고 능력은 라벨 붙은 글로 가르친다는 뜻이라, 어느 쪽이 모자란지 모르면 처방도 정할 수 없다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">결핍</th>
                <th className="py-2 pr-3">증상 예</th>
                <th className="py-2 pr-3">먼저 쓸 것</th>
                <th className="py-2">그것으로 안 될 때</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">지식</td>
                <td className="py-2 pr-3">규정을 지어낸다</td>
                <td className="py-2 pr-3">문서를 찾아 붙이기</td>
                <td className="py-2">찾아 줘도 용어를 못 읽으면 임베딩 미세조정</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">형식·말투</td>
                <td className="py-2 pr-3">조문 번호 표기가 빠진다</td>
                <td className="py-2 pr-3">지시문과 예시 몇 개</td>
                <td className="py-2">예시를 매번 20개 넣어야 지켜지면 LoRA</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">능력</td>
                <td className="py-2 pr-3">분류 경계가 미묘하다</td>
                <td className="py-2 pr-3">예시 여러 개, 풀이 쪼개기</td>
                <td className="py-2">예시를 늘려도 안 오르면 미세조정, 분류는 작은 인코더</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">비용·속도</td>
                <td className="py-2 pr-3">건당 가격과 지연이 안 맞는다</td>
                <td className="py-2 pr-3">더 작은 모델과 프롬프트</td>
                <td className="py-2">큰 모델의 답으로 작은 모델을 학습</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표의 마지막 열은 먼저 쓰는 수단을 써 보고 기준선과 비교한 뒤에야 의미가 생긴다. 프롬프트만으로 재 둔 점수가 없으면 "안 될 때"가 언제인지 알 길이 없기 때문이다. 후보를 어떻게 가려내는지는 <Link to="/cs/ai/domain-finetuning">도메인 적응 지도</Link>가 진단 쪽에서 다룬다.
          </p>
        </div>
      </section>

      <section id="materials" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 수단이 정하는 것은 자료 한 줄의 모양</h2>
        <ShortExplainer spec={MAP_MATERIALS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            수단을 골랐다면 몇 건이 필요한지 세기 전에 한 건을 어떤 형식으로 적을지 살펴본다. 같은 도서관 규정에서 출발해도 네 수단이 요구하는 파일 한 줄은 전혀 다르다. 아래는 모두 직접 만든 가상 줄이다.
          </p>
        </div>
        <pre className={PRE}>
{`// 평가셋 한 줄 (eval.jsonl): 모든 수단의 비교 기준
{"id":"q017","question":"대출 기간을 늘리려면 어떻게 하나요?","gold_answer":"1회 7일 연장할 수 있습니다.","gold_cite":"제12조"}

// 지식 → 검색: 문서 조각 한 줄 (chunks.jsonl)
{"id":"c012","source":"제12조","text":"대출 기간은 14일이며 반납일 전에 1회 7일 연장할 수 있다."}

// 형식 → LoRA: 대화 한 건 (chat.jsonl)
{"messages":[{"role":"user","content":"대출 기간을 늘리려면?"},{"role":"assistant","content":"반납일 전에 1회 7일 연장할 수 있습니다. [제12조]"}]}

// 능력 → 분류 미세조정: 글과 라벨 (train.jsonl)
{"text":"반납일이 지났는데 연체료가 얼마인가요?","label":"연체"}

// 비용 → 증류: 큰 모델이 단 답 (teacher.jsonl)
{"prompt":"대출 기간을 늘리려면?","teacher_answer":"반납일 전에 1회 7일 연장할 수 있습니다. [제12조]"}`}
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            같은 사실에서 나온 줄인데도 모양이 다섯 가지나 된다. 검색용 조각에는 정답 없이 출처만 있고, 대화 한 건에는 형식의 정답인 대괄호 표기가 들어 있으며, 분류 한 줄에는 라벨이, 증류 한 줄에는 사람이 아니라 큰 모델이 단 답이 담긴다. 그래서 수단을 바꾸면 모아 둔 자료를 못 쓰게 된다. 조각 모음으로는 대화 학습이 안 되고, 대화 파일에는 라벨이 없어 분류기를 만들 수 없기 때문이다.
          </p>
          <p className="leading-7">
            자료를 어디서 얼마나 모으는지는 <Link to="/cs/ai/finetuning-data-sourcing">학습 자료 모으기 ①</Link>이, 큰 모델로 만드는 길은 <Link to="/cs/ai/synthetic-training-data-recipes">②</Link>가 받는다.
          </p>
          <p className="leading-7">
            모양을 정하는 것이 하나 더 있는데, 수단이 아니라 기반 모델이다. 한 줄을 모델에 넣을 때는 모델마다 정해진 채팅 템플릿으로 감싸야 하고 손실을 어디에 걸지도 정해야 한다. 그래서 <Link to="/cs/ai/base-model-selection">기반 모델 고르기</Link>에서 모델의 템플릿을 확인한 뒤 <Link to="/cs/ai/chat-format-and-loss-masking">④</Link>에서 만든다.
          </p>
        </div>
      </section>
    </>
  );
}
