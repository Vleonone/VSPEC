// import imgShieldLayer1 from "figma:asset/77428d7a90b808dbd08c1121cecca6cd833daa0c.png";
// import imgShieldLayer2 from "figma:asset/89b4e2aea7f5c041107aab6b75161bab1164cc62.png";
const imgShieldLayer1 = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23E0E0E0" width="100" height="100"/%3E%3C/svg%3E';
const imgShieldLayer2 = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23D0D0D0" width="100" height="100"/%3E%3C/svg%3E';

const maskRectangle = "data:image/svg+xml,%3Csvg%20preserveAspectRatio%3D%22none%22%20width%3D%22100%25%22%20height%3D%22100%25%22%20overflow%3D%22visible%22%20style%3D%22display%3A%20block%3B%22%20viewBox%3D%220%200%20128.602%20146.656%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%0A%3Cg%20id%3D%22clip-23%22%3E%0A%3Cpath%20id%3D%22Vector%22%20d%3D%22M0%200H128.602V146.656H0V0Z%22%20fill%3D%22var(--fill-0%2C%20black)%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E%0A";

function Group() {
  return (
    <div className="absolute contents inset-[-0.23%_0_0_-0.31%]" data-name="Group">
      <div className="absolute inset-[-0.23%_0_0_-0.31%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.398px_0.343px] mask-size-[128.602px_146.656px]" data-name="Rectangle" style={{ maskImage: `url('${maskRectangle}')` }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgShieldLayer1} />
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
      <div className="absolute inset-[-0.23%_0_0_-0.31%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.398px_0.343px] mask-size-[128.602px_146.656px]" data-name="Rectangle" style={{ maskImage: `url('${maskRectangle}')` }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgShieldLayer2} />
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

export default function ShieldCheckIllustration() {
  return (
    <div className="relative size-full" data-name="ShieldCheckIllustration">
      <Group3 />
    </div>
  );
}
