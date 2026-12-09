import React from "react";
import {Composition} from "remotion";
import {KontenVideo} from "./KontenVideo";
import {GrowlabClip} from "./GrowlabClip";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="KontenComUGC"
        component={KontenVideo}
        durationInFrames={2640}
        fps={30}
        width={1080}
        height={1920}
      />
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
    </>
  );
};
