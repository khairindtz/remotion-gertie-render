import React from "react";
import {Composition} from "remotion";
import {GrowlabClip} from "./GrowlabClip";
import {GrowlabClip02} from "./GrowlabClip02";
import {GrowlabClip03} from "./GrowlabClip03";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="GrowlabClipTest"
        component={GrowlabClip}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{showCta: false}}
      />
      <Composition
        id="GrowlabClip"
        component={GrowlabClip}
        durationInFrames={1698}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{showCta: true}}
      />
      <Composition
        id="GrowlabClip02Test"
        component={GrowlabClip02}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{showCta: false}}
      />
      <Composition
        id="GrowlabClip02"
        component={GrowlabClip02}
        durationInFrames={1092}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{showCta: true}}
      />
      <Composition
        id="GrowlabClip03Test"
        component={GrowlabClip03}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{showCta: false}}
      />
      <Composition
        id="GrowlabClip03"
        component={GrowlabClip03}
        durationInFrames={1176}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{showCta: true}}
      />
    </>
  );
};
