import React from "react";
import { Composition } from "remotion";
import { CourtTest, COURT_FRAMES } from "./videos/stethoscope/Court";

// Seed registration: the diorama template demo composition. The stethoscope
// build replaces Court.tsx with the real short and updates this entry.
export const Root: React.FC = () => (
  <Composition
    id="Stethoscope"
    component={CourtTest}
    durationInFrames={COURT_FRAMES}
    fps={30}
    width={1080}
    height={1920}
    defaultProps={{}}
  />
);
