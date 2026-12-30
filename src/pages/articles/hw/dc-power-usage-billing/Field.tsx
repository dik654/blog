import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import PowerSwingViz from "./viz/PowerSwingViz";
import { SOURCE, OPERATIONS } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const KEPCO = "https://cyber.kepco.co.kr/ckepco/front/jsp/CY/D/C/CYDCHP00105.jsp";

const NORMAL_READING = `# 15분 최대수요 감시 설정 (예시)
계약전력              150kW
요금적용전력(현재)    130kW   지난 12개월 래칫 대상 달의 최대
경보 1  130kW 초과   래칫 갱신 예정
경보 2  150kW 초과   계약 초과, 부가금 예고
감시 창  평일 08~22시, 토요일 08~22시 (공휴일 제외)

# 8월 12일(수) 15분 최대수요 (예시 출력)
구간            kW      창 안   경보
14:45-15:00    128.4   예      -
15:00-15:15    129.1   예      -
일 최대        129.1           정상`;

const FAULT_READING = `# 8월 13일(목) 신규 서버 번인 (예시 출력)
구간            kW      창 안   경보
15:00-15:15    158.7   예      경보 1, 경보 2
15:15-15:30    160.0   예      경보 1, 경보 2
일 최대        160.0
요금적용전력   130kW → 160kW   다음 해 7월분까지 유지 예상
계약 초과      10kW (6.7%)      이번 달 예고, 다음 초과부터 150%`;

const CAP_COMMANDS = `# GPU 전력 상한 확인 (예시)
$ nvidia-smi --query-gpu=index,power.draw,power.limit --format=csv
index, power.draw [W], power.limit [W]
0, 652.31 W, 700.00 W
1, 648.90 W, 700.00 W

# 상한 변경: 관리자 권한, 카드마다 (예시)
$ sudo nvidia-smi -i 0 -pl 560`;

