import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { CitationBlock } from "@/components/ui/citation";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(47일, 2/3 지점 31일째, 경고 14일)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 시계와 번호 칸, 지원 종료일도 같은 목록에 넣습니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            인증서와 백업보다 더 오래 숨어 있는 시한폭탄이 있습니다. 서버의 시계, 행마다 늘어나는 번호 칸, 운영체제와 런타임의 지원 기간입니다. 셋 다 만든 날 한계가 정해지고, 터지는 날은 고를 수 없습니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">윤초는 2027년에 끝나지만 시계 문제는 남습니다</h3>
          <p className="leading-7">
            2012년 6월 30일 리눅스 커널이 윤초를 넣으면서 타이머에 시각이 바뀌었다고 알리는 호출을 빠뜨렸습니다. 1초 미만 타이머가 걸자마자 만료되어 Java와 MySQL 프로세스가 CPU를 태웠습니다. 프로세스를 재시작해도 안 풀렸고, 날짜를 손으로 다시 설정하자 풀렸다는 경험담이 남았습니다.
          </p>
          <p className="leading-7">
            2017년 1월 1일 Cloudflare DNS는 응답 시간을 벽시계 차이로 쟀습니다. 윤초로 시계가 1초 뒤로 가자 응답 시간이 음수가 됐고, 그 값이 난수 함수에 들어가 panic이 났습니다. CNAME 고객 쪽에서 최대 DNS 질의의 약 0.2%가 오류를 냈습니다. 경과 시간은 뒤로 가지 않는 단조 시계로 재야 합니다.
          </p>
        </div>
        <div className="my-6">
          <CitationBlock
            source="BIPM · 28e réunion de la CGPM, Projets de résolution (2026)"
            citeKey={6}
            href="https://www.bipm.org/documents/d/guest/cgpm-2026-draft-resolutions"
          >
            <q>l&apos;UTC continu entrera en vigueur le 20 mai 2027</q>
          </CitationBlock>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            국제도량형총회는 2026년 결의로 2027년 5월 20일부터 윤초를 더 넣지 않는 연속 UTC를 시행하고, UT1과 UTC의 차이를 1시간까지 허용하기로 했습니다. 같은 문서가 든 이유는 음의 윤초가 2035년까지 필요할 확률이 30%로 커지는데, 한 번도 써 본 적 없어 기반시설에 위험하다는 것입니다.
          </p>
          <p className="leading-7">
            그래서 새 윤초 장애는 사라지지만 목록에서 바로 지우지는 않습니다. 오래된 장비와 라이브러리는 윤초 표와 그 표의 만료일을 한동안 들고 있을 것입니다(해석). 그리고 NTP 보정이나 손으로 바꾼 시각 때문에 벽시계는 윤초 없이도 뒤로 갈 수 있어서, 단조 시계 규칙은 그대로 남습니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">번호 칸은 고갈 직전에 알면 늦습니다</h3>
          <p className="leading-7">
            2018년 11월 8일 Basecamp 3는 이벤트 테이블의 ID 칸이 64비트가 아니라 32비트 정수라 최댓값 2,147,483,647에 닿았습니다. 서비스는 읽기 전용이 됐고 경보부터 완전 복구까지 약 5시간, 그중 칸 타입을 바꾸는 작업에만 약 3시간이 걸렸습니다.
          </p>
          <p className="leading-7">
            Rails는 그보다 2년 전에 기본값을 64비트로 바꿨고 알려진 문제였습니다. 큰 테이블의 타입 변경은 테이블 재작성이라 몇 시간이 걸리고 그동안 쓰기를 막아야 할 수 있습니다. 그래서 정수 키와 시퀀스마다 현재 값의 최댓값 대비 비율을 지표로 두고 50~70%에서 경고합니다.
          </p>
          <p className="leading-7">
            증가 속도도 믿지 않습니다. 트래픽이 늘고, 재시도 루프가 돌고, 실패한 INSERT도 시퀀스를 하나씩 씁니다. 8절에서 본 복원 뒤 시퀀스 올리기도 한 번에 100,000을 씁니다. 그리고 그 값을 받는 다른 서비스의 32비트 필드와 JavaScript의 정수 한계까지 같이 봅니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">지원 종료일은 다음 취약점 공개일에 터집니다</h3>
          <p className="leading-7">
            CentOS Linux 7은 2024년 6월 30일에 지원이 끝났고 패키지는 보관소로 옮겨졌습니다. 지원 종료 당일에 무언가 멈추지는 않습니다. 보안 수정이 끊긴 뒤 다음 취약점이 공개되는 날이 실제 폭발일인데, 그날은 고를 수 없습니다.
          </p>
          <p className="leading-7">
            보관소로 옮겨진 배포판은 이미지를 다시 빌드할 때 패키지 설치가 실패할 수 있어 다시 만들 수 없는 이미지만 남습니다(해석). 그래서 지원 종료일도 인증서와 같은 목록에 넣어 1년, 6개월 전에 경고하고, 다음 장기 지원판이 나온 뒤 6~12개월 안에 옮깁니다.
          </p>
        </div>

        <ProgressiveDetail
          title="쿠버네티스 클러스터 인증서는 왜 1년 뒤에 끊기나요?"
          preview="kubeadm이 만든 클라이언트 인증서는 1년짜리이고, 자동 갱신이 컨트롤 플레인 업그레이드에 묶여 있습니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              kubeadm 문서는 1년 안에 한 번씩 업그레이드하면 인증서를 알아서 갱신해 준다고 씁니다. 뒤집으면 1년 넘게 업그레이드하지 않은 클러스터는 어느 날 API 서버 접속이 끊깁니다. CA는 10년짜리입니다.
            </p>
            <p className="leading-7">
              손으로 갱신한 뒤에는 컨트롤 플레인 Pod를 재시작해야 하는데, 이 Pod들은 노드의 kubelet이 직접 관리하는 정적 Pod라 kubectl delete로는 재시작되지 않습니다. 매니페스트 파일을 잠시 빼고 20초 기다렸다 다시 넣고, 컨트롤 플레인이 여러 대면 모든 노드에서 합니다. 6절의 다시 읽기 누락과 같은 칸입니다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="2038년 문제는 12년 뒤의 일인가요?"
          preview="지금 시각에 만료 기간을 더한 값이 2038년을 넘는 순간 터집니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              부호 있는 32비트 시각 값은 2038-01-19 03:14:07 UTC가 마지막입니다. 2006년 AOLserver는 기본 타임아웃을 10억 초로 잡아 지금에 10억 초를 더한 값이 2038년을 넘으면서 충돌했습니다. 20년짜리 인증서, 장기 토큰, 영구 캐시 TTL, DB의 32비트 타임스탬프 칸을 지금 점검하는 이유입니다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="타임존 규칙은 얼마나 갑자기 바뀌나요?"
          preview="2016년 이집트의 서머타임 취소는 시행 이틀 전에야 tz 데이터에 들어갔습니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              IANA tz 데이터베이스 2016f 기록은 이집트 정부가 7월 7일부터 하려던 서머타임을 짧은 예고로 취소했다고 적습니다. tz 데이터는 OS, JVM, 언어 패키지에 따로 복사돼 있어 하나만 갱신해서는 소용이 없습니다. 서버와 DB는 UTC로 저장하고 표시할 때만 바꿉니다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            이 글의 숫자에도 경계가 있습니다. 47일, 10일, 2/3 지점은 공개 일정과 인증기관 권고의 값이지만, 60일 고정 주기와 경고 14일·긴급 7일, 배포 훅 누락은 계산을 보이려고 둔 가정입니다. 우리 환경의 갱신 시점과 경고선은 쓰는 클라이언트와 인증기관에 맞춰 다시 셉니다.
          </p>
          <p className="leading-7">
            Marketo의 30%와 11%는 한 회사가 측정한 리졸버 약 1,700개의 값이고, GitGuardian의 64%는 공개 GitHub 커밋 스캔의 값입니다. 국내 서비스가 인증서나 도메인 만료로 멈췄다고 공식 확인된 공개 사례는 이번 조사에서 찾지 못했습니다. 없다는 뜻이 아니라 원인이 공개되지 않는 구조라는 뜻입니다.
          </p>
          <p className="leading-7">
            고르는 기준은 첫 질문으로 돌아갑니다. 날짜를 품은 부품마다 바꾸는 장치가 있는지, 그 장치가 일했는지 바깥에서 재는 장치가 있는지, 경고가 사람에게 닿는지 묻습니다. 셋 중 하나라도 비면 그 부품은 언젠가 아무도 바꾸지 않은 날에 터집니다.
          </p>
          <p className="leading-7">
            복원한 데이터가 서로 맞는 시점을 고르는 방법은{" "}
            <Link to="/cs/isms-aml/isms-backup-recovery#backup-restore">백업과 복구</Link>에, RPO와 RTO를 정하고 되먹이는 고리는{" "}
            <Link to="/cs/cloud/cloud-reliability-observability-iac#names">신뢰성·관측·IaC</Link>에 있습니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 고정 주기 대신 하루 두 번 깨어나 남은 기간 30일 이내면 갱신하는 클라이언트를 쓴다면, 47일 인증서는 며칠째 갱신될까요? 그때 경고 14일은 여전히 갱신 실패만 알리는 선일까요? (답: 3절, 5절)
          </p>
          <p className="leading-7">
            6절의 31일째 갱신에서 배포 훅은 제대로 돌았지만 설정에 옛 중간 인증서 파일이 따로 박혀 있었다면, 서빙 인증서 probe는 무엇을 보여 줄까요? (답: 4절, 5절)
          </p>
          <p className="leading-7">
            백업을 같은 계정의 다른 리전, Governance 모드 버킷에 두었는데 관리자 계정이 털렸다면 무엇이 남을까요? (답: 8절)
          </p>
        </div>
      </section>
    </>
  );
}
