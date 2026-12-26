import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ENCODER_PATH_SHORT } from "./viz/path.shorts";
import { EN_DATA_SHORT } from "./viz/sections.shorts";

const PROSE = "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "not-prose my-4 overflow-x-auto rounded-md border border-border/60 bg-muted/30 p-3 text-sm leading-6";

/** 본문 대응: S(overview) → B(data). 숫자는 ../encoder-classifier-finetuning.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 뉴스 제목 하나에 큰 모델을 부르는 게 맞을까</h2>
        <ShortExplainer spec={ENCODER_PATH_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            뉴스 제목을 정치·경제·스포츠 같은 일곱 꼬리표 중 하나로 나누는 일이 하루 2만 건 들어온다고 해 보자(설명용 가정이다). 큰 생성 모델에 범주 설명을 넣은 지시문을 붙여 부르면 건마다 600토큰쯤(가정) 나가고, 하루로 치면 20,000 × 600 = 12,000,000토큰이다.
          </p>
          <p className="leading-7">
            답이 일곱 개 중 하나로 정해진 일에도 글을 쓸 줄 아는 모델까지 필요할까? 1억 매개변수쯤 되는 인코더에 제목만 넣고 꼬리표를 고르게 가르칠 수도 있는데, 그러려면 라벨이 붙은 제목이 몇 건 있어야 하는지가 먼저 궁금해진다.
          </p>
          <p className="leading-7">
            그 답은 남의 글에서 읽어 오기보다 내 자료로 건수를 바꿔 가며 직접 재는 쪽이 정확하다. 그래서 공개 데이터 하나를 잡고 기준선, 학습, 건수 곡선, 틀린 것 읽기를 차례로 따라간다. 실제로 학습을 돌린 결과표는 싣지 않고, 돌릴 때 쓰는 파일과 설정, 시간과 메모리의 견적식을 적는다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            분류 머리가 인코더 출력의 어느 자리를 읽는지는 <Link to="/cs/ai/bert-task-heads#task-head">BERT 과제 머리</Link>가 다루니 여기서는 다시 풀지 않는다. 지표의 뜻은 <Link to="/cs/ai/classification-metrics">분류 지표</Link>와 <Link to="/cs/ai/imbalanced-classification-evaluation">불균형 분류 평가</Link>에, 합격을 정하는 일반 절차는 <Link to="/cs/ai/finetune-evaluation-and-acceptance">맞춘 모델 합격시키기</Link>에 있고, 여기서는 그 위에서 한 과제를 끝까지 돌린다.
          </p>
          <p className="leading-7">
            먼저 합격 기준을 적어 둔다. 시험셋의 매크로 F1이 기준선인 예시 7개짜리 생성 모델 호출보다 5점 이상 높고, 가장 약한 범주의 재현율이 0.75 이상이면 합격이라고 정한다(둘 다 이 글이 정한 예시 값이다). 결과를 보고 나서 기준을 고치면 합격이 아니라 변명이 되므로 실험 전에 적는다.
          </p>
        </div>
        <ContentBoundary article="encoder-classifier-finetuning" />
      </section>

      <section id="data" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 자료를 열어 보니 시험셋이 학습셋과 달랐다</h2>
        <ShortExplainer spec={EN_DATA_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            쓸 자료는 한국어 뉴스 제목에 일곱 주제를 붙인 공개 자료 KLUE의 주제 분류 묶음(YNAT)이다. 허깅페이스 자료 카드는 라이선스를 CC BY-SA 4.0으로 적고(2026-12-25 확인), 학습 45,678건과 검증 9,107건에 열은 guid, title, label, url, date 다섯 개이며, 범주는 IT과학, 경제, 사회, 생활문화, 세계, 스포츠, 정치 순서로 0번부터 6번까지 매겨져 있다.
          </p>
          <p className="leading-7">
            학습에 넣기 전 파일 한 줄은 이렇게 바꾼다. 열 이름을 text와 label로 맞추고 범주 번호와 이름의 대응표를 따로 저장해 두는데, 나중에 틀린 것을 읽을 때 번호만 보고는 알 수 없기 때문이다.
          </p>
        </div>
        <pre className={PRE}>{`{"text": "유튜브 내달 2일까지 크리에이터 지원 공간 운영", "label": 3}
{"text": "...", "label": 5}
# labels.json: {"0":"IT과학","1":"경제","2":"사회","3":"생활문화","4":"세계","5":"스포츠","6":"정치"}`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            공개 파일로 직접 세어 보면 먼저 눈에 띄는 것이 범주 비율이다. 학습에서는 사회가 5,133건으로 11.2%인데 검증에서는 3,701건, 40.6%를 차지한다(공개 파일을 세어 얻은 값이라 누구나 다시 얻을 수 있다). KLUE 논문은 날짜를 기준으로 학습과 검증·시험을 나누고 학습에 없던 낱말이 든 제목을 일부러 넣었다고 밝히는데, 검증 9,107건 중 4,289건이 2020년 날짜인 것과 맞아떨어진다.
          </p>
          <p className="leading-7">
            이 차이는 지표 고르기에 바로 꽂힌다. 무엇이든 사회라고 답하는 모델이 검증에서 정확도 0.406을 받는데, 사회의 F1은 정밀도 0.406과 재현율 1의 조화평균 0.578이고 나머지 여섯 범주는 0이라 매크로 F1은 0.578 ÷ 7 ≈ 0.083이다. 정확도로는 그럴듯해 보이는 모델이 매크로 F1에서는 바닥으로 드러나므로, 판정에는 매크로 F1과 범주별 재현율을 쓴다.
          </p>
        </div>
        <div className="my-4 overflow-x-auto">
          <table className="w-full min-w-[30rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left"><th className="py-2 pr-3">범주</th><th className="py-2 pr-3">학습 건수</th><th className="py-2 pr-3">학습 비율</th><th className="py-2">검증 비율</th></tr>
            </thead>
            <tbody>
              {[
                ["IT과학", "5,235", "11.5%", "6.1%"],
                ["경제", "6,118", "13.4%", "14.8%"],
                ["사회", "5,133", "11.2%", "40.6%"],
                ["생활문화", "5,751", "12.6%", "15.0%"],
                ["세계", "8,320", "18.2%", "9.2%"],
                ["스포츠", "7,742", "16.9%", "6.3%"],
                ["정치", "7,379", "16.2%", "7.9%"],
              ].map((r) => (
                <tr key={r[0]} className="border-b"><td className="py-2 pr-3">{r[0]}</td><td className="pr-3">{r[1]}</td><td className="pr-3">{r[2]}</td><td>{r[3]}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그다음이 중복이다. 학습과 검증 사이에 글자 그대로 같은 제목은 한 건도 없었지만, 공백을 뺀 글자 3개 묶음의 겹침(자카드)이 0.8 이상인 짝은 검증 9,107건 중 3건이었고, 학습 안에서는 5,000건 표본의 3.78%가 다른 학습 제목과 그만큼 닮았다(후보를 겹침 상위 30개로 추린 근사 측정이다). 그중에는 사건이 같은 두 제목인데 라벨이 하나는 스포츠, 하나는 정치로 갈린 짝도 있어서, 이런 짝을 찾는 일이 라벨 오류를 찾는 첫걸음이 된다.
          </p>
          <p className="leading-7">
            라벨이 이렇게 갈리는 데는 이유가 있다. KLUE 논문에 따르면 세 사람이 따로 라벨을 붙여 셋이 모두 일치한 제목이 60.5%, 둘만 일치한 제목이 34.8%였고, 일치하지 않은 4.7%는 뺐으며 남은 자료의 일치도(크리펜도르프 알파)는 0.713이다. 제목 세 건 중 한 건 남짓이 다수결로 정해진 라벨이라는 뜻이라 어떤 모델도 만점 근처에 갈 수 없고, 합격 기준의 "5점 이상"도 이 천장 아래에서 읽어야 한다.
          </p>
          <p className="leading-7">
            시험셋은 검증 묶음을 범주별 비율을 지키며 반으로 갈라 한쪽을 개발용(학습률 고르기, 일찍 멈추기), 다른 쪽을 시험용으로 두는 식이다. 시험용은 모든 실험이 끝난 뒤 한 번만 열고, 분할 규칙의 일반론은 <Link to="/cs/ai/training-data-quality-gates">학습 자료 거르기</Link>가 다룬다. 제목이 지나치게 닮은 짝이 학습과 시험에 갈려 있으면 학습 쪽에서 지운다.
          </p>
        </div>
      </section>
    </>
  );
}
