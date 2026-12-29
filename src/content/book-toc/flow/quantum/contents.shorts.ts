import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { QUANTUM_READINGS } from "../../quantum.ts";
import { trace } from "../isms-aml/trace.ts";
import { OUTCOMES_PART } from "./circuits.shorts.ts";
import { RECORDS_PART } from "./devices.shorts.ts";
import { zoomFrom } from "./zoom.ts";

const circuits = QUANTUM_READINGS.circuitIndex;
const devices = QUANTUM_READINGS.deviceIndex;

export const CIRCUIT_INDEX = {
  id: "quantum-circuit-index", tag: "2장 회로 편 목차", question: "1권에서 어디까지 읽었나?",
  scenes: trace("1권 목차", "2장 시작", {
    title: "1장의 다음 글부터 세 자리를 펼친다", subtitle: "2장에는 세 글이 있다",
    compare: ["1권에서 읽는 순서", "앞 장", "1장", "이 장", "2장"],
    takeaway: "**1권 목차**에서 2장의 글은 2.1절부터 시작한다.",
    narration: "1.3절 다음에 2장이 시작한다. 처음부터 이어 읽거나 전에 멈췄던 절을 고른다.",
    mentions: ["1권 목차"],
  }, [
    {
      target: "quantum/" + circuits[0], node: ["첫 글", "1.3절 다음", "2.1절"],
      title: "1.3절에서 이어 읽는다", subtitle: "첫 글의 위치는 2.1절이다",
      compare: ["장 경계", "이전 글", "1.3절", "현재 글", "2.1절"],
      takeaway: "2장의 **첫 글**은 1.3절과 2.2절 사이에 있다.",
      narration: "지금 고른 자리는 2.1절이다. 이 글을 다 읽었다면 2.2절로 간다.",
      mentions: ["첫 글"],
    },
    {
      target: "quantum/" + circuits[1], node: ["둘째 글", "2.1절 다음", "2.2절"],
      title: "세 글 가운데 두 번째 자리를 연다", subtitle: "가운데 글은 2.2절이다",
      compare: ["가운데 글의 앞뒤", "이전 글", "2.1절", "다음 글", "2.3절"],
      takeaway: "2.1절을 읽었다면 **둘째 글**인 2.2절로 이어 간다.",
      narration: "2.2절에서 한 글 앞으로 가면 2.1절이고, 한 글 뒤로 가면 2.3절이다.",
      mentions: ["둘째 글"],
    },
    {
      target: "quantum/" + circuits[2], node: ["셋째 글", "2.2절 다음", "2.3절"],
      title: "1권의 마지막 글을 연다", subtitle: "2.3절에서 1권을 마친다",
      compare: ["권이 바뀌는 자리", "1권 끝", "2.3절", "2권 시작", "3.1절"],
      takeaway: "2장의 **셋째 글**이 끝나면 다음 권의 3.1절로 이어진다.",
      narration: "2.3절은 2장의 마지막 글이다. 이어서 읽으려면 2권을 열어 3.1절로 간다.",
      mentions: ["셋째 글"],
    },
  ], zoomFrom(OUTCOMES_PART, "circuit-index", "2장 회로 편 목차")),
} satisfies ShortExplainerSpec;

export const DEVICE_INDEX = {
  id: "quantum-device-index", tag: "4장 장치 편 목차", question: "마지막 두 글은 어디일까?",
  scenes: trace("2권 목차", "4장 시작", {
    title: "3.2절 다음의 두 자리를 펼친다", subtitle: "4장은 두 글로 이어진다",
    compare: ["2권에서 읽는 순서", "앞 장", "3장", "이 장", "4장"],
    takeaway: "**2권 목차**에서 4.1절과 4.2절은 나란히 이어진다.",
    narration: "3장의 두 번째 글까지 읽었다면 이제 4장의 차례다. 두 글 가운데 이어 읽을 자리를 찾는다.",
    mentions: ["2권 목차"],
  }, [
    {
      target: "quantum/" + devices[0], node: ["첫 글", "3.2절 다음", "4.1절"],
      title: "3.2절 다음은 4.1절이다", subtitle: "4장의 첫 글을 연다",
      compare: ["장 경계", "이전 글", "3.2절", "현재 글", "4.1절"],
      takeaway: "4장의 **첫 글**은 3.2절과 4.2절 사이에 있다.",
      narration: "4.1절을 고르면 4장을 처음부터 읽을 수 있다. 이 글 다음에는 한 글이 남는다.",
      mentions: ["첫 글"],
    },
    {
      target: "quantum/" + devices[1], node: ["끝 글", "4.1절 다음", "4.2절"],
      title: "4.2절에서 이 책을 마친다", subtitle: "2권의 마지막 글이다",
      compare: ["4장의 두 자리", "바로 앞", "4.1절", "책의 끝", "4.2절"],
      takeaway: "4.2절은 4장의 **끝 글**이자 2권의 마지막 글이다.",
      narration: "4.1절에 이어 4.2절을 읽는다. 앞에서 읽은 글을 다시 찾으려면 2권 목차에서 장과 절을 고른다.",
      mentions: ["끝 글"],
    },
  ], zoomFrom(RECORDS_PART, "device-index", "4장 장치 편 목차")),
} satisfies ShortExplainerSpec;
