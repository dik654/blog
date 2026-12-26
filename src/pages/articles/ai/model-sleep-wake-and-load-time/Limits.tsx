import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MODEL_SLEEP_LIMITS_SHORT } from "./viz/limits.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "vLLM 문서, Sleep Mode",
    href: "https://docs.vllm.ai/en/latest/features/sleep_mode/",
    note: "레벨 1·2의 차이, 태그로 나눠 깨우기, 제어 경로의 개발용 제한, 실험적 CUDA 체크포인트 실행기의 제약. 요약 도구로 읽었다. 깨우는 시간 수치는 문서에 없다",
  },
  {
    label: "ServerlessLLM (arXiv 2401.14351)",
    href: "https://arxiv.org/abs/2401.14351",
    note: "초록과 본문 앞부분: 로딩 전용 체크포인트 형식, 다계층 로딩과 그 기법별 기여, 토큰만 옮기는 실행 중 이전, 시작 시간 어림과 오차. 요약 도구로 읽었다",
  },
  {
    label: "vLLM 문서, Disaggregated Prefilling (KV 연결부)",
    href: "https://docs.vllm.ai/en/latest/features/disagg_prefill/",
    note: "KV 계층 글과 같은 자료이고, 재워 둔 뒤 KV 사본을 다시 쓰는 길의 근거다",
  },
];

/** 본문 대응: 8(limits) → 9(sources) → 10(prediction-questions). */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 한계: 호스트 메모리, 큰 모델, 그리고 제어 경로의 제약</h2>
        <ShortExplainer spec={MODEL_SLEEP_LIMITS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            레벨 1은 재운 모델마다 호스트 메모리를 쓴다. 모델이 수십 개이거나 클수록 호스트 메모리가 먼저 바닥나고, 그때부터는 레벨 2나 디스크에서 올리기로 내려가 깨우는 시간이 몇 배로 늘어난다.
          </p>
          <p className="leading-7">
            여러 GPU에 걸친 큰 모델은 올릴 가중치 총량이 크고 GPU마다 선로를 따로 쓰므로 계산이 달라진다. ServerlessLLM 저자들도 이런 모델은 로딩이 여전히 길다는 점을 한계로 꼽았다.
          </p>
          <p className="leading-7">
            재우기 제어는 아직 운영용으로 쓰기에는 제약이 있다. 문서에 따르면 HTTP 제어 경로는 개발용 모드에서만 열려 공개하면 안 되고, 호출은 직렬로 보내야 하며, 레벨 2는 깨운 뒤 가중치를 직접 되돌리는 절차가 필요하다. 실험적인 체크포인트 실행기는 단일 노드 텐서 병렬에 한정되고 레벨 2를 거부한다.
          </p>
          <p className="leading-7">
            그래서 이 글의 숫자는 판단의 틀일 뿐 설정값이 아니다. 쓰는 장비에서 올리는 시간을 구간별로 재고, 지연 목표와 비교해 재울 모델을 고른 뒤에 켜는 순서가 안전하다.
          </p>
        </div>
        <div className="my-6 rounded-md border border-dashed p-4 text-base leading-7">
          <p className="font-bold">확인하지 못한 것</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>vLLM이 재우기에서 깨우는 시간을 몇 초로 보고하는지는 문서에 없었고, 이 글의 0.64·2.67·16초는 가정한 대역폭으로 계산한 값이다.</li>
            <li>재우기의 구현(소스 코드)은 열지 않았다. 레벨별로 어떤 메모리를 어떻게 옮기는지는 문서의 설명까지만 썼다.</li>
            <li>ServerlessLLM 본문의 끝 3,000자 가량과 평가의 세부 그림은 읽지 못했다. 로딩 속도 배율은 본문에서 요약 도구가 읽어 준 값이다.</li>
            <li>쿠버네티스의 0으로 줄이기와 파드 기동 시간은 다루지 않았다. 컨테이너 이미지를 받는 시간도 계산에 없다.</li>
            <li>vLLM 등이 제공하는 다른 로딩 방식(파일 형식별 로더)의 성능은 열지 못했다.</li>
          </ul>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이웃 글과의 경계는 이렇다. 프로세스를 띄울 때 드는 준비 시간 전체는 <Link to="/cs/ai/inference-runtime-anatomy#warmup">런타임 구조</Link>, KV 사본을 어디에 둘지는 <Link to="/cs/ai/kv-cache-tiering-offload-vs-recompute">KV 계층</Link>, 비용과 용량 계획은 <Link to="/cs/ai/inference-cost-and-capacity-planning">추론 비용과 용량</Link> 글이 맡는다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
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
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과가 어떻게 될지 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            70B 모델(FP16 140 GB)을 같은 디스크 6 GB/s로 한 장치에서 올린다면 얼마나 걸릴까? (답: 약 23초, 2절과 같은 식. 여러 GPU에 나눠 각자 디스크를 쓰면 줄어든다)
          </p>
          <p className="leading-7">
            요청의 10%가 재워 둔 모델로 오고 CPU에서 깨운다면 평균 증가는 얼마일까? (답: 0.1 × 0.64 = 64 ms, 그 10%는 0.64초를 더 기다린다, 5절)
          </p>
          <p className="leading-7">
            원격 대역폭이 1 GB/s에서 4 GB/s로 늘면 원격에서 올리는 시간은 얼마일까? (답: 4초로 디스크 2.67초에 가까워진다, 2절의 같은 식)
          </p>
          <p className="leading-7">
            망이 5 GB/s라면 돌던 요청을 옮길 때 KV와 토큰 중 어느 쪽이 빠를까? (답: KV 전송이 약 0.23초로 재계산 0.348초보다 짧아 KV가 낫다, 6절의 같은 식)
          </p>
          <p className="leading-7">
            레벨 1과 레벨 2 중 CPU 메모리가 가장 빠듯한 서버에 맞는 것은 무엇이고 대가는 무엇일까? (답: 레벨 2이고, 깨우는 시간이 0.64초에서 디스크 2.67초로 늘어난다, 4절)
          </p>
        </div>
      </section>
    </>
  );
}
