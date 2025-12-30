// import imgGroup from "figma:asset/f7c5323c488877fece7ba7bed3981c53da66318f.png";
// import imgGroup1 from "figma:asset/ed934d187dcec03dd06d57e7530bc52849b356af.png";
const imgGroup = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23E0E0E0" width="100" height="100"/%3E%3C/svg%3E';
const imgGroup1 = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23D0D0D0" width="100" height="100"/%3E%3C/svg%3E';

function Group() {
  return (
    <div className="absolute contents inset-0" data-name="Group">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgGroup} />
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-0" data-name="Group">
      <Group />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents inset-0" data-name="Group">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgGroup1} />
      </div>
    </div>
  );
}

export default function VspecLogoGray() {
  return (
    <div className="relative size-full bg-[#7C85ED]" data-name="VspecLogoGray">
      <Group1 />
      <Group2 />
    </div>
  );
}