import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { OPERATIONS, SOURCE } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const ACCEPT_COMMANDS = `# 넘겨받기 전 노드 시험 (아래층부터)
nvidia-smi                                   # GPU 8개가 보이는가
dcgmi diag --run 3 --fail-early              # 부하 중 전력·온도까지 보는 진단
nvidia-smi --query-gpu=pcie.link.gen.current,pcie.link.width.current --format=csv
lspci -vvv | grep LnkSta                     # 부하를 건 상태에서 다시 확인
dmesg | grep -i xid                          # 하드웨어 Xid가 없어야 통과
ib_write_bw                                  # 깜빡이는 링크는 약 15분 안에 드러남
all_reduce_perf                              # 다중 노드 NCCL, 2노드에서 전체로 확장`;

const NORMAL_OUTPUT = `# 노드 r3-u12 (예시 출력)
GPU 개수            8
PCIe 현재 세대·폭    Gen5 x16 (부하 중)
DCGM 레벨 3         Pass
dmesg Xid           없음
판정                다음 층(다중 노드 NCCL)으로`;

const FAULT_OUTPUT = `# 노드 r6-u03 (예시 출력)
GPU 개수            7
PCIe 현재 세대·폭    Gen5 x4  (부하 중, limited width: x4 < x16)
dmesg Xid           Xid 79  GPU has fallen off the bus
판정                노드 비우고 공급사에 회수 요청, 다중 노드 시험에서 제외`;

