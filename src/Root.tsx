import React from "react";
import {Composition} from "remotion";
import {GrowlabClip} from "./GrowlabClip";
import {GrowlabClip02} from "./GrowlabClip02";
import {GrowlabClip03} from "./GrowlabClip03";
import {GrowlabClip04} from "./GrowlabClip04";
import {GrowlabClip05} from "./GrowlabClip05";
import {GrowlabClip06} from "./GrowlabClip06";
import {GrowlabClip07} from "./GrowlabClip07";
import {GrowlabClip08} from "./GrowlabClip08";
import {GrowlabClip09} from "./GrowlabClip09";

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
      <Composition
        id="GrowlabClip04Test"
        component={GrowlabClip04}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{showCta: false}}
      />
      <Composition
        id="GrowlabClip04"
        component={GrowlabClip04}
        durationInFrames={1110}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{showCta: true}}
      />
      <Composition
        id="GrowlabClip05Test"
        component={GrowlabClip05}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{showCta: false}}
      />
      <Composition
        id="GrowlabClip05"
        component={GrowlabClip05}
        durationInFrames={942}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{showCta: true}}
      />
      <Composition
        id="GrowlabClip06Test"
        component={GrowlabClip06}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{showCta: false}}
      />
      <Composition
        id="GrowlabClip06"
        component={GrowlabClip06}
        durationInFrames={747}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{showCta: true}}
      />
      <Composition
        id="GrowlabClip07Test"
        component={GrowlabClip07}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{showCta: false}}
      />
      <Composition
        id="GrowlabClip07"
        component={GrowlabClip07}
        durationInFrames={1629}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{showCta: true}}
      />
      <Composition
        id="GrowlabClip08Test"
        component={GrowlabClip08}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{showCta: false}}
      />
      <Composition
        id="GrowlabClip08"
        component={GrowlabClip08}
        durationInFrames={1714}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{showCta: true}}
      />
      <Composition
        id="GrowlabClip09Test"
        component={GrowlabClip09}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{showCta: false}}
      />
      <Composition
        id="GrowlabClip09"
        component={GrowlabClip09}
        durationInFrames={1784}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{showCta: true}}
      />
    </>
  );
};
