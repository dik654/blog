import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { QUANTUM_READINGS } from "../../quantum.ts";
import { trace } from "../isms-aml/trace.ts";
import { QUANTUM_OVERVIEW } from "./quantum.shorts.ts";
import { zoomFrom } from "./zoom.ts";

export const DEVICES_VOLUME = {
  id: "quantum-devices", tag: "2권 장치", question: "오류로 세는 기준은 뭘까?",
  scenes: trace("장치 기록", "점검 한 건", {
    title: "이번 점검은 0이 나와야 한다", subtitle: "앞서 본 두 번째 사람의 점검표",
    compare: ["점검표의 첫 줄", "기대한 값", "0", "화면에 뜬 값", "1"],
    takeaway: "**장치 기록**에서 기대한 값과 실제로 읽은 값을 먼저 맞춰 본다.",
    narration: "0이 나오는지 확인하는 점검을 가정한다. 첫 줄의 기록은 1이다. 점검을 시작할 때 정한 값과 다르므로 오류 한 건으로 표시한다.",
    mentions: ["장치 기록"],
  }, [
    {
      target: "records", node: ["점검표", "첫 줄", "100건의 기록"],
      title: "같은 조건의 기록을 모은다", subtitle: "기대한 값이 모두 0인 예",
      compare: ["100건 중 읽은 값", "0을 읽음", "98건", "1을 읽음", "2건"],
      takeaway: "**점검표** 100건에서 기대와 달랐던 기록은 2건이다.",
      narration: "처음 읽은 줄을 포함해 100건의 기록을 모았다. 98건은 0이었고 2건은 1이었다. 두 건을 표시한 채로 전체 점검 횟수도 함께 남긴다.",
      mentions: ["점검표"],
    },
    {
      target: null, node: ["오류 표시", "2건", "오류율 2%"],
      title: "100건에 남긴 표시 두 개를 읽는다", subtitle: "이번 기록의 오류율은 2%다",
      compare: ["같은 점검표의 두 수", "전체 건수", "100건", "오류 건수", "2건"],
      takeaway: "이 점검표의 **오류율 2%**는 100건 중 2건이 달랐다는 뜻이다.",
      narration: "2%는 지금 살펴본 점검 기록에 붙는 수치다. 정정한 뒤 실제로 보고한 값은 별도의 기록에서 찾아야 한다.",
      mentions: ["오류율 2%"],
    },
  ], zoomFrom(QUANTUM_OVERVIEW, "devices", "2권 장치")),
} satisfies ShortExplainerSpec;

export const RECORDS_PART = {
  id: "quantum-records", tag: "1부 점검표", question: "언제 적은 값일까?",
  scenes: trace("점검표", "100건 중 2건", {
    title: "오류를 표시한 한 줄을 다시 본다", subtitle: "점검할 때 1을 읽은 기록",
    compare: ["기록한 시점", "점검 전", "0을 기대", "점검 직후", "1을 관측"],
    takeaway: "**점검표**의 이 줄에는 처음 관측한 1을 남긴다.",
    narration: "앞에서 1을 읽은 두 건 가운데 첫 번째 줄을 골랐다. 그 줄에는 기대한 0과 실제로 읽은 1이 나란히 적혀 있다.",
    mentions: ["점검표"],
  }, [
    {
      target: "errors", node: ["오류", "장치 기록", "정정 결과"],
      title: "처음 읽은 값과 최종 기록을 구별한다", subtitle: "100건의 요약과 한 건의 결과",
      compare: ["기록이 가리키는 범위", "점검 전체", "오류율 2%", "한 건", "정정 결과"],
      takeaway: "점검 전체의 오류율을 알아도 한 건의 **정정 결과**는 따로 확인해야 한다.",
      narration: "전체 점검에서 몇 건이 달랐는지와 특정 건에 어떤 결과를 적었는지는 서로 다른 질문이다. 한 건을 다시 보려면 그 기록의 번호를 찾는다.",
      mentions: ["정정 결과"],
    },
    {
      target: "device-index", node: ["장치 편 목차", "3장 다음", "4.1~4.2절"],
      title: "마지막 두 글의 위치를 찾는다", subtitle: "2권의 두 번째 장으로 간다",
      compare: ["4장의 범위", "첫 글", "4.1절", "끝 글", "4.2절"],
      takeaway: "**장치 편 목차**에서 4.1절과 4.2절로 이동할 수 있다.",
      narration: "3장을 끝냈다면 4.1절에서 이어 읽는다. 마지막 글을 다시 찾을 때는 4.2절을 고른다.",
      mentions: ["장치 편 목차"],
    },
  ], zoomFrom(DEVICES_VOLUME, "records", "1부 점검표")),
} satisfies ShortExplainerSpec;

const readings = QUANTUM_READINGS.errors;

export const ERRORS_CHAPTER = {
  id: "quantum-errors", tag: "3장 오류", question: "점검표의 2%는 무슨 뜻일까?",
  scenes: trace("장치 기록", "0을 기대", {
    title: "0이 나와야 하는 점검을 100번 했다", subtitle: "두 건에서 1이 나온 예",
    compare: ["실제로 읽은 값", "0", "98번", "1", "2번"],
    takeaway: "같은 조건으로 모은 **장치 기록** 100건 중 2건에서 1이 나왔다.",
    narration: "첫 번째 기록에서 1을 읽었고 나중에 같은 일이 한 번 더 있었다. 나머지 98건은 점검 전에 정해 둔 0을 읽었다.",
    mentions: ["장치 기록"],
  }, [
    {
      target: "quantum/" + readings[0], node: ["장치 지표", "장치 기록", "오류율"],
      title: "오류 두 건을 어떤 수와 함께 적을까?", subtitle: "점검 횟수를 함께 남긴다",
      compare: ["한 점검표에서 읽은 수", "전체", "100건", "오류", "2건"],
      takeaway: "100건 중 2건에 표시가 있으므로 이 기록의 **오류율**은 2%다.",
      narration: "오류가 두 건이라는 말만 들으면 몇 번을 점검했는지 알 수 없다. 100건을 모두 같은 조건에서 얻었다고 적어 두면 이 예의 오류율 2%가 무엇을 가리키는지 알 수 있다.",
      mentions: ["오류율"],
    },
    {
      target: "quantum/" + readings[1], node: ["오류 정정", "오류율", "정정 결과"],
      title: "한 건에 남긴 두 기록을 대조한다", subtitle: "기록을 구별하기 위한 예",
      compare: ["첫 번째 건의 두 칸", "처음 읽은 값", "1", "정정 뒤 보고", "0"],
      takeaway: "처음 읽은 1과 **정정 결과**로 보고한 0을 각각 남긴다.",
      narration: "예를 들어 첫 번째 건은 처음에 1을 읽었고 정정 뒤에는 0으로 보고했다고 하자. 두 값을 나란히 적어야 처음 관측한 내용도 그대로 확인할 수 있다.",
      mentions: ["정정 결과"],
    },
  ], zoomFrom(RECORDS_PART, "errors", "3장 오류")),
} satisfies ShortExplainerSpec;
