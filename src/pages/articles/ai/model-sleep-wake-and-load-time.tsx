import Opening from "./model-sleep-wake-and-load-time/Opening";
import Sleep from "./model-sleep-wake-and-load-time/Sleep";
import Placement from "./model-sleep-wake-and-load-time/Placement";
import Limits from "./model-sleep-wake-and-load-time/Limits";

/**
 * 안 쓰는 모델을 내렸다가 빨리 올리기: 재우기·깨우기와 로딩 시간 (추론 인프라 권 operate-serving 장)
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고, 문단은 이유와 함정만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 절마다 h2 바로 아래에 흐름 그림이 있다: ./model-sleep-wake-and-load-time/viz/{wake,overlap,format,sleep,tail,migrate,pick,limits}.shorts.ts (감사: node scripts/audit-short-explainer.mjs --strict)
 * 글 머리 큰 그림: src/content/book-toc/flow/ai/articles/model-sleep-wake-and-load-time.shorts.ts (장면 1개 = 본문 절 1개)
 * 근거(2026-12-24에 열어 확인): vLLM 문서 Sleep Mode, ServerlessLLM 초록·본문, vLLM 문서 Disaggregated Prefilling. 못 연 것은 Limits의 상자에 적음.
 * 공유 숫자(모두 설명용 가정, 실측 아님):
 *   - 8B 모델 FP16 가중치 8×10⁹ × 2 byte = 16 GB. 원격 실효 1 GB/s 16초, NVMe 6 GB/s 2.67초, 고정 메모리→GPU 25 GB/s 0.64초.
 *     순서대로 하면 원격 16+2.67+0.64 = 19.3초, 디스크 2.67+0.64 = 3.31초. 겹치면 가장 느린 구간(16초, 2.67초).
 *   - 80 GB GPU에 16 GB 모델 4개, 2개를 재우면 32 GB 해방 = 32×10⁹ ÷ 131,072 ≈ 244,000 token의 KV. CPU 224 GiB ≈ 240 GB → 레벨 1로 15개.
 *   - 요청의 5%가 재운 모델로: 평균 증가 0.05 × 0.64 = 32 ms, 디스크 133 ms. 그 5%는 0.64·2.67·16초를 더 기다림.
 *   - 이전: 8,692 token, 토큰 34.8 KB 대 KV 1.14 GB, 재계산 0.348초, KV 전송 1 GB/s 1.14초·10 GB/s 0.114초(기준선 3.3 GB/s는 kv-cache-tiering-offload-vs-recompute와 같은 값).
 *   - 서버 선택: A 5+0.64 = 5.64초, B 2.67초, C 16초, A에서 요청을 옮기면 0.348+0.64 ≈ 0.99초.
 * 이미 다른 글이 소유: 프로세스 기동 준비(inference-runtime-anatomy#warmup), KV 사본 계층(kv-cache-tiering-offload-vs-recompute).
 */
export default function ModelSleepWakeAndLoadTimeArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Sleep />
      <Placement />
      <Limits />
    </div>
  );
}
