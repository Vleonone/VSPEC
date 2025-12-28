import svgPaths from "./svg-oxrvu80jpc";
import { imgGroup } from "./svg-1kdfw";

function Group() {
  return (
    <div className="absolute inset-[0.5%_0.01%_-0.07%_0.03%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.047px_-0.871px] mask-size-[156px_175px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 155.943 174.249">
        <g id="Group">
          <path d={svgPaths.p3648f680} fill="var(--fill-0, #A6A6A6)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

export default function ClipPathGroup() {
  return (
    <div className="relative size-full" data-name="Clip path group">
      <Group />
    </div>
  );
}