/** 본문 대응: 5(source) → 6(operations). 원문 인용은 짧게, 나머지는 사례(130kW·160kW·150kW, 80장 GPU)에 적용한다. */
export default function Field() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 약관과 요금표, 업계 지표가 실제로 정한 것</h2>
        <div className="mb-6"><ShortExplainer spec={SOURCE} /></div>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            6절의 계산은 약관 몇 줄과 요금표 단서 한 줄에 기댄다. 어디까지가 규칙이고 어디부터가 해석인지 원문으로 확인해 보자.
          </p>
        </div>

        <div id="source-ratchet" className="scroll-mt-20">
          <CitationBlock source="한국전력공사 기본공급약관 제68조 제1항 (사이버지점 원문)" citeKey={1} href={KEPCO}>
            <q>검침 당월을 포함한 직전 12개월 중 12월분, 1월분, 2월분, 7월분, 8월분, 9월분 및 당월분의 최대수요전력 중 가장 큰 최대수요전력을 요금적용전력으로</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              같은 항은 가장 큰 최대수요전력이 계약전력의 30%에 못 미치면 30%를 쓴다고 이어진다. 최대수요전력을 잴 계량기가 없는 고객은 계약전력이 곧 요금적용전력이다(제2항). 12·1·2월분이 대상에 들어간 것은 부칙상 2012년 1월 검침분부터다.
            </p>
            <p className="leading-7">
              최대수요전력의 정의는 제2조에 있다. 최대수요전력을 계량할 수 있는 전력량계가 15분 단위로 누적 계산하는 전력이다. 6절의 160kW가 네 시간 시험 전체가 아니라 그중 한 15분 구간의 평균인 이유다.
            </p>
          </div>
        </div>

        <div id="source-window" className="mt-8 scroll-mt-20">
          <CitationBlock source="한전ON 「한글 전기요금표」 산업용(갑/을) (2026-12-11 확인)" citeKey={2} href="https://online.kepco.co.kr/PRM004D00">
            <q>요금적용전력은 중간부하 시간대와 최대부하 시간대의 최대수요전력 중 큰 것을 대상으로</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              약관 본문만 읽으면 보이지 않는 단서다. 같은 표 아래에는 공휴일의 최대수요전력과 사용량은 경부하로 계량하고, 공휴일이 아닌 토요일 최대부하 시간대 사용량은 중간부하로 계량한다는 문구가 있다.
            </p>
            <p className="leading-7">
              주의할 점이 둘 있다. 사이버지점의 약관 별표 요금표는 2023년 11월 단가에서 멈춰 있어 현행 단가는 한전ON에서 봐야 한다. 또 사이버지점 약관 부칙은 2023년 11월 개정까지만 실려 있어, 그 뒤 개정 여부는 확인하지 못했다.
            </p>
          </div>
        </div>

        <div id="source-overage" className="mt-8 scroll-mt-20">
          <CitationBlock source="한국전력공사 기본공급약관 제67조의3, 제45조 (사이버지점 원문)" citeKey={3} href={KEPCO}>
            초과사용부가금: 최대수요전력계를 단 고객은 초과 비율 20% 미만 150%, 20~30% 200%, 30~40% 250%, 40~50% 300%, 50~60% 350%, 60% 이상 400%를 초과전력에 기본요금 단가와 함께 곱한다(원문 표 요약).
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              같은 조 제4항은 처음 넘은 달에는 예고만 하고 두 번째 달부터 청구하며, 계약전력을 늘려 정상화한 달에는 청구하지 않는다고 정한다. 경험담에 흔한 "첫 달 경고, 이후 1.5배"라는 말과 맞는다.
            </p>
            <p className="leading-7">
              돈으로 끝나지 않는 선도 있다. 제45조 제3항 제11호는 이 고객이 7회 이상 초과사용하고 시정 요청에도 고치지 않으면 공급정지 사유로 둔다. 번인 일정을 매년 같은 방식으로 반복하는 곳은 횟수도 세어야 한다.
            </p>
          </div>
        </div>

        <div id="source-power-factor" className="mt-8 scroll-mt-20">
          <CitationBlock source="한국전력공사 기본공급약관 제41~43조 (사이버지점 원문)" citeKey={4} href={KEPCO}>
            역률 요금: 09~23시 월평균 지상 역률이 90%에 못 미치면 60%까지 1%당 기본요금의 0.2%를 더 받고, 95%까지 넘는 1%당 0.2%를 깎는다. 23~09시는 진상 역률 95%에 못 미치면 1%당 0.2%를 더 받는다(원문 요약).
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              역률은 30분 단위 값을 한 달 평균하되, 30분 값이 60% 미만이면 60%로, 95%를 넘으면 95%로 본다. 그래서 할인은 최대 기본요금의 1%, 할증은 최대 6%다. 3절의 방이면 할증 상한이 약 7.7만 원, 할인 상한이 약 1.3만 원이라 1,555만 원 청구서를 거의 흔들지 못한다.
            </p>
            <p className="leading-7">
              밤에만 진상 역률을 따로 보는 것은, 부하가 줄었는데 콘덴서를 그대로 두면 과보상으로 진상이 되고 그 진상 무효전력이 계통 전압을 밀어 올리기 때문이다. 입주 초기처럼 부하가 아주 낮으면 데이터센터도 배터리 장치 입력 필터와 긴 케이블 때문에 진상으로 기울 수 있다. 원리가 그렇다는 것이고 국내 사례 수치는 찾지 못했다.
            </p>
          </div>
        </div>

        <div id="source-pue-levels" className="mt-8 scroll-mt-20">
          <CitationBlock source="The Green Grid WP49 — PUE: A Comprehensive Examination of the Metric" citeKey={5} href="https://datacenters.lbl.gov/sites/default/files/WP49-PUE%20A%20Comprehensive%20Examination%20of%20the%20Metric_v6.pdf">
            Level 1(Basic)은 UPS 출력에서 월 1회 이상, Level 2(Intermediate)는 PDU 출력에서 일 1회 이상, Level 3(Advanced)는 IT 장비 입력에서 연속으로 IT 에너지를 잰다. 표기는 단계와 기간을 함께 적는다(원문 표 요약).
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              Level 1은 UPS 뒤의 PDU 변압기와 분기 배선 손실을, Level 2는 랙 PDU와 배선 손실을 IT 몫으로 센다. 그래서 공개 PUE를 비교할 때는 숫자보다 어느 레벨, 어느 기간인지를 먼저 묻게 된다.
            </p>
            <p className="leading-7">
              Uptime Institute 설문의 가중평균 PUE는 2025년 1.54, 2026년 1.52다. 국내는 녹색전환연구소가 대형 사업자 6곳의 2024년 보고서를 분석했는데, PUE를 공개한 곳은 4곳(1.2~1.49)이고 센터별 전력량을 공개한 곳은 1곳뿐이었다.
            </p>
          </div>
        </div>

        <ExplainedFormula
          question="요금표의 시간대 단가와 별개로 1kWh에 실제로 얼마를 냈을까?"
          idea="사용량 요금과 최대치 요금을 더하고 세금과 기금을 얹은 청구액을 그 달 쓴 kWh로 나눈다. 최대치 요금이 분자에 들어가기 때문에 부하율이 낮을수록 실효 단가가 오른다."
          formula={String.raw`p_{\text{eff}} = \frac{(E \, p_E + D \, p_D)(1 + t)}{E}`}
          annotatedFormula={String.raw`\underbrace{p_{\text{eff}}}_{\text{실효 단가}} = \frac{(\overbrace{E \, p_E}^{\text{전력량요금}} + \overbrace{D \, p_D}^{\text{기본요금}})\,\overbrace{(1 + t)}^{\text{부가세와 기금}}}{\underbrace{E}_{\text{한 달 kWh}}}`} mobileFormula={String.raw`\begin{gathered}\underbrace{p_{\text{eff}}}_{\substack{\text{실효}\\[2pt]\text{단가}}}\\[8pt]= \frac{(\overbrace{E \, p_E}^{\substack{\text{전력량}\\[2pt]\text{요금}}} + \overbrace{D \, p_D}^{\text{기본요금}})\,\overbrace{(1 + t)}^{\substack{\text{부가세와}\\[2pt]\text{기금}}}}{\underbrace{E}_{\substack{\text{한 달}\\[2pt]\text{kWh}}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`E \, p_E`,
              annotation: "쓴 kWh에 기후환경과 연료비조정까지 더한 단가를 곱한다. 사례는 81,760kWh와 153.2원이다",
            },
            {
              expression: String.raw`D \, p_D`,
              annotation: "요금적용전력에 kW당 기본요금 단가를 곱한다. 사례는 130kW와 9,810원이다",
            },
            {
              expression: String.raw`(1 + t)`,
              annotation: "부가세 10%와 전력산업기반기금 2.7%가 같은 전기요금에 붙으니 t는 0.127이다",
            },
            {
              expression: String.raw`\div E`,
              annotation: "한 달 kWh로 나눠 1kWh당 값으로 바꾼다. 같은 E라도 D가 커지면 값이 오른다",
            },
          ]}
          terms={[
            { symbol: "E", name: "한 달 사용량", description: "거래용 계량기가 적은 kWh다." },
            { symbol: String.raw`p_E`, name: "kWh당 단가", description: "계시별 전력량요금 평균에 기후환경요금과 연료비조정단가를 더한 값이다." },
            { symbol: "D", name: "요금적용전력", description: "래칫 창 안의 가장 큰 15분 최대수요전력이다." },
            { symbol: String.raw`p_D`, name: "kW당 기본요금 단가", description: "고압A 선택III는 9,810원이다." },
            { symbol: "t", name: "부가 비율", description: "부가세와 기반기금을 합한 0.127이다." },
          ]}
          assumptions={[
            "기반기금 2.7%는 10원 미만 절사를 무시한 근삿값이다.",
            "한 달 동안 단가와 요금적용전력이 바뀌지 않는다고 본다.",
          ]}
          interpretation="사례에 넣으면 (12,525,632 + 1,275,300) × 1.127 ÷ 81,760 ≈ 190원이다. 6절처럼 D가 160kW가 되면 같은 E에서 약 194원이 된다."
        />

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            원문을 겹쳐 보면 경계가 보인다. 래칫 창과 15분 정의, 초과 배율, 역률 기준은 약관과 요금표가 정하지만, 번인을 언제 할지와 PUE를 어느 레벨로 잴지, GPU 전력을 얼마로 둘지는 운영자가 스스로 정한다.
          </p>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 청구서에 안 보이는 출렁임과 전력 상한 운영</h2>
        <div className="mb-6"><ShortExplainer spec={OPERATIONS} /></div>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            15분 평균 계량기가 보지 못하는 것이 있다. 대규모 학습은 모든 GPU가 같은 박자로 계산하고 같이 통신하므로, 계산 구간에는 GPU가 최대 전력 가까이 쓰다가 통신 구간에는 유휴 수준으로 떨어진다. 수천 개 GPU가 같은 순간에 이를 반복한다.
          </p>
        </div>
        <PowerSwingViz />
        <div className={`${PROSE} mt-6`}>
          <h3 className="mt-8 text-xl font-semibold">출렁임이 계통과 발전기에 닿는 방식</h3>
          <p className="leading-7">
            Microsoft·OpenAI·NVIDIA 공동 논문은 이 출렁임이 데이터센터 전체에서 수십 MW 단위이고 주파수 에너지가 0.2~3Hz에 몰린다고 보고한다. 이 대역은 장거리 송전선 공진(1Hz 미만)과 가까운 발전기끼리의 진동(1~2.5Hz)에 걸친다. 맞물리면 발전기 축이 물리적으로 손상될 수 있다.
          </p>
          <p className="leading-7">
            실제 학습 센터를 계통 쪽에서 잰 기록도 있다. NERC 대형 부하 백서(2025)는 200MW 센터의 50MW 블록이 학습을 시작할 때 수요가 약 250ms 동안 초당 1.9 p.u.로 변했다고 적는다. 다른 센터는 약 450MW에서 40MW로 36초 만에 내려갔다.
          </p>
          <p className="leading-7">
            자체 발전기는 계통보다 훨씬 약하다. Vertiv·ST Telemedia·Baudouin 공동 백서는 2.4MW 디젤 발전기에 실측 H100 부하 모양을 부하 뱅크로 재현해 걸었다(벤더 시험). UPS 기본 설정에서는 배터리가 개입하지 않아 발전기 전압이 약 ±10%, 주파수가 약 −10% 흔들렸다.
          </p>
          <p className="leading-7">
            같은 시험에서 UPS의 부하 평활 모드로 피크를 최대 20%까지 배터리로 깎자 전압 ±0.5%, 주파수 −4% 수준으로 줄었다. 하지만 AI 부하가 IT 부하의 약 75%를 넘자 평활을 켜도 UPS가 바이패스 전원과 동기를 맞추지 못해 무순단 복귀가 불가능했다.
          </p>
          <p className="leading-7">
            이 결과가 운영 순서를 바꾼다. 백서가 권하는 것은 UPS를 항상 이중변환 모드로 두고, 덜 출렁이는 냉방 부하를 같은 발전기에 섞고, 발전기로 넘길 때 부하를 단계적으로 걸며, AI 부하를 받는 중에 UPS 정비로 바이패스를 발전기에 직결하는 순서를 피하는 것이다.
          </p>
          <p className="leading-7">
            정반대 관행도 공존한다. NERC 백서는 AI 데이터센터가 IT 장비의 UPS를 빼고 체크포인트로 대신하는 경우가 흔하다고 적는다. 평활을 UPS에 맡길지 UPS 자체를 뺄지는 센터마다 다르니, 두 출처를 같이 읽고 자기 센터의 전원 구성부터 확인해야 한다.
          </p>
          <p className="leading-7">
            배터리 쪽 비용도 있다. Vertiv 블로그는 일반 UPS가 빠른 부하 변동 때 배터리를 짧게 자주 써서 미세 방전이 쌓이고 수명이 깎인다고 쓴다(벤더). 배터리를 지킬지, 배터리로 위쪽을 지킬지가 설정 문제가 되는 셈이다(해석).
          </p>

          <h3 className="mt-8 text-xl font-semibold">전기를 일부러 버려 안정을 사는 방법</h3>
          <p className="leading-7">
            계통 사업자가 요구하는 것은 평균 kWh가 아니라 변동폭과 램프율이라, 전력이 떨어지는 구간을 일부러 채우기도 한다. Meta는 GB200마다 최대 약 800W를 쓰는 더미 연산을 상시 켜 두고 성능 영향을 3% 미만으로 봤다. GB200의 최저 전력 하한을 최대 90%로 걸면 에너지가 10.5% 늘어난다는 시뮬레이션도 있다.
          </p>
          <p className="leading-7">
            낭비 없이 받는 방법은 랙 안 축전이다. NVIDIA는 GB300 NVL72 전원부에 GPU당 65J의 콘덴서를 넣어 통신 구간에 채우고 계산 구간에 내보냄으로써, 학습 실측에서 계통 피크 수요를 최대 30% 줄였다고 밝혔다. 작업이 갑자기 끝나면 GPU가 전력을 천천히 내리도록 일부러 더 쓴다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">전력 상한을 거는 까닭은 요금이 아니라 용량</h3>
          <p className="leading-7">
            GPU 전력 상한(power cap)도 이 방에 그대로 적용해 볼 수 있다. 서버 10대의 GPU 80장 상한을 700W에서 560W로 내려 장당 140W를 줄였다고 하면(가정), 전기요금은 얼마나 줄고 처리량이 얼마나 떨어져야 손해일까?
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 전력 상한의 손익분기"
          question="GPU 상한을 140W 내리면 GPU-시간당 얼마를 아끼고, 손해가 나는 선은 어디일까?"
          scope="3절의 방(PUE 1.4, kWh당 153.2원)에서 GPU 80장만 센다. 140W 감소와 처리량 손실률은 가정이고 GPU 가격은 정하지 않고 손익분기로만 답한다."
          steps={[
            {
              label: "GPU 한 장이 한 시간에 아끼는 건물 전력량",
              expression: "0.14kW × 1.4 × 1시간",
              result: "0.196kWh",
              reason: "GPU가 덜 쓴 만큼 냉방과 변환 손실도 PUE 비율대로 같이 줄어든다고 본다.",
            },
            {
              label: "GPU-시간당 절감액",
              expression: "0.196kWh × 153.2원",
              result: "약 30원",
              reason: "kWh 단가만 곱했다. 요금적용전력도 내려가면 기본요금이 조금 더 줄어든다.",
            },
            {
              label: "방 전체 한 달 절감",
              expression: "30.03원 × 80장 × 730시간",
              result: "약 175만 원",
              reason: "3절 청구서 1,555만 원의 약 11%이며, 부가세와 기금 전 금액이다.",
            },
            {
              label: "처리량이 5% 떨어질 때 손익분기",
              expression: "30원 ÷ 0.05",
              result: "600원",
              reason: "GPU 한 장의 한 시간 가치가 600원을 넘으면 처리량 손실이 절감액보다 크다.",
            },
            {
              label: "처리량이 10% 떨어질 때 손익분기",
              expression: "30원 ÷ 0.10",
              result: "300원",
              reason: "손실이 클수록 손익분기 가치가 낮아져 상한이 더 쉽게 손해가 된다.",
            },
          ]}
          conclusion="GPU-시간의 가치(임대가든 감가상각이든)가 수백 원만 넘어도 전기요금 때문에 상한을 거는 것은 손해다. 상한이 이득인 경우는 전력(kW)이 묶여 GPU를 더 넣을 수 없을 때다."
          caveats={[
            "700W와 560W, 처리량 손실률은 계산용 가정이다. 실제 손실률은 작업마다 2배 넘게 다르다.",
            "GPU 가격과 임대가는 시점마다 달라 입력값으로 두고, 결론은 손익분기 값으로만 낸다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            하이퍼스케일러가 상한을 거는 이유는 그 둘째 경우다. Meta 논문에서 GB200을 1200W에서 1000W로 내리면 GPU당 성능은 5% 떨어졌지만, 같은 전력 예산에 GPU를 더 넣자 클러스터 처리량은 9% 늘었다. 900W에서는 GPU당 12% 손실, 클러스터 6% 증가였다.
          </p>
          <p className="leading-7">
            손실 폭은 작업마다 다르다. Emerald AI 연구에서 전력 감소율을 처리량 감소율로 나눈 값은 dense 학습 중앙값 1.27(전력 30% 감소에 처리량 약 24% 감소), MoE 미세조정 2.10이었다. H200은 상한 때 SM 클럭부터 내리고 메모리 클럭은 지켜서 메모리에 묶인 작업이 덜 아프다.
          </p>
          <p className="leading-7">
            곡선이 매끈하지도 않다. 같은 Meta 논문에서 GB200의 HBM 대역폭은 1000W까지 그대로였지만 800W에서 15% 급락했다. 그래서 상한값은 표를 보고 정할 것이 아니라 자기 작업으로 직접 재야 한다.
          </p>
          <p className="leading-7">
            상한은 다음처럼 걸고 확인한다. 다만 GPU 센서 값은 A100·H100에서 100ms마다 25ms 창만 보는 구조라 짧은 구간에서 크게 틀릴 수 있어서, 같은 카드 안의 상대 비교에만 쓴다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{CAP_COMMANDS}</code>
          </pre>

          <h3 className="mt-8 text-xl font-semibold">상한은 모두 같이, 몇 초 평균으로</h3>
          <p className="leading-7">
            Meta의 Dimmer는 분전반이 한도의 97%에 다가가면 그 아래 모든 랙의 GPU를 함께 조금씩 내린다. 동기 학습에서 일부 GPU만 크게 내리면 그 GPU가 낙오자(straggler)가 되어 작업 전체가 그 속도로 끌려가기 때문이다.
          </p>
          <p className="leading-7">
            판단은 1초마다 재서 7초 평균으로 한다. 차단기는 순간값이 아니라 과부하 크기와 지속 시간으로 떨어지기 때문인데, 같은 논문의 랙 상위 분전반은 10% 과부하를 17분 버티지만 40%에서는 60초 만에 떨어진다. 컨트롤러가 죽으면 GPU가 안전 한도로 돌아가도록 하트비트도 둔다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">15분 최대수요를 매일 감시하는 설정</h3>
          <p className="leading-7">
            6절의 래칫은 감시 설정으로 옮겨야 막힌다. 경보선은 계약전력만이 아니라 지금의 요금적용전력에도 건다. 아래는 사례 방의 설정과, 번인 전날과 당일의 기록이다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_READING}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_READING}</code>
          </pre>
          <p className="leading-7">
            판단을 가르는 값은 계약전력 150kW가 아니라 현재 요금적용전력 130kW다. 계약 안에 들어도 130kW를 넘는 순간 1년 치 기본요금이 바뀌기 때문이다. 감시 창을 08~22시로 둔 것도 경부하와 공휴일의 최대는 래칫에 들어가지 않아서다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">청구서 사고 한 건의 처음부터 끝</h3>
          <p className="leading-7">위의 고장 출력이 실제 사고가 되었다고 가정하고 한 줄씩 적어 보자(가정).</p>
          <ol>
            <li>증상: 8월분 청구서의 기본요금이 7월분보다 약 29만 원 늘었고 계약전력 초과 예고가 함께 왔다.</li>
            <li>원인: 8월 13일 15시대에 신규 서버 번인을 한꺼번에 돌려 15분 최대수요가 160kW로 찍혔다.</li>
            <li>격리: 같은 주에 잡힌 다른 번인과 부하 시험 일정을 멈추고, 남은 서버는 22시 이후로 옮겼다.</li>
            <li>복구: 래칫은 되돌릴 수 없어 다음 해 7월분까지 비용으로 잡고, 같은 달에 다시 넘기지 않도록 계약전력 조정 비용과 비교했다.</li>
            <li>재발 방지: 시험 승인 양식에 래칫 대상 달과 시간대 확인을 넣고, 현재 요금적용전력에 경보를 걸었다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">번인과 부하 시험 전 점검표</h3>
          <ol>
            <li>시험 달이 7·8·9·12·1·2월인지, 시험 시각이 08~22시 평일·토요일인지 확인한다.</li>
            <li>예상 피크를 현재 요금적용전력과 계약전력에 견줘 래칫 비용과 초과 비율을 미리 계산한다.</li>
            <li>랙을 나눠 순서대로 돌릴 때 15분 평균이 어디까지 오르는지 계산한다.</li>
            <li>계약전력을 넘을 시험이면 경부하 시간대 판정 방식을 한전에 먼저 확인한다.</li>
            <li>발전기로 시험한다면 UPS 모드와 평활 설정, 바이패스 직결 순서를 함께 확인한다.</li>
          </ol>
          <p className="leading-7">
            청구서 쪽과 설비 쪽의 운영은 여기까지다. 남은 것은 코로케이션처럼 청구 구조가 다른 경우와, 이 숫자들이 기대는 가정의 경계다.
          </p>
        </div>
      </section>
    </>
  );
}
