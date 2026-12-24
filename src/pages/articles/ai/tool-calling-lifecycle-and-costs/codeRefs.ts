import type { CodeRef, FileNode } from "@/components/code/types";
import editTool from "./codebase/claude-docs/edit-file-tool.py?raw";
import result from "./codebase/claude-docs/tool-result.py?raw";

/** 본문 대응: black-box(editTool), tool-use-loop(result). */
export const codeRefs: Record<string, CodeRef> = {
  editTool: {
    path: "예시 정의 / edit-file-tool.py",
    code: editTool,
    lang: "python",
    highlight: [3, 22],
    desc: "이 글의 사례용으로 구성한 edit_file 정의입니다. 필드 이름은 Claude 공식 문서(Define tools, Strict tool use, 2026-12-24 확인)의 형식을 따릅니다.",
    annotations: [
      { lines: [4, 4], color: "sky", note: "이름은 내 앱이 실행할 함수를 찾는 열쇠입니다. 정의에 없는 이름이 오면 오류 결과로 되돌립니다." },
      { lines: [5, 10], color: "emerald", note: "설명은 모델이 읽는 유일한 사용 설명서입니다. 언제 쓰고 언제 쓰지 않는지, 실패하면 무슨 일이 생기는지까지 적습니다." },
      { lines: [11, 11], color: "amber", note: "strict는 형식을 맞춥니다. path에 어떤 문자열이 들어갈지는 정하지 못합니다." },
      { lines: [19, 19], color: "rose", note: "required에 넣은 칸은 빠뜨릴 수 없습니다. 인자 누락 문제를 막는 자리입니다." },
    ],
  },
  result: {
    path: "Claude Platform Docs / tool-result.py",
    code: result,
    lang: "python",
    highlight: [1, 9],
    desc: "공식 Tool use overview의 client tool 왕복 예제에서 messages에 원 응답과 tool_result를 추가하는 9줄을 발췌했습니다. 2026-12-24 확인. 결과를 호출과 같은 ID로 묶습니다.",
    annotations: [
      { lines: [2, 2], color: "sky", note: "도구 호출이 들어 있는 원래 assistant 응답을 그대로 먼저 보존합니다." },
      { lines: [6, 6], color: "emerald", note: "실행 결과를 tool_use.id와 연결합니다. 결과 순서나 파일 이름으로 짐작해 붙이지 않습니다." },
    ],
  },
};

export const fileTrees: Record<string, FileNode> = {
  docs: {
    name: "공식 문서 발췌",
    type: "dir",
    children: [
      { name: "edit-file-tool.py", type: "file", codeKey: "editTool" },
      { name: "tool-result.py", type: "file", codeKey: "result" },
    ],
  },
};
