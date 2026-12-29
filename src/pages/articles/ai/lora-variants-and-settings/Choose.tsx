import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LV_CHECKED_SHORT, LV_ORDER_SHORT, LV_PREDICT_SHORT } from "./viz/sections.shorts";

const PROSE = "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES = [
  { href: "https://raw.githubusercontent.com/huggingface/peft/main/src/peft/tuners/lora/config.py", label: "PEFT LoraConfig 소스", note: "2026-12-25 확인(0.22.0 배포의 main). 기본값 r 8·alpha 8·dropout 0, use_rslora·use_dora·init_lora_weights 선택지와 설명, rank_pattern" },
  { href: "https://raw.githubusercontent.com/huggingface/peft/main/src/peft/tuners/lora/layer.py", label: "PEFT LoRA 층 소스", note: "2026-12-25 확인. 배율 계산(alpha ÷ r, alpha ÷ √r), olora_init의 QR, pissa_init이 기반 가중치를 덮어씀" },
  { href: "https://raw.githubusercontent.com/huggingface/peft/main/src/peft/tuners/lora/dora.py", label: "PEFT DoRA 소스", note: "2026-12-25 확인. 노름 항을 detach하는 구현, 출력 노드마다 크기 한 값" },
  { href: "https://raw.githubusercontent.com/huggingface/peft/main/src/peft/optimizers/loraplus.py", label: "PEFT LoRA+ 옵티마이저 소스", note: "2026-12-25 확인. create_loraplus_optimizer 인자와 비율·학습률 권고 주석" },
  { href: "https://raw.githubusercontent.com/huggingface/peft/main/src/peft/peft_model.py", label: "PEFT save_pretrained 소스", note: "2026-12-25 확인. path_initial_model_for_weight_conversion의 설명(PiSSA·CorDA·OLoRA 변환)" },
  { href: "https://arxiv.org/abs/2312.03732", label: "rsLoRA 논문", note: "2026-12-25 arXiv HTML 본문을 요약 도구로 확인. 정리, Llama 2·OpenOrca 실험, 부록 절제. 도출 전체는 따라가지 않음" },
  { href: "https://arxiv.org/abs/2402.12354", label: "LoRA+ 논문", note: "2026-12-25 arXiv HTML 앞 10만 자(전체 약 11.9만 자)를 요약 도구로 확인. 이론 개요, 비율 권고, GLUE·Llama 실험. 부록 증명은 읽지 않음" },
  { href: "https://arxiv.org/abs/2402.09353", label: "DoRA 논문", note: "2026-12-25 arXiv HTML 본문을 요약 도구로 확인. 분해 식, 가중치 분석, 표 1·7, 랭크 실험" },
  { href: "https://arxiv.org/abs/2404.02948", label: "PiSSA 논문", note: "2026-12-25 arXiv HTML 앞 10만 자(전체 약 14.6만 자)를 요약 도구로 확인. 초기화 식, 표 2·4, 한계 절" },
];

const KNOBS = [
  { name: "배율 맞추기", where: "lora_alpha, use_rslora", changes: "어댑터 출력의 크기", cost: "비용 없음. 랭크를 바꿀 때마다 배율을 적고, rslora를 켜면 학습률을 다시 훑는다" },
  { name: "LoRA+", where: "create_loraplus_optimizer", changes: "B의 학습 속도", cost: "비율과 학습률을 함께 훑는다. 배율을 키운 경우와 겹치는지 본다" },
  { name: "DoRA", where: "use_dora", changes: "크기를 따로 학습", cost: "스텝 시간과 메모리가 는다. 서빙은 병합해서. 낮은 랭크일 때 이득이 보고됨" },
  { name: "PiSSA·OLoRA", where: "init_lora_weights", changes: "어댑터의 출발점", cost: "기반 가중치가 바뀐다. 초기 어댑터를 저장하고 변환해 내보낸다" },
];

