import Opening from "./finetuning-run-guide/Opening";
import Setup from "./finetuning-run-guide/Setup";
import Reading from "./finetuning-run-guide/Reading";
import Closing from "./finetuning-run-guide/Closing";

/**
 * 학습을 돌린다: 메모리 견적, 도구, 출발값, 실패 읽기 (ai, 공개 모델을 내 도메인에 맞추는 묶음)
 *
 * 쇼츠형 설명(ShortExplainer)으로 메모리가 차는 순서를 보이고, 손실 곡선 네 모양은 장면형 Viz(viz/LossCurveViz.tsx)로 보인다.
 * 장면 데이터: ./finetuning-run-guide/viz/memory.shorts.ts (감사: node scripts/audit-short-explainer.mjs)
 * 근거(2026-12-25에 열어 확인): TRL SFT Trainer 문서 v1.20.0, PEFT LoRA 참조 v0.22.0, transformers bitsandbytes 문서 v5.27.0.
 * 실행하지 않았다. 이 서버에 GPU가 없고, 모든 수치는 설명용 가정과 계산이며 출력 예시는 예상 형태다.
 * 공유 숫자(모두 설명용 가정): 24GiB 카드, 80억 매개변수, 은닉 4,096·층 32·MLP 14,336(키·값 1,024)·어휘 128,000.
 *   4비트 가중치 8e9 × 4.1비트 = 3.8GiB, 16비트 14.9GiB. 랭크 16 어댑터 41,943,040개 × 16바이트 = 0.63GiB(랭크 4는 0.16GiB).
 *   활성값 텐서 4 × 2,048 × 4,096 × 2바이트 = 64MiB, 층당 10 × 64 + 3 × 224 = 1,312MiB, 체크포인팅 32 × 64 + 1,312 = 3,360MiB ≈ 3.3GiB(끄면 41,984MiB).
 *   로짓 4 × 2,048 × 128,000 × 4바이트 = 4,000MiB ≈ 3.9GiB. 합계 3.8 + 0.63 + 3.3 + 3.9 = 11.6GiB. 길이 8,192면 13.1 + 15.6, 합계 33.1GiB. 배치 2면 18.8GiB.
 *   스텝: 학습 1,200건 ÷ 실효 배치 16 = 75스텝/에폭, 3에폭 225스텝, 예열 15, 검증·저장 15스텝마다.
 */
export default function FinetuningRunGuideArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Setup />
      <Reading />
      <Closing />
    </div>
  );
}
