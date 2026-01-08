import imgImage from "figma:asset/a9c1912b8182956296bbeb5c678d1e65696bf963.png";

function Container() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.67px] pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[17px] text-nowrap text-white">
        <p className="leading-[21.67px]">Privy is joining</p>
      </div>
    </div>
  );
}

function MoreThan20MillionUsersOnboardedAcrossHundredsOfWorldClassTeamsFromStartupsToEnterprise() {
  return (
    <div className="absolute content-stretch flex flex-col h-[22.67px] items-start justify-end left-0 top-[calc(50%-1.33px)] translate-y-[-50%]" data-name="More than 20 million users onboarded across hundreds of world-class teams, from startups to enterprise.">
      <Container />
    </div>
  );
}

function Image() {
  return (
    <div className="h-[18px] relative shrink-0 w-[43px]" data-name="Image">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[102.65%] left-0 max-w-none top-[-1.32%] w-full" src={imgImage} />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-nowrap text-white">
        <p className="leading-[30.1px]">.</p>
      </div>
    </div>
  );
}

function MoreThan20MillionUsersOnboardedAcrossHundredsOfWorldClassTeamsFromStartupsToEnterprise1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="More than 20 million users onboarded across hundreds of world-class teams, from startups to enterprise.">
      <Container1 />
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[125.24px] overflow-clip top-[calc(50%+0.45px)] translate-y-[-50%]" data-name="Container">
      <Image />
      <MoreThan20MillionUsersOnboardedAcrossHundredsOfWorldClassTeamsFromStartupsToEnterprise1 />
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[30.09px] overflow-clip relative shrink-0 w-[174.92px]" data-name="Container">
      <MoreThan20MillionUsersOnboardedAcrossHundredsOfWorldClassTeamsFromStartupsToEnterprise />
      <Container2 />
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-nowrap text-white">
        <p className="leading-[24px]">{` Same product, same team—moving faster, shipping more.`}</p>
      </div>
    </div>
  );
}

function MoreThan20MillionUsersOnboardedAcrossHundredsOfWorldClassTeamsFromStartupsToEnterprise2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="More than 20 million users onboarded across hundreds of world-class teams, from startups to enterprise.">
      <Container4 />
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" data-name="Container">
      <MoreThan20MillionUsersOnboardedAcrossHundredsOfWorldClassTeamsFromStartupsToEnterprise2 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-center overflow-clip relative shrink-0" data-name="Container">
      <Container3 />
      <Container5 />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-nowrap text-white">
        <p className="leading-[14px]">Learn more</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container7 />
    </div>
  );
}

function Container9() {
  return <div className="shrink-0 size-[16px]" data-name="Container" />;
}

function LinkVariant() {
  return (
    <div className="content-stretch flex gap-[6.01px] h-[36px] items-center justify-center p-[16px] relative rounded-[100px] shrink-0" data-name="Link - Variant 12">
      <Container8 />
      <div className="absolute inset-0 rounded-[100px]" data-name="Border">
        <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[100px]" />
      </div>
      <Container9 />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <LinkVariant />
    </div>
  );
}

function Container11() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[28px] items-center justify-center px-[20px] py-0 relative w-full">
          <Container6 />
          <Container10 />
        </div>
      </div>
    </div>
  );
}

export default function LinkAlert() {
  return (
    <div className="bg-[#635bff] content-stretch flex flex-col items-center justify-center relative size-full" data-name="Link - Alert">
      <Container11 />
    </div>
  );
}