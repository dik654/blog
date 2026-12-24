import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { ETTR_TIMELINE_SHORT } from "./viz/ettr.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: ettr-and-history. 7.9시간·1.8시간·0.23시간은 Meta 분석의 보고값(앞은 관측, 뒤 둘은 모형 외삽), 체크포인트 주기·재시작 시간은 설명용 가정이다. */
export default function Ettr() {
  return (
    <section id="ettr-and-history" data-teach-level="A" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">4. ETTR로 읽기: GPU가 늘면 고장 간격이 줄고, 그 비용은 체크포인트 주기가 정합니다</h2>
      <div className={PROSE}>
        <p className="leading-7">
          자동 복구가 잘 되는지는 감으로 말하기 어려워서 비율로 잽니다. ETTR(Effective Training Time Ratio)은 작업이 쓸 수 있었던 시계 시간 가운데 실제로 진도가 나간 시간의 비율입니다. 진도가 안 나가는 시간은 대기, 고장 뒤 마지막 체크포인트 이후 날린 계산, 재시작 준비입니다.
        </p>
        <p className="leading-7">
          먼저 고장이 얼마나 자주 오는지부터 셉니다. 노드가 서로 독립적으로 일정한 비율로 고장 난다고 보면 작업 하나의 평균 고장 간격(MTTF)은 노드 수와 노드당 고장률의 곱의 역수이므로, GPU 수에 반비례합니다. Meta의 분석은 이를 경험적으로 확인했다고 적습니다.
        </p>
        <p className="leading-7">
          관측은 1,024 GPU 작업의 평균 고장 간격 7.9시간이고, 모형으로 외삽한 값은 16,384 GPU에서 1.8시간, 131,072 GPU에서 0.23시간입니다. 뒤 두 값은 노드 1,000대에 하루 약 6.5건이라는 비율을 쓰면 나오는 숫자입니다. 아래에서 손으로 확인해 봅시다.
        </p>
        <CalculationWalkthrough
          title="계산 장부 · 작업 크기와 고장 간격"
          question="노드당 고장률이 하루 1,000대에 6.5건일 때 GPU 16,384장짜리 작업은 몇 시간마다 끊기나요?"
          scope="노드가 독립이고 고장률이 일정하다는 모형의 값입니다. 6.5건은 위 외삽 값에서 거꾸로 맞춘 비율이며, 실제 고장률은 시기마다 크게 달라집니다."
          steps={[
            { label: "노드당 시간 비율", expression: "6.5건 ÷ 1,000대 ÷ 24시간", result: "0.000271건/시간", reason: "하루 단위 비율을 시간 단위로 바꿉니다." },
            { label: "노드 수", expression: "16,384 GPU ÷ 8", result: "2,048대", reason: "노드당 8장으로 셉니다." },
            { label: "작업 고장률", expression: "2,048 × 0.000271", result: "0.555건/시간", reason: "독립이면 노드별 비율을 더하면 작업 전체의 비율입니다." },
            { label: "평균 고장 간격", expression: "1 ÷ 0.555", result: "약 1.8시간", reason: "고장률의 역수가 평균 간격입니다. Meta가 외삽한 1.8시간과 일치합니다." },
            { label: "1,024 GPU일 때", expression: "128대 × 0.000271 → 1 ÷ 0.0347", result: "약 29시간", reason: "관측값 7.9시간보다 깁니다. 관측 기간의 실제 고장률이 이 비율보다 훨씬 높았다는 뜻입니다." },
          ]}
          conclusion="GPU가 16배(1,024→16,384)가 되면 같은 고장률에서 고장 간격은 16분의 1로 줄어듭니다. 단 비율이 고정이 아니라서 같은 작업 크기에서도 시기에 따라 몇 배씩 달라집니다."
          caveats={["노드 독립 가정은 랙·전원·망 단위로 함께 죽는 경우를 담지 못합니다.", "6.5건/1,000대·일은 이 글이 역산한 값이며 논문의 실제 관측값이 아닙니다."]}
        />
        <p className="leading-7">
          이제 고장 한 번의 비용을 봅니다. 고장이 나면 마지막 체크포인트 이후의 계산은 사라지는데, 고장은 주기 안의 어느 시점에나 오므로 평균으로 주기의 반을 잃습니다. 여기에 재시작에 드는 시간을 더하면 고장 한 번의 손실 L = 재시작 시간 + 체크포인트 주기의 절반이 됩니다.
        </p>
        <p className="leading-7">
          한 번의 사이클은 평균 MTTF만큼 진도가 나가고 L만큼 헛돕니다. 따라서 ETTR은 대략 MTTF ÷ (MTTF + L)입니다. 논문의 식은 체크포인트를 쓰는 비용과 대기 시간을 더 넣은 형태이고, 이 글의 식은 둘을 뺀 단순화입니다.
        </p>
        <CalculationWalkthrough
          title="계산 장부 · 같은 고장, 다른 ETTR"
          question="체크포인트 주기와 재시작 시간을 줄이면 큰 작업의 ETTR이 얼마나 오르나요?"
          scope="체크포인트 쓰기 비용과 대기 시간을 뺀 단순화 식입니다. 주기와 재시작 시간은 설명용 가정이고 평균 고장 간격은 Meta가 외삽한 1.8시간(16,384 GPU)입니다."
          steps={[
            { label: "느린 쪽 손실", expression: "재시작 15분 + 주기 60분 ÷ 2", result: "45분 = 0.75시간", reason: "주기가 길면 한 번 날리는 계산이 큽니다." },
            { label: "느린 쪽 ETTR", expression: "1.8 ÷ (1.8 + 0.75)", result: "약 0.71", reason: "10시간 중 약 2.9시간이 헛돕니다." },
            { label: "빠른 쪽 손실", expression: "재시작 5분 + 주기 10분 ÷ 2", result: "10분 ≈ 0.167시간", reason: "매 스텝 체크포인트 같은 장치가 이쪽에 가깝습니다." },
            { label: "빠른 쪽 ETTR", expression: "1.8 ÷ (1.8 + 0.167)", result: "약 0.92", reason: "같은 고장 간격에서 손실이 줄었을 뿐입니다." },
            { label: "131,072 GPU에서", expression: "0.23 ÷ (0.23 + 0.167)", result: "약 0.58", reason: "빠른 쪽 설정도 간격이 14분이면 크게 깎입니다." },
          ]}
          conclusion="고장이 잦아질수록 손실 L을 줄이는 일이 ETTR을 좌우하고, 크기가 계속 커지면 복구를 아무리 줄여도 한계가 옵니다."
          caveats={["ETTR 0.71과 0.92는 이 글의 가정이 만든 값이고 실측이 아닙니다.", "ByteDance는 9,600 GPU 작업을 석 달 돌려 ETTR 97%를 얻었다고 보고하지만 고장률과 설정이 달라 위 값과 직접 비교할 수 없습니다."]}
        />
        <ShortExplainer spec={ETTR_TIMELINE_SHORT} />
        <h3 className="mt-8 text-xl font-semibold">작은 작업이 치르는 비용과 문제 노드</h3>
        <p className="leading-7">
          큰 작업만 보고 최적화하면 놓치는 비용이 있습니다. Meta의 분석에서 하드웨어 고장으로 잃은 goodput의 16%는 고장 난 작업 자신이 아니라, 그 작업이 다시 들어오면서 밀려난 다른 작업에서 나왔습니다. 큰 작업의 재시작은 작은 작업의 대기로 번집니다.
        </p>
        <p className="leading-7">
          그래서 같은 노드가 반복해서 문제를 일으키는 것이 특히 해롭습니다. 논문은 그런 노드를 이력으로 찾아 미리 빼는 장치를 두고 두 클러스터에서 40대를 찾아 정확도 85% 이상을 보고합니다. 512 GPU 이상 작업의 실패율은 14%에서 4%로 내려갔습니다(저자 보고).
        </p>
        <p className="leading-7">
          두 설계는 시간 단위가 다릅니다. ByteDance는 터진 순간 초에서 분 안에 가르고, Meta는 며칠에서 몇 주의 이력으로 미리 뺍니다. 앞의 것은 이미 난 고장의 복구 시간 L을 줄이고, 뒤의 것은 고장이 오는 횟수 자체를 줄여 MTTF를 늘립니다. ETTR 식의 두 변수를 각각 건드립니다.
        </p>
      </div>
    </section>
  );
}
