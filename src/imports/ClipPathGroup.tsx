import imgRectangle1 from "../assets/77428d7a90b808dbd08c1121cecca6cd833daa0c.png";
import imgRectangle2 from "../assets/89b4e2aea7f5c041107aab6b75161bab1164cc62.png";
import { imgRectangle } from "./svg-r1x75";

function Group() {
  return (
    <div className="absolute contents inset-[-0.23%_0_0_-0.31%]" data-name="Group">
      <div className="absolute inset-[-0.23%_0_0_-0.31%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.398px_0.343px] mask-size-[128.602px_146.656px]" data-name="Rectangle" style={{ maskImage: `url('${imgRectangle}')` }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle1} />
        </div>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-[-0.23%_0_0_-0.31%]" data-name="Group">
      <Group />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents inset-[-0.23%_0_0_-0.31%]" data-name="Group">
      <div className="absolute inset-[-0.23%_0_0_-0.31%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.398px_0.343px] mask-size-[128.602px_146.656px]" data-name="Rectangle" style={{ maskImage: `url('${imgRectangle}')` }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle2} />
        </div>
      </div>
    </div>
  );
}

function MaskGroup() {
  return (
    <div className="absolute contents inset-[-0.23%_0_0_-0.31%]" data-name="Mask group">
      <Group1 />
      <Group2 />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents inset-[-0.23%_0_0_-0.31%]" data-name="Group">
      <MaskGroup />
    </div>
  );
}

export default function ClipPathGroup() {
  return (
    <div className="relative size-full" data-name="Clip path group">
      <Group3 />
    </div>
  );
}