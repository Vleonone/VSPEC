import { imgGroup, imgGroup1 } from "./svg-jezgk";

function Group() {
  return (
    <div className="[mask-clip:no-clip,_no-clip] [mask-composite:intersect,_intersect] [mask-mode:alpha,_alpha] [mask-repeat:no-repeat,_no-repeat] absolute inset-[23.63%_23.63%_20.21%_20.31%] mask-position-[-0.813px,_0px_-0.945px,_0px] mask-size-[4px_4px,_2.242px_2.246px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.24219 2.24609">
        <g id="Group">
          <path d="M0 0V2.24609H2.24219V0H0Z" fill="url(#paint0_radial_108_373)" id="Vector" />
        </g>
        <defs>
          <radialGradient cx="0" cy="0" gradientTransform="translate(82.6753 -6.57808) scale(396.281 396.52)" gradientUnits="userSpaceOnUse" id="paint0_radial_108_373" r="1">
            <stop stopColor="#FF00FF" stopOpacity="0.0824" />
            <stop offset="0.25" stopColor="#FF00FF" stopOpacity="0.0824" />
            <stop offset="0.296875" stopColor="#FF00FF" stopOpacity="0.0824" />
            <stop offset="0.316406" stopColor="#FF00FF" stopOpacity="0.0824" />
            <stop offset="0.320312" stopColor="#FB02FF" stopOpacity="0.0824" />
            <stop offset="0.324219" stopColor="#F506FF" stopOpacity="0.0824" />
            <stop offset="0.328125" stopColor="#EF09FF" stopOpacity="0.0824" />
            <stop offset="0.332031" stopColor="#E90DFF" stopOpacity="0.0824" />
            <stop offset="0.335938" stopColor="#E210FF" stopOpacity="0.0824" />
            <stop offset="0.339844" stopColor="#DC14FF" stopOpacity="0.0824" />
            <stop offset="0.34375" stopColor="#D617FF" stopOpacity="0.0824" />
            <stop offset="0.347656" stopColor="#D01BFF" stopOpacity="0.0824" />
            <stop offset="0.351562" stopColor="#CA1EFF" stopOpacity="0.0824" />
            <stop offset="0.355469" stopColor="#C322FF" stopOpacity="0.0824" />
            <stop offset="0.359375" stopColor="#BD25FF" stopOpacity="0.0824" />
            <stop offset="0.363281" stopColor="#B729FF" stopOpacity="0.0824" />
            <stop offset="0.367188" stopColor="#B12DFF" stopOpacity="0.0824" />
            <stop offset="0.371094" stopColor="#AA30FF" stopOpacity="0.0824" />
            <stop offset="0.375" stopColor="#A434FF" stopOpacity="0.0824" />
            <stop offset="0.378906" stopColor="#9E37FF" stopOpacity="0.0824" />
            <stop offset="0.382812" stopColor="#983BFF" stopOpacity="0.0824" />
            <stop offset="0.386719" stopColor="#923EFF" stopOpacity="0.0824" />
            <stop offset="0.390625" stopColor="#8B42FF" stopOpacity="0.0824" />
            <stop offset="0.394531" stopColor="#8545FF" stopOpacity="0.0824" />
            <stop offset="0.398438" stopColor="#7F49FF" stopOpacity="0.0824" />
            <stop offset="0.402344" stopColor="#794CFF" stopOpacity="0.0824" />
            <stop offset="0.40625" stopColor="#7250FF" stopOpacity="0.0824" />
            <stop offset="0.410156" stopColor="#6C53FF" stopOpacity="0.0824" />
            <stop offset="0.414062" stopColor="#6657FF" stopOpacity="0.0824" />
            <stop offset="0.417969" stopColor="#605BFF" stopOpacity="0.0824" />
            <stop offset="0.421875" stopColor="#5A5EFF" stopOpacity="0.0824" />
            <stop offset="0.425781" stopColor="#5362FF" stopOpacity="0.0824" />
            <stop offset="0.429688" stopColor="#4D65FF" stopOpacity="0.0824" />
            <stop offset="0.433594" stopColor="#4769FF" stopOpacity="0.0824" />
            <stop offset="0.4375" stopColor="#416CFF" stopOpacity="0.0824" />
            <stop offset="0.441406" stopColor="#3A70FF" stopOpacity="0.0824" />
            <stop offset="0.445312" stopColor="#3473FF" stopOpacity="0.0824" />
            <stop offset="0.449219" stopColor="#2E77FF" stopOpacity="0.0824" />
            <stop offset="0.453125" stopColor="#287AFF" stopOpacity="0.0824" />
            <stop offset="0.457031" stopColor="#217EFF" stopOpacity="0.0824" />
            <stop offset="0.460938" stopColor="#1B81FF" stopOpacity="0.0824" />
            <stop offset="0.464844" stopColor="#1585FF" stopOpacity="0.0824" />
            <stop offset="0.46875" stopColor="#0F89FF" stopOpacity="0.0824" />
            <stop offset="0.472656" stopColor="#098CFF" stopOpacity="0.0824" />
            <stop offset="0.476562" stopColor="#038FFF" stopOpacity="0.0824" />
            <stop offset="0.480469" stopColor="#0091FF" stopOpacity="0.0824" />
            <stop offset="1" stopColor="#0091FF" stopOpacity="0.0824" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

function ClipPathGroup() {
  return (
    <div className="absolute contents inset-[23.63%_23.63%_20.21%_20.31%]" data-name="Clip path group">
      <Group />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-[23.63%_23.63%_20.21%_20.31%]" data-name="Group">
      <ClipPathGroup />
    </div>
  );
}

export default function ClipPathGroup1() {
  return (
    <div className="relative size-full" data-name="Clip path group">
      <Group1 />
    </div>
  );
}