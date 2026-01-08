import svgPaths from "../../../imports/svg-po4if6tg0u";
import { imgGroup, imgGroup1, imgGroup2 } from "../../../imports/svg-dqhl9";

function Group({ color = "#7C85ED" }: { color?: string }) {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[0_-2.63%_0.03%_0.1%] mask-position-[-0.586px,_-0.586px,_-0.188px_0px,_-0.496px,_0px] mask-size-[562px_486px,_562px_487px,_561.602px_485.902px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 576.204 485.859">
        <g id="Group">
          <path clipRule="evenodd" d={svgPaths.p3f5c000} fill={color} fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ClipPathGroup({ color }: { color?: string }) {
  return (
    <div className="absolute contents inset-[0_0_0.02%_0.07%]" data-name="Clip path group">
      <Group color={color} />
    </div>
  );
}

function Source({ color }: { color?: string }) {
  return (
    <div className="absolute contents inset-[0_0_0.02%_0.07%]" data-name="source-73">
      <ClipPathGroup color={color} />
    </div>
  );
}

function ClipPathGroup1({ color }: { color?: string }) {
  return (
    <div className="absolute contents inset-[-0.1%_0]" data-name="Clip path group">
      <Source color={color} />
    </div>
  );
}

function Group1({ color }: { color?: string }) {
  return (
    <div className="absolute contents inset-[-0.1%_0]" data-name="Group">
      <ClipPathGroup1 color={color} />
    </div>
  );
}

export default function MultitaskCharacterIllustration({ color }: { color?: string }) {
  return (
    <div className="relative size-full" data-name="MultitaskCharacterIllustration">
      <Group1 color={color} />
    </div>
  );
}