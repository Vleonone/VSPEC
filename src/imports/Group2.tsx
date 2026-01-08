import svgPaths from "./svg-3k8bqyxpoz";
import { imgGroup, imgGroup1, imgGroup2, imgGroup3 } from "./svg-456bz";

function Group() {
  return (
    <div className="absolute inset-[0.1%_32.88%_-0.33%_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-0.031px] mask-size-[32.38px_32px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32.2188 32.0729">
        <g id="Group">
          <path d={svgPaths.p2cdb0a00} fill="var(--fill-0, #000001)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ClipPathGroup() {
  return (
    <div className="absolute contents inset-[0_32.54%_0_0]" data-name="Clip path group">
      <Group />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[0.1%_-0.76%_-0.6%_46.43%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.575px_-0.031px] mask-size-[26.286px_32px]" data-name="Group" style={{ maskImage: `url('${imgGroup1}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.0762 32.1615">
        <g id="Group">
          <path d={svgPaths.pe0c5700} fill="var(--fill-0, #000001)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ClipPathGroup1() {
  return (
    <div className="absolute contents inset-[0_0_0_45.24%]" data-name="Clip path group">
      <Group1 />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-[0.1%_32.88%_-0.33%_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[22.12px_-0.031px] mask-size-[10.26px_32px]" data-name="Group" style={{ maskImage: `url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32.2188 32.0729">
        <g id="Group">
          <path d={svgPaths.p2cdb0a00} fill="var(--fill-0, #5049E4)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ClipPathGroup2() {
  return (
    <div className="absolute contents inset-[0_32.54%_0_46.08%]" data-name="Clip path group">
      <Group3 />
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute inset-[0.1%_-0.76%_-0.6%_46.43%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.169px_-0.031px] mask-size-[25.88px_32px]" data-name="Group" style={{ maskImage: `url('${imgGroup3}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.0762 32.1615">
        <g id="Group">
          <path d={svgPaths.pe0c5700} fill="var(--fill-0, #5049E4)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ClipPathGroup3() {
  return (
    <div className="absolute contents inset-[0_0_0_46.08%]" data-name="Clip path group">
      <Group4 />
    </div>
  );
}

export default function Group2() {
  return (
    <div className="relative" style={{
      width: '80px',
      height: '32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <ClipPathGroup />
      <ClipPathGroup1 />
      <ClipPathGroup2 />
      <ClipPathGroup3 />
    </div>
  );
}