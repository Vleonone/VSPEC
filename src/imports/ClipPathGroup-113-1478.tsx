import imgRectangle1 from "../assets/d0e25ad7a6fcd56d7ef0f487017c64f441a95cc4.png";
import imgRectangle2 from "../assets/4192c14bde9f839cf87a23ea204756e7d19fc5ff.png";
import { imgRectangle } from "./svg-5s668";

function Group() {
  return (
    <div className="absolute contents inset-[0_-83.34%_-90.91%_0.01%]" data-name="Group">
      <div className="absolute inset-[0_-83.34%_-90.91%_0.01%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.002px_0.001px] mask-size-[48px_44px]" data-name="Rectangle" style={{ maskImage: `url('${imgRectangle}')` }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle1} />
        </div>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-[0_-83.34%_-90.91%_0.01%]" data-name="Group">
      <Group />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents inset-[0_-83.34%_-90.91%_0.01%]" data-name="Group">
      <Group1 />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents inset-[0_-83.34%_-90.91%_0.01%]" data-name="Group">
      <div className="absolute inset-[0_-83.34%_-90.91%_0.01%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.002px_0.001px] mask-size-[48px_44px]" data-name="Rectangle" style={{ maskImage: `url('${imgRectangle}')` }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle2} />
        </div>
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents inset-[0_-83.34%_-90.91%_0.01%]" data-name="Group">
      <Group3 />
    </div>
  );
}

function MaskGroup() {
  return (
    <div className="absolute contents inset-[0_-83.34%_-90.91%_0.01%]" data-name="Mask group">
      <Group2 />
      <Group4 />
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents inset-[0_-83.34%_-90.91%_0.01%]" data-name="Group">
      <MaskGroup />
    </div>
  );
}

export default function ClipPathGroup() {
  return (
    <div className="relative size-full" data-name="Clip path group">
      <Group5 />
    </div>
  );
}