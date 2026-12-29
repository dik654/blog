import ShortExplainer from "@/components/viz/ShortExplainer";
import { INTRO, COUNT } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";

const PROSE =
  "prose prose-neutral [overflow-wrap:anywhere] prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(table). 숫자는 ../entanglement-no-cloning-teleportation.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 광섬유 중간에서 큐비트를 읽고 다시 보내면 어떻게 될까?</h2>
        <ShortExplainer spec={INTRO} />

        <div className={PROSE}>
          <p className="text-lg leading-8">
            멀리 떨어진 두 지점을 광섬유로 잇고 큐비트 하나를 보낸다고 가정하자. 거리가 멀수록 광섬유가 빛을 더 많이 흡수해 신호가 약해진다. 보통의 통신망에서는 중간에 중계기를 두고 신호를 읽어 다시 보낸다.
          </p>
          <p className="leading-7">
            고전 중계기는 받은 비트를 복사한다. 0을 읽으면 새 신호에 0을 담고, 1을 읽으면 1을 담는다. 비트는 이렇게 읽어도 값이 그대로다. 그런데 0과 1을 겹쳐 놓은 큐비트는 한 번 재면 두 값 중 하나만 남는다.
          </p>
          <p className="leading-7">
            두 회로를 비교해 보자. 한 회로는 0과 1을 똑같이 복사한다. 다른 회로는 두 지점에 큐비트를 하나씩 놓고 두 측정값의 관계를 이용한다. 첫 회로로 임의의 상태까지 복사할 수 있을까? 두 번째 회로로 즉시 신호를 보낼 수 있을까? 큐비트의 상태를 그대로 옮기려면 무엇이 더 필요할까?
          </p>
          <p className="leading-7">
            세 질문 모두 두 큐비트의 진폭을 한 표에 적으면 답할 수 있다. 큐비트 하나의 진폭을 읽는 법은 <Link to="/cs/quantum/qubit-amplitude-phase-measurement">큐비트 하나: 진폭, 위상, 측정</Link>에서 다뤘다.
          </p>
          <p className="leading-7">
            여기서는 두 큐비트의 상태와 측정 결과를 살펴본다. 통신 중에 누군가 큐비트를 건드렸을 때 남는 흔적을 암호에 어떻게 쓰는지는 <Link to="/cs/crypto/quantum-key-distribution">양자 키 분배</Link>에서 다룬다.
          </p>
        </div>
        <ContentBoundary article="entanglement-no-cloning-teleportation" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 큐비트 n개를 진폭 2ⁿ개로 나타내고 한 번에 n비트를 읽는다</h2>
        <ShortExplainer spec={COUNT} />

        <div className={PROSE}>
          <p className="leading-7">
            큐비트 둘을 재면 00, 01, 10, 11 중 한 쌍이 나온다. 재기 전에는 네 결과에 진폭을 하나씩 배정해 상태를 적는다. 큐비트가 하나 늘면 앞의 결과마다 뒤에 0이나 1을 붙일 수 있으므로 가능한 결과와 진폭의 수가 모두 두 배로 늘어난다.
          </p>
          <p className="leading-7">
            큐비트 n개의 상태를 고전 컴퓨터에서 표로 전부 나타내려면 진폭 2ⁿ개를 적어야 한다. 그런데 한 번 재면 결과는 딱 한 줄, n비트다. 표를 통째로 흉내 내는 데 드는 공간과 한 번에 읽을 수 있는 정보량을 구분해야 한다.
          </p>
        </div>
      </section>
    </>
  );
}
