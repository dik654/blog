/**
 * 그림 속 선택지를 한 줄 버튼으로 고르는 작은 조작부.
 * 선택해도 버튼 크기가 변하지 않도록 같은 클래스에서 색만 바꾼다.
 */
export default function ChoiceButtons<T extends string | number>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  return (
    <div role="group" aria-label={ariaLabel} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const on = option.value === value;
        return (
          <button
            key={String(option.value)}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(option.value)}
            className={`min-h-9 rounded-md border px-3 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
              on ? "border-primary bg-primary/10 text-foreground" : "border-border/70 text-muted-foreground hover:bg-muted/60"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
