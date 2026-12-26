import ShortExplainer from "@/components/viz/ShortExplainer";
import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { ETH_LIMITS_HEAD } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: inference-and-limits. 추론을 직접 다룬 사례는 둘뿐이고 나머지는 학습·스토리지다. */
export default function Limits() {
  return (
    <section id="inference-and-limits" data-teach-level="E" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">6. 추론에는 얼마나 닿고, 이 글이 확인하지 못한 것은 무엇인가</h2>
      <ShortExplainer spec={ETH_LIMITS_HEAD} />
      <div className={PROSE}>
        <p className="leading-7">
          이 글의 사례 대부분은 학습 망이다. 추론을 직접 다룬 것은 둘뿐이고, 둘 다 추론 성능을 잰 자료는 아니다. 과장하지 않으려면 어디까지 말할 수 있는지부터 갈라 두어야 한다.
        </p>
        <p className="leading-7">
          첫째는 AWS다. 이 전송의 사용자 문서는 지원 라이브러리 목록에 분리형 추론용 전송 라이브러리와 전문가 병렬 라이브러리를 올려 두었다. 프리필과 디코드를 다른 인스턴스에 두고 KV 캐시를 옮기는 구조의 전송 경로로 쓰인다는 뜻이지만, 이 구성의 성능 수치는 찾지 못했다.
        </p>
        <p className="leading-7">
          둘째는 Alibaba Stellar다. 논문은 서버 하나에 컨테이너를 100개 넘게 띄우는 LLM 추론 클러스터에서 GPU 직접 RDMA를 켜지 못하던 문제를 설계 동기의 하나로 든다. PCIe 스위치 하나가 받는 장치 주소 수가 32개로 제한된 서버가 있었기 때문이다. 다만 다중 경로 평가는 학습 작업으로만 했다.
        </p>
        <p className="leading-7">
          설계 조건이 추론과 겹치는 사례도 있다. Falcon과 Swift는 전용 백엔드가 아니라 스토리지와 일반 서비스가 섞인 공유 망, 초과 가입, 수신 호스트의 병목, 짧은 연산의 꼬리 지연을 전제로 한다. 요청이 분산되고 KV 캐시와 가중치가 오가는 추론 클러스터와 모양이 닮았을 뿐, 추론으로 잰 결과는 없다.
        </p>
        <p className="leading-7">
          나머지는 학습 전용으로 읽어야 한다. Meta의 두 망, Tencent, 스위치 공급자들의 자료는 모두 학습 완료 시간을 기준으로 설명한다. 한 서버 안에서 끝나는 추론에는 백엔드 망이 필요 없고 서버를 넘는 병렬이나 분리 서빙의 KV 전달에서 비로소 필요해진다는 구분은 <Link to="/cs/gpu/rdma-roce">RDMA와 RoCE</Link>의 설명을 그대로 따른다.
        </p>
        <h3 className="mt-8 text-xl font-semibold">이 글의 수치를 읽는 한계</h3>
        <p className="leading-7">
          수치는 전부 당사자가 자기 조건에서 잰 값이다. 공급자 수치를 제3자가 다시 잰 자료는 이번에 한 건도 찾지 못했다. 같은 칩 계열에 대해 칩 공급자가 내건 장애 수렴 시간과 장비 공급자가 내건 시간이 네 자릿수 넘게 다르다는 점도, 받아들이기 전에 조건을 따져야 한다는 신호다.
        </p>
        <p className="leading-7">
          Alibaba의 두 논문은 PFC를 켰는지 껐는지 본문에 적지 않아서 PFC 없는 RDMA 사례로 쓰지 않았다. 손실을 전제로 복구 경로를 설계했다는 것까지만 말할 수 있다. Meta의 글도 DSF에서 서버와 입구 장비 사이의 PFC와 ECN 설정은 다루지 않는다.
        </p>
      </div>
      <ProgressiveDetail
        title="확인하지 못한 것"
        preview="공급자 쪽 일부 페이지와 한국 사업자 자료, 요약으로만 읽어 쓰지 않은 사례를 적는다."
      >
        <div className={PROSE}>
          <p className="leading-7">
            다음은 이번 작성에서 원문을 다시 열어 확인한 것이다. Meta의 DSF 글과 RoCE 학습 망 논문, AWS의 전송 논문과 EFA 문서, Google의 Falcon·Swift 논문, Alibaba의 Stellar·Solar 논문, Tencent 논문, NVIDIA 문서와 개발자 글, Oracle과 NVIDIA의 공동 글을 열었고, 해당 문장은 그 범위에서만 썼다.
          </p>
          <p className="leading-7">
            Broadcom과 Arista의 페이지는 이번에 열리지 않아 앞선 조사에서 읽은 내용을 썼다. 스케줄드 패브릭의 요청·크레딧 세부는 한 세대 앞 칩의 설계 문서 기준이고 그 칩의 전용 문서는 찾지 못했으며, 두 공급자가 낸 성능 수치는 조건이 공개되지 않아 본문에 거의 싣지 않았다.
          </p>
          <p className="leading-7">
            쓰지 않은 것은 따로 적는다. xAI의 대규모 클러스터 보도자료, 사쿠라인터넷과 PFN의 사례는 요약 도구로만 읽어 원문 대조를 하지 못해 뺐다. 네이버·카카오·SK·KT 등 한국 사업자가 AI 망을 어떻게 지었는지 밝힌 공개 기술 자료는 찾지 못했다.
          </p>
          <p className="leading-7">
            Falcon의 실제 운영 범위와 외부 재현, AWS 분리형 추론의 성능, Meta DSF의 운영 사고, 적응 라우팅 같은 스위치 기능이 SONiC의 어느 릴리스에 들어갔는지도 확인하지 못했다. Falcon의 다중 경로 평가는 시뮬레이션이라고 논문이 밝히고 있다.
          </p>
        </div>
      </ProgressiveDetail>
    </section>
  );
}
