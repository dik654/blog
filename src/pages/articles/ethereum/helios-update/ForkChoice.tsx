import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation";
import { codeRefs } from "./codeRefs";
import BestUpdateLadderViz from "./viz/BestUpdateLadderViz";
import ForceUpdateBranchViz from "./viz/ForceUpdateBranchViz";

interface Props {
  title: string;
  onCodeRef: (key: string, ref: CodeRef) => void;
}

export default function ForkChoice({ title, onCodeRef }: Props) {
  return (
    <section id="candidate-order" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">{title}</h2>
      <BestUpdateLadderViz />
      <div
        id="best-update"
        className="prose [overflow-wrap:anywhere] prose-neutral max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>가장 높은 슬롯이 항상 앞서지는 않는다</h3>
        <p>검증된 자료가 여러 건이라면 2/3 이상이 참여한 후보를 먼저 고른다. 둘 다 미달이면 참여 수가 많은 쪽이 우선이다. 여기서 결정되지 않으면 해당 기간에 필요한 다음 위원회의 증거, 확정 기록, 서명 대상과 같은 기간의 확정 기록이 있는지 차례로 살핀다. 한쪽에만 있으면 그쪽이 우선이고 여기까지 같아도 참여 수가 다르면 더 많은 쪽을 남긴다.</p>
        <p>그래도 같으면 서명 대상 슬롯이 더 오래된 후보를 고른다. 그마저 같다면 서명 슬롯이 더 이른 쪽을 남긴다. 품질이 비슷한 후보끼리 자주 바뀌지 않도록 하는 규칙이다. 이 순위로는 경량 클라이언트가 보관할 후보만 정한다. 전체 노드가 정식 체인을 고르는 문제는 따로 있다.</p>
      </div>

      <div className="not-prose mt-5">
        <CodeViewButton
          label="후보 비교 코드 보기"
          onClick={() =>
            onCodeRef("hl-best-update", codeRefs["hl-best-update"])
          }
        />
      </div>

      <ForceUpdateBranchViz />

      <div
        id="force-update"
        className="prose [overflow-wrap:anywhere] prose-neutral mt-10 max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>갱신이 오래 멈췄을 때 주의할 점</h3>
        <p>확정 헤더가 위원회 한 기간보다 오래 멈추고 <code>best_valid_update</code>가 남아 있을 때를 다루는 예외가 <code>force_update</code>다. 이 예외로 남은 헤더에는 통상의 정족수가 보장되지 않는다. 기존 값보다 더 최근의 확정 기록이 없을 때는 서명 대상 헤더가 확정 자리에 남을 수도 있다.</p>
        <p>이 경우 정상적인 자료가 차단됐을 가능성이 없어야 한다고 코드 주석도 경고한다. 정체가 풀려도 통상적인 2/3 확정과 같은 보장을 기대할 수 없다. 서버 장애나 검열 가능성을 어떻게 판단할지, 재시작과 되돌리기를 어떻게 다룰지는 설정과 운영을 살펴볼 때 구분한다.</p>
      </div>

      <div className="not-prose mt-5">
        <CodeViewButton
          label="장기 정체에 관한 코드 주석과 주의점 보기"
          onClick={() =>
            onCodeRef("hl-force-update", codeRefs["hl-force-update"])
          }
        />
      </div>

      <div
        id="self-check"
        className="prose [overflow-wrap:anywhere] prose-neutral mt-12 max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>저장 상태의 변화 다시 보기</h3>
        <ol>
          <li>잠정 헤더의 조건과 2/3 참여를 요구하는 적용 조건은 어떻게 다를까?</li>
          <li>기간 0의 다음 위원회 K1이 기간 1의 현재 위원회가 되는 근거는 무엇일까?</li>
          <li>에포크 경계에서 체크포인트를 받아도 디스크 기록은 따로 확인해야 하는 이유가 무엇일까?</li>
          <li>갱신 후보의 순위와 전체 노드가 정식 체인을 정하는 일은 무엇이 다를까?</li>
          <li>장기 정체 때의 예외가 통상적인 2/3 확정과 같은 안전성을 보장하지 못하는 이유는 무엇일까?</li>
        </ol>
      </div>

      <div id="paper-helios-update-source" className="scroll-mt-24">
        <CitationBlock
          source="a16z/helios source snapshot 43a8c9f — consensus-core Store transition"
          href="https://github.com/a16z/helios/blob/43a8c9f3cdda41a6f383c4db41d9a83f102638b1/ethereum/consensus-core/src/consensus_core.rs"
          citeKey={1}
          type="code"
        >고정한 헬리오스 커밋과 네트워크 기본값, 포크 설정에서 갱신 자료를 메모리에 반영하는 순서를 확인했다. 후보와 참여 최댓값, 잠정 헤더와 확정 헤더, 위원회 교체, 체크포인트와 장기 정체 예외까지 살펴볼 수 있다. 디스크 보존과 재시작 뒤 복구, 개별 환경에서의 성능은 보장하지 않는다.</CitationBlock>
      </div>

      <div id="paper-light-client-update-spec" className="scroll-mt-24">
        <CitationBlock
          source="Ethereum consensus-specs v1.6.1 — light-client sync protocol"
          href="https://github.com/ethereum/consensus-specs/blob/v1.6.1/specs/altair/light-client/sync-protocol.md"
          citeKey={2}
        >자원이 제한된 경량 클라이언트가 외부 자료를 검증해 잠정 헤더와 확정 헤더, 위원회를 유지하는 명세다. v1.6.1의 포크와 기본값, 신뢰할 저장 상태를 정하고 후보 비교와 적용, 장기 정체 예외를 실행 가능한 의사 코드로 확인한다. 헬리오스의 디스크 기록과 조회 주기, 실행 상태의 유효성은 이 명세가 정하지 않는다.</CitationBlock>
      </div>
    </section>
  );
}
