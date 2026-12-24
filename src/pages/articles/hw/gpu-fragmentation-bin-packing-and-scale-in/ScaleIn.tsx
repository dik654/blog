import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { SCALE_IN_ORDER_SHORT } from "./viz/scalein.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: scale-in-order. 삭제 순서와 주석은 쿠버네티스 ReplicaSet 문서, 노드 3대·복제본 8개와 비용 값은 설명용 가정이다. */
export default function ScaleIn() {
  return (
    <section id="scale-in-order" data-teach-level="A" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">4. 줄일 때는 어느 파드가 먼저 지워지는지가 다시 조각을 만듭니다</h2>
      <div className={PROSE}>
        <p className="leading-7">
          꽉 채워 배치해도 줄이는 쪽에서 다시 조각이 납니다. 복제본 수를 줄이면 ReplicaSet 컨트롤러가 지울 파드를 고르는데, 이 순서가 배치를 고려하지 않기 때문입니다. 컨트롤러와 ReplicaSet의 관계는 <Link to="/cs/cloud/kubernetes-controllers-reconcile-deployment-job">컨트롤러는 목표 상태를 복구한다</Link>가 다룹니다.
        </p>
        <p className="leading-7">
          쿠버네티스 문서는 줄일 때의 정렬 순서를 네 규칙로 적습니다. Pending이면서 스케줄되지 않는 파드가 먼저, 다음은 삭제 비용(pod-deletion-cost) 주석 값이 낮은 파드, 그다음은 복제본이 많은 노드의 파드, 그다음은 더 최근에 만든 파드입니다. 모두 같으면 무작위입니다.
        </p>
        <p className="leading-7">
          세 번째 규칙가 문제입니다. 이 규칙은 한 노드에 복제본이 몰리지 않게 하려는 것이라 노드가 가장 꽉 찬 쪽 파드부터 지웁니다. 가용성에는 좋지만, 방금 우리가 모아 둔 노드를 도로 헐어서 GPU 조각을 만드는 방향입니다.
        </p>
        <CalculationWalkthrough
          title="계산 장부 · 복제본 2개를 줄이는 두 가지 순서"
          question="노드 3대에 흩어진 2 GPU 복제본 8개 중 2개를 지우면, 8 GPU 파드가 들어갈 노드가 생기나요?"
          scope="노드 A, B, C(노드당 GPU 8장)에 복제본이 각각 4, 3, 1개 있고 모두 2 GPU를 씁니다. 두 번째 지우는 파드의 생성 시각 비교는 A의 파드가 더 최근이라고 가정했습니다."
          steps={[
            { label: "처음 빈 GPU", expression: "A 8−8, B 8−6, C 8−2", result: "0, 2, 6장", reason: "합계는 8장이지만 가장 빈 노드가 6장입니다." },
            { label: "기본 순서 1번째", expression: "복제본 많은 노드 A(4개)", result: "A에서 1개 삭제", reason: "문서의 세 번째 규칙입니다. A가 3개가 됩니다." },
            { label: "기본 순서 2번째", expression: "A 3개 = B 3개, 더 최근 파드", result: "A에서 1개 삭제(가정)", reason: "복제본 수가 같으니 네 번째 규칙인 생성 시각으로 갑니다." },
            { label: "기본 순서 결과", expression: "A 2개, B 3개, C 1개", result: "빈 GPU 4, 2, 6장", reason: "합계는 12장으로 늘었지만 최대는 여전히 6장입니다." },
            { label: "삭제 비용을 매김", expression: "각 파드의 값 = 그 노드의 복제본 수", result: "C 1, B 3, A 4", reason: "값이 낮은 쪽부터 지워지므로 가장 덜 찬 노드가 먼저 비워집니다." },
            { label: "비용 순서 결과", expression: "C 1개 삭제, 다음은 B 3 중 1개", result: "A 4개, B 2개, C 0개", reason: "삭제 비용 규칙이 노드별 복제본 수 규칙보다 앞서 적용됩니다." },
            { label: "빈 GPU", expression: "A 8−8, B 8−4, C 8−0", result: "0, 4, 8장", reason: "C 한 대가 통째로 비어 8 GPU 파드가 들어갑니다." },
          ]}
          conclusion="같은 두 개를 지워도 기본 순서에서는 최대 6장, 삭제 비용을 매기면 8장이 비어서 8 GPU 파드가 들어갑니다."
          caveats={["삭제 비용 값은 이 글이 정한 예입니다. 문서는 값의 범위와 의미만 정하고 어떤 값을 줄지는 응용에 맡깁니다.", "기본 순서의 두 번째 삭제는 생성 시각 가정에 따라 달라질 수 있습니다."]}
        />
        <ShortExplainer spec={SCALE_IN_ORDER_SHORT} />
        <h3 className="mt-8 text-xl font-semibold">삭제 비용 주석의 규칙과 한계</h3>
        <p className="leading-7">
          주석 이름은 controller.kubernetes.io/pod-deletion-cost이고 파드에 붙입니다. 값은 정수이며 범위는 -2147483648부터 2147483647까지, 달지 않은 파드는 0으로 칩니다. 값이 낮은 파드가 먼저 지워지고, 같은 ReplicaSet 안에서만 비교합니다. 쿠버네티스 1.22부터 베타입니다.
        </p>
        <p className="leading-7">
          한계도 문서에 있습니다. 이 주석은 최선 노력(best-effort)으로 반영되어 삭제 순서를 보장하지 않습니다. 또 지표 값에 따라 자주 갱신하지 말라고 경고합니다. 갱신마다 API 서버에 파드 업데이트가 쏟아지기 때문입니다.
        </p>
        <p className="leading-7">
          그래서 쓰는 방법도 정해집니다. 줄이기 직전에 한 번 값을 매기고 줄입니다. 문서가 드는 예는 응용이 직접 축소를 제어해서 파드마다 사용률에 비례한 값을 미리 정해 두는 경우입니다. 자동으로 줄이는 시스템이 복제본 수만 바꾼다면 이 방식으로는 노드 배치를 알 수 없습니다.
        </p>
      </div>
    </section>
  );
}
