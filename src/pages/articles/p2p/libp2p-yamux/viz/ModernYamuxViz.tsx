import { useState } from "react";
import { StableSceneStack } from "@/components/viz/StableSceneStack";

const stages = [
  { short: "TCP", title: "연결 하나", detail: "바이트 순서 보장" },
  { short: "Noise", title: "인증·암호화", detail: "상대 ID와 보안 통로" },
  { short: "Yamux", title: "번호 부여", detail: "스트림 1과 3" },
  { short: "프로토콜", title: "용도 합의", detail: "보고서와 확인 응답" },
  { short: "검증", title: "내용 확인", detail: "구간·바이트 수·CID" },
] as const;

export function YamuxStackViz() {
  const [active, setActive] = useState(0);
  return (
    <figure data-viz="yamux-stack" className="@container not-prose my-8 min-w-0 overflow-hidden rounded-xl border border-border/70 bg-muted/15 p-3 sm:p-6">
      <figcaption>
        <p className="text-sm font-bold">연결 하나에서 보고서를 전송할 스트림을 여는 과정</p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">단계를 누르면 그 단계에서 새로 보장하는 일이 강조된다.</p>
      </figcaption>
      <div data-viz-canvas className="mt-3">
        <div className="@min-[640px]:hidden">
          <ol className="grid gap-1.5">
            {stages.map((stage, i) => (
              <li
                key={stage.short}
                aria-current={active === i ? "step" : undefined}
                className={`flex items-center gap-2 rounded border px-2 py-2 ${active === i ? "border-primary bg-primary/10" : "border-border"}`}
              >
                <span className="w-8 shrink-0 text-center text-sm font-bold tabular-nums">{i + 1}</span>
                <div className="min-w-0">
                  <p className="text-sm font-bold">{stage.short} · {stage.title}</p>
                  <p className="text-xs leading-5 text-muted-foreground">{stage.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <svg viewBox="0 0 760 250" role="img" aria-label="TCP에서 검증까지 이어지는 다섯 단계" className="hidden h-auto w-full @min-[640px]:block">
          <defs>
            <marker id="yamux-stack-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse">
              <path d="M0 0 L8 4 L0 8 Z" className="fill-muted-foreground" />
            </marker>
          </defs>
          {stages.slice(0, -1).map((_, index) => (
            <path key={index} d={`M ${142 + index * 150} 104 H ${162 + index * 150}`} className="fill-none stroke-muted-foreground" strokeWidth="1.25" markerEnd="url(#yamux-stack-arrow)" />
          ))}
          {stages.map((stage, index) => {
            const x = 12 + index * 150;
            const selected = active === index;
            return (
              <g key={stage.short}>
                <rect x={x} y="62" width="130" height="84" rx="12" className={selected ? "fill-primary/10 stroke-primary" : "fill-background stroke-border"} strokeWidth="1.25" />
                <text x={x + 65} y="91" textAnchor="middle" className={selected ? "fill-primary text-[14px] font-bold" : "fill-foreground text-[14px] font-bold"}>{stage.short}</text>
                <text x={x + 65} y="116" textAnchor="middle" className="fill-foreground text-[12px] font-semibold">{stage.title}</text>
                <text x={x + 65} y="135" textAnchor="middle" className="fill-muted-foreground text-[10px]">{stage.detail}</text>
              </g>
            );
          })}
          <rect x="80" y="180" width="600" height="48" rx="10" className="fill-background stroke-border" />
          <text x="380" y="200" textAnchor="middle" className="fill-primary text-[12px] font-bold">현재 단계가 새로 보장하는 것</text>
          <text x="380" y="219" textAnchor="middle" className="fill-foreground text-[11px]">{stages[active].title} · {stages[active].detail}</text>
        </svg>
      </div>
      <div role="group" aria-label="Yamux 계층 단계" className="mt-4 grid grid-cols-3 gap-1.5 sm:grid-cols-5">
        {stages.map((stage, index) => (
          <button key={stage.short} type="button" aria-pressed={active === index} onClick={() => setActive(index)} className={`min-h-11 min-w-0 rounded-md border px-1 text-xs font-bold sm:text-sm ${active === index ? "border-primary bg-primary/10 text-foreground" : "border-border bg-background text-muted-foreground"}`}>
            {index + 1}. {stage.short}
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs leading-5 text-muted-foreground">Yamux가 맡는 곳은 3번이다. 앞에서 상대를 인증하고 뒤에서 프로토콜과 내용을 확인하는 절차도 필요하다.</p>
    </figure>
  );
}

const flowStages = [
  { title: "200 KiB 도착", note: "스트림 1에서 보낼 수 있는 양이 56 KiB 남았다." },
  { title: "72 KiB 읽음", note: "읽은 72 KiB는 최대 창의 절반에 못 미친다." },
  { title: "64 KiB 더 읽음", note: "총 136 KiB를 읽어 한도를 늘렸다고 알린다." },
  { title: "스트림 3 진행", note: "스트림 3에는 여유가 있어 작은 확인 응답은 계속 보낼 수 있다." },
  { title: "소켓 정체", note: "공유 TCP 소켓이 막히면 두 스트림 모두 기다린다." },
] as const;

export function YamuxBackpressureViz() {
  const [active, setActive] = useState(0);
  // 새 데이터는 오지 않고 창 크기는 256 KiB로 고정한 예다.
  const buffer = active === 0 ? 200 : active === 1 ? 128 : 64;
  const pending = active === 1 ? 72 : 0;
  const credit = 256 - buffer - pending;
  return (
    <figure data-viz="yamux-backpressure" className="@container not-prose my-8 min-w-0 overflow-hidden rounded-xl border border-border/70 bg-muted/15 p-3 sm:p-6">
      <figcaption>
        <p className="text-sm font-bold">스트림 하나가 느릴 때와 연결 전체가 막힐 때</p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">스트림별로 남은 창과 함께 쓰는 소켓을 구분한다.</p>
      </figcaption>
      <div data-viz-canvas className="mt-3">
        <div className="@min-[640px]:hidden">
          <div className="rounded-md border border-border p-3 text-sm">
            <p className="font-bold">스트림 1 · 최대 창 256 KiB</p>
            <div className="mt-3 flex h-4 overflow-hidden rounded" aria-hidden="true">
              <div className="bg-emerald-600" style={{ width: `${buffer / 256 * 100}%` }} />
              <div className="bg-amber-500" style={{ width: `${pending / 256 * 100}%` }} />
              <div className="flex-1 bg-sky-500" />
            </div>
            <dl className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] gap-1.5 text-xs">
              <dt><span className="mr-1.5 inline-block size-2 bg-emerald-600" />버퍼에 남음</dt>
              <dd className="text-right tabular-nums">{buffer} KiB</dd>
              <dt><span className="mr-1.5 inline-block size-2 bg-amber-500" />읽고 갱신 대기</dt>
              <dd className="text-right tabular-nums">{pending} KiB</dd>
              <dt><span className="mr-1.5 inline-block size-2 bg-sky-500" />더 보낼 수 있는 양</dt>
              <dd className="text-right tabular-nums">{credit} KiB</dd>
            </dl>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
            <p className="rounded border border-border p-2">스트림 3<br /><strong>{active === 4 ? "전송 대기" : active === 3 ? "응답 전송 중" : "여유 있음"}</strong></p>
            <p className="rounded border border-border p-2">공유 소켓<br /><strong>{active === 4 ? "정체" : "전송 가능"}</strong></p>
          </div>
          <StableSceneStack
            active={active}
            className="mt-2"
            scenes={flowStages.map(stage => (
              <p key={stage.title} className="border-l-2 border-primary pl-3 text-sm leading-6">{stage.note}</p>
            ))}
          />
        </div>
        <svg viewBox="0 0 760 330" role="img" aria-label="두 Yamux 스트림과 공유 TCP 소켓의 상태" className="hidden h-auto w-full @min-[640px]:block">
          <defs>
            <marker id="yamux-flow-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse">
              <path d="M0 0 L8 4 L0 8 Z" className="fill-muted-foreground" />
            </marker>
          </defs>
          <path d="M 168 89 H 232" className="fill-none stroke-muted-foreground" strokeWidth="1.25" markerEnd="url(#yamux-flow-arrow)" />
          <path d="M 168 189 H 232" className="fill-none stroke-muted-foreground" strokeWidth="1.25" markerEnd="url(#yamux-flow-arrow)" />
          <path d="M 522 89 H 586" className="fill-none stroke-muted-foreground" strokeWidth="1.25" markerEnd="url(#yamux-flow-arrow)" />
          <path d="M 522 189 H 586" className="fill-none stroke-muted-foreground" strokeWidth="1.25" markerEnd="url(#yamux-flow-arrow)" />
          <rect x="18" y="48" width="150" height="82" rx="12" className="fill-background stroke-emerald-500/60" strokeWidth="1.25" />
          <text x="93" y="73" textAnchor="middle" className="fill-foreground text-[13px] font-bold">스트림 1 · 보고서</text>
          <rect x="42" y="87" width="102" height="14" rx="7" className="fill-muted stroke-border" />
          <rect x="42" y="87" width={(buffer / 256) * 102} height="14" rx="7" className="fill-emerald-500/70" />
          <text x="93" y="119" textAnchor="middle" className="fill-muted-foreground text-[10px]">버퍼에 {buffer} KiB</text>
          <rect x="18" y="148" width="150" height="82" rx="12" className="fill-background stroke-sky-500/60" strokeWidth="1.25" />
          <text x="93" y="173" textAnchor="middle" className="fill-foreground text-[13px] font-bold">스트림 3 · 확인 응답</text>
          <rect x="42" y="187" width="102" height="14" rx="7" className="fill-muted stroke-border" />
          <rect x="42" y="187" width={active === 3 ? 102 : 0} height="14" rx="7" className="fill-sky-500/70" />
          <text x="93" y="219" textAnchor="middle" className="fill-muted-foreground text-[10px]">{active === 4 ? "전송 대기" : active === 3 ? "응답 전송 중" : "여유 있음"}</text>
          <rect x="238" y="42" width="284" height="194" rx="16" className="fill-background stroke-primary/50" strokeWidth="1.25" />
          <text x="380" y="70" textAnchor="middle" className="fill-primary text-[14px] font-bold">Yamux · 스트림별 장부</text>
          <rect x="264" y="88" width="232" height="54" rx="10" className="fill-emerald-500/10 stroke-emerald-500/50" />
          <text x="380" y="111" textAnchor="middle" className="fill-foreground text-[12px] font-semibold">스트림 1 · 남은 창 {credit} KiB</text>
          <text x="380" y="131" textAnchor="middle" className="fill-muted-foreground text-[10px]">읽고 아직 알리지 않은 양 {pending} KiB</text>
          <rect x="264" y="158" width="232" height="54" rx="10" className="fill-sky-500/10 stroke-sky-500/50" />
          <text x="380" y="181" textAnchor="middle" className="fill-foreground text-[12px] font-semibold">스트림 3 · 별도 창과 버퍼</text>
          <text x="380" y="201" textAnchor="middle" className="fill-muted-foreground text-[10px]">여유가 있으면 스트림 1과 별개로 전송</text>
          <rect x="592" y="48" width="150" height="182" rx="14" className={active === 4 ? "fill-red-500/10 stroke-red-500" : "fill-background stroke-border"} strokeWidth="1.25" />
          <text x="667" y="78" textAnchor="middle" className="fill-foreground text-[13px] font-bold">공유 Noise/TCP</text>
          <rect x="620" y="104" width="94" height="8" rx="4" className={active === 4 ? "fill-red-500" : "fill-emerald-500"} />
          <rect x="620" y="141" width="94" height="8" rx="4" className={active === 4 ? "fill-red-500" : "fill-sky-500"} />
          <text x="667" y="178" textAnchor="middle" className="fill-muted-foreground text-[10px]">한 줄로 이어진 바이트</text>
          <text x="667" y="198" textAnchor="middle" className={active === 4 ? "fill-red-600 text-[11px] font-bold" : "fill-muted-foreground text-[11px] font-bold"}>{active === 4 ? "두 스트림 대기" : "전송 가능"}</text>
          <rect x="100" y="266" width="560" height="46" rx="10" className="fill-background stroke-border" />
          <text x="380" y="285" textAnchor="middle" className="fill-primary text-[11px] font-bold">{flowStages[active].title}</text>
          <text x="380" y="302" textAnchor="middle" className="fill-foreground text-[10px]">{flowStages[active].note}</text>
        </svg>
      </div>
      <div role="group" aria-label="Yamux 흐름 제어 단계" className="mt-4 grid min-w-0 grid-cols-2 gap-1.5 sm:grid-cols-5">
        {flowStages.map((stage, index) => (
          <button key={stage.title} type="button" aria-pressed={active === index} onClick={() => setActive(index)} className={`min-h-11 min-w-0 rounded-md border px-1.5 text-xs font-bold sm:text-sm ${active === index ? "border-primary bg-primary/10 text-foreground" : "border-border bg-background text-muted-foreground"}`}>
            {index + 1}. {stage.title}
          </button>
        ))}
      </div>
    </figure>
  );
}
