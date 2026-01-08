import svgPaths from "./svg-po4if6tg0u";
import { imgGroup, imgGroup1, imgGroup2 } from "./svg-dqhl9";

function Group() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[0_-2.63%_0.03%_0.1%] mask-position-[-0.586px,_-0.586px,_-0.188px_0px,_-0.496px,_0px] mask-size-[562px_486px,_562px_487px,_561.602px_485.902px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 576.204 485.859">
        <g id="Group">
          <path clipRule="evenodd" d={svgPaths.p3f5c000} fill="var(--fill-0, #1843B2)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ClipPathGroup() {
  return (
    <div className="absolute contents inset-[0_0_0.02%_0.07%]" data-name="Clip path group">
      <Group />
    </div>
  );
}

function Source() {
  return (
    <div className="absolute contents inset-[0_0_0.02%_0.07%]" data-name="source-73">
      <ClipPathGroup />
    </div>
  );
}

function ClipPathGroup1() {
  return (
    <div className="absolute contents inset-[-0.1%_0]" data-name="Clip path group">
      <Source />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-[-0.1%_0]" data-name="Group">
      <ClipPathGroup1 />
    </div>
  );
}

export default function ClipPathGroup2() {
  return (
    <div className="relative size-full" data-name="Clip path group">
      <Group1 />
    </div>
  );
}