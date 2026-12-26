import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { KV_TIER_LIMITS_SHORT } from "./viz/limits.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "vLLM 문서, Disaggregated Prefilling (KV 연결부)",
    href: "https://docs.vllm.ai/en/latest/features/disagg_prefill/",
    note: "연결부 구현 목록, 스케줄러 쪽·워커 쪽 연결부, 오프로딩 연결부의 CPU 블록 크기와 CPU 메모리 설정. 요약 도구로 읽었다",
  },
  {
    label: "CacheGen (arXiv 2310.07240)",
    href: "https://arxiv.org/abs/2310.07240",
    note: "초록과 본문 전체 중 앞부분: 이웃 token 차이값의 분산 2.4~2.9배 감소, 층별 양자화, 조각 단위 선택과 텍스트 대체, 20 Gbps 이상에서 이득 감소. 요약 도구로 읽었다",
  },
  {
    label: "LMCache (arXiv 2510.09665)",
    href: "https://arxiv.org/abs/2510.09665",
    note: "초록만 확인했다: 묶음 이동·겹침, 모듈형 연결부, 제어 API, 처리량 최대 15배(저자 평가), 문맥 자르기가 접두 적중률을 절반 안팎으로",
  },
];

/** 본문 대응: 9(limits) → 10(sources) → 11(prediction-questions). */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 한계: 접두가 정확히 같아야 하고, 내리는 쪽의 복사도 선로를 쓴다</h2>
        <ShortExplainer spec={KV_TIER_LIMITS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            내려 둔 사본은 앞부분이 한 token도 다르지 않을 때만 쓸 수 있다. LMCache 저자들이 문맥을 잘라 내는 흔한 처리가 접두 적중률을 대략 절반으로 줄인다고 보고한 만큼, 계층을 늘리기에 앞서 앞부분을 안정적으로 유지하는 것이 먼저다.
          </p>
          <p className="leading-7">
            사본이 어느 모델과 어떤 설정으로 만들어졌는지도 함께 기억해 두어야 한다(내 해석). 가중치를 바꾸거나 KV를 양자화하는 설정을 바꾸면 같은 token이어도 사본이 맞지 않으니, 키에 모델과 설정을 넣지 않으면 조용히 틀린 답이 나온다.
          </p>
          <p className="leading-7">
            내리는 복사에도 선로가 든다. 3절의 37%는 올리는 쪽만 센 값이고, 계산을 마친 KV를 CPU로 내리는 쓰기도 같은 PCIe 선로를 쓰므로 쓰기와 읽기를 합치면 기준선을 넘길 수 있다. 쓰기를 계산 뒤로 미룰지는 연결부 설정이 아니라 운영 판단이다.
          </p>
          <p className="leading-7">
            이 글의 분기 식은 시간이 token 수에 비례한다는 가정 위에 서 있다. 긴 앞부분은 attention 계산이 길이의 제곱으로 늘어 계산이 더 불리해지므로 기준선이 낮아지고, 아주 짧은 앞부분은 호출 준비가 전체를 차지해 오히려 계산이 낫다.
          </p>
          <p className="leading-7">
            그래서 한 번의 계산이 아니라 장비에서 잰 두 곡선으로 판단해야 한다. 앞부분 길이마다 올리는 시간과 다시 계산하는 시간을 재서 교차점을 찾는 것이 실무의 순서다.
          </p>
        </div>
        <div className="my-6 rounded-md border border-dashed p-4 text-base leading-7">
          <p className="font-bold">확인하지 못한 것</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>LMCache 본문은 열지 않았다. 초록에 없는 세부(이동 단위 크기, 저장 대상별 성능)는 쓰지 않았다.</li>
            <li>vLLM의 KV 오프로딩 사용 안내 페이지는 열리지 않았다(주소를 찾지 못함). 오프로딩 연결부가 어떤 블록을 언제 내리는지는 확인하지 못했다.</li>
            <li>Mooncake 원문은 이번에 다시 열지 않았고, 저장소 계층의 이야기는 기존 분리 서빙 글에 맡겼다.</li>
            <li>CacheGen 본문 끝 32,000자 가량(평가 일부와 한계)은 읽지 못했다. 3.5~4.3배와 3.2~3.7배는 초록의 값이다.</li>
            <li>본문의 용량과 대역폭, 호출당 10 µs, 400 TFLOP/s는 모두 설명용 가정이며 실측이 아니다.</li>
          </ul>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이웃 글과의 경계는 이렇다. 실행 중 요청을 멈췄다가 되살리는 선점은 <Link to="/cs/ai/serving-memory-admission-and-preemption">메모리 수용과 선점</Link>, 접두가 같은지 찾는 일은 <Link to="/cs/ai/prefix-caching-radix-attention">프리픽스 캐시</Link>, 계산과 저장을 서버로 나누는 구조는 <Link to="/cs/ai/disaggregated-prefill-decode-serving">분리 서빙</Link> 글이 맡는다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-24에 직접 열어 확인한 범위만 적었다. 논문 수치는 저자 평가이고, 이 글의 가정 값과 섞이지 않게 구분했다.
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
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과가 어떻게 될지 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            GPU가 두 배 빨라져 prefill이 50,000 token/s가 되면 손익 분기 대역폭은 얼마일까? (답: 131,072 × 50,000 ≈ 6.6 GB/s, 4절. 10 Gbps 망은 물론 NVMe 6 GB/s도 계산에 진다)
          </p>
          <p className="leading-7">
            CPU 쪽 블록을 32 KiB 조각 단위로 복사하면 25 GB/s 선로에서 어떤 일이 생길까? (답: 실효 약 2.9 GB/s가 되어 8,192 token에 371 ms가 걸리고 계산 328 ms에 진다, 5절)
          </p>
          <p className="leading-7">
            다른 서버의 사본 하나를 요청 다섯 개가 동시에 가져가면 요청마다 대역폭은 얼마일까? (답: 10 ÷ 5 = 2 GB/s로 기준선 아래라 계산이 낫다, 8절)
          </p>
          <p className="leading-7">
            4배 압축은 같은 망의 판단을 어떻게 바꿀까? (답: 1,074 ms가 약 268 ms로 줄어 328 ms 계산보다 짧아진다. 복원 시간은 제외한 값이다, 6절)
          </p>
          <p className="leading-7">
            앞부분 300종이 고르게 요청될 때 GPU 40 GiB만 쓰는 것과 CPU 256 GiB를 더한 적중률은 얼마씩일까? (답: 13.3%와 98.7%, 3절)
          </p>
        </div>
      </section>
    </>
  );
}
