import Opening from "./kv-cache-tiering-offload-vs-recompute/Opening";
import Decision from "./kv-cache-tiering-offload-vs-recompute/Decision";
import Connectors from "./kv-cache-tiering-offload-vs-recompute/Connectors";
import Limits from "./kv-cache-tiering-offload-vs-recompute/Limits";

/**
 * KV 캐시를 GPU 밖으로 내리기: 옮길까 다시 계산할까 (추론 인프라 권 kv-memory 장)
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고, 문단은 이유와 함정만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 절마다 머리에 흐름 그림: ./kv-cache-tiering-offload-vs-recompute/viz/*.shorts.ts, 글 머리 큰 그림은 src/content/book-toc/flow/ai/articles (감사: node scripts/audit-short-explainer.mjs --strict)
 * 근거(2026-12-24에 열어 확인): vLLM 문서 Disaggregated Prefilling(연결부), CacheGen 초록·본문 앞부분, LMCache 초록. 못 연 것은 Limits의 상자에 적음.
 * 공유 숫자(모두 설명용 가정, 실측 아님):
 *   - token당 KV = 32층 × 2 × 8 head × 128 × 2 byte = 131,072 byte(128 KiB). 8,192 token = 1 GiB(1,073,741,824 byte).
 *   - prefill: 8B 모델 token당 16 GFLOP, 유효 400 TFLOP/s → 25,000 token/s. 8,192 token 다시 계산 = 0.32768 s ≈ 328 ms.
 *   - 손익 분기 대역폭 = 131,072 × 25,000 ≈ 3.28 GB/s. 1 GiB 이동: CPU 25 GB/s 43 ms, NVMe 6 GB/s 179 ms, 100 Gbps 망(실효 10 GB/s) 107 ms, 10 Gbps 망(실효 1 GB/s) 1,074 ms.
 *   - 4배 압축(저자 평가 3.5~4.3배): 1,074 ÷ 4 ≈ 268 ms(복원 시간 제외).
 *   - 조각: 32 KiB, 호출당 10 µs → 11.31 µs, 실효 2.9 GB/s, 32,768조각 371 ms. 32 MiB 묶음 1.35 ms, 실효 24.8 GB/s, 1 GiB 약 43 ms.
 *   - 작업 집합 300종 × 1 GiB, GPU 40 GiB·CPU 256 GiB: 적중률 13.3%와 98.7%, 초당 10요청의 매초 prefill 2.84초대 0.04초, 복사가 PCIe의 약 37%.
 *   - 층별 겹침: 층당 32 MiB 1.34 ms, 질문 512 token 층당 0.64 ms: 63.5 ms 대 43.5 ms. 100 Gbps NIC 하나를 4요청이 나누면 2.5 GB/s.
 *   - 조각 1,024 token(128 MiB): 평소 10 GB/s 13.4 ms, 2 GB/s 67.1 ms, 다시 계산 41 ms.
 * 이미 다른 글이 소유: 요청 선점의 재계산·교환(serving-memory-admission-and-preemption), 접두 일치(prefix-caching-radix-attention), 저장소 계층 라우팅(disaggregated-prefill-decode-serving).
 */
export default function KvCacheTieringOffloadVsRecomputeArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Decision />
      <Connectors />
      <Limits />
    </div>
  );
}
