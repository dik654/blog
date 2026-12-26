import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GROUNDED_QA_ONELINE_SHORT } from "./viz/oneline.shorts";
import { PRE, PROSE, RefTable } from "./ui";
import LengthCutViz from "./viz/LengthCutViz";
import { GQ_FUNNEL_STEPS_SHORT } from "./viz/sections.shorts";

const LINE = `{"messages": [
  {"role": "system",
   "content": "주어진 [근거] 안에서만 답하고 조문 번호를 괄호로 밝힙니다. 근거에 없으면 없다고 답합니다."},
  {"role": "user",
   "content": "[근거 1] 법 A 제11조(점검 결과 보고) 시설 관리자는 정기 점검을 마친 날부터 15일 이내에 …\\n[근거 2] 법 A 제12조(사고 신고) ① 시설 관리자는 사고가 발생한 날부터 30일 이내에 관할 기관에 신고하여야 한다. ② 제1항에도 불구하고 천재지변이 있는 경우에는 그 사유가 끝난 날부터 30일 이내에 …\\n[근거 3] 법 A 제13조(과태료) 제12조에 따른 신고를 하지 아니한 자에게는 …\\n\\n[질문] 사고가 난 뒤 신고는 며칠 안에 해야 하나요?"},
  {"role": "assistant",
   "content": "시설 관리자는 사고가 발생한 날부터 30일 이내에 관할 기관에 신고해야 합니다(법 A 제12조제1항). 천재지변이 있었다면 그 사유가 끝난 날부터 30일 이내에 신고할 수 있습니다(법 A 제12조제2항)."}
 ],
 "meta": {"law": "A", "article": 12, "gold_pos": 2, "qtype": "기간", "tone": "구어",
          "synthetic": true, "prompt_version": "q3", "group": "A-12"}}`;

const NOANS = `{"messages": [
  {"role": "system", "content": "…(같은 뜻의 다른 문장)…"},
  {"role": "user",
   "content": "[근거 1] 법 A 제11조 …\\n[근거 2] 법 A 제13조 …\\n[근거 3] 법 A 제14조 …\\n\\n[질문] 사고가 난 뒤 신고는 며칠 안에 해야 하나요?"},
  {"role": "assistant",
   "content": "주어진 근거에는 없습니다. 받은 조문(법 A 제11조, 제13조, 제14조)에는 사고 신고 기한이 나오지 않습니다."}
 ],
 "meta": {"law": "A", "article": 12, "gold_pos": null, "qtype": "기간", "answerable": false, "group": "A-12"}}`;

const CHECKS = `# 기계 검사(의사 코드). 하나라도 어기면 그 건은 버린다
cites = re.findall(r"\\(법 ([A-D]) 제(\\d+)조", answer)      # 인용 형식
assert cites and all(c in shown_articles for c in cites)   # 인용한 조가 근거 셋 안에 있다
assert all(c == gold for c in cites)                        # 답할 수 있는 건: 정답 조각만 인용
assert all(n in gold_text for n in numbers(answer))        # 답의 숫자(기간·금액)가 정답 조각에 있다
assert len(answer) <= 400                                   # 길이
# 답 불가인 건: answer.startswith("주어진 근거에는 없습니다") 이고, 인용한 조는 받은 조의 부분집합`;