/** 본문 대응: 5(source) → 6(operations). 원문 인용은 짧게, 나머지는 사례(32대, 링크 256개, 20분 대리 작업)에 적용한다. */
export default function Field() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 논문과 약관이 실제로 적은 것</h2>
        <div className="mb-6">
          <ShortExplainer spec={SOURCE} />
        </div>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            앞의 숫자 가운데 어떤 것은 운영 회사의 실측이고, 어떤 것은 요금표나 약관의 구조에서 나온다. 각 숫자가 어디까지 말해 주는지 원문 몇 줄로 확인해 보자.
          </p>
        </div>

        <div id="source-superbench" className="scroll-mt-20">
          <CitationBlock source="Microsoft · SuperBench: Improving Cloud AI Infrastructure Reliability with Proactive Validation (USENIX ATC '24) 5.4절" citeKey={1} href="https://arxiv.org/html/2402.06194">
            <q>In total, 10.36% nodes are filtered as defects without duplication</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              구축 중 90일 동안 A100 GPU 2만 4천여 개(VM 3천여 대) 자료에서 나온 값이다. 시험별로는 InfiniBand 카드 루프백 6.04%, 호스트와 GPU 사이 복사 대역폭 2.03%, CPU 지연 1.33% 순으로 많이 걸렀다.
            </p>
            <p className="leading-7">
              같은 논문 2.1절은 이유를 이렇게 적는다. <q>AI hardware defects may not be fully identified by vendors' qualification tests</q>. 공급사의 출하 시험을 통과해도 현장에서 다시 태워야 하는 근거가 이 문장이다.
            </p>
            <p className="leading-7">
              다만 10.36%는 완전히 죽은 서버의 비율이 아니라 느린 서버까지 결함으로 본 비율이다. 3절에서 이 값을 빌려 약 3대를 셀 때 대체 지표라는 표시를 붙인 까닭이다.
            </p>
          </div>
        </div>

        <div id="source-hpn" className="mt-8 scroll-mt-20">
          <CitationBlock source="Alibaba · HPN: A Data Center Network for Large Language Model Training (ACM SIGCOMM 2024) 요지" citeKey={2} href="https://ennanzhai.github.io/pub/sigcomm24-hpn.pdf">
            운영 클러스터에서 NIC와 ToR 스위치를 잇는 링크의 0.057%가 매달 고장 나고, ToR 스위치의 약 0.051%가 치명적 오류를 겪으며, 링크 플래핑은 하루 5천~6만 건 일어난다고 적었다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              논문은 이 고장률이면 학습 작업 하나가 한 달에 1~2번 죽는다고 계산한다. 작업 하나에 수십 개 스위치와 수천 개 광모듈이 묶이기 때문이며, 알리바바가 NIC 하나를 스위치 두 대에 나눠 꽂는 구조를 고른 이유도 이것이다.
            </p>
            <p className="leading-7">
              이 값은 링크 단위라 트랜시버, 광섬유, 커넥터 오염, 포트 고장이 섞여 있다. 트랜시버만 떼어 낸 불량률은 아니다.
            </p>
          </div>
        </div>

        <ExplainedFormula
          question="링크 하나의 월 고장률을 클러스터 전체의 연간 장애 건수로 바꾸려면?"
          idea="링크가 서로 독립으로 고장 난다고 보면, 한 달 동안 고장 나는 링크 수의 기대치는 링크 수에 월 고장률을 곱한 값이고, 이를 열두 달 더한다."
          formula={String.raw`E_{\text{year}} = N_{\text{link}} \, p_{\text{month}} \, 12`}
          annotatedFormula={String.raw`\underbrace{E_{\text{year}}}_{\text{1년 고장 링크 기대치}} = \overbrace{N_{\text{link}}}^{\text{링크 }256\text{개}} \, \overbrace{p_{\text{month}}}^{\text{월 }0.057\%} \, \underbrace{12}_{\text{개월}}`} mobileFormula={String.raw`\begin{gathered}\underbrace{E_{\text{year}}}_{\substack{\text{1년 고장 링크}\\[2pt]\text{기대치}}}\\[8pt]= \overbrace{N_{\text{link}}}^{\text{링크 }256\text{개}} \quad \overbrace{p_{\text{month}}}^{\text{월 }0.057\%} \quad \underbrace{12}_{\text{개월}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`N_{\text{link}} \, p_{\text{month}}`,
              annotation: "한 달에 고장 나는 링크 수의 기대치다. 256개에 0.057%를 곱해 0.146개가 된다",
            },
            {
              expression: String.raw`\cdot \, 12`,
              annotation: "같은 비율이 1년 내내 이어진다고 보고 열두 달을 더해 약 1.75개가 된다",
            },
            {
              expression: String.raw`E_{\text{year}}`,
              annotation: "1년에 한두 번은 사람이 랙 앞에 가야 한다는 뜻이고, 예비 트랜시버와 대리 작업 계약을 이 숫자로 정한다",
            },
          ]}
          terms={[
            { symbol: String.raw`N_{\text{link}}`, name: "링크 수", description: "서버와 첫 스위치 사이 링크의 개수다. 사례는 256개다." },
            { symbol: String.raw`p_{\text{month}}`, name: "월 링크 고장률", description: "링크 하나가 한 달 안에 고장 날 비율이다. 알리바바 HPN의 0.057%를 빌린다." },
            { symbol: String.raw`E_{\text{year}}`, name: "연간 기대 고장 링크 수", description: "1년 동안 고장 날 것으로 기대되는 링크의 개수다." },
          ]}
          assumptions={[
            "링크가 서로 독립으로, 시간에 따라 같은 비율로 고장 난다고 가정한다.",
            "갓 설치한 초기 불량과 같은 원인을 함께 나눠 가진 고장은 이 식이 담지 못한다.",
          ]}
          interpretation="사례에 넣으면 256개 × 0.057% × 12 ≈ 1.75개다. 다른 회사의 다른 망에서 잰 비율이라 우리 클러스터의 예측이 아니라 크기 감각으로 쓴다."
        />

        <div id="source-cleaning" className="mt-8 scroll-mt-20">
          <CitationBlock source="Cisco · Inspection and Cleaning Procedures for Fiber-Optic Connections (문서 51834, 2016-11-30 갱신) 요지" citeKey={3} href="https://www.cisco.com/c/en/us/support/docs/optical/synchronous-digital-hierarchy-sdh/51834-cleanfiber2.html">
            파이버스코프로 검사하고, 더러우면 건식 세척 후 재검사하며, 그래도 남으면 습식 세척 직후 곧바로 건식으로 말린다. 깨끗해지면 곧바로 깨끗한 상대 커넥터에 꽂고, 장비 쪽 포트는 습식으로 닦지 않는다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              습식 뒤에 바로 말리는 것은 알코올이 천천히 마르며 얼룩을 남기기 때문이다. 장비 쪽 포트를 습식으로 닦지 않는 것은 장비가 상할 수 있고, 결과를 검사할 수단 없이 닦으면 닦기 전보다 나빠질 수 있어서다.
            </p>
            <p className="leading-7">
              Arista 적용 노트는 같은 일을 더 짧게 권한다. 링크 장애의 1위 원인이 오염된 커넥터라는 업계 연구를 들어, LC는 릴 클리너로, 여러 가닥을 묶은 MPO는 전용 클리너로 꽂기 전에 닦으라는 것이다.
            </p>
          </div>
        </div>

        <div id="source-remote-hands" className="mt-8 scroll-mt-20">
          <CitationBlock source="Data Center Scope · Remote Hands Pricing: Hourly Rates and Billing Rules (2026, 사업자 요금표를 인용한 2차 정리)" citeKey={4} href="https://datacenterscope.com/colocation/remote-hands-pricing/">
            <q>The billing increment (15, 30 or 60 minutes) and whether basic tasks such as a power cycle are included free often change the real cost more than the headline hourly rate</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              같은 글은 공개 요금표의 업무시간 단가를 시간당 약 $125~$250, 업무 외를 약 $160~$375로 정리한다. 원문으로 확인한 다른 요금표도 비슷한데, EdgeConneX 솔루션 브리프는 업무시간 $150, 업무 외 $250에 최소 1시간, 30분 단위를 적었다.
            </p>
            <p className="leading-7">
              원 요금표를 직접 열지 않은 2차 정리라는 한계가 있다. 그래서 6절에서는 결론 숫자를 그대로 옮기지 않고 단가와 과금 단위로 다시 계산했다.
            </p>
          </div>
        </div>

        <div id="source-kinx" className="mt-8 scroll-mt-20">
          <CitationBlock source="KINX IDC 이용약관 신구 대비표 제24조 개정안 (2019-08-13)" citeKey={5} href="https://www.kinx.net/wp-content/uploads/2019/10/IDC-이용약관-비교표_190813.pdf">
            <q>부가 서비스, 추가 서비스 및 기타 선택 서비스 요금은 별도의 약정에 따라</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              개정 전 약관에 있던 코로케이션 이용요금 별표 문장은 개정안에서 삭제됐다. 대리 작업과 추가 전력처럼 고객마다 달라지는 항목을 약관 밖의 개별 약정으로 돌린 것인데, 국내 리모트 핸즈 요금표를 찾을 수 없는 이유가 이 구조에 있다.
            </p>
            <p className="leading-7">
              같은 약관 제12조는 방문을 사전 예약제로 두고, 고객이 자기 장비 외의 시설이나 장비에 접근하지 못하게 한다. 작업 전후 사진이 복구 도구이면서 남의 랙을 건드리지 않았다는 증거가 되는 이유다.
            </p>
          </div>
        </div>

        <div id="source-disk" className="mt-8 scroll-mt-20">
          <CitationBlock source="Dell · ProSupport Keep Your Hard Drive 서비스 소개 (공개 PDF, 2010)" citeKey={6} href="https://i.dell.com/sites/content/shared-content/services/en/Documents/services-keep-your-hard-drive.pdf">
            <q>The Keep Your Hard Drive service waives that requirement</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              앞 문장이 말하는 요구는 보증 교체 때 고장 디스크를 Dell에 돌려보내는 것이다. 가입은 시스템 구매 때나 디스크가 고장 나기 전에 해야 한다. 제조사는 반납품으로 불량을 분석하므로, 반납을 면제받으려면 그 가치를 따로 산다.
            </p>
            <p className="leading-7">
              2010년 자료라 현행 약관과의 대조는 하지 못했다. 그래도 원칙은 남는다. 고장 디스크도 컨트롤러만 죽었을 뿐 데이터가 남아 있을 수 있으니, 돌려보내지 않을 권리는 고장 나기 전에 사 둔다.
            </p>
          </div>
        </div>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            원문을 겹쳐 보면 경계가 보이는데, 불량률과 고장률은 운영 회사가 공개한 실측이 있지만, 단위가 링크나 노드라 부품 하나의 값은 아니다. 대리 작업 요금과 디스크 반납은 약관과 계약이 정하므로, 사고가 나기 전에 계약서에서 확인해 둔다.
          </p>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 들여오기부터 반출까지 현장 절차와 이유</h2>
        <div className="mb-6">
          <ShortExplainer spec={OPERATIONS} />
        </div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            3절의 32대를 실제로 받는 순서대로 절차를 적고, 항목마다 그 절차가 막는 실패를 붙인다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">들여오기 전에 정할 것</h3>
          <p className="leading-7">
            랙 깊이부터 본다. NVIDIA는 캐비닛 폭을 최소 600mm, 권장 800mm로, 깊이를 1200mm로 요구하고 Dell도 XE9680용으로 1200mm를 권한다. 서버 몸체만 약 1m이고 뒤로 꽂히는 트랜시버와 케이블 굽힘 공간이 더해지니, 깊이 90cm 기본 랙에서는 뒷문이 안 닫히거나 케이블이 꺾인다.
          </p>
          <p className="leading-7">
            랙 기둥 구멍이 사각인지 원형인지, 나사산이 난 구멍인지도 주문할 때 맞춘다. 사각홀용 레일을 다른 랙에 쓰려면 모델별 어댑터가 필요하고, 현장에서 못 맞추면 그날 설치는 끝난다.
          </p>
          <p className="leading-7">
            들어 올릴 장비도 사양이다. 사례 서버는 8U에 130.45kg이고 NVIDIA는 서버 리프트 정격을 최소 350lb(약 159kg)로 요구한다. 하역장이 없으면 유압 리프트나 경사로를 마련하라고 하며, 화물 엘리베이터 정격도 같이 본다.
          </p>
          <p className="leading-7">
            반입 목록은 일련번호까지 엑셀로 준비한다. 국내 정보보호 인증 기준 2.4.6은 반출입 기기마다 사전 승인과 관리대장을 요구하고, 대장 항목으로 기종과 시리얼번호를 든다. 목록 없이 가면 입구에서 시간을 잃는다.
          </p>
          <p className="leading-7">
            박스는 전산실 문 앞에서 뜯는다. Equinix는 골판지를 포함한 가연물의 전산실 반입을 금지하고, 케이지에 남긴 가연물은 치우고 대리 작업 요율로 청구한다. 골판지는 불에 잘 타고 섬유 먼지를 날려 광 커넥터의 오염원이 된다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">실장할 때: 아래부터, 한 번에 한 대</h3>
          <p className="leading-7">
            NVIDIA 안전 문서는 가장 무거운 장비를 아래에 두고 아래에서 위로 설치하며 한 번에 한 대만 레일에서 빼라고 한다. 위쪽 무거운 서버를 앞으로 빼는 순간 랙 무게중심이 앞으로 쏠려 넘어갈 수 있어서다. NVIDIA는 DGX 4대를 넣은 랙을 680kg으로 적었다.
          </p>
          <p className="leading-7">
            가장 낮은 칸은 리프트가 닿지 않아 보통 RU 3부터 채운다. 비어 있는 칸에는 모두 가림판을 끼우는데, 빈칸으로 뜨거운 배기가 앞쪽 흡기로 돌아오기 때문이다. Equinix는 가림판 누락으로 생긴 과열을 고객 책임으로 본다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">현장 안전 수칙</h3>
          <ol>
            <li>2인 1조: 국내 한 엔지니어 영상은 50kg이 넘는 스토리지 슬레드를 무조건 둘이 들라고 한다. 130kg 서버의 레일 정렬에는 리프트가 있어도 둘이 필요하다(현장 관행).</li>
            <li>장갑: 레일에 잘 안 들어간다고 흔들다 갑자기 밀려 들어가며 손이 찢어지는 경우가 있다고 같은 영상이 말한다.</li>
            <li>이중마루 타일: 타일을 열어 두고 경고 표지 없이 자리를 뜨면 사람이 빠질 수 있다. 바닥을 보며 다니고, 나사가 마루 밑 케이블 사이로 빠지지 않게 자석 드라이버를 쓴다.</li>
            <li>모든 코드: 부품에 손대기 전 6가닥을 전부 뽑았는지 눈으로 센다. 대기 전원은 한 가닥으로도 살아 있다.</li>
            <li>귀: 사례 서버 한 대의 음향 파워는 팬 80%에서 98.7dB다. NRR 33 귀마개의 실효 감쇠는 약 13dB이고 100dBA에서 허용 노출은 15분이라 작업 시간을 끊는다.</li>
            <li>열: 케이블은 모두 뒷면 열복도에 있고, 한 계산 예에서 열복도는 40.6°C가 된다. 더위 지표가 오르면 가벼운 작업도 휴식 비율이 강제된다.</li>
            <li>정전기: 손목 스트랩은 도색되지 않은 섀시 금속에 물린다. 도색면은 절연체라 접지가 되지 않는다.</li>
          </ol>
          <p className="leading-7">
            둘이서 일하는 이유는 이 목록에 다 있다. 귀마개를 끼면 서로 못 듣고, 더위나 무게에 한 사람이 쓰러지면 아무도 모른다. 두 번째 사람은 이 케이블이 맞는지 확인해 주는 대조자이기도 하다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">넘겨받기 전 시험: 아래층부터 쌓기</h3>
          <p className="leading-7">
            Together AI의 인수 순서는 GPU 개수 확인, DCGM 진단 레벨 3, 지속 부하, 단일 노드 NCCL, InfiniBand 대역폭, 다중 노드 NCCL, 스토리지, 실제 모델 학습 순이다. 아래층을 먼저 통과시켜야 다중 노드 NCCL이 느릴 때 원인 후보가 좁아진다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{ACCEPT_COMMANDS}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_OUTPUT}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            PCIe 폭은 부하를 건 채로 본다. 유휴 GPU는 절전을 위해 링크 세대를 일부러 낮추기 때문이다. DCGM의 PCIe 시험은 최소 세대와 폭을 직접 넣지 않으면 기본값 1.0이라 x1로 붙어도 통과한다. Imbue는 펌웨어 갱신 뒤 호스트의 약 4분의 1에서 내부 PCIe 케이블을 다시 꽂았다.
          </p>
          <p className="leading-7">
            시험 시간은 며칠 단위다. Imbue는 깜빡이는 링크가 약 15분에 드러나지만 다중 노드 NCCL의 멈춤은 12~24시간 뒤에야 나왔다고 적었다. SemiAnalysis는 GPU와 네트워크를 함께 8시간 태워야 두 부품이 함께 열팽창과 수축을 겪는다고 쓰고, Crusoe는 전력 부하를 20번 올렸다 내리는 시험을 넣는다.
          </p>
          <p className="leading-7">
            하드웨어만 보는 것도 아니다. NVIDIA는 같은 GPU 시스템으로 지은 파트너 클러스터가 참조 구성보다 흔히 8~12% 느리다고 썼다. H100 사례는 BIOS 절전 설정과 하이퍼바이저 스레드 배치를 고치자 12% 격차가 3%로 줄었다. 인수 항목에 실제 모델 학습 처리량이 들어가는 이유다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">Xid를 읽고 사람을 보낼지 정하기</h3>
          <ol>
            <li>Xid 79(GPU가 버스에서 떨어져 나감): 노드를 비우고 GPU 문제로 보고한다.</li>
            <li>Xid 48(더블비트 ECC) 뒤에 63·64가 따라오면 작업을 비우고 그 GPU를 리셋하고, 따라오지 않으면 현장 진단을 돌린다.</li>
            <li>Xid 74(NVLink): 특정 비트면 기계적 연결을 확인하고, 일부는 필요하면 재장착한다. 이때 사람이 랙 앞에 간다.</li>
          </ol>
          <p className="leading-7">
            사람을 보내기 전에 관리용 작은 컴퓨터로 할 수 있는 일을 먼저 한다. 그래서 BMC 포트는 서비스망과 분리된 관리망에 두고 공인 IP에 직접 내놓지 않는다. 서버를 통째로 껐다 켜고 디스크 이미지를 바꿀 수 있는 권한인데, 펌웨어 보안은 일반 OS보다 약한 경우가 많기 때문이다(경험담).
          </p>

          <h3 className="mt-8 text-xl font-semibold">한 장애를 끝까지 따라가는 기록</h3>
          <p className="leading-7">
            6절의 링크 장애를 증상에서 재발 방지까지 한 줄씩 적으면 이렇다(가정).
          </p>
          <ol>
            <li>증상: 밤 10시 학습 작업이 멈추고, 랙 3 GPU-07의 다섯째 포트 카운터에 링크 다운이 계속 쌓였다.</li>
            <li>원인: 리모트 핸즈가 꺼내 검사하니 서버 쪽 광 단면에 먼지가 있었다. 지난주 옆 포트 작업 때 캡을 벗긴 채 둔 것으로 보였다.</li>
            <li>격리: 해당 노드를 작업 대상에서 빼고, 같은 날 손댄 같은 랙 포트들의 카운터를 함께 읽었다.</li>
            <li>복구: 검사, 건식 세척, 재검사 뒤 다시 꽂고 30분 지켜봐 안정됐다. 트랜시버는 바꾸지 않았다. 청구는 15분 블록 두 개였다.</li>
            <li>재발 방지: 포트를 열 때마다 꽂기 전 검사와 세척을 작업 절차에 넣고, 대리 작업 요청 양식에 위치·이름표·동작 칸을 만들었다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">고장 디스크는 대장과 함께 나간다</h3>
          <p className="leading-7">
            디스크를 들고 나갈 때는 반출 대장에 시리얼번호를 남기고, 보관한 디스크는 지우거나 물리적으로 파기한 증명서와 짝을 맞춘다. 인증 기준이 저장매체를 반출입 통제의 별도 대상으로 둔 것은 고장 디스크에도 고객 데이터가 남기 때문이다.
          </p>
          <p className="leading-7">
            시리얼을 남기는 이유가 하나 더 있다. 제조사 반품 교환 때 나간 부품과 새로 들어온 부품을 맞춰 보려면 번호가 필요하다. 예비품을 먼저 끼우고 불량품을 나중에 보내는 클러스터에서는 이 대조가 없으면 불량품이 다시 예비품 상자로 돌아간다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">랙 앞 점검표</h3>
          <ol>
            <li>입장 전: 방문 예약, 반입 시리얼 목록, 자기 랙 촬영 허용 여부, 언패킹 장소와 대차 동선을 확인한다.</li>
            <li>손대기 전: 작업 랙의 앞뒤 사진을 찍고, 앞뒤 이름표와 일련번호, UID LED 가운데 둘 이상을 맞춘다.</li>
            <li>전원: A/B 코드 색을 나누고, 같은 서버의 두 전원부가 같은 줄에 가지 않았는지 보며, 재투입은 차례로 한다.</li>
            <li>광: 꽂기 전에 검사하고 닦고, 풀탭은 뺄 때만 쓰며, 묶을 때는 플라스틱 타이 대신 벨크로를 쓴다.</li>
            <li>끝낸 뒤: 다시 사진을 찍어 비교하고, 바꾼 부품과 시리얼을 대장에 적고, 열어 둔 바닥 타일을 닫는다.</li>
          </ol>
          <p className="leading-7">
            현장 절차는 여기까지로 필요한 것이 다 나왔다. 그럼 이 글의 숫자는 어디까지 말해 주고, 공개 자료로 끝내 알 수 없는 것은 무엇일까?
          </p>
        </div>
      </section>
    </>
  );
}
