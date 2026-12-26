import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TRIAGE_LADDER_SHORT } from "./viz/triage.shorts";
import { FAILURE_CLASSES_SHORT } from "./viz/classes.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview, failure-classes. 수치는 NVIDIA 문서의 Xid 표와 두 학습 인프라 논문의 보고값이고 이 글이 만든 값이 아니다. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 학습 작업 128 GPU 중 한 장이 사라진 새벽</h2>
        <ShortExplainer spec={TRIAGE_LADDER_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            GPU 서버 16대(노드당 8장, 모두 128장)로 학습 하나를 돌리는 중에 7번 노드의 GPU 한 장이 로그에 Xid 79를 남겼다고 해 보자(설명용 가정). 작업은 멈췄고 나머지 127장은 놀고 있다. 누가 무엇을 해야 다시 돌아갈까?
          </p>
          <p className="leading-7">
            사람이 깨어나 노드를 빼고 작업을 다시 올릴 때까지 기다리면 아침까지 128장이 논 셈이다. 그래서 큰 클러스터는 이 과정을 자동으로 돌리고, 얼마나 잘 돌렸는지는 ETTR이라는 비율 하나로 잰다. 고장을 분류하고, 대응 순서를 정하고, 비율을 계산하는 차례로 따라간다.
          </p>
          <p className="leading-7">
            체크포인트(학습 상태를 저장해 두었다가 거기서 다시 시작하는 지점)는 <Link to="/cs/gpu/ai-cluster-storage-io">AI 클러스터 스토리지</Link>에서, 랙 앞에서 사람이 Xid를 읽는 절차는 <Link to="/cs/gpu/dc-rack-floor-practice">랙 앞 작업</Link>에서 다룬다. 여기서는 그 앞 구간, 곧 사람을 부르기 전에 시스템이 하는 일만 본다.
          </p>
          <p className="leading-7">
            근거는 Meta가 연구용 클러스터 둘의 11개월 기록을 분석한 결과와, ByteDance가 자기 학습 플랫폼에서 석 달 동안 고장을 처리한 경험이다. 둘 다 학습 작업 기준이고 수치는 각자의 조건에서 잰 보고값이다.
          </p>
        </div>
        <ContentBoundary article="gpu-node-failure-triage-and-ettr" />
      </section>

      <section id="failure-classes" data-teach-level="A" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 고장은 얼마나 눈에 띄느냐에 따라 세 부류로 갈린다</h2>
        <ShortExplainer spec={FAILURE_CLASSES_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            같은 GPU 고장도 시스템이 알아채는 방식이 달라서, 눈에 띄는 정도로 나누면 대응이 갈린다. 첫째는 명시적 고장으로, 드라이버가 오류 번호를 남기거나 프로세스가 종료 코드와 함께 죽는다. 다루기 가장 쉽고 가장 흔하다.
          </p>
          <p className="leading-7">
            ByteDance는 석 달 동안 학습 작업 77만 8천여 건에서 명시적 고장 38,236건과 암묵적 고장 5,948건을 처리했다고 보고한다. 암묵적 고장은 오류 메시지가 없어서 건수가 적어도 원인을 찾는 데 드는 시간이 훨씬 크다.
          </p>
          <p className="leading-7">
            둘째는 멈춤이다. 한 노드가 집합 통신 중에 조용히 서 버리면 나머지 127장이 그 노드를 기다리며 같이 멈춘다. 오류는 어디에도 없고 GPU 사용률만 0으로 내려가므로, 범인 노드는 로그가 아니라 별도의 진단으로 가려내야 한다.
          </p>
          <p className="leading-7">
            셋째는 조용히 값이 틀리는 고장이다. 손실이 NaN이 되거나 데이터가 오염되어도 작업은 계속 돈다. 멈추지도 죽지도 않으니 감시기가 잡지 못하고 뒤늦게 결과를 본 뒤에야 알게 되므로, 대응 비용이 가장 크다.
          </p>
          <p className="leading-7">
            Meta의 분석은 이 어려움을 증상과 원인의 관계로 풀어 쓴다. 같은 증상에도 원인 후보가 여럿이고, 원인은 사용자 코드, 시스템 소프트웨어(드라이버·PyTorch·OS), 하드웨어 세 영역 어디에나 있을 수 있다. 그래서 운영자는 애매한 증상에서 원인을 추론할 수밖에 없다.
          </p>
        </div>
        <div className={PROSE}>
          <h3 className="mt-8 text-xl font-semibold">명시적 고장의 단서, Xid 번호</h3>
          <p className="leading-7">
            Xid는 NVIDIA 드라이버가 GPU 오류를 번호와 함께 커널 로그에 남기는 메시지다. NVIDIA의 노드 분류 문서는 번호마다 할 일을 표로 정해 두었고, 같은 번호도 조건에 따라 조치가 갈린다. 감시기가 이 표를 코드로 옮기면 자동 대응의 첫 줄이 된다.
          </p>
          <p className="leading-7">
            예컨대 Xid 48(더블비트 ECC 오류) 뒤에 63이나 64가 따라오면 노드를 비우고 일이 끝나길 기다린 뒤 그 GPU를 리셋하고, 따라오지 않으면 현장 진단으로 자료를 더 모은다. 번호 하나만 보지 않고 뒤따르는 번호까지 함께 읽는 셈이다.
          </p>
          <p className="leading-7">
            Xid 79(GPU가 버스에서 떨어져 나감)는 조건 없이 노드를 비우고 벤더 보고 절차로 넘기며, Xid 45는 정보성이라 조치가 없다. 반면 Xid 13은 하드웨어 진단을 돌려 보고 하드웨어 탓이 아니면 응용을 디버깅하라는 행이어서, 한 부류 안에도 하드웨어 원인과 응용 원인이 섞여 있다.
          </p>
          <p className="leading-7">
            이 표는 사람이 읽는 절차서이므로 자동화는 읽는 쪽의 해석이고, 문서가 자동 격리의 규칙을 정해 주는 것은 아니다. 여기서 말하는 자동 대응은 표의 행을 감시기 규칙으로 옮긴 것이며, 어느 번호까지 사람 없이 처리할지는 운영자가 정한다.
          </p>
        </div>
      </section>
    </>
  );
}