/** 본문 대응: choose → sources → prediction-questions. */
export default function Choose() {
  return (
    <>
      <section id="choose" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 어느 것부터 만질까</h2>
        <ShortExplainer spec={LV_ORDER_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            변형은 마지막 손잡이다. 성적이 모자랄 때 대개 먼저 고칠 것은 자료와 채팅 틀이고(<Link to="/cs/ai/grounded-qa-lora-walkthrough">근거 인용 QA 한 건</Link>이 그 점검을 따라간다), 그다음이 랭크·배율·학습률 같은 기본 설정이며, 그래도 모자랄 때 변형을 비교한다. 자료 한 줄이 잘못 만들어진 대가가 변형 하나의 향상(대개 1~4점)보다 훨씬 크기 때문이다.
          </p>
          <p className="leading-7">
            변형을 켤 때는 바꾸는 것을 하나씩 켠다. 아래 표에는 손잡이가 무엇을 바꾸고 무엇을 치르는지를 PEFT 0.22.0의 설정 이름과 함께 적었는데, 비용과 위험이 낮은 위쪽 줄부터 켜면 된다.
          </p>
        </div>
        <div className="not-prose my-6 hidden md:block">
          <table className="w-full border-collapse text-base">
            <caption className="pb-2 text-left text-sm text-muted-foreground">변형 손잡이 비교 (PEFT 설정 이름은 2026-12-25 소스 기준)</caption>
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">손잡이</th>
                <th className="py-2 pr-3">켜는 곳</th>
                <th className="py-2 pr-3">바꾸는 것</th>
                <th className="py-2">치르는 값, 확인할 것</th>
              </tr>
            </thead>
            <tbody className="align-top">
              {KNOBS.map((k) => (
                <tr key={k.name} className="border-b"><td className="py-2 pr-3">{k.name}</td><td className="py-2 pr-3">{k.where}</td><td className="py-2 pr-3">{k.changes}</td><td className="py-2">{k.cost}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="not-prose my-6 space-y-3 md:hidden">
          {KNOBS.map((k) => (
            <li key={k.name} className="rounded-md border border-border/60 p-3 text-sm leading-6">
              <p className="font-semibold">{k.name}</p>
              <p className="text-muted-foreground">켜는 곳: {k.where}</p>
              <p>바꾸는 것: {k.changes}</p>
              <p>{k.cost}</p>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            비교는 같은 자료와 같은 분할, 같은 평가셋에서 하되, 변형 하나가 아니라 변형과 기본 설정의 짝으로 시드를 셋쯤 바꿔 돌린다. 시드만 바꾼 같은 설정이 흔들리는 폭이 변형 간 차이보다 크면 변형의 효과를 말할 수 없어서인데, 이 폭을 정하는 것이 평가셋 크기다.
          </p>
        </div>
        <CalculationWalkthrough
          title="견적 · 점수 차이를 읽을 수 있는 크기"
          question="정확도 0.8쯤인 평가셋 200문항에서 변형이 2점 앞서면 믿을 수 있을까"
          scope="정확도 0.8과 200문항은 설명용 (가정)이며 정규 근사를 쓴다."
          steps={[
            { label: "표준오차", expression: "√(0.8 × 0.2 ÷ 200)", result: "0.0283", reason: "한 모델의 정확도가 흔들리는 폭." },
            { label: "95% 반폭", expression: "1.96 × 0.0283", result: "약 5.5점", reason: "한 모델 점수에 붙는 오차다." },
            { label: "읽기", expression: "5.5점 대 2점", result: "오차 안쪽", reason: "같은 문항을 묶어 짝 비교를 해도 2점은 가려내기 어려운 크기다." },
          ]}
          conclusion="2점 앞섬을 주장하려면 평가셋을 늘리거나 시드를 여러 번 돌려 변형과 기본 설정의 차이가 흔들림 밖에 있는지부터 보아야 한다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            PEFT가 지원하는 방법은 여기서 다룬 것보다 훨씬 많다. PeftType 목록에만 마흔 개가 넘는 이름이 있고(2026-12-25 main 소스) 어느 판에서 들어왔는지는 확인하지 않았다. 새 이름을 만나면 무엇을 신호로 받아 무엇을 조절하는지 한 문장으로 먼저 적어 보고, 위 표의 어느 줄에 놓이는지 찾아보자. 놓일 줄이 없는 방법이라면 평가 잡음 안에서 이기는지부터 확인한다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={LV_CHECKED_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 직접 열었다. 작성 환경에는 GPU가 없어 학습은 돌리지 않았고, 설정 조각은 소스에서 확인한 인자 이름으로 쓴 예상 형태다. 장난감 실험(numpy)과 매개변수 수는 직접 계산한 값이며, 논문 수치는 모두 저자 평가다.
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
        <ProgressiveDetail title="확인하지 못한 것" preview="논문은 요약 도구로만 읽음, 초기화 변형 원문, DoRA의 비교 조건, 시간 비용">
          <div className={PROSE}>
            <p className="leading-7">
              논문은 모두 요약 도구가 걸러 준 내용이라 표와 문장을 직접 대조하지 못했다. LoRA+와 PiSSA는 뒷부분(부록과 일부 절)이 요약 범위 밖이었고, rsLoRA의 도출과 LoRA+의 이론 증명은 따라가지 않았다. OLoRA·loftq·eva·corda 등 다른 초기화 변형의 원 논문은 열지 않았으며, 확인한 것은 PEFT 설정이 그 이름을 받는다는 것까지다.
            </p>
            <p className="leading-7">
              DoRA 논문에서 랭크 4와 8의 LoRA가 40% 안팎으로 나온 이유(배율·학습률을 다시 맞췄는지)와 DoRA가 실제로 스텝 시간을 얼마나 늘리는지는 확인하지 못했다. PiSSA의 변환 저장은 소스 docstring으로만 읽었을 뿐 실행하지 않았고, 어느 PEFT 판에서 어떤 초기화·방법이 들어왔는지도 따지지 않았다. 장난감 실험은 단일 층 회귀라 실제 모델의 손실 곡선을 대신하지 못한다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 조건을 바꾸면 결과가 어떻게 될까</h2>
        <ShortExplainer spec={LV_PREDICT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">알파 32, 랭크 16으로 학습하던 설정을 알파는 그대로 둔 채 랭크 128로 올리면 배율은 얼마가 될까? 같은 배율을 지키려면 알파는 얼마여야 할까? (답: 0.25, 알파 256, 1절)</p>
          <p className="leading-7">같은 알파 16에서 랭크 256의 알파÷랭크 배율과 알파÷√랭크 배율은 각각 얼마일까? (답: 0.0625와 1, 2절)</p>
          <p className="leading-7">PiSSA로 학습한 어댑터를 원래 기반 모델에 얹어 서빙하려면 학습 전에 무엇을 해 둬야 할까? (답: 초기 어댑터를 따로 저장해 두고 변환해 내보낸다, 5절)</p>
        </div>
      </section>
    </>
  );
}
