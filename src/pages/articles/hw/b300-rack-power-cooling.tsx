import ShortExplainer from "@/components/viz/ShortExplainer";
import CloudCertificationArticle from "../cloud/CloudCertificationArticle";
import { rackPowerCoolingData } from "./ai-infrastructure-study/data";
import CoolingBoundaryViz from "./b300-rack-power-cooling/viz/CoolingBoundaryViz";
import FeedLossViz from "./b300-rack-power-cooling/viz/FeedLossViz";
import RackDensityViz from "./b300-rack-power-cooling/viz/RackDensityViz";
import SuPowerStackViz from "./b300-rack-power-cooling/viz/SuPowerStackViz";
import SupplyAirBandViz from "./b300-rack-power-cooling/viz/SupplyAirBandViz";
import {
  APPLY_SHORT,
  COUNT_SHORT,
  DENSITY_SHORT,
  DEVICE_SHORT,
  LEDGER_SHORT,
  LIMIT_SHORT,
  PATH_SHORT,
  START_SHORT,
} from "./b300-rack-power-cooling/viz/sections.shorts";

export default function B300RackPowerCoolingArticle() {
  return (
    <CloudCertificationArticle
      data={rackPowerCoolingData}
      sectionLead={{
        overview: <ShortExplainer spec={START_SHORT} />,
        "black-box": <ShortExplainer spec={PATH_SHORT} />,
        case: <ShortExplainer spec={COUNT_SHORT} />,
        picture: <ShortExplainer spec={DENSITY_SHORT} />,
        names: <ShortExplainer spec={DEVICE_SHORT} />,
        mechanism: <ShortExplainer spec={LEDGER_SHORT} />,
        source: <ShortExplainer spec={APPLY_SHORT} />,
        comparison: <SupplyAirBandViz />,
        limits: <ShortExplainer spec={LIMIT_SHORT} />,
      }}
      paragraphLead={{
        case: { 2: <SuPowerStackViz />, 4: <RackDensityViz /> },
        need: { 0: <CoolingBoundaryViz /> },
        mechanism: { 1: <FeedLossViz /> },
      }}
    />
  );
}
