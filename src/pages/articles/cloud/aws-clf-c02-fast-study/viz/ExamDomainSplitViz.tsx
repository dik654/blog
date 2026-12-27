import SceneShell from "./SceneShell";

/**
 * 본문 대응: #names 첫 문단 — 공식 비중 24·30·34·12%, 기술+보안 64%.
 * 3절의 채점 문항 50개에 비중을 그대로 곱한 환산(가정): 12 + 15 + 17 + 6 = 50.
 * 마지막 장면은 #names 둘째 문단의 대표 서비스 묶음이다.
 */
const DOMAINS = [
  { key: "concept", short: "개", name: "클라우드 개념", weight: 24, color: "#64748b" },
  { key: "security", short: "보", name: "보안과 규정 준수", weight: 30, color: "#2563eb" },
  { key: "tech", short: "기", name: "클라우드 기술과 서비스", weight: 34, color: "#0e7490" },
  { key: "billing", short: "청", name: "청구·요금·지원", weight: 12, color: "#a16207" },
] as const;

const SCORED = 50;
const COUNTS = DOMAINS.map((domain) => (SCORED * domain.weight) / 100);
const CELLS = DOMAINS.flatMap((domain, index) => Array.from({ length: COUNTS[index] }, () => index));
const FOCUS = new Set([1, 2]);
const FOCUS_COUNT = COUNTS.reduce<number>((sum, count, index) => (FOCUS.has(index) ? sum + count : sum), 0);

const SCENES = [
  {
    label: "채점 50문항을 비중대로 나누면",
    short: "네 영역",
    summary: "12 · 15 · 17 · 6칸",
    note: "칸 하나가 채점 문항 하나다. 50 × 24% = 12처럼 비중을 문항 수로 옮긴 환산(가정)이고, 어느 것인지 알 수 없는 미채점 15문항은 그리지 않았다.",
  },
  {
    label: "보안과 기술을 합치면",
    short: "보안+기술",
    summary: `15 + 17 = ${FOCUS_COUNT}칸 · 64%`,
    note: `50칸 가운데 ${FOCUS_COUNT}칸이니 절반이 넘는다. 두 영역을 공부 순서의 맨 뒤로 미루지 않는 이유다.`,
  },
  {
    label: "대표 서비스를 역할별로 묶으면",
    short: "서비스군",
    summary: "여섯 역할",
    note: "서비스 이름은 맡은 역할 아래에 둔다. 문제에서 역할을 먼저 찾으면 그 줄 안의 이름만 견주면 된다.",
  },
] as const;

const SERVICES = [
  ["실행", "EC2 · Lambda · ECS"],
  ["저장", "S3 · EBS · EFS"],
  ["데이터베이스", "RDS · DynamoDB"],
  ["네트워크", "VPC · Route 53 · CloudFront"],
  ["보안", "IAM · KMS · Shield · WAF"],
  ["관측·감사", "CloudWatch · CloudTrail"],
] as const;

export default function ExamDomainSplitViz() {
  return (
    <SceneShell
      eyebrow="시험 영역 비중"
      title="네 영역의 비중과 대표 서비스 묶음"
      description="공식 비중 24·30·34·12%를 3절의 채점 문항 50개에 옮겨 칸으로 센다. 칸은 영역별로 모아 놓은 것이지 실제 출제 순서가 아니다."
      ariaLabel="CLF-C02 채점 문항 50개를 네 영역 비중으로 나눈 칸 그림과 역할별 대표 서비스"
      scenes={SCENES}
      render={(active) => active === 2 ? (
        <ul className="space-y-1.5 text-xs leading-5 sm:text-sm">
          {SERVICES.map(([role, names]) => (
            <li key={role} className="grid min-w-0 grid-cols-[5.5rem_minmax(0,1fr)] gap-x-2 border-b border-border/60 pb-1.5">
              <strong>{role}</strong>
              <span className="min-w-0 text-muted-foreground">{names}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="min-w-0">
          <div className="grid grid-cols-10 gap-1">
            {CELLS.map((domainIndex, cell) => {
              const domain = DOMAINS[domainIndex];
              const dim = active === 1 && !FOCUS.has(domainIndex);
              return (
                <div
                  key={cell}
                  className="flex h-6 min-w-0 items-center justify-center rounded-sm text-[10px] font-bold text-white sm:text-xs"
                  style={{ backgroundColor: domain.color, opacity: dim ? 0.18 : 1 }}
                >
                  {domain.short}
                </div>
              );
            })}
          </div>
          <ul className="mt-4 grid gap-x-4 gap-y-1.5 text-xs leading-5 sm:grid-cols-2 sm:text-sm">
            {DOMAINS.map((domain, index) => {
              const dim = active === 1 && !FOCUS.has(index);
              return (
                <li key={domain.key} className={`flex min-w-0 items-center gap-2 ${dim ? "text-muted-foreground/60" : ""}`}>
                  <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-sm text-[9px] font-bold text-white" style={{ backgroundColor: domain.color, opacity: dim ? 0.3 : 1 }}>
                    {domain.short}
                  </span>
                  <span className="min-w-0 break-keep">{domain.name}</span>
                  <span className="ml-auto shrink-0 font-mono">
                    {domain.weight}% → {COUNTS[index]}칸
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    />
  );
}
