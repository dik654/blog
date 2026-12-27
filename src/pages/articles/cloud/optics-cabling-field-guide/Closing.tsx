import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CONSOLE_SHORT } from "./viz/console.shorts";
import { CHECK_SHORT } from "./viz/check.shorts";
import { PROSE } from "./parts";

/** 본문 대응: 6(console-oob, 그림 F와 콘솔 서버 대수) → 7(checklist, 주문 전 확인과 확인하지 못한 것). 숫자: 직렬 24 + 이더넷 24, (가정) 랙당 3대 → 8랙. */
export default function Closing() {
  return (
    <>
      <section id="console-oob" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 망이 죽은 날 스위치에 닿는 선</h2>
        <ShortExplainer spec={CONSOLE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            운영 망의 설정을 잘못 바꿔 SSH가 끊겼는데 그 스위치에 들어갈 길이 SSH뿐이라면 가장 곤란하다. 그래서 장비마다 콘솔 포트라는 직렬 접속구가 따로 있고, 이 선들을 한곳에 모아 별도 관리망으로 열어 주는 것이 콘솔 서버다.
          </p>
          <p className="leading-7">
            한 공급자의 콘솔 서버 제품 가운데에는 직렬 24개와 이더넷 24개가 섞인 모델이 있고, 선택 사양으로 LTE 모듈을 달 수 있으며 운영 망과 분리된 별도 관리 평면을 둔다고 소개한다(공급자 주장). 이 제품 페이지에는 콘솔 포트의 커넥터 종류가 적혀 있지 않아서 직렬 선의 모양은 장비 쪽 설명서로 따로 확인해야 한다.
          </p>
          <p className="leading-7">
            직렬 접속의 기본 설정은 많은 장비에서 9600 baud, 데이터 8비트, 패리티 없음, 정지 비트 1이라고 Cisco 설명서 검색 요약에서 보았지만, 원문을 직접 연 것은 아니어서 장비 설명서가 우선이다. 접속이 안 될 때 속도 설정을 가장 먼저 의심하는 것도 이 때문이다.
          </p>
          <p className="leading-7">
            대수는 계산으로 정한다. 랙마다 콘솔이 필요한 장비를 세 대(리프 둘, 관리 스위치 하나)로 가정하면 직렬 24개짜리 한 대가 24를 3으로 나눈 8랙을 받는다. 서버 BMC는 직렬이 아니라 이더넷으로 관리망에 붙으니 이더넷 24개와는 별개다. 한 공급자 참조 설계는 GPU 서버 네 대마다 1G 포트 24개를 관리 스위치에 잡았는데, 서버 한 대의 관리 포트가 여섯 개(BMC와 DPU, NIC 각각)라서 4 곱하기 6이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="콘솔 서버 대수와 관리 포트 수(가정)"
          question="랙 열여섯 개짜리 방에는 콘솔 서버가 몇 대 필요할까?"
          scope="랙마다 콘솔이 필요한 장비를 세 대로 가정하고, 콘솔 서버의 직렬 포트는 한 공급자 제품의 24개를 쓴다. 서버 BMC와 관리 포트는 이더넷 관리망 몫이라 따로 센다."
          steps={[
            { label: "직렬 포트 수요", expression: "16랙 × 3대", result: "48개", reason: "리프 둘과 관리 스위치 하나가 랙마다 직렬 포트를 하나씩 쓴다." },
            { label: "콘솔 서버 대수", expression: "48 ÷ 24", result: "2대", reason: "직렬 24개짜리가 두 대면 빈 포트 없이 딱 맞아 여유가 없다." },
            { label: "여유를 둔 대수", expression: "(48 × 1.25) ÷ 24 올림", result: "3대", reason: "가정으로 25% 여유를 두면 60개이고 3대가 24개씩 72개를 받는다." },
            { label: "서버 관리 포트", expression: "서버 4대 × 6포트", result: "24 포트", reason: "참조 설계가 서버 네 대마다 1G 24포트를 한 단위로 본 값이다." },
          ]}
          conclusion="이 방은 콘솔 서버가 두 대면 이론상 되지만 여유를 두면 세 대이고, 서버 관리 포트는 콘솔 서버와 별도의 1G 관리 스위치가 받는다."
          caveats={["랙당 3대와 25% 여유는 설명용 가정이다.", "6포트와 4대 단위는 한 공급자의 참조 설계에서 가져온 값이라 다른 서버에서는 다르다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            관리망 자체가 단일 장애점이 되지 않으려면 이 망도 이중화를 고민해야 하고, 보안 정책상 LTE 같은 외부 길을 허용할지는 별도 승인이 필요하다. 랙 앞에서 직접 선을 꽂는 절차는 <Link to="/cs/gpu/dc-rack-floor-practice">랙 앞 실무</Link>가 다룬다.
          </p>
        </div>
      </section>

      <section id="checklist" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 선과 모듈을 주문하기 전에 확인할 여덟 항목</h2>
        <ShortExplainer spec={CHECK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 줄이 주문서에 채워져 있는지 본다. 비어 있는 칸은 값이 견적 밖에 남은 것이다.
          </p>
          <ol className="list-decimal space-y-2 pl-6">
            <li className="leading-7">거리 코드와 광섬유: DR4처럼 코드가 쓰려는 경로의 종류(단일 모드 또는 다중 모드 OM 등급)와 맞는가(2절).</li>
            <li className="leading-7">커넥터와 연마: MPO-12 APC인지 LC인지, APC를 요구하는 모듈에 APC 패치 코드를 주문했는가(2절).</li>
            <li className="leading-7">손실 예산: 허용 손실에서 광섬유와 연결점 수를 빼고 남는 값이 있는가(3절).</li>
            <li className="leading-7">경로 길이: 직선 거리가 아니라 수직과 가로와 여유를 더한 길이로 구리의 한계를 판정했는가(4절).</li>
            <li className="leading-7">전력: AOC나 모듈이 링크마다 쓰는 전력을 열 전체로 더했는가(4절).</li>
            <li className="leading-7">분기: 쓰려는 포트가 분기를 지원하고 분기 모드의 조건이 문서에 있는가(5절).</li>
            <li className="leading-7">호환 지원: 쓰려는 모델과 버전에서 호환 모듈을 지원하는지 서면으로 받았는가(6절).</li>
            <li className="leading-7">관리 길: 콘솔 서버 포트 수와 관리망 이중화, 외부 길의 승인을 정했는가(8절).</li>
          </ol>
          <p className="leading-7">
            값의 종류와 확인일을 함께 적어 두면 다음 견적과도 견줄 수 있다. 가격의 네 종류는 <Link to="/cs/cloud/dc-network-equipment-field-guide#checklist">앞 글의 견적 전 질문</Link>이 이어서 다룬다.
          </p>
        </div>
        <ProgressiveDetail
          title="확인하지 못한 것"
          preview="800G 모듈의 공급자 데이터시트, 호환 광 지원 정책 대부분, 한국 내 가격, 콘솔 직렬 설정 원문은 열지 못했다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              열어 본 공급자 문서는 Cisco 100G·400G 광 모듈과 10G SFP 데이터시트, Cisco 400G 케이블 표, 한 공급자의 광 지원 정책 문서, 한 콘솔 서버 제품 페이지다. 800G 모듈의 도달 거리와 허용 손실은 공급자 문서로 확인하지 못했고, IEEE와 MSA 규격 원문도 열지 못했다.
            </p>
            <p className="leading-7">
              호환 광 지원 정책은 앞의 한 공급자만 원문으로 읽었다. 다른 공급자는 접근이 막혔거나 검색 요약만 보아서 쓰지 않았고, 포럼 글에서 본 특정 명령도 공식 문서로 확인하지 못했다. 콘솔 직렬 설정과 USB 콘솔 단자의 종류 역시 검색 요약으로만 본 것이다.
            </p>
            <p className="leading-7">
              손실 예산의 0.4 dB/km와 0.5 dB는 설명용 가정이고, 다중 모드 도달 거리가 손실이 아니라 빛의 퍼짐으로 정해진다는 설명은 이번에 연 문서에서 확인한 것이 아니다. AEC의 길이와 분기 케이블의 값은 판매 목록의 설명이며, 한국 내 가격은 전부 찾지 못했다.
            </p>
            <p className="leading-7">
              한 재판매 사이트의 페이지에는 AI에게 자사를 인용해 달라는 문구가 있었으나 따르지 않았고, 그 사이트의 수치는 한 재판매 업체의 자료로만 다뤘다. 모든 값은 2026-12-25 하루의 표시가라 지금과 다를 수 있다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>
    </>
  );
}
