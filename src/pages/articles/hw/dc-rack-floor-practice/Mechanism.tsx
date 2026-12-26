import { Link } from "react-router-dom";
import TermBreakdown from "@/components/articles/term-breakdown";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { NAMES, WHY } from "./viz/sectionHeads.shorts";
import InrushViz from "./viz/InrushViz";
import LinkRepairViz from "./viz/LinkRepairViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 2(why-two) → 3(names) → 4(trace). trace는 small-case의 같은 32대 클러스터(링크 256개)를 다시 쓴다. */
export default function Mechanism() {
  return (
    <>
      <section id="why-two" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 차례로 켜고, 닦고 꽂고, 양 끝에 이름을 붙이는 이유</h2>
        <div className="mb-6">
          <ShortExplainer spec={WHY} />
        </div>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            랙 앞의 규칙은 대부분 누군가 한 번 크게 다친 뒤에 생겼다. 규칙 하나마다 그 규칙이 막는 고장을 짝지어 보자. 먼저 전기를 넣는 순간이다.
          </p>
        </div>
        <InrushViz />
        <div className={`${PROSE} mt-6`}>
          <h3 className="mt-8 text-xl font-semibold">한꺼번에 켜지 않는 이유</h3>
          <p className="leading-7">
            전원을 넣는 순간에는 서버 안의 콘덴서를 채우느라 평소보다 훨씬 큰 전류가 짧게 흐른다. 차단기는 오래 흐르는 과부하뿐 아니라 이 순간 전류에도 떨어지므로, 정전이 끝난 뒤나 새 랙을 처음 켤 때는 서버를 차례로 켠다.
          </p>
          <p className="leading-7">
            Vertiv의 적용 사례가 전형적이다. 새 서버를 넣자 차단기가 떨어졌는데, 새 서버를 빼고 원래 장비만 다시 꽂아도 계속 떨어졌다. 두 번째는 과부하가 아니라 모든 장비가 동시에 켜지며 순간 전류 한계를 넘은 것이었고, 문서에는 차례로 켜는 것이 유일한 해법이라고 적혀 있다.
          </p>
          <p className="leading-7">
            전기 인입 글에서 셈한 피드당 40% 한도는 오래 흐르는 전류를 위한 선이라 이 순간 전류까지 덮지 않는다. 그래서 콘센트마다 켜지는 시각을 조금씩 늦춰 두는 원격 제어 콘센트 줄로 순서를 자동화한다.
          </p>
          <p className="leading-7">
            규모를 키우면 같은 현상이 건물 단위가 된다. 메타의 Llama 3 논문은 수만 개 GPU가 체크포인트나 통신 대기로 함께 전력을 바꾸면 데이터센터 전체 전력이 수십 메가와트 단위로 출렁인다고 적었다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">굵은 코드를 잠그고 다른 줄에 나눠 꽂는 이유</h3>
          <p className="leading-7">
            사례 서버의 전원부는 하나가 3.3kW, 16A급이다. 흔한 10A짜리 작은 커넥터에 물리면 정격을 넘으므로 16A짜리 큰 커넥터 구멍이 서버마다 6개 필요한데, 일반 서버용 콘센트 줄은 작은 커넥터 위주라 사양을 따로 정하지 않으면 구멍이 모자란다.
          </p>
          <p className="leading-7">
            코드에 잠금 걸쇠를 다는 것은 뒷면이 좁아서다. 그 틈으로 손을 넣어 광 케이블을 꽂다 보면 옆 코드를 건드리고, 걸쇠 없는 큰 코드는 무게만으로 반쯤 빠져 접점이 뜨거워질 수 있다. Equinix는 연장 코드와 멀티탭, 분배기를 아예 금지한다.
          </p>
          <p className="leading-7">
            서버 전원부 두 개를 같은 콘센트 줄에 꽂으면 그 줄의 차단기 하나에 서버가 함께 꺼진다. 사례 서버는 전원부 6개 중 4개만 살아 있으면 동작하므로, NVIDIA는 랙에 콘센트 줄 공급원을 셋 이상 두고 공급원마다 서버의 전원부 두 개씩을 맡기라고 권한다. 공급원 하나가 죽어도 4개가 남는다.
          </p>
          <p className="leading-7">
            뒷면에 코드가 수십 가닥 엉켜 있으면 이 실수가 잘 나기 때문에, A계통과 B계통 코드의 색을 다르게 쓰는 곳이 많다(현장 관행). 줄마다 평소 얼마까지 실을지는{" "}
            <Link to="/cs/gpu/dc-power-intake-path#small-case">전기 인입 글의 40% 계산</Link>을 그대로 쓴다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">전원 버튼을 꺼도 손대지 않는 이유</h3>
          <p className="leading-7">
            NVIDIA 안전 문서는 전원 버튼이 교류 전원을 완전히 끊지 않으며, 코드가 여럿인 장비는 모든 코드를 뽑아야 위험 전압이 사라진다고 경고한다. 6가닥 가운데 5가닥을 뽑아도 남은 하나로 관리용 작은 컴퓨터와 대기 전원이 살아 있으니, 부품에 손대기 전에 뽑은 코드를 눈으로 센다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">새 케이블도 닦고 꽂는 이유</h3>
          <p className="leading-7">
            Arista 적용 노트는 업계 연구에서 링크 장애의 1위 원인이 오염된 커넥터와 광섬유라는 문장으로 시작한다. 권고는 꽂기 전에, 가능하면 매번 닦는 것이며, 같은 노트에는 새 케이블이 깨끗한 케이블을 보장하지 않는다고 적혀 있다.
          </p>
          <p className="leading-7">
            이유는 크기에 있다. 싱글모드 광섬유에서 빛이 지나는 코어는 지름 8~10μm로 머리카락 굵기의 10분의 1도 안 된다. 눈에 안 보이는 먼지 한 점이 빛을 가리고 되튀게 만들어, 링크가 신호 경계에서 붙었다 끊겼다를 되풀이한다.
          </p>
          <p className="leading-7">
            먼지 캡도 믿지 않는다. 캡 안에 쌓인 먼지와 기름이 씌울 때 단면에 옮겨 붙으므로 캡은 씌워 두되 꽂기 직전에 닦는다. 시스코 절차는 고출력 레이저가 단면의 오염물을 태워 붙여 다시는 닦을 수 없게 만든다고 경고한다.
          </p>
          <p className="leading-7">
            케이블을 깨끗이 하는 진짜 이유는 반대편에 있다. 손가락 기름에 붙은 먼지는 단면을 긁고, 긁힌 끝은 꽂히는 상대편 포트의 단면까지 긁는다. 싼 케이블을 닦는 일이 비싼 스위치 포트를 지키는 셈이다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">양 끝과 앞뒤에 같은 이름을 붙이는 이유</h3>
          <p className="leading-7">
            1절의 댓글대로 케이블마다 양 끝에 출발지와 도착지를 적으며, NVIDIA 케이블 가이드도 양 끝과 경로 중간에 라벨을 붙이라고 한다. 서버는 앞에서 찾은 것을 뒤에서도 똑같이 찾아야 하므로 앞뒤에 같은 이름을 붙인다(현장 관행).
          </p>
          <p className="leading-7">
            라벨이 틀리면 없는 것보다 위험하다. 한 독자 투고에서는 인턴이 이름표대로 서버 전원을 뽑았는데 그 서버는 실제로 주 네임서버였다(경험담). 사람은 이름표를 믿고 뽑으니, 손대기 전에 앞뒤 이름표와 일련번호, 원격으로 켠 위치 표시등을 둘 이상 대조한다.
          </p>
          <p className="leading-7">
            정리하면 랙 앞 규칙은 순간 전류와 먼지처럼 눈에 안 보이는 물리를 피하는 것, 그리고 표식과 실제 연결이 어긋나지 않게 대조하는 것의 두 종류다. 이유는 이것으로 다 나왔고, 남은 일은 장비와 신호에 업계 이름을 붙이는 것이다.
          </p>
        </div>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 커넥터, 광 부품, 관리 신호의 표준 이름</h2>
        <div className="mb-6">
          <ShortExplainer spec={NAMES} />
        </div>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">하는 일은 앞에서 정했으니 이름만 맞추면 된다.</p>
        </div>
        <TermBreakdown
          title="역할과 이름"
          items={[
            {
              term: "C13/C14, C19/C20 (IEC 60320 커넥터)",
              description: "전원 코드 양 끝 커넥터의 국제 규격 이름이다. 홀수가 케이블 쪽 암, 짝수가 장비와 콘센트 줄 쪽 수다.",
              example: "C13/C14는 10A, C19/C20은 250V에서 16A다. 사례 서버는 잠금형 C19/C20 코드 6가닥이 동봉돼 온다.",
              boundary: "서버 쪽 소켓은 모델마다 달라 Dell XE9680은 C22이고 콘센트 줄 쪽에 C19를 권한다. 코드 양 끝을 따로 확인한다.",
            },
            {
              term: "돌입전류(inrush current)와 순차 투입",
              description: "전원을 넣는 순간 콘덴서 충전으로 짧게 흐르는 큰 전류와, 그 합이 겹치지 않도록 장비를 차례로 켜는 방법이다.",
              example: "콘센트마다 원격으로 켜고 끌 수 있는 스위치드 PDU의 콘센트별 지연 설정으로 순서를 자동화한다.",
              boundary: "피드당 40% 한도는 연속 전류 기준이라 돌입전류를 보장하지 않는다. 정전 복구 뒤 일괄 재투입이 가장 위험하다.",
            },
            {
              term: "광 트랜시버, DAC, LC와 MPO",
              description: "전기 신호를 빛으로 바꾸는 모듈, 증폭 없이 구리로 직결하는 케이블, 광섬유 한 쌍용 커넥터와 여러 가닥을 묶은 커넥터다.",
              example: "NVIDIA LinkX 기준 800G/400G OSFP DAC는 최대 3m, 싱글모드 DR4는 500m(MPO-12/APC), FR4는 2km(LC 듀플렉스)다.",
              boundary: "방열핀형 윗면은 Quantum 스위치 전용, 평평한 윗면은 컴퓨트 쪽용이라 냉각 요구가 달라 서로 바꿔 쓸 수 없다.",
            },
            {
              term: "링크 플랩(link flap)",
              description: "링크가 짧게 끊겼다 다시 붙기를 되풀이하는 상태다. 오염, 꺾임, 느슨한 접촉이 신호를 경계에 걸쳐 놓을 때 생긴다.",
              example: "알리바바 HPN 논문은 자사 학습망에서 링크 플래핑이 하루 5천~6만 건 일어난다고 적었다.",
              boundary: "동기식 학습은 링크 하나만 끊겨도 작업 전체가 멈추므로, 잠깐 붙는다고 정상으로 보지 않는다.",
            },
            {
              term: "BMC, IPMI, Redfish, OOB 관리망",
              description: "서버 OS가 죽어도 살아 있는 메인보드의 관리용 작은 컴퓨터와, 그 컴퓨터에 말을 거는 옛 프로토콜, REST API 표준, 그리고 별도 관리 전용망이다.",
              example: "원격 전원 켜고 끄기, 원격 화면·키보드, 원격 디스크 이미지 부팅, 센서·로그 조회를 한다. 사례 서버는 BMC 전용 1GbE 포트가 따로 있다.",
              boundary: "BMC가 얼면 BMC로 BMC를 못 살리므로 콘센트 단위로 전원을 완전히 끊었다 넣는 AC 사이클이 필요하다.",
            },
            {
              term: "Xid 에러",
              description: "NVIDIA 드라이버가 GPU 이상을 커널 로그에 남기는 번호다. 번호 하나가 소프트웨어로 끝날 일인지 사람이 가야 할 일인지를 가른다.",
              example: "79는 GPU가 버스에서 떨어져 나감, 48 뒤에 63·64가 따라오면 GPU 리셋, 74는 NVLink 에러다.",
              boundary: "벤더에 보고할 때는 nvidia-bug-report.sh 출력, Fabric Manager 로그, DCGM 진단 로그를 함께 낸다.",
            },
            {
              term: "번인(burn-in)과 인수 검증",
              description: "넘겨받기 전에 GPU와 네트워크를 함께 오래 세게 돌려 초기 불량을 공급자 책임으로 걸러 내는 시험이다.",
              example: "DCGM 진단 레벨 3, 지속 부하, 단일·다중 노드 NCCL 시험을 아래층부터 쌓는다. 3절의 10.36%가 이 단계의 탈락률이다.",
              boundary: "공장 진단을 거쳐도 운송과 설치에서 생긴 물리 문제가 남으므로 현장에서 다시 태운다.",
            },
            {
              term: "리모트 핸즈(remote hands)",
              description: "데이터센터 직원이 고객 대신 랙 앞에서 단순 작업을 해 주는 유료 서비스다. 스마트 핸즈라고도 부른다.",
              example: "전원 재투입, 케이블 확인, 디스크 교체, 광 커넥터 재장착 같은 짧은 작업이 대부분이다.",
              boundary: "국내 사업자는 요금을 공개하지 않고 별도 약정으로 정한다. 무엇까지 해 주는지도 센터마다 다르다.",
            },
            {
              term: "UID LED",
              description: "서버 앞뒤에 있는 위치 표시등이다. 원격에서 켜면 랙 앞의 사람에게 이 서버를 몸으로 가리켜 준다.",
              example: "리모트 핸즈 요청 전에 대상 서버의 UID LED를 켜 두면 이름표와 표시등 두 표식을 대조할 수 있다.",
              boundary: "표시등도 표식 하나일 뿐이라 이름표, 일련번호와 함께 둘 이상을 맞춰 본다(현장 관행).",
            },
          ]}
        />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            3절의 192가닥이 C19/C20 코드이고 512개가 트랜시버의 광 포트이며, 약 3대를 걸러 내는 단계가 번인과 인수 검증이다. 같은 이름으로 운영 중의 장애 한 건을 끝까지 따라가 보자.
          </p>
        </div>
      </section>

      <section id="trace" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 밤 10시에 링크 하나가 끊겼다 붙으면 무엇부터 바꾸나</h2>
        <LinkRepairViz />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            3절의 클러스터를 다시 쓴다. 결함 서버 3대를 돌려보내고 운영 석 달째, 밤 10시에 학습 작업이 멈췄는데 랙 3의 한 서버에서 GPU 간 링크 하나가 붙었다 끊겼다를 되풀이한다(가정). 무엇부터 손대고, 사람이 없는 밤이면 얼마를 낼까?
          </p>
          <p className="leading-7">
            먼저 이 일이 얼마나 드문지 보자. 알리바바 HPN 논문은 운영 클러스터에서 서버와 첫 스위치를 잇는 링크의 0.057%가 매달 고장 난다고 적었다. 256개 링크에 대면 한 달에 0.146개, 1년이면 약 1.75개다. 즉 링크 하나로 보면 드물지만 클러스터로 보면 해마다 한두 번은 온다.
          </p>
          <p className="leading-7">
            그다음은 어느 쪽 연결인지 가를 차례인데, Xid 74는 서버 안 GPU 사이를 잇는 NVLink의 에러이고, 서버 밖 링크는 NVIDIA 가이드가 첫 단계로 다루는 포트 카운터에서 본다. 서버를 열지 바깥 케이블을 볼지는 이 구분에서 정해진다.
          </p>
          <p className="leading-7">
            NVIDIA InfiniBand 운영 가이드의 순서는 싼 것에서 비싼 것으로 간다. 펌웨어 버전 확인, 포트 카운터 초기화, 광섬유를 뽑아 닦고 다시 꽂기, 양쪽 트랜시버를 예비품으로 교체, 케이블 교체를 거쳐 마지막이 스위치나 NIC다. 바꿀 때마다 약 30분 지켜본다.
          </p>
          <p className="leading-7">
            한 번에 하나만 바꾸는 것은 범인을 알기 위해서다. 트랜시버와 케이블을 함께 바꿔 고쳐지면 어느 쪽이 불량인지 영영 모르고, 멀쩡한 쪽과 함께 불량품이 예비품 상자로 돌아가 다음 장애를 만든다. Imbue도 같은 교훈을 남겼다(경험담).
          </p>
          <p className="leading-7">
            밤 10시에 우리 엔지니어가 갈 수 없으면 리모트 핸즈를 부른다. 데이터센터 직원은 우리 구성을 모르므로 요청에는 위치, 이름표, 동작까지 쓴다. 랙 3, 아래에서 12번째 칸, 뒷면 이름표 GPU-07, 왼쪽 다섯째 광 케이블을 뽑아 양 끝을 검사하고 닦아 다시 꽂아 달라는 식이다.
          </p>
          <p className="leading-7">
            이 작업이 20분 걸렸다고 하자(가정). 공개 요금표를 정리한 한 분석 사이트에 따르면 STACK은 업무 외 시간당 $375에 15분 단위, TierNet 뉴욕은 업무 외 시간당 $250에 1시간 단위로 받는다. 20분은 앞쪽에서 15분 블록 두 개, 곧 30분으로 올라가 $187.50, 뒤쪽에서 1시간으로 올라가 $250이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 링크 고장 빈도와 대리 작업 청구"
          question="256개 링크에서 고장은 얼마나 자주 오고, 야간 20분 작업 한 번은 어디서 더 비쌀까?"
          scope="서버와 첫 스위치 사이 링크 256개만 센다. 요금은 2차 정리 사이트가 옮긴 미국 요금표의 업무 외 단가다."
          steps={[
            {
              label: "한 달 고장 링크 기대치",
              expression: "256개 × 0.057%",
              result: "0.146개",
              reason: "알리바바가 공개한 링크 월 고장률을 우리 링크 수에 곱한다. 트랜시버, 광섬유, 포트 고장이 섞인 값이다.",
            },
            {
              label: "1년 기대치",
              expression: "0.146개 × 12개월",
              result: "약 1.75개",
              reason: "링크 하나로는 드물어도 클러스터 전체로는 해마다 한두 번 장애가 온다는 뜻이다.",
            },
            {
              label: "시간당 $375, 15분 단위",
              expression: "20분 → 15분 블록 2개 = 30분, $375 × 0.5시간",
              result: "$187.50",
              reason: "15분 단위는 20분을 30분으로만 올린다.",
            },
            {
              label: "시간당 $250, 1시간 단위",
              expression: "20분 → 1시간, $250 × 1시간",
              result: "$250",
              reason: "단가는 더 낮지만 1시간 단위라 20분 작업도 1시간 값을 낸다.",
            },
            {
              label: "월 30분 작업 6건, 절반이 업무 외",
              expression: "두 곳 모두 업무시간 3건 + 업무 외 3건",
              result: "둘 다 $937.50",
              reason: "작업 길이 분포가 바뀌면 순위가 뒤집히거나 같아진다. 분석 사이트가 든 예다.",
            },
          ]}
          conclusion="링크 고장은 1년에 한두 번이지만 그때마다 사람의 손이 필요하고, 짧은 대리 작업의 청구액은 시간 단가보다 과금 단위가 정한다."
          caveats={[
            "20분 작업과 256개 링크는 사례를 위한 값이다(가정). 요금은 미국 사업자 값이라 국내 요금으로 바꿔 쓰지 않는다.",
            "그 분석 사이트 본문은 같은 20분 예에 STACK $125를 적었지만, 15분 블록 두 개를 업무 외 단가로 셈하면 $187.50이라 여기서는 단가와 과금 단위로 다시 계산했다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            30분 작업 6건의 경우를 풀면 이렇다. STACK은 업무시간 3건에 $375, 업무 외 3건에 $562.50을 받는다. TierNet 뉴욕은 업무시간에 15분 단위라 3건에 $187.50, 업무 외는 1시간 단위라 3건에 $750을 받는다. 합계는 둘 다 $937.50이다.
          </p>
          <p className="leading-7">
            따라서 리모트 핸즈를 비교할 때는 시간 단가가 아니라 우리 작업 길이 분포와 과금 단위를 함께 본다. TierNet은 평일 업무시간의 전원 재투입과 핫스왑 디스크 교체를 무료로 둔다고 하니, 무료 범위도 같이 살핀다(2차 정리).
          </p>
          <p className="leading-7">
            라벨도 돈과 이어진다. 한 엔지니어는 라벨이 없고 케이블이 엉킨 고객 랙의 작업을 리모트 핸즈가 거절한 적이 있다고 썼다(경험담). 2절의 표식은 사고를 막는 동시에 대리 작업을 받아 주게 하는 조건이기도 하다.
          </p>
          <p className="leading-7">
            장애 한 건을 따라가 보니 비용을 정한 것은 고장 확률보다 닦기에서 시작하는 순서, 하나씩 바꾸는 규율, 구체적인 요청 문장이었다. 그 판단의 근거가 된 원문에는 뭐라고 적혀 있을까?
          </p>
        </div>
      </section>
    </>
  );
}
