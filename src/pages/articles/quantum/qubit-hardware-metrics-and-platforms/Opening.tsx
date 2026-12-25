import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { QUBIT_METRICS_SHORT } from "./viz/metrics.shorts";
import ConnectivityViz from "./viz/ConnectivityViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(conditions) → 3(metrics). 숫자는 ../qubit-hardware-metrics-and-platforms.tsx 머리 주석의 공유 숫자(2026-12 기준 논문 보고값). */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 큐비트 1,000개라는 제목만으로는 기계를 고를 수 없습니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            양자컴퓨터 기사에 큐비트 1,000개를 달성했다는 제목이 올라왔다고 해 봅시다. 팀에서 이 기계로 무엇을 할 수 있는지 판단해야 한다면 제목에서 알 수 있는 것이 거의 없습니다.
          </p>
          <p className="leading-7">
            트랜지스터 10억 개짜리 칩이라는 말을 들어도 클럭이 얼마이고 오류 없이 동작하는지는 모르는 것과 같습니다. 큐비트는 트랜지스터보다 훨씬 쉽게 틀려서 개수 말고 따져야 할 것이 많습니다.
          </p>
          <p className="leading-7">
            이 글은 큐비트를 만드는 여섯 가지 방식이 각각 무엇을 큐비트로 쓰는지, 그리고 기사를 읽을 때 되물을 지표 다섯 개가 무엇인지를 다룹니다. 이 글을 읽기 전에{" "}
            <Link to="/cs/quantum/qubit-amplitude-phase-measurement">큐비트 하나의 진폭·위상·측정</Link>,{" "}
            <Link to="/cs/quantum/entanglement-no-cloning-teleportation">얽힘과 복제 불가</Link>,{" "}
            <Link to="/cs/quantum/quantum-gates-and-reversible-circuits">게이트와 회로</Link>를 읽었다고 가정합니다.
          </p>
          <p className="leading-7">
            수치는 모두 2026-12 기준으로 논문 초록이나 본문에서 직접 확인한 보고값이고, 회사의 발표는 누가 어떤 조건에서 주장했는지를 함께 적었습니다. 이 분야의 기록은 몇 달 단위로 바뀌므로 읽는 날짜를 꼭 확인하세요.
          </p>
        </div>
        <ShortExplainer spec={QUBIT_METRICS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림이 말하는 점은 하나입니다. 기사 제목이 가리키는 것은 다섯 계기 중 개수뿐이고, 나머지 넷은 기사 본문이나 원 논문을 열어야 보입니다.
          </p>
        </div>
        <ContentBoundary article="qubit-hardware-metrics-and-platforms" />
      </section>

      <section id="conditions" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 큐비트가 되려면 다섯 가지를 할 수 있어야 합니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            물리적으로 어떤 것이든 큐비트가 되려면 먼저 구별되는 두 상태가 있어야 합니다. 원자 속 전자의 두 에너지 준위, 전자 스핀의 위와 아래, 빛 알갱이가 두 경로 중 어디에 있는지 같은 것입니다.
          </p>
          <p className="leading-7">
            둘째로 시작할 때 항상 0으로 맞출 수 있어야 하고, 셋째로 1큐비트 게이트와 2큐비트 게이트를 걸 수 있어야 하며, 넷째로 값을 읽을 수 있어야 합니다. 트랜지스터가 되기 위한 조건과 비슷한 목록입니다.
          </p>
          <p className="leading-7">
            다섯째 조건이 양자컴퓨터를 어렵게 합니다. 이 모든 일을 하는 동안 상태가 환경에 의해 깨지지 않고 버텨야 합니다. 이 버티는 성질을 결맞음이라 하고, 깨지는 순간은 앞 글의 측정과 같은 일이 의도하지 않게 일어난 것으로 볼 수 있습니다.
          </p>
          <p className="leading-7">
            여섯 방식은 이 다섯 조건을 서로 다른 물리로 만족시킵니다. 어느 방식이든 게이트를 걸려면 큐비트에 무언가를 쏘아 상호작용시켜야 하는데, 큐비트를 쉽게 건드릴 수 있는 만큼 환경도 쉽게 건드립니다. 이 긴장이 아래 지표들을 만듭니다.
          </p>
        </div>
      </section>

      <section id="metrics" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 지표 다섯 개는 오류율, 결맞음, 연결, 속도, 개수입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            첫째 오류율은 2큐비트 게이트 한 번이 잘못될 확률입니다. 1큐비트 게이트나 읽기의 오류는 대개 더 작아서 가장 약한 고리인 2큐비트 게이트를 봅니다. 오류 정정이 동작하는 경계(문턱)가 표면 부호에서 약 1%이므로, 문턱의 몇 분의 1인지가 핵심 척도입니다.
          </p>
          <p className="leading-7">
            둘째 결맞음 시간은 T1과 T2로 적습니다. T1은 1이 0으로 떨어지기까지, T2는 중첩의 위상이 흐려지기까지 걸리는 시간입니다. 숫자 하나로는 비교가 안 되고, 게이트 한 번의 시간이나 오류 정정 한 주기로 나눠 결맞음 안에 연산을 몇 번 할 수 있는지로 읽어야 합니다.
          </p>
          <p className="leading-7">
            셋째 연결은 어느 큐비트 쌍 사이에 2큐비트 게이트를 걸 수 있느냐입니다. 칩 위 격자에서는 이웃끼리만 되고, 이온은 한 그릇 안의 모든 쌍이 되며, 중성 원자는 원자를 옮겨 와서 임의의 쌍을 짝지을 수 있습니다. 연결이 좁으면 먼 쌍은 중간 큐비트를 거쳐 가며 오류가 쌓입니다.
          </p>
          <p className="leading-7">
            넷째 속도는 게이트와 읽기와 오류 정정 한 주기에 걸리는 시간입니다. 초전도는 마이크로초, 이온과 원자는 밀리초라서 같은 계산이 1,000배까지 다른 시간에 끝납니다. 다섯째 개수는 위 네 가지가 유지되는 채로의 큐비트 수여야 의미가 있습니다.
          </p>
        </div>
        <ConnectivityViz />
        <CalculationWalkthrough
          title="계산 장부 · 지표를 숫자로 읽기"
          question="이온 장치의 오류 7.9×10⁻⁴와 원자 게이트 충실도 99.854%는 문턱의 몇 분의 1이고, 결맞음 안에 주기를 몇 번 넣을 수 있나요?"
          scope="문턱은 표면 부호 기준 약 1%로 둡니다(오류 모형에 따라 달라집니다). 오류율은 논문 초록의 보고값이고, 원자 배열의 주기 1 ms는 설명용 가정입니다."
          steps={[
            {
              label: "이온 2큐비트 게이트",
              expression: "10⁻² ÷ 7.9×10⁻⁴",
              result: "약 12.7배 아래",
              reason: "98큐비트 이온 장치가 평균 7.9×10⁻⁴로 보고한 값을 문턱 1%와 나눕니다.",
            },
            {
              label: "원자 2큐비트 게이트",
              expression: "100% − 99.854% = 0.146%",
              result: "1.46×10⁻³, 약 6.8배 아래",
              reason: "충실도 99.854%는 오류 0.146%와 같은 말이라 문턱 1%와 나누면 6.8배입니다.",
            },
            {
              label: "손실을 걸러 낸 경우",
              expression: "100% − 99.941% = 0.059%",
              result: "5.9×10⁻⁴, 약 17배 아래",
              reason: "같은 논문이 사라진 원자를 사후에 걸러 낸 값으로 보고했습니다. 걸러 낸 만큼 실행을 버렸으므로 조건이 다른 숫자입니다.",
            },
            {
              label: "초전도 단일 소자의 결맞음/주기",
              expression: "1.68 ms ÷ 1.1 µs",
              result: "약 1,527주기",
              reason: "연구용 단일 소자의 T1 1.68 ms와 표면 부호 실험의 한 주기 1.1 µs를 나눈 것입니다. 서로 다른 장치의 값을 한 줄에 둔 자릿수 감각용입니다.",
            },
            {
              label: "원자 배열의 결맞음/주기",
              expression: "12.6 s ÷ 1 ms",
              result: "12,600주기",
              reason: "6,100개 원자 배열에서 보고된 결맞음 12.6초를 주기 1 ms(가정)로 나눕니다. 이 배열은 게이트 실험이 아니라 유지 시간의 측정입니다.",
            },
          ]}
          conclusion="오류율은 세 방식 모두 문턱의 6~17배 아래에 모여 있고, 결맞음/주기는 방식마다 자릿수가 다릅니다."
          caveats={[
            "측정 방법과 칩 전체 평균인지 최고 큐비트 하나인지가 논문마다 다르므로 숫자를 직접 줄 세울 수 없습니다.",
            "결맞음 시간의 종류(T1, T2, 스핀 메아리)가 장치마다 다릅니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 계산이 보여 주는 것은 순위가 아닙니다. 오류율은 비슷한 자리에 모였으니 방식을 가르는 것은 속도와 연결, 그리고 개수를 키우는 방법이고, 그 차이를 다음 절에서 방식별로 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
