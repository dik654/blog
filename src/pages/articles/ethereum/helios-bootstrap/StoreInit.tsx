import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import { codeRefs } from "./codeRefs";
import StoreSwapViz from "./viz/StoreSwapViz";

interface Props { onCodeRef: (key: string, ref: CodeRef) => void }

export default function StoreInit({ title, onCodeRef }: Props & { title: string }) {
  return (
    <section id="store-init" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">{title}</h2>
      <StoreSwapViz />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p>두 검사를 통과한 뒤 첫 저장 상태 S1을 만든다. 확정 헤더와 잠정 헤더는 모두 응답 헤더 H로 시작한다. 현재 위원회는 검증한 K이고 다음 위원회는 아직 모른다. 첫 갱신의 임계값을 재현하려면 참여 수 최댓값과 최선의 갱신 후보(best-valid-update) 같은 보조 항목도 초기화해야 한다.</p>
        <p>이 구현의 <code>apply_bootstrap</code>은 기존 <code>LightClientStore</code> 전체에 새 구조체를 한 번에 대입한다. <code>verify_bootstrap</code>이 오류를 돌려주면 적용 함수를 호출하지 않는다. 여기서 확인한 것은 메모리 안에서 교체하는 순서다. 디스크 저장이 중간에 끊기지 않는지, 프로세스가 종료된 뒤 복구할 수 있는지는 따로 시험한다.</p>
      </div>
      <div className="not-prose mt-5">
        <CodeViewButton label="저장소 전체를 교체하는 코드 보기" onClick={() => onCodeRef("hl-init", codeRefs["hl-init"])} />
      </div>
    </section>
  );
}
