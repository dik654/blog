import SceneShell from "./SceneShell";

/** 본문 대응: #split·#hostile-witness·#audience. 요세푸스 『유대 전쟁사』 서문 4·8·12절 */
const SCENES = [
  {
    label: "한 덩이로 읽을 때",
    summary: "함께 의심받음",
    note: "저자는 자기 나라가 겪은 일에 애도를 섞겠다고 미리 말한다. 그것을 한 덩이로 읽으면 글 전체가 한쪽 편의 글이 되어 사실 서술까지 같은 의심을 받는다. 애도가 섞여 있다는 것을 저자가 숨기지 않았다는 점도 함께 묻힌다.",
  },
  {
    label: "두 칸으로 나눔",
    summary: "나누는 일은 독자에게",
    note: "그래서 저자는 읽는 쪽에 나눠 읽기를 요청한다. 자기를 끝까지 비난하려는 사람이라도 사실은 역사 부분으로 돌리고 애도는 글쓴이 자신에게만 돌리라는 것이다. 1편의 저자는 두 칸을 손수 나눠 만들었지만 여기서는 나누는 일이 독자에게 넘어온다.",
  },
  {
    label: "바깥 고정점 둘",
    summary: "증인과 독자",
    note: "나눠 읽기가 작동하려면 바깥에 고정점이 있어야 한다. 저자가 대는 것은 둘이다. 자기 나라를 망친 것이 내부의 폭군들이었다는 주장에는 그 성을 무너뜨린 티투스를 증인으로 세우고, 서술 전체에는 그 전쟁을 겪어 아는 독자를 둔다.",
  },
  {
    label: "읽는 쪽이 하는 일",
    summary: "가르고 따지기",
    note: "읽는 쪽이 할 일은 두 가지다. 어느 문장이 사실 서술이고 어느 문장이 애도인지 가르고, 저자가 댄 증인과 독자가 각 주장에 실제로 닿는지를 따진다. 증인이 어느 쪽에 유리한가까지 보는 것은 이 글의 읽기이고 저자가 적어 둔 것은 아니다.",
  },
] as const;

const W = 360;
const INK = "#334155";

/** 세로로 쌓는 상자. 휴대폰 폭에서도 가로 스크롤 없이 모두 보인다. */
function Box({ y, color, title, lines, dashed = false }: { y: number; color: string; title: string; lines: readonly string[]; dashed?: boolean }) {
  return (
    <g>
      <rect x={6} y={y} width={W - 12} height={26 + lines.length * 17} rx={8} fill={color} fillOpacity={0.1} stroke={color} strokeWidth={1.25} strokeDasharray={dashed ? "4 3" : undefined} />
      <text x={W / 2} y={y + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={color}>
        {title}
      </text>
      {lines.map((line, index) => (
        <text key={line} x={W / 2} y={y + 36 + index * 17} textAnchor="middle" fontSize={12} fill={INK}>
          {line}
        </text>
      ))}
    </g>
  );
}

export default function SplitTheTextViz() {
  return (
    <SceneShell
      eyebrow="나눠 읽기"
      title="사실과 애도를 나눠 읽으라는 요청에는 바깥 고정점이 따라온다"
      description="저자는 애도를 섞겠다고 미리 밝히고 그것을 글쓴이에게만 돌리라고 요청하며, 사실 쪽에는 적장의 증언과 전쟁을 겪은 독자를 고정점으로 댄다."
      note="나눠 읽기 요청은 서문 4절, 겪은 이들이 독자라는 대목은 서문 8·12절의 것이다. Whiston 영역본으로 읽었다. 증인의 유리함을 함께 보는 읽기는 이 글이 더한 것이다."
      ariaLabel="사실과 애도를 나눠 읽는 요청과 두 바깥 고정점을 보이는 그림"
      scenes={SCENES}
      render={(s) => (
        <svg viewBox={`0 0 ${W} 300`} className="mx-auto h-auto w-full max-w-[440px]" role="img" aria-label={SCENES[s].label}>
          {s === 0 ? (
            <Box y={4} color="#64748b" title="한 덩이의 글" lines={["사실 서술과 애도가 섞여 있음", "저자가 섞겠다고 미리 밝힘", "한쪽 편의 글로 읽힘", "사실 서술까지 같은 의심을 받음", "숨기지 않았다는 점도 묻힘"]} />
          ) : (
            <>
              <Box y={4} color="#0369a1" title="사실 · 역사 부분으로 돌릴 것" lines={["양쪽의 행적을 정확히 다루겠다고 적음"]} />
              <Box y={52} color="#b45309" dashed title="애도 · 글쓴이에게만 돌릴 것" lines={["자기 나라의 비참에 대한 탄식"]} />
            </>
          )}
          {s >= 2 && (
            <>
              <Box y={103} color="#047857" title="고정점 1 · 적장의 증언" lines={["나라를 망친 것이 내부의 폭군들이라는", "주장에 티투스를 증인으로 댐"]} />
              <Box y={168} color="#047857" title="고정점 2 · 겪은 사람이 독자" lines={["진실을 아는 이들에게 말하므로", "자기가 겪은 일도 숨기지 않겠다고 적음"]} />
            </>
          )}
          {s === 3 && <Box y={235} color={INK} dashed title="읽는 쪽이 하는 두 가지" lines={["사실 서술과 애도를 문장 단위로 가른다", "증인과 독자가 주장에 닿는지 따진다"]} />}
        </svg>
      )}
    />
  );
}
