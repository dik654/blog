import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { STACK_OUTLIER_SHORT } from "./viz/stack.shorts";
import { GPU_NODE_CROSS_SHORT } from "./viz/cross.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: fast-isolation. 퍼센트와 배수는 ByteDance의 보고값, 128프로세스 스택 묶기와 4x4 격자는 설명용 가정이다. */
export default function Isolation() {
  return (
    <section id="fast-isolation" data-teach-level="A" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">3. 원인을 찾기 전에 먼저 격리합니다: 값싼 방법부터 쓰는 순서</h2>
      <div className={PROSE}>
        <p className="leading-7">
          원인을 정확히 가리는 데는 시간이 듭니다. ByteDance 쪽 설계의 중심 생각은 정확한 규명보다 빠른 격리를 앞세우는 것입니다. 범인일 수 있는 노드를 넉넉히 빼고 예비 노드로 바로 이어 가면, 원인은 빠진 노드를 두고 나중에 천천히 살펴도 됩니다.
        </p>
        <p className="leading-7">
          대가는 멀쩡한 노드를 함께 놀리는 일입니다. 논문도 이를 과잉 축출이라 부르고, 그래서 이 방식은 곧바로 투입할 예비 노드가 있다는 전제 위에서만 성립합니다. 예비가 없는 클러스터에서 과잉 축출은 곧 용량 부족입니다.
        </p>
        <p className="leading-7">
          대응은 값싼 방법부터 차례로 올라갑니다. 먼저 초 단위로 GPU·망·호스트 상태를 조회하는 상시 점검이 걸면 그 노드를 곧바로 뺍니다. 다음은 같은 설정으로 다시 시도하고, 그래도 안 되면 최근 코드 변경을 되돌립니다. 모두 실패했을 때만 원인을 모르는 고장으로 보고 재현 시험을 합니다.
        </p>
        <p className="leading-7">
          이 순서가 값싼 이유는 해결되는 몫이 앞쪽에 몰려 있기 때문입니다. ByteDance는 점검으로 걸린 즉시 축출이 고장의 32.52%, 단순 재시도가 22.70%, 코드 되돌리기가 9.20%를 해결했고 재현 시험까지 간 것은 1.23%뿐이었다고 보고합니다(저자 보고, 이 글이 합계를 내지는 않았습니다).
        </p>
        <h3 className="mt-8 text-xl font-semibold">원인별로 대응을 가르는 방식</h3>
        <p className="leading-7">
          같은 순서가 원인에 따라 다른 길로 갈라집니다. 원인이 하드웨어면 그 노드를 격리하고 다른 노드에서 다시 시작합니다. 일시적인 소프트웨어 문제로 보이면 같은 노드에서 다시 시작합니다. 원인이 사용자 코드면 다시 시작해도 같은 곳에서 죽으니 재시작하지 않고 작성자에게 돌려줍니다.
        </p>
        <p className="leading-7">
          세 번째 갈래가 ETTR 계산에도 나옵니다. Meta의 지표는 사용자 코드의 오류를 빼고 클러스터 탓만 셉니다. 클러스터가 책임질 수 없는 시간을 점수에 넣지 않으려는 것이며, 그래서 감시기도 사용자 오류와 클러스터 고장을 먼저 가르는 일이 중요해집니다.
        </p>
        <h3 className="mt-8 text-xl font-semibold">멈춤은 스택을 모아 소수를 찾습니다</h3>
        <p className="leading-7">
          멈춤에는 오류가 없으니 모든 프로세스의 호출 스택을 모아 문자열로 묶습니다. 전제는 건강한 노드 대부분이 같은 자리에서 같은 일을 기다린다는 것입니다. 가장 큰 묶음은 정상으로 보고, 나머지 묶음을 의심하며, 의심 프로세스가 속한 병렬 그룹의 노드를 격리합니다.
        </p>
        <p className="leading-7">
          손으로 해 봅시다. 128개 프로세스 중 127개가 "all-reduce 완료 대기"에 서 있고 하나만 데이터 읽기 함수에 서 있습니다(가정). 큰 묶음은 127개, 작은 묶음은 1개이므로 그 하나가 있는 노드가 후보입니다. 노드를 읽는 데 로그를 뒤질 필요가 없습니다.
        </p>
        <ShortExplainer spec={STACK_OUTLIER_SHORT} />
        <p className="leading-7">
          이 방법은 한계도 분명합니다. 스택이 64개 대 64개로 갈리면 다수가 정상이라는 전제가 깨지고, 멈춘 원인이 느린 링크라서 모두가 같은 자리에 서 있으면 소수가 아예 생기지 않습니다. 어디까지나 값싼 첫 판단이며, 걸리지 않으면 다음 방법으로 올라갑니다.
        </p>
        <h3 className="mt-8 text-xl font-semibold">끝내 모를 때: 두 번 묶어 교차합니다</h3>
        <p className="leading-7">
          조용한 오염처럼 어디서도 신호가 없을 때는 재현 시험을 합니다. 논문은 텐서·파이프라인 병렬의 크기는 그대로 두고 데이터 병렬의 크기만 바꿔 작업을 두 번 돌린다고 적습니다. 아래 격자는 그 교차의 원리만 보이려는 이 글의 단순화입니다.
        </p>
        <ShortExplainer spec={GPU_NODE_CROSS_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · 두 번 묶어 범인 하나로 좁히기"
          question="노드 16대를 4×4로 두 번 묶어 시험하면 고장 난 노드 하나를 몇 번의 시험으로 찾나요?"
          scope="범인이 노드 하나이고 그 노드가 들어간 묶음은 반드시 실패한다는 가정입니다. 논문의 실제 재현 방식이 아니라 교차 원리를 보이는 예입니다."
          steps={[
            { label: "첫 묶음", expression: "16대 ÷ 4대씩 가로 줄", result: "4개 묶음", reason: "가로 줄 네 개를 각각 따로 돌립니다. 범인이 있는 줄만 실패합니다." },
            { label: "첫 결과", expression: "실패한 줄 1개", result: "후보 4대", reason: "16대 중 그 줄의 4대로 줄었습니다." },
            { label: "둘째 묶음", expression: "16대 ÷ 4대씩 세로 줄", result: "4개 묶음", reason: "이번에는 줄마다 첫째 묶음의 서로 다른 줄에서 한 대씩 모았습니다." },
            { label: "교차", expression: "실패한 가로 줄 ∩ 실패한 세로 줄", result: "후보 1대", reason: "두 줄이 겹치는 칸은 한 곳뿐입니다." },
            { label: "시험 횟수", expression: "4 + 4", result: "8번", reason: "16대를 하나씩 돌리는 16번보다 적습니다. 묶음이 클수록 이득이 큽니다." },
          ]}
          conclusion="두 번의 묶음 시험으로 후보가 16대에서 4대, 다시 1대로 좁혀지고 시험은 8번으로 끝납니다."
          caveats={["범인이 둘이거나 고장이 간헐적이면 교차가 어긋날 수 있습니다.", "논문은 TP·PP 크기를 고정하고 DP 크기만 바꾼다고 적고, 이 격자와 같지 않습니다."]}
        />
        <h3 className="mt-8 text-xl font-semibold">격리한 뒤 다시 돌아오는 시간을 줄이는 셋</h3>
        <p className="leading-7">
          격리가 끝나도 작업은 아직 멈춰 있습니다. 새 노드를 배정하고 환경을 구성하고 체크포인트를 읽는 시간이 길어서, ByteDance는 복구 쪽에도 장치를 셋 둡니다. 첫째는 미리 자가 점검을 마친 예비 노드입니다. 대수는 과거 고장 분포의 99번째 백분위로 정합니다.
        </p>
        <p className="leading-7">
          예컨대 하루에 고장 나는 노드 수가 대부분 0~3대(가정)라면 예비를 3대 둡니다. 둘째는 제자리 갱신으로, 노드를 바꾸지 않아도 되는 코드 수정은 파드 환경을 두고 코드만 갈아 끼웁니다. 두 장치가 재스케줄 대비 복구를 각각 10.87배, 11.04배 빠르게 했다고 보고합니다.
        </p>
        <p className="leading-7">
          셋째는 체크포인트를 매 스텝 비동기로 뜨고 사본을 함께 죽을 가능성이 낮은 다른 그룹에 두는 것입니다. 부담은 0.9% 미만이라고 보고합니다. 체크포인트가 촘촘할수록 고장 때 날리는 계산이 줄어든다는 사실이 다음 절의 계산에 그대로 들어갑니다.
        </p>
      </div>
    </section>
  );
}
