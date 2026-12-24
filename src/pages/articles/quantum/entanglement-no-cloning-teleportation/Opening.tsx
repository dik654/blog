import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(table). 숫자는 ../entanglement-no-cloning-teleportation.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 광섬유 중간에 중계기를 둘 수 없는 이유</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            멀리 떨어진 두 거점 사이에서 큐비트 하나를 광섬유로 보내야 한다고 해 봅시다(설명용으로 구성한 사례입니다). 거리가 길어질수록 빛이 흡수되어 신호가 약해지므로, 보통의 네트워크라면 중간에 중계기를 두어 신호를 읽고 다시 쏩니다.
          </p>
          <p className="leading-7">
            고전 중계기가 하는 일은 결국 복사입니다. 받은 비트를 읽어 같은 비트를 새로 내보내면 되고, 읽는 일이 비트를 망가뜨리지 않기 때문입니다. 큐비트에는 이 방법이 통하지 않습니다.
          </p>
          <p className="leading-7">
            이 장이 풀 질문은 세 개입니다. 모르는 큐비트 상태를 복사하는 장치는 왜 만들 수 없을까요. 멀리 떨어진 두 큐비트가 서로 영향을 준다는 말은 즉시 신호를 보낼 수 있다는 뜻일까요. 그렇다면 큐비트를 어떻게 옮길 수 있을까요.
          </p>
          <p className="leading-7">
            세 질문의 답은 모두 큐비트가 둘 이상일 때의 상태 표에서 나옵니다. 큐비트 하나는 앞 글 <Link to="/cs/quantum/qubit-amplitude-phase-measurement">큐비트 하나: 진폭, 위상, 측정</Link>이 다뤘고, 이 글은 그 위에서 시작합니다.
          </p>
          <p className="leading-7">
            이 글은 암호의 관점을 따로 다루지 않습니다. 가로채면 흔적이 남는다는 사실이 암호에 어떻게 쓰이는지는 <Link to="/cs/crypto/quantum-key-distribution">양자 키 분배</Link> 글이 맡습니다.
          </p>
        </div>
        <ContentBoundary article="entanglement-no-cloning-teleportation" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 큐비트 n개의 상태는 진폭 2ⁿ개이고, 재면 n비트가 나옵니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            입출력으로만 보면 큐비트 둘은 이렇게 움직입니다. 준비할 때 넣는 것은 가능한 결과 네 개(00, 01, 10, 11)마다 하나씩, 진폭 네 개이고 측정하면 두 비트 하나가 나옵니다. 큐비트가 하나 늘 때마다 가능한 결과가 두 배가 되어 진폭의 수도 두 배가 됩니다.
          </p>
          <p className="leading-7">
            이 사실은 두 방향으로 읽힙니다. 진폭이 2ⁿ개나 필요하니 큐비트가 저장소처럼 보이지만, 측정으로 꺼낼 수 있는 것은 n비트뿐이므로 저장 용량이 아닙니다. 2ⁿ이 크다는 것은 고전 컴퓨터가 이 상태를 흉내 낼 때 드는 비용이 크다는 뜻입니다.
          </p>
        </div>
      </section>
    </>
  );
}
