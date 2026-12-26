import VizFrame from "@/components/viz/VizFrame";

const stages = [
  ["선택", "요청과 적용 범위 확인", "선택 기록"],
  ["읽기", "지침 전체 로딩", "작업 순서"],
  ["허용", "신원·범위·승인", "허용 또는 거절"],
  ["실행", "도구·script·추론", "관측 가능한 효과"],
  ["검증", "출력·회귀·안전", "완료 근거"],
  ["보고", "결과·변경·남은 일", "이어갈 수 있는 결과물"],
] as const;

export default function ExecutionViz() {
  return (
    <VizFrame
      eyebrow="실행 경계"
      title="작업 지침, 실행 권한, 완료 판정은 서로 다른 일"
      description="Skill이 선택됐다고 권한이 승인된 것도, 일이 끝난 것도 아니라서 실행 전후의 판정을 따로 남긴다."
    >
      <ol className="grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        {stages.map(([name, action, output], index) => (
          <li key={name} className="min-w-0 border-t border-border/80 pt-4">
            <div className="flex items-baseline justify-between gap-3">
              <h4 className="text-sm font-bold text-foreground">{name}</h4>
              <span className="font-mono text-[11px] text-primary">0{index + 1}</span>
            </div>
            <p className="mt-3 break-words text-xs leading-5 text-muted-foreground">{action}</p>
            <p className="mt-2 break-words text-xs font-semibold leading-5 text-foreground/75">→ {output}</p>
          </li>
        ))}
      </ol>
    </VizFrame>
  );
}
