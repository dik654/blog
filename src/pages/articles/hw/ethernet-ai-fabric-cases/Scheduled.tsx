import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SCHEDULED_FABRIC_SHORT } from "./viz/scheduled.shorts";
import { SCHEDULED_INPUT_BALANCE_SHORT } from "./viz/balance.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: scheduled-fabric. 크레딧·VOQ 동작의 세부는 Meta의 DSF 글(직접 확인)과 이전 세대 칩의 설계 문서에 기대고, 공급자 수치는 쓰지 않는다. */
export default function Scheduled() {
  return (
    <section id="scheduled-fabric" data-teach-level="B" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">3. 보내기 전에 허락받기: 스케줄드 패브릭은 순서와 혼잡을 스위치 안으로 가져갑니다</h2>
      <div className={PROSE}>
        <p className="leading-7">
          앞 절의 방법들은 NIC나 라이브러리를 건드려야 했습니다. 서버의 NIC를 고를 수 없거나 GPU와 함께 온 표준 RoCE NIC를 그대로 써야 한다면, 살포와 순서 복원을 스위치 안에서 끝내는 길이 남습니다. Meta가 공개한 분리형 스케줄드 패브릭(DSF)이 그 사례입니다.
        </p>
        <p className="leading-7">
          Meta가 이 구조를 택한 배경은 기존 IP 패브릭에서 시도한 셋이 각각 막혔기 때문입니다. 목적지별로 윗링크를 고정하는 BGP 정책은 장애가 나면 ECMP로 되돌아갔고, 부하를 보는 ECMP는 맞추기 어렵고 순서 어긋남을 만들었으며, 작업 전에 흐름을 계산해 두는 중앙 방식은 망이 커지자 너무 복잡하고 장애에 느렸다고 적습니다.
        </p>
      </div>
      <ShortExplainer spec={SCHEDULED_FABRIC_SHORT} />
      <div className={PROSE}>
        <h3 className="mt-8 text-xl font-semibold">허락이 먼저고 전송은 그다음입니다</h3>
        <p className="leading-7">
          일반 리프·스파인에서는 입구 스위치가 출구가 막혔는지 모르고 일단 보냅니다. 출구에서 큐가 차면 ECN을 찍고 그래도 넘치면 PFC로 앞 홉을 세우니, 문턱값을 맞추는 일이 어려워집니다. 스케줄드 패브릭은 순서를 뒤집어 허락 없이는 패브릭에 들어가지 못하게 합니다.
        </p>
        <p className="leading-7">
          동작은 이렇습니다. 입구 스위치는 들어온 패킷을 목적지 포트와 서비스 등급별 가상 출력 큐에 세우고, 출구 스위치에 보낼 양을 알려 크레딧을 요청합니다. 출구는 그 포트가 실제로 받을 수 있는 속도에 맞춰 크레딧을 나눠 주고, 입구는 받은 만큼만 내보냅니다.
        </p>
        <p className="leading-7">
          나가는 패킷은 셀로 쪼개져 살아 있는 모든 패브릭 링크에 고르게 뿌려지고 출구에서 하드웨어가 다시 조립해 순서대로 내보냅니다. 큐와 크레딧 토큰이 오가는 구조는 Meta의 글에서 확인했고, 요청 상태와 바이트 단위 크레딧 가치 같은 세부는 한 세대 앞 칩의 공개 설계 문서에서 읽은 것입니다. 해당 칩의 전용 문서는 찾지 못했습니다.
        </p>
        <p className="leading-7">
          이 구조가 PFC와 DCQCN 조정을 대신하는 이유는 둘입니다. 출구가 받을 양만큼만 허락이 나가므로 출구 큐가 원리상 넘치지 않고, 여러 송신자가 한 수신자로 몰려도 초과분은 패브릭 한가운데가 아니라 각 입구의 목적지별 줄에서 기다립니다. 다른 목적지의 줄은 같이 막히지 않습니다.
        </p>
        <p className="leading-7">
          둘째는 순서입니다. 재조립이 출구 스위치에서 끝나므로 서버의 NIC는 어긋난 패킷을 보지 못합니다. 순서에 약한 표준 RoCE NIC를 그대로 쓰면서 패킷 살포의 이득을 얻는다는 것이 이 방식의 핵심 장점입니다.
        </p>

        <h3 className="mt-8 text-xl font-semibold">규모가 커지면 장애 처리가 문제입니다</h3>
        <p className="leading-7">
          살포는 모든 경로가 대칭일 때만 공평합니다. 먼 쪽 링크가 하나 죽었는데 위쪽이 여전히 고르게 뿌리면 줄어든 길로 과다 가입이 생깁니다. Meta는 각 장비가 들어오는 용량이 나가는 용량보다 크지 않게 유지하는 입력 균형 방식으로 이를 처리한다고 적습니다.
        </p>
        <p className="leading-7">
          예를 들어 어떤 목적지로 들어오는 링크가 4개인데 나가는 링크가 2개로 줄면, 그 장비는 입력 링크 2개를 무작위로 골라 그 목적지의 도달성 광고를 중단합니다. 위쪽 장비들은 그 목적지로 50% 용량만 쓰게 됩니다. 중앙 재계산이 아니라 도달성 철회가 전파되는 방식입니다. 수렴 시간은 글에 없습니다.
        </p>
      </div>
      <ShortExplainer spec={SCHEDULED_INPUT_BALANCE_SHORT} />
      <div className={PROSE}>
        <p className="leading-7">
          공개된 규모는 이렇습니다. 같은 하드웨어의 한 구역 네 개를 스파인으로 묶어 800G GPU 약 18,000개를 비차단으로 잇고, 다섯 구역을 일반 IP 슈퍼스파인으로 묶는 층은 4.5대 1로 초과 가입입니다(Meta 주장, 측정 조건 없음). 모델을 쪼개 학습하면 이 층을 건너는 트래픽이 적다는 것이 근거입니다.
        </p>
        <p className="leading-7">
          그 위는 다시 IP와 BGP라 흐름 수가 적고 큰 흐름이라는 문제가 재발한다고 Meta도 인정합니다. 이 구조가 문제를 없앤 것이 아니라 가장 붐비는 구역 안으로 가둔 것이라는 점을 놓치지 않아야 합니다.
        </p>

        <h3 className="mt-8 text-xl font-semibold">대가: 지연과 한 공급자의 안쪽</h3>
        <p className="leading-7">
          허락을 기다리는 왕복이 있으므로 빈 망에서도 지연이 늘어납니다. Meta의 RoCE 학습 망 논문은 깊은 버퍼 스위치가 가상 출력 큐 구조라 입구와 출구 사이 크레딧 교환이 필요하고, 그 결과 빈 망 왕복이 22µs였다고 적습니다. 그래서 메시지 크기와 채널 버퍼를 키워 더 많은 데이터를 띄워 두도록 조정했습니다.
        </p>
        <p className="leading-7">
          더 큰 대가는 안쪽 규약입니다. 서버 쪽 포트는 표준 이더넷이고 스위치 운영체제도 열려 있지만(Meta는 FBOSS와 공개 칩 추상화 계층을 씁니다), 입구 장비는 깊은 버퍼의 Jericho3-AI 칩, 패브릭 장비는 Ramon3 칩으로 같은 계열입니다. 셀과 크레딧 규약은 이더넷 표준이 아니므로 다른 회사 장비로 섞어 바꿀 수 있는지는 공급자에게 물어야 합니다.
        </p>
        <p className="leading-7">
          서버와 입구 장비 사이 구간은 여전히 일반 이더넷입니다. Arista의 백서는 이 구간의 호스트 쪽 포트에만 ECN과 PFC 설정이 필요하다고 적고, Meta의 글은 이 구간의 설정을 다루지 않습니다. 패브릭 안이 손실 없는 것과 서버 구간이 설정 없는 것은 다른 이야기입니다.
        </p>

        <h3 className="mt-8 text-xl font-semibold">허락 대신 길을 잘 고르는 쪽: 일단 보내고 덜 막힌 길로</h3>
        <p className="leading-7">
          같은 칩 공급자인 Broadcom은 반대편 제품도 팝니다. 이 제품군의 스위치는 독립된 표준 스위치로 남고 다음 홉을 해시가 아니라 자기 포트의 품질을 보고 고릅니다. 흐름이 잠깐 쉴 때만 길을 바꾸는 방식은 순서를 지키고, 패킷 단위로 쓰면 가장 고르지만 순서가 뒤바뀝니다.
        </p>
        <p className="leading-7">
          약점을 메우는 기능이 따로 붙습니다. 자기 포트만 보는 한계에는 아래쪽 스위치가 본 경로 품질을 받아 반영하는 전역 부하 분산이, 쉬지 않는 큰 흐름에는 흐름 일부를 강제로 옮기는 재배치가, 느린 소프트웨어 복구에는 칩이 직접 감지하는 장애 우회가 있습니다. 어떤 신호를 어떻게 전달하는지는 공개 글에 없습니다.
        </p>
        <p className="leading-7">
          Arista는 같은 문제를 다르게 설명합니다. 부하를 보는 방식은 리프에서 스파인으로 올라가는 방향만 잘 풀고, 스파인에서 목적지 리프로 내려가는 링크는 보통 하나뿐이라 고를 길이 없어 올라올 때 같은 스파인에 몰리면 그 줄이 막힌다는 것입니다. 클러스터 부하 분산은 양방향을 함께 보고 RDMA 흐름을 겹치지 않게 놓는다고 합니다(Arista 주장, 내부 동작과 조건 비공개). 살포가 아니라 흐름 배치라 NIC에 재정렬을 요구하지 않습니다.
        </p>
        <p className="leading-7">
          Broadcom 자신의 구분이 이 절의 결론입니다. 스위치가 스케줄하는 패브릭은 NIC가 섞여 있거나 그런 능력의 NIC가 없는 고객을 위한 것이고, 종단이 스케줄하는 쪽은 NIC가 일을 맡고 스위치는 빨리 넘기기만 합니다. 누가 NIC를 고를 수 있느냐가 곧 어느 쪽을 쓰느냐입니다.
        </p>
        <p className="leading-7">
          작은 규모에서는 이 모든 것이 필요 없을 수 있습니다. Arista의 백서는 GPU 수십 개는 고정형 스위치 한 대로, 수백 개는 모듈형 섀시 한 대로 끝내라고 권하며 한 대로 끝나면 부하 분산 문제가 사라진다고 말합니다. 두 대 이상이 되는 순간의 점검은 <Link to="/cs/gpu/ai-fabric-ecmp-skew-and-placement#small-cluster-checklist">작은 클러스터 점검표</Link>를 따르면 됩니다.
        </p>
      </div>
    </section>
  );
}
