import Kernel from "./moe-decode-kernel-roofline/Kernel";
import Measurement from "./moe-decode-kernel-roofline/Measurement";
import Mtp from "./moe-decode-kernel-roofline/Mtp";
import Overview from "./moe-decode-kernel-roofline/Overview";
import Roofline from "./moe-decode-kernel-roofline/Roofline";
import Runtime from "./moe-decode-kernel-roofline/Runtime";
import {
  InferenceDeploymentMapReturn,
  InferenceDeploymentSeriesLocator,
} from "./shared/InferenceDeploymentSeriesLocator";

export default function MoeDecodeKernelRooflineArticle() {
  return (
    <div className="space-y-12">
      <InferenceDeploymentSeriesLocator current="measurement" />
      <Overview />
      <Roofline />
      <Kernel />
      <Runtime />
      <Mtp />
      <Measurement />
      <InferenceDeploymentMapReturn current="measurement" />
    </div>
  );
}
