const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 10(sources) → review(prediction-questions). 본문에는 서지 대신 방법 이름과 "누가 주장"만 쓰고, 주소는 여기와 등록 모듈 EVIDENCE에 둔다. */
const SOURCES = [
  { label: "한 클라우드 사업자의 연구 블로그(RoCE 혼잡 제어 소개)", href: "https://www.samsungsds.com/en/research-blog/sdsroce-corn-rdma-gpu-network.html", note: "2026-12-24 열어 확인(요약 도구). 왕복 시간만 사용, SACK, 멀티패스, 스위치 변경 불필요, NSCC 대비 최대 약 20%, 시뮬레이션 검증 뒤 하드웨어 구현 중. 추론과 ECN 언급 없음" },
  { label: "한 스위치 공급자의 추론 시험 글", href: "https://cloudswit.ch/?p=18058", note: "2026-12-24 열어 확인. 서버 2대·스위치 1대, 동시 20~100의 표. 첫 토큰 시간은 InfiniBand가 낮음" },
  { label: "RFC 3168 · ECN을 IP에 더하는 표준", href: "https://www.rfc-editor.org/rfc/rfc3168", note: "2026-12-24 열어 확인(앞 10만 자만 읽음). ECT와 CE 값, 버리는 대신 CE 표시" },
  { label: "NVIDIA Dynamo · NIXL 문서", href: "https://docs.nvidia.com/dynamo/knowledge-base/modular-components/nixl", note: "2026-12-24 열어 확인. 노드 사이 KV 전송에 RDMA 망 필요, 없으면 TCP로 떨어지고 오류 로그 없음" },
  { label: "DCQCN · 대규모 RDMA 혼잡 제어", href: "https://conferences.sigcomm.org/sigcomm/2015/pdf/papers/p523.pdf", note: "사전 조사(2026-12-24)에서 본문 확인, 이번에 다시 열지 않음. PAUSE의 포트 단위 한계, victim flow, 표시·쪽지·속도 조절, 임계값 순서" },
  { label: "RDMA over Commodity Ethernet at Scale · 운영 사고 보고", href: "https://www.microsoft.com/en-us/research/wp-content/uploads/2016/11/rdma_sigcomm2016.pdf", note: "사전 조사에서 본문 확인, 이번에 다시 열지 않음. PAUSE 폭주, deadlock, livelock, watchdog 기본 시간" },
  { label: "Tagger · PFC deadlock 예방", href: "https://home.cse.ust.hk/~kaichen/papers/conext17-tagger.pdf", note: "사전 조사에서 본문 확인, 이번에 다시 열지 않음" },
  { label: "IRN · PFC 없는 RDMA", href: "https://arxiv.org/abs/1806.08159", note: "사전 조사에서 본문 확인, 이번에 다시 열지 않음. 선택 재전송과 BDP 기반 상한, 6~83%(저자 평가, 시뮬레이션)" },
  { label: "Ultra Ethernet 설계 개요", href: "https://arxiv.org/abs/2508.08906", note: "사전 조사에서 본문 확인, 이번에 다시 열지 않음. RoCEv2의 전제, NSCC" },
  { label: "OCP · 추론 패브릭 참조 구조(2026-04, v1.2)", href: "https://www.opencompute.org/", note: "사전 조사에서 PDF 본문을 읽음, 이번에 다시 열지 않음(대표 주소만 적음). 최소 추론 구성은 뒤쪽 망이 없고 RoCE를 쓰지 않음" },
  { label: "vLLM · 병렬화와 확장", href: "https://docs.vllm.ai/en/latest/serving/parallelism_scaling.html", note: "사전 조사에서 확인, 이번에 다시 열지 않음. 서버 사이 텐서 병렬은 빠른 통신 필요, NCCL 로그의 전송 종류" },
  { label: "DistServe · prefill·decode 분리", href: "https://arxiv.org/abs/2401.09670", note: "사전 조사에서 초록과 본문 일부 확인. KV 1.13GB와 약 90Gbps 계산은 저자 평가" },
];

export default function Closing() {
  return (
    <>
      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 어디까지 확인했나</h2>
        <div className={PROSE}>
          <p className="leading-7">
            본문의 큐 길이와 시각(3절)은 설명하려고 구성한 가정일 뿐 측정값이 아니다. 논문이 보고한 값은 저자 평가라고 적었다. 공급자와 사업자가 낸 값에는 누가 주장하는지를 붙였고, 그중 표에서 계산되는 값은 계산식까지 보였다. 아래 목록에서 앞 네 건은 이번에 직접 열어 확인했고 나머지는 사전 조사에서 본문을 읽은 것이다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className="my-6 rounded-lg border border-dashed border-border p-4">
          <p className="text-base font-bold">
            확인하지 못한 것
          </p>
          <ul className="mt-2 space-y-2 pl-5 text-base leading-7">
            <li className="list-disc">802.1Qbb 표준 원문과 IBTA 사양(크레딧과 RoCEv2 부속서)은 열지 않았고 번호만 인용했다.</li>
            <li className="list-disc">한 사업자의 연구 소개가 인용한 2023년 학회 논문은 페이지가 열리지 않아 본문을 읽지 못했고, 블로그 글과 같은 내용인지도 모른다. 연구 블로그 목록 전체를 훑지 못해 추론과 RoCE를 잇는 글이 따로 있을 가능성은 남는다.</li>
            <li className="list-disc">공급자 시험의 병렬화 방식, 서빙 엔진, 반복 횟수, 편차, GPU 메모리와 모델 정밀도는 글에 없어 확인하지 못했다. 스위치 공급자의 PFC watchdog 지원 여부와 DCQCN 설정 세부, UEC 사양의 최신 판 번호도 확인하지 못했다.</li>
            <li className="list-disc">NVMe-oF 사양과 공유 KV 캐시의 구체 제품이 RDMA를 요구하는지, Red Hat 문서의 분산 추론 RoCE 구성은 열지 못했다(접근 거부).</li>
          </ul>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과는 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            송신자가 4대에서 8대로 늘면 큐는 마이크로초당 몇 KB씩 늘고 표시 시작선 500KB에는 언제 닿을까? (답: 8 × 100G − 100G = 700Gbps = 87.5KB/µs, 500 ÷ 87.5 ≈ 5.7µs, 3절)
          </p>
          <p className="leading-7">
            혼잡 표시가 시작된 뒤 송신자가 감속하기까지 50µs가 걸리면 PFC가 걸릴까? (답: 500 + 37.5 × 50 = 2,375KB로 멈춤선 2,000KB를 넘어 걸린다, 3절)
          </p>
          <p className="leading-7">
            PFC만 쓸 때 혼잡과 무관한 서버까지 멈추는 이유는 무엇일까? (답: PAUSE가 흐름이 아니라 포트와 우선순위 단위로 걸리기 때문이다, 4절)
          </p>
          <p className="leading-7">
            NIC 한 장이 PAUSE를 계속 보내면 어떤 장치가 어디를 끊을까? (답: ToR 스위치의 watchdog이 그 서버 쪽 포트의 무손실 동작만 끈다, 6절)
          </p>
          <p className="leading-7">
            모델이 한 서버에 다 들어가는 추론에도 RDMA 뒤쪽 망이 필요할까? (답: 서버 사이로 오가는 데이터가 없어 필요하지 않다, 8절)
          </p>
          <p className="leading-7">
            공급자 제목의 20%와 27.5%가 같은 지점의 값일까? (답: 아니다. 20.4%는 동시 50의 지연, 27.5%는 동시 100의 처리량이다, 9절)
          </p>
        </div>
      </section>
    </>
  );
}