/** 본문 대응: 0(funnel) → 1(line) → 2(precheck). 숫자는 ../grounded-qa-lora-walkthrough.tsx 머리 주석의 공유 숫자(모두 가정). */
export default function Data() {
  return (
    <>
      <section id="funnel" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 조문 800조가 학습 1,300건이 되기까지</h2>
        <ShortExplainer spec={GQ_FUNNEL_STEPS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            줄어드는 길을 표 한 장으로 먼저 놓아 본다. 줄마다 왜 줄었는지를 적어 두어야 나중에 자료를 고칠 때 어느 줄로 돌아갈지 알 수 있고, 건수는 모두 설명용 가정이다.
          </p>
        </div>
        <RefTable
          head={["순서", "건수", "이 과제에서 하는 일"]}
          rows={[
            ["조각 만들기", "조문 800조", "조 단위로 자르고 긴 조는 항 단위로 자름. 조각마다 법령명·조 번호·제목·본문·시행일"],
            ["법률 단위 분할", "학습 600조 / 시험 200조", "법 D를 통째로 시험에 뺌. 조각 단위 무작위 분할은 하지 않음"],
            ["질문 합성", "600 × 3 = 1,800", "유형 5 × 말투 2를 지시문 변수로 돌림. 조문 표현을 그대로 베끼지 말라는 조건"],
            ["왕복 거르기", "1,800 → 1,350", "질문으로 다시 검색해 원래 조각이 상위 3에 없으면 버림"],
            ["답 불가 더하기", "1,350 + 250 = 1,600", "질문은 두고 정답 조각을 이웃 조각으로 바꿈. 정답은 고정 문장"],
            ["답 만들기", "1,600", "큰 공개 모델에 근거와 질문을 주고 답과 인용을 쓰게 함"],
            ["기계 검사", "1,600 → 1,480", "인용 형식, 인용 조의 일치, 답의 숫자, 길이"],
            ["중복 제거", "1,480 → 1,430", "같은 질문과 거의 같은 질문 제거"],
            ["사람 표본 검수", "150건을 읽음 → 1,430 → 1,400", "나온 불량 유형을 규칙으로 만들어 전체에 적용"],
            ["최종 분할", "학습 1,300 / 검증 100", "검증은 조 단위로 떼어 같은 조의 질문이 양쪽에 없게 함"],
          ]}
          min="42rem"
        />
        <div className={PROSE}>
          <p className="leading-7">
            첫 갈림길은 어디서 나누느냐다. 법 D를 통째로 빼 두면 시험 점수가 학습한 법의 이웃 조문을 외운 결과가 아님을 보일 수 있고, 검증 100건도 건 단위가 아니라 조 단위로 뗀다. 같은 조에서 나온 질문이 학습과 검증에 나뉘어 있으면 검증 손실이 실제보다 낮게 나오기 때문이다. 누출을 거르는 원리는 <Link to="/cs/ai/training-data-quality-gates">③</Link>에 있다.
          </p>
          <p className="leading-7">
            질문은 조각 하나에 셋을 만든다. 정의·요건·절차·기간이나 금액·적용 제외 다섯 유형에서 서로 다른 셋을 고르고 문어와 구어를 섞는데, 지시문 변수를 이렇게 쪼개 두면 나중에 어느 유형이 많이 버려졌는지 셀 수 있다. 지시문을 쓰는 법은 <Link to="/cs/ai/synthetic-training-data-recipes">②</Link>를 보면 된다.
          </p>
          <p className="leading-7">
            근거를 조립할 때는 정답 조각 곁에 같은 법의 이웃 조각 둘을 어려운 방해 예로 붙이고, 정답이 근거 셋의 첫째·둘째·셋째에 오는 비율을 거의 같게 맞춘다. 정답이 늘 첫째에 있으면 모델은 내용을 읽는 대신 위치를 배운다.
          </p>
          <p className="leading-7">
            왕복 거르기에서 버려진 450건은 어느 유형에서 많이 나왔는지를 보면 원인이 갈린다. 적용 제외 유형만 많이 떨어졌다면 질문이 모호했던 것이고, 유형과 상관없이 고르게 떨어졌다면 검색기가 조각을 잘못 잘랐을 가능성이 크다.
          </p>
          <p className="leading-7">
            답 불가 250건은 비율이 중요하다. 250 ÷ 1,600이 약 15.6%이고 시험의 32 ÷ 200이 16%인데, 운영에서 근거 없는 질문이 얼마나 되는지 모른다면 이 값부터 정해야 한다. 너무 높으면 답이 있는 문항까지 거절하는 모델이 된다(ⓒ가 그 신호다).
          </p>
          <p className="leading-7">
            답을 만드는 큰 공개 모델은 출력으로 다른 모델을 학습해도 되는 약관인지 먼저 확인해야 한다. 만든 답은 아래 규칙으로 거르는데, 규칙마다 불량 하나씩을 잡으므로 어느 규칙이 몇 건을 버렸는지 숫자를 남겨 둔다.
          </p>
        </div>
        <pre className={PRE}>{CHECKS}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            사람은 표본 150건을 읽어 합격률을 잰다. 첫 150건에서 126건이 합격(84%)이면 90%에 못 미치니 생성 지시문을 고쳐 다시 만들고, 고친 뒤 150건에서 138건(92%)이 나오면 통과로 본다. 이 숫자도 가정이고, 150건의 95% 반폭은 합격률 90% 근처에서 약 4.8점이라 경계에 걸리면 표본을 늘려야 한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 건수가 남는 비율"
          question="질문 1,800건은 어떤 비율로 줄어 학습 1,300건이 될까?"
          scope="설명용 가정이다. 학습 조각 600개, 조각당 질문 3건, 답 불가 250건."
          steps={[
            { label: "왕복 거르기", expression: "1,350 ÷ 1,800", result: "75%", reason: "원래 조각이 상위 3에 있는 질문만 남긴다." },
            { label: "답 불가 더하기", expression: "1,350 + 250", result: "1,600건", reason: "근거를 바꾼 질문을 더하고 비율은 250 ÷ 1,600 = 15.6%다." },
            { label: "기계 검사", expression: "1,480 ÷ 1,600", result: "92.5%", reason: "인용·숫자·길이 규칙을 어긴 120건을 버린다." },
            { label: "중복·검수 뒤", expression: "1,430 → 1,400", result: "1,400건", reason: "중복 50건, 검수에서 나온 규칙으로 30건을 더 버린다." },
            { label: "최종 분할", expression: "1,400 − 100", result: "학습 1,300건", reason: "검증 100건은 조 단위로 떼어 학습과 겹치는 조가 없게 한다." },
          ]}
          conclusion="1,800건에서 시작해 1,300건이 남고, 줄어든 500건에는 줄마다 이유가 있다."
          caveats={["건수는 모두 가정이고 실제 비율은 생성 모델과 지시문에 따라 크게 달라진다.", "버린 건수를 이유별로 세어 두지 않으면 자료를 고칠 때 돌아갈 줄을 알 수 없다."]}
        />
      </section>

      <section id="line" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 파일 한 줄을 열어 보면</h2>
        <ShortExplainer spec={GROUNDED_QA_ONELINE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            학습 파일은 한 줄이 JSON 하나인 JSONL이고, 아래는 그 한 줄을 읽기 좋게 펼친 가상 예다(실제 파일에서는 한 줄). messages는 TRL 문서의 대화형 언어 모델링 형식 그대로이고, 같은 줄의 meta는 학습에 쓰지 않는 꼬리표다.
          </p>
        </div>
        <pre className={PRE}>{LINE}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            값으로 기억할 곳은 셋이다. 근거 앞에 붙은 번호와 법령명·조 번호가 모델이 인용할 이름이 되고, 답은 조 번호를 괄호로 닫으며, meta의 gold_pos는 정답 조각이 몇 번째에 있었는지 적어 둔다. 이 기록이 있어야 앞에서 말한 위치 분포를 셀 수 있다.
          </p>
          <p className="leading-7">
            답 불가 한 줄은 아래처럼 생겼다. 정답 조각인 제12조가 근거에서 빠지고 이웃 조가 들어가 있으며, 답은 없다는 고정 문장으로 시작해 받은 조문을 밝힌다. 받은 조문을 적게 한 것은 기계 검사가 인용을 대조할 수 있게 하려는 설계다.
          </p>
        </div>
        <pre className={PRE}>{NOANS}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            system 문장은 하나로 고정하지 않고, 같은 뜻의 문장 셋과 system 칸이 아예 없는 경우를 섞어 네 모양으로 만든다. 한 문장으로만 학습하면 서비스에서 지침 문장이 조금만 바뀌어도 인용 습관이 같이 흔들리기 때문이다. meta를 어디에 두는지는 도구마다 다른데, 이 글이 읽은 TRL 문서에서는 추가 열의 처리를 확인하지 못했으니 학습 직전에 떼어 따로 보관하는 편이 안전하다. 파일 형식과 채팅 템플릿의 규칙은 <Link to="/cs/ai/chat-format-and-loss-masking">④</Link>에서 다룬다.
          </p>
        </div>
      </section>

      <section id="precheck" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 학습 전에 한 줄 읽어 보고 길이 재기</h2>
        <LengthCutViz />
        <div className={PROSE}>
          <p className="leading-7">
            학습을 시작하기 전에 한 줄을 채팅 템플릿에 통과시켜 문자열로 찍고, 토큰으로 바꿨다가 다시 풀어서 눈으로 읽는다. 볼 것은 역할 표지가 순서대로 있는지, 근거 셋이 user 칸에 그대로 들어갔는지, 답 끝에 끝 표지가 있는지, 손실이 켜진 글자가 답 칸뿐인지, 문장이 중간에 잘리지 않았는지다.
          </p>
          <p className="leading-7">
            손실을 답 칸에만 걸어 주는 설정은 TRL의 assistant_only_loss다. 문서를 보면 채팅 템플릿에 생성 구간 표지가 있어야 하고 알려진 모델 계열은 TRL이 템플릿을 고쳐 주므로, 쓰는 모델이 그 목록에 없을 때는 표지가 있는지 직접 확인해야 한다.
          </p>
          <p className="leading-7">
            다음은 길이다. 한 건의 토큰 길이는 system 문장, 근거 셋, 질문, 답을 더한 값이고, 아래는 이 과제를 위해 가정한 분포다. 길이 제한을 평균이 아니라 가장 긴 건에 맞춰야 하는 이유가 곧 나온다.
          </p>
        </div>
        <RefTable
          head={["구성", "평균 토큰(가정)", "비고"]}
          rows={[
            ["system 문장", "40", "변형마다 30~60"],
            ["근거 조각 셋", "450", "조각 하나 평균 150, 긴 항 단위 조각이 꼬리를 만듦"],
            ["질문", "40", "구어체가 더 김"],
            ["답", "120", "인용 괄호 포함"],
            ["한 건 합계", "650", "중앙 약 600, 95% 분위수 1,100, 최대 1,350"],
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            TRL의 max_length 기본값은 1024이고, 넘는 줄은 앞부분을 남기고 뒤를 자른다(문서의 truncation_mode 기본값 keep_start). 이 과제에서 뒤쪽은 곧 답이라서, 95% 분위수 1,100에 맞추면 5%의 줄에서 답과 끝 표지가 사라지고 모델은 그 줄로 끝맺음을 배우지 못한다. 제한선을 옮겨 가며 어디가 잘리는지를 따라가면 그림과 같다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그래서 max_length는 최대값 1,350보다 조금 큰 1,400으로 잡고, 그보다 긴 줄은 자르지 말고 파일에서 빼야 한다. 긴 줄이 빠지면 긴 조각의 질문이 모자라니 몇 건이 어느 유형에서 빠졌는지도 숫자로 남긴다. 정답 위치도 이때 다시 세어서, 답이 있는 약 1,100건에서 첫째·둘째·셋째가 각각 367건 안팎이어야 하고 한쪽이 절반을 넘으면 근거를 섞어 다시 만든다.
          </p>
        </div>
      </section>
    </>
  );
}
