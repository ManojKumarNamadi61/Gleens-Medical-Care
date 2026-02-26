import svgPaths from "./svg-97mxmoocf2";

function Container() {
  return <div className="flex-[1_0_0] h-[64px] min-h-px min-w-px" data-name="Container" />;
}

function App() {
  return (
    <div className="absolute bg-[#f9fafb] content-stretch flex h-[64px] items-start left-0 top-0 w-[1920px]" data-name="App">
      <Container />
    </div>
  );
}

function Text() {
  return (
    <div className="h-[24px] relative shrink-0 w-[14.375px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[16px] text-white top-[-2px]">M</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="bg-[#00bc7d] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Text />
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#096] text-[16px] top-[-2px]">Company Name</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[32px] relative shrink-0 w-[92.203px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container3 />
        <Text1 />
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Vector">
        <div className="absolute inset-[-8.33%_-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.33333 9.33333">
            <path d={svgPaths.p2ab2d800} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute content-stretch flex h-[64px] items-center justify-between left-0 pb-px px-[24px] top-0 w-[255px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <Container2 />
      <Button />
    </div>
  );
}

function TextInput() {
  return (
    <div className="absolute bg-[#f9fafb] h-[38px] left-0 rounded-[10px] top-0 w-[223px]" data-name="Text Input">
      <div className="content-stretch flex items-center overflow-clip pl-[40px] pr-[12px] py-[8px] relative rounded-[inherit] size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[14px] text-[rgba(10,10,10,0.5)]">Search</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[12px] size-[16px] top-[11px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M14 14L11.1067 11.1067" id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p107a080} id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Kbd() {
  return (
    <div className="bg-white flex-[1_0_0] h-[22px] min-h-px min-w-px relative rounded-[4px]" data-name="Kbd">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Consolas:Regular','Noto_Sans_Symbols2:Regular',sans-serif] leading-[16px] left-[7px] not-italic text-[#001200] text-[12px] top-[3px]">⌘</p>
      </div>
    </div>
  );
}

function Kbd1() {
  return (
    <div className="bg-white h-[22px] relative rounded-[4px] shrink-0 w-[20.609px]" data-name="Kbd">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-[7px] not-italic text-[#001200] text-[12px] top-[3px]">K</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute content-stretch flex gap-[4px] h-[22px] items-start left-[159.39px] top-[8px] w-[51.609px]" data-name="Container">
      <Kbd />
      <Kbd1 />
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute h-[38px] left-[16px] top-[80px] w-[223px]" data-name="Container">
      <TextInput />
      <Icon1 />
      <Container5 />
    </div>
  );
}

function Container7() {
  return (
    <div className="h-[16px] relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex items-start px-[12px] relative size-full">
        <p className="flex-[1_0_0] font-['Mansfield:Medium',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#99a1af] text-[12px] whitespace-pre-wrap">Main Menu</p>
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p1fc96a00} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p33089d00} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p49cfa80} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p1cfbf300} id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[24px] relative shrink-0 w-[77.109px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#4a5565] text-[16px] top-[-2px]">Dashboard</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="h-[40px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[12px] relative size-full">
          <Icon2 />
          <Text2 />
        </div>
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p1beb9580} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p32ab0300} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[24px] relative shrink-0 w-[55.141px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#4a5565] text-[16px] top-[-2px]">Doctors</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="h-[40px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[12px] relative size-full">
          <Icon3 />
          <Text3 />
        </div>
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p25397b80} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p18406864} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2241fff0} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2c4f400} id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[24px] relative shrink-0 w-[147.203px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#4a5565] text-[16px] top-[-2px]">Patient Management</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="h-[40px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[12px] relative size-full">
          <Icon4 />
          <Text4 />
        </div>
      </div>
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[19.094px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.0938 19.0938">
        <g id="Icon">
          <path d="M6.36458 1.59115V4.77344" id="Vector" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.59115" />
          <path d="M12.7292 1.59115V4.77344" id="Vector_2" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.59115" />
          <path d={svgPaths.p1ff78ce0} id="Vector_3" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.59115" />
          <path d="M2.38672 7.95573H16.707" id="Vector_4" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.59115" />
        </g>
      </svg>
    </div>
  );
}

function Text5() {
  return (
    <div className="flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-[-0.09px] text-[#e0773b] text-[16px] top-[12px] w-[174px] whitespace-pre-wrap">Appointment Scheduling</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="bg-[#ecfdf5] h-[40px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] relative size-full">
          <Icon5 />
          <Text5 />
        </div>
      </div>
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d="M10 1.66667V18.3333" id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3055a600} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[24px] relative shrink-0 w-[123.891px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#4a5565] text-[16px] top-[-2px]">Bill and Payments</p>
      </div>
    </div>
  );
}

function Link4() {
  return (
    <div className="h-[40px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[12px] relative size-full">
          <Icon6 />
          <Text6 />
        </div>
      </div>
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p140c1100} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M15 14.1667V7.5" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M10.8333 14.1667V4.16667" id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M6.66667 14.1667V11.6667" id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[24px] relative shrink-0 w-[54.031px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#4a5565] text-[16px] top-[-2px]">Reports</p>
      </div>
    </div>
  );
}

function Link5() {
  return (
    <div className="h-[40px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[12px] relative size-full">
          <Icon7 />
          <Text7 />
        </div>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[284px] items-start relative shrink-0 w-full" data-name="Container">
      <Link />
      <Link1 />
      <Link2 />
      <Link3 />
      <Link4 />
      <Link5 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[312px] items-start relative shrink-0 w-full" data-name="Container">
      <Container7 />
      <Container8 />
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[16px] relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex items-start px-[12px] relative size-full">
        <p className="flex-[1_0_0] font-['Mansfield:Medium',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#99a1af] text-[12px] whitespace-pre-wrap">Account to Schedule</p>
      </div>
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d="M8.33333 10H11.6667" id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M8.33333 6.66667H11.6667" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p16bb4600} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3b103700} id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p24196980} id="Vector_5" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[24px] relative shrink-0 w-[91.531px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#4a5565] text-[16px] top-[-2px]">Departments</p>
      </div>
    </div>
  );
}

function Link6() {
  return (
    <div className="h-[40px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[12px] relative size-full">
          <Icon8 />
          <Text8 />
        </div>
      </div>
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_2061_853)" id="Icon">
          <path d={svgPaths.p24c7c480} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
        <defs>
          <clipPath id="clip0_2061_853">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text9() {
  return (
    <div className="h-[24px] relative shrink-0 w-[61.5px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#4a5565] text-[16px] top-[-2px]">Contacts</p>
      </div>
    </div>
  );
}

function Link7() {
  return (
    <div className="h-[40px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[12px] relative size-full">
          <Icon9 />
          <Text9 />
        </div>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[84px] items-start relative shrink-0 w-full" data-name="Container">
      <Link6 />
      <Link7 />
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[112px] items-start relative shrink-0 w-full" data-name="Container">
      <Container10 />
      <Container11 />
    </div>
  );
}

function Navigation() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[32px] h-[568px] items-start left-0 px-[16px] top-[134px] w-[255px]" data-name="Navigation">
      <Container6 />
      <Container9 />
    </div>
  );
}

function Sidebar() {
  return (
    <div className="absolute bg-white border-[#e5e7eb] border-r border-solid h-[1080px] left-0 top-0 w-[256px]" data-name="Sidebar">
      <Container1 />
      <Container4 />
      <Navigation />
    </div>
  );
}

function Icon10() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p1f78d2b0} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3b27f100} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text10() {
  return (
    <div className="h-[24px] relative shrink-0 w-[56.859px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#4a5565] text-[16px] top-[-2px]">Settings</p>
      </div>
    </div>
  );
}

function Link8() {
  return (
    <div className="h-[40px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[12px] relative size-full">
          <Icon10 />
          <Text10 />
        </div>
      </div>
    </div>
  );
}

function Icon11() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_2061_1009)" id="Icon">
          <path d={svgPaths.p213add00} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
        <defs>
          <clipPath id="clip0_2061_1009">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text11() {
  return (
    <div className="h-[24px] relative shrink-0 w-[84.75px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#4a5565] text-[16px] top-[-2px]">Integrations</p>
      </div>
    </div>
  );
}

function Link9() {
  return (
    <div className="h-[40px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[12px] relative size-full">
          <Icon11 />
          <Text11 />
        </div>
      </div>
    </div>
  );
}

function Icon12() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_2061_1084)" id="Icon">
          <path d={svgPaths.p14d24500} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p1aab8280} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M10 14.1667H10.0083" id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
        <defs>
          <clipPath id="clip0_2061_1084">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text12() {
  return (
    <div className="h-[24px] relative shrink-0 w-[84.078px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#4a5565] text-[16px] top-[-2px]">Help Center</p>
      </div>
    </div>
  );
}

function Link10() {
  return (
    <div className="h-[40px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[12px] relative size-full">
          <Icon12 />
          <Text12 />
        </div>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] h-[161px] items-start left-px pt-[17px] px-[16px] top-[919px] w-[252px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-solid border-t inset-0 pointer-events-none" />
      <Link8 />
      <Link9 />
      <Link10 />
    </div>
  );
}

function SideBar() {
  return (
    <div className="h-[1080px] pointer-events-auto sticky top-0 w-[256px]" data-name="Side Bar">
      <Sidebar />
      <Container12 />
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[24px] relative shrink-0 w-[77.109px]" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Mansfield:Medium',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-2px]">Dashboard</p>
      </div>
    </div>
  );
}

function Icon13() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M5.33333 1.33333V4" id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 1.33333V4" id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3ee34580} id="Vector_3" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M2 6.66667H14" id="Vector_4" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text13() {
  return (
    <div className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#4a5565] text-[14px]">Last Update: Jan 2024-Oct 2024</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="bg-[#f9fafb] flex-[1_0_0] h-[38px] min-h-px min-w-px relative rounded-[10px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center px-[13px] py-px relative size-full">
          <Icon13 />
          <Text13 />
        </div>
      </div>
    </div>
  );
}

function Icon14() {
  return (
    <div className="absolute left-[11px] size-[16px] top-[8px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p28b0a6c0} id="Vector" stroke="var(--stroke-0, #001200)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p2f10900} id="Vector_2" stroke="var(--stroke-0, #001200)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8 12V8" id="Vector_3" stroke="var(--stroke-0, #001200)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6 10L8 12L10 10" id="Vector_4" stroke="var(--stroke-0, #001200)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-white h-[32px] relative rounded-[8px] shrink-0 w-[134.047px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon14 />
        <p className="-translate-x-1/2 absolute font-['Jost:Regular',sans-serif] font-normal leading-[20px] left-[79px] text-[#001200] text-[14px] text-center top-[4px]">Export to CSV</p>
      </div>
    </div>
  );
}

function Icon15() {
  return (
    <div className="absolute left-[12px] size-[16px] top-[10px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p28b0a6c0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p2f10900} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6.66667 6H5.33333" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 8.66667H5.33333" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 11.3333H5.33333" id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#e0773b] h-[36px] relative rounded-[8px] shrink-0 w-[152.781px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon15 />
        <p className="-translate-x-1/2 absolute font-['Jost:Regular',sans-serif] font-normal leading-[20px] left-[88px] text-[14px] text-center text-white top-[6px]">Generate Report</p>
      </div>
    </div>
  );
}

function Icon16() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[29.17%_8.33%_45.84%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-16.68%_-5%_-16.67%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3335 6.66473">
            <path d={svgPaths.p27aaa680} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[16.67%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-6.25%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 15">
            <path d={svgPaths.p2b3c0500} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[36px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8px] px-[8px] relative size-full">
        <Icon16 />
      </div>
    </div>
  );
}

function Icon17() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[87.5%_42.78%_8.33%_42.78%]" data-name="Vector">
        <div className="absolute inset-[-100.03%_-28.87%_-100.01%_-28.87%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.55361 2.50007">
            <path d={svgPaths.p1f8ebe00} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[8.33%_12.5%_29.17%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-6.67%_-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6664 14.1667">
            <path d={svgPaths.p259fd370} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[36px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8px] px-[8px] relative size-full">
        <Icon17 />
      </div>
    </div>
  );
}

function Text14() {
  return (
    <div className="h-[20px] relative shrink-0 w-[19.234px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#ec003f] text-[14px] text-center whitespace-pre-wrap">👤</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="bg-[#ffe4e6] flex-[1_0_0] h-[32px] min-h-px min-w-px relative rounded-[33554400px]" data-name="Container">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.016px] relative size-full">
          <Text14 />
        </div>
      </div>
    </div>
  );
}

function Icon18() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button5() {
  return (
    <div className="flex-[1_0_0] h-[44px] min-h-px min-w-px relative rounded-[10px]" data-name="Button">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center px-[6px] relative size-full">
          <Container16 />
          <Icon18 />
        </div>
      </div>
    </div>
  );
}

function Icon19() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[45.83%] left-3/4 right-[16.67%] top-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[45.83%] left-[16.67%] right-3/4 top-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[36px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8px] px-[8px] relative size-full">
        <Icon19 />
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[44px] relative shrink-0 w-[200px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Button3 />
        <Button4 />
        <Button5 />
        <Button6 />
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[44px] relative shrink-0 w-[780.672px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
        <Container14 />
        <Button1 />
        <Button2 />
        <Container15 />
      </div>
    </div>
  );
}

function TopBar() {
  return (
    <div className="bg-white content-stretch flex h-[64px] items-center justify-between pb-px pointer-events-auto px-[24px] sticky top-0 w-[1664px]" data-name="TopBar">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <Heading />
      <Container13 />
    </div>
  );
}

function Icon20() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p33f6b680} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.38889" />
          <path d="M15.8333 10H4.16667" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.38889" />
        </g>
      </svg>
    </div>
  );
}

function Button7() {
  return (
    <div className="bg-[#f3f4f6] relative rounded-[10px] shrink-0 size-[40px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon20 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Mansfield:Medium',sans-serif] leading-[32px] left-0 not-italic text-[#001200] text-[16px] top-[-1px]">Book Appointment Calender</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[40px] relative shrink-0 w-[150px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
        <Button7 />
        <Heading1 />
      </div>
    </div>
  );
}

function Icon21() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d="M4.16667 10H15.8333" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.38889" />
          <path d="M10 4.16667V15.8333" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.38889" />
        </g>
      </svg>
    </div>
  );
}

function Text15() {
  return (
    <div className="h-[24px] relative shrink-0 w-[127px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[16px] text-center text-white">Book appointment</p>
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="bg-[#e0773b] content-stretch flex gap-[8px] h-[40px] items-center justify-center px-[12px] relative rounded-[10px] shrink-0 w-[191.016px]" data-name="Button">
      <Icon21 />
      <Text15 />
    </div>
  );
}

function Frame() {
  return (
    <div className="relative shrink-0 w-[1083.016px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-end relative w-full">
        <Button8 />
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container19 />
      <Frame />
    </div>
  );
}

function Icon22() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M5.33333 1.33333V4" id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 1.33333V4" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p2249f770} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M2 6.66667H14" id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text16() {
  return (
    <div className="h-[24px] relative shrink-0 w-[223.813px]" data-name="Text">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#4a5565] text-[16px] top-[-2px]">Last Update: Jan 2024-Oct 2024</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="h-[36px] relative shrink-0 w-[255px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Icon22 />
        <Text16 />
      </div>
    </div>
  );
}

function Icon23() {
  return (
    <div className="relative size-[18px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Icon">
          <path d="M11.25 13.5L6.75 9L11.25 4.5" id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function ActionRight() {
  return (
    <div className="bg-white h-[42px] relative rounded-[10px] shrink-0 w-[302px]" data-name="Action Right">
      <div aria-hidden="true" className="absolute border border-[#e6e6e6] border-solid inset-0 pointer-events-none rounded-[11px] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05)]" />
      <div className="bg-clip-padding border border-[transparent] border-solid content-stretch flex items-center justify-between px-[12px] py-[6px] relative size-full">
        <div className="flex flex-col font-['Jost:Regular',sans-serif] font-normal h-[39px] justify-center leading-[0] relative shrink-0 text-[#99a1af] text-[14px] w-[53px]">
          <p className="leading-[21px] whitespace-pre-wrap">Doctors</p>
        </div>
        <div className="flex items-center justify-center relative shrink-0 size-[18px]" style={{ "--transform-inner-width": "1184.796875", "--transform-inner-height": "21.59375" } as React.CSSProperties}>
          <div className="-rotate-90 -scale-y-100 flex-none">
            <Icon23 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex h-[41px] items-center justify-between relative shrink-0 w-[1590px]" data-name="Container">
      <Frame1 />
      <ActionRight />
    </div>
  );
}

function TeenyiconsLeftOutline({ className }: { className?: string }) {
  return (
    <div className={className || "absolute left-[42px] size-[20px] top-[23px]"} data-name="teenyicons:left-outline">
      <div className="absolute inset-[6.67%_33.33%_6.67%_20%]" data-name="Vector">
        <div className="absolute inset-[-8.15%_-15.14%_-8.15%_-5.68%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.277 20.1598">
            <path d={svgPaths.p3a93400} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="square" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[62px] left-0 top-0 w-[100px]" data-name="Container">
      <TeenyiconsLeftOutline />
    </div>
  );
}

function Text17() {
  return (
    <div className="h-[20px] relative shrink-0 w-[61px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#6a7282] text-[14px] text-center">{`MON  22`}</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-col h-[46px] items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Text17 />
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute content-stretch flex flex-col h-[62px] items-center justify-center left-[100px] top-0 w-[300px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <Container25 />
    </div>
  );
}

function Text19() {
  return (
    <div className="bg-[#00bc7d] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[12px] text-center text-white">23</p>
      </div>
    </div>
  );
}

function Text18() {
  return (
    <div className="h-[29px] relative shrink-0 w-[71px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center justify-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#6a7282] text-[14px] text-center">TUE</p>
        <Text19 />
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex flex-col h-[56px] items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Text18 />
    </div>
  );
}

function Container26() {
  return (
    <div className="absolute content-stretch flex flex-col h-[62px] items-center justify-center left-[400px] top-0 w-[300px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <Container27 />
    </div>
  );
}

function Text20() {
  return (
    <div className="h-[20px] relative shrink-0 w-[29.984px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#6a7282] text-[14px] text-center w-[57px] whitespace-pre-wrap">{`WED  24`}</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex flex-col h-[46px] items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Text20 />
    </div>
  );
}

function Container28() {
  return (
    <div className="absolute content-stretch flex flex-col h-[62px] items-center justify-center left-[700px] top-0 w-[300px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <Container29 />
    </div>
  );
}

function Text21() {
  return (
    <div className="h-[20px] relative shrink-0 w-[49px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#6a7282] text-[14px] text-center">THU 25</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex flex-col h-[56px] items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Text21 />
    </div>
  );
}

function Container30() {
  return (
    <div className="absolute content-stretch flex flex-col h-[62px] items-center justify-center left-[1000px] top-0 w-[300px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <Container31 />
    </div>
  );
}

function Text22() {
  return (
    <div className="h-[20px] relative shrink-0 w-[18.938px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#6a7282] text-[14px] text-center">FRI 26</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="absolute content-stretch flex flex-col h-[62px] items-center justify-center left-[1300px] top-0 w-[300px]" data-name="Container">
      <Text22 />
    </div>
  );
}

function Container22() {
  return (
    <div className="h-[62px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <Container23 />
      <Container24 />
      <Container26 />
      <Container28 />
      <Container30 />
      <Container32 />
    </div>
  );
}

function Container34() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-0 pl-[16px] pr-[17px] py-[16px] size-[100px] top-0" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#6a7282] text-[14px] w-[42px] whitespace-pre-wrap">10 AM</p>
    </div>
  );
}

function Text23() {
  return (
    <div className="h-[16px] relative shrink-0 w-[16.484px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#0a0a0a] text-[12px] whitespace-pre-wrap">👤</p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="bg-[#d1d5dc] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.016px] relative size-full">
        <Text23 />
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[24px] relative shrink-0 w-[122.188px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-2px]">Marvin McKinney</p>
      </div>
    </div>
  );
}

function Text24() {
  return (
    <div className="bg-white h-[26px] relative rounded-[4px] shrink-0 w-[42.656px]" data-name="Text">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start px-[9px] py-[5px] relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#4a5565] text-[12px]">HTN</p>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex h-[26px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Paragraph />
      <Text24 />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#6a7282] text-[14px] top-[-2px] w-[95px] whitespace-pre-wrap">10 AM - 11 AM</p>
    </div>
  );
}

function Container39() {
  return (
    <div className="flex-[1_0_0] h-[50px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Container40 />
        <Paragraph1 />
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex gap-[8px] h-[50px] items-start relative shrink-0 w-full" data-name="Container">
      <Container38 />
      <Container39 />
    </div>
  );
}

function Container36() {
  return (
    <div className="absolute bg-[#ecfdf5] content-stretch flex flex-col h-[76px] items-start left-[8px] pb-px pt-[13px] px-[13px] rounded-[10px] top-[8px] w-[275px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#a4f4cf] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container37 />
    </div>
  );
}

function Container35() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[100px] top-0 w-[300px]" data-name="Container">
      <Container36 />
    </div>
  );
}

function Container41() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[400px] top-0 w-[300px]" data-name="Container" />;
}

function Container42() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[700px] top-0 w-[300px]" data-name="Container" />;
}

function Text25() {
  return (
    <div className="h-[16px] relative shrink-0 w-[16.484px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#0a0a0a] text-[12px] whitespace-pre-wrap">👤</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="bg-[#d1d5dc] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.016px] relative size-full">
        <Text25 />
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[24px] relative shrink-0 w-[103.422px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-2px]">Ralph Edwards</p>
      </div>
    </div>
  );
}

function Text26() {
  return (
    <div className="bg-white h-[26px] relative rounded-[4px] shrink-0 w-[48.656px]" data-name="Text">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start px-[9px] py-[5px] relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#4a5565] text-[12px]">GERD</p>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex h-[26px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Paragraph2 />
      <Text26 />
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#6a7282] text-[14px] top-[-2px] w-[95px] whitespace-pre-wrap">10 AM - 11 AM</p>
    </div>
  );
}

function Container48() {
  return (
    <div className="flex-[1_0_0] h-[50px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Container49 />
        <Paragraph3 />
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex gap-[8px] h-[50px] items-start relative shrink-0 w-full" data-name="Container">
      <Container47 />
      <Container48 />
    </div>
  );
}

function Container45() {
  return (
    <div className="bg-[#f0fdfa] h-[76px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#96f7e4] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="content-stretch flex flex-col items-start pb-px pt-[13px] px-[13px] relative size-full">
        <Container46 />
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="absolute content-stretch flex flex-col h-[100px] items-start left-[2px] pl-[8px] pr-[9px] pt-[8px] top-0 w-[295px]" data-name="Container">
      <Container45 />
    </div>
  );
}

function Container43() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[1000px] top-0 w-[300px]" data-name="Container">
      <Container44 />
    </div>
  );
}

function Container50() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[1300px] top-0 w-[300px]" data-name="Container" />;
}

function Container33() {
  return (
    <div className="h-[101px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <Container34 />
      <Container35 />
      <Container41 />
      <Container42 />
      <Container43 />
      <Container50 />
    </div>
  );
}

function Container52() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-0 pl-[16px] pr-[17px] py-[16px] size-[100px] top-0" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#6a7282] text-[14px] w-[42px] whitespace-pre-wrap">11 AM</p>
    </div>
  );
}

function Container53() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[100px] top-0 w-[300px]" data-name="Container" />;
}

function Text27() {
  return (
    <div className="h-[16px] relative shrink-0 w-[16.484px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#0a0a0a] text-[12px] whitespace-pre-wrap">👤</p>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="bg-[#d1d5dc] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.016px] relative size-full">
        <Text27 />
      </div>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[24px] relative shrink-0 w-[122.188px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-2px]">Marvin McKinney</p>
      </div>
    </div>
  );
}

function Text28() {
  return (
    <div className="bg-white h-[26px] relative rounded-[4px] shrink-0 w-[42.656px]" data-name="Text">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start px-[9px] py-[5px] relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#4a5565] text-[12px]">HTN</p>
      </div>
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex h-[26px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Paragraph4 />
      <Text28 />
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#6a7282] text-[14px] top-[-2px] w-[95px] whitespace-pre-wrap">10 AM - 11 AM</p>
    </div>
  );
}

function Container58() {
  return (
    <div className="flex-[1_0_0] h-[50px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Container59 />
        <Paragraph5 />
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="content-stretch flex gap-[8px] h-[50px] items-start relative shrink-0 w-full" data-name="Container">
      <Container57 />
      <Container58 />
    </div>
  );
}

function Container55() {
  return (
    <div className="absolute bg-[#ecfdf5] content-stretch flex flex-col h-[76px] items-start left-[8px] pb-px pt-[13px] px-[13px] rounded-[10px] top-[8px] w-[265.797px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#a4f4cf] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container56 />
    </div>
  );
}

function Container54() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[400px] top-0 w-[300px]" data-name="Container">
      <Container55 />
    </div>
  );
}

function Container60() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[700px] top-0 w-[300px]" data-name="Container" />;
}

function Container61() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[1000px] top-0 w-[300px]" data-name="Container" />;
}

function Container62() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[1300px] top-0 w-[300px]" data-name="Container" />;
}

function Container51() {
  return (
    <div className="h-[101px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <Container52 />
      <Container53 />
      <Container54 />
      <Container60 />
      <Container61 />
      <Container62 />
    </div>
  );
}

function Container64() {
  return (
    <div className="absolute content-stretch flex h-[191px] items-center justify-center left-0 pl-[16px] pr-[17px] py-[16px] top-0 w-[100px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#6a7282] text-[14px] w-[42px] whitespace-pre-wrap">12 PM</p>
    </div>
  );
}

function Container65() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[191px] left-[100px] top-0 w-[300px]" data-name="Container" />;
}

function Container66() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[191px] left-[400px] top-0 w-[300px]" data-name="Container" />;
}

function Text29() {
  return (
    <div className="h-[16px] relative shrink-0 w-[16.484px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#0a0a0a] text-[12px] whitespace-pre-wrap">👤</p>
      </div>
    </div>
  );
}

function Container72() {
  return (
    <div className="bg-[#d1d5dc] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.016px] relative size-full">
        <Text29 />
      </div>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[24px] relative shrink-0 w-[127.75px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-2px]">Savannah Nguyen</p>
      </div>
    </div>
  );
}

function Text30() {
  return (
    <div className="bg-white h-[26px] relative rounded-[4px] shrink-0 w-[37.703px]" data-name="Text">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start px-[9px] py-[5px] relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#4a5565] text-[12px]">DM</p>
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="content-stretch flex h-[26px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Paragraph6 />
      <Text30 />
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#6a7282] text-[14px] top-[-2px] w-[94px] whitespace-pre-wrap">11 AM - 12 PM</p>
    </div>
  );
}

function Container73() {
  return (
    <div className="flex-[1_0_0] h-[50px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Container74 />
        <Paragraph7 />
      </div>
    </div>
  );
}

function Container71() {
  return (
    <div className="content-stretch flex gap-[8px] h-[50px] items-start relative shrink-0 w-full" data-name="Container">
      <Container72 />
      <Container73 />
    </div>
  );
}

function Container70() {
  return (
    <div className="bg-[#f0f9ff] h-[76px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#b8e6fe] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="content-stretch flex flex-col items-start pb-px pt-[13px] px-[13px] relative size-full">
        <Container71 />
      </div>
    </div>
  );
}

function Text31() {
  return (
    <div className="h-[16px] relative shrink-0 w-[16.484px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#0a0a0a] text-[12px] whitespace-pre-wrap">👤</p>
      </div>
    </div>
  );
}

function Container77() {
  return (
    <div className="bg-[#d1d5dc] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.016px] relative size-full">
        <Text31 />
      </div>
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="h-[24px] relative shrink-0 w-[113.156px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-2px]">Ronald Richards</p>
      </div>
    </div>
  );
}

function Text32() {
  return (
    <div className="bg-white h-[26px] relative rounded-[4px] shrink-0 w-[38.469px]" data-name="Text">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start px-[9px] py-[5px] relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#4a5565] text-[12px]">ALS</p>
      </div>
    </div>
  );
}

function Container79() {
  return (
    <div className="content-stretch flex h-[26px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Paragraph8 />
      <Text32 />
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#6a7282] text-[14px] top-[-2px] w-[94px] whitespace-pre-wrap">11 AM - 12 PM</p>
    </div>
  );
}

function Container78() {
  return (
    <div className="flex-[1_0_0] h-[50px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Container79 />
        <Paragraph9 />
      </div>
    </div>
  );
}

function Container76() {
  return (
    <div className="content-stretch flex gap-[8px] h-[50px] items-start relative shrink-0 w-full" data-name="Container">
      <Container77 />
      <Container78 />
    </div>
  );
}

function Container75() {
  return (
    <div className="bg-[#fff7ed] h-[76px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#ffd6a7] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="content-stretch flex flex-col items-start pb-px pt-[13px] px-[13px] relative size-full">
        <Container76 />
      </div>
    </div>
  );
}

function Container69() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[160px] items-start relative shrink-0 w-full" data-name="Container">
      <Container70 />
      <Container75 />
    </div>
  );
}

function Container68() {
  return (
    <div className="absolute content-stretch flex flex-col h-[176px] items-start left-[9px] pl-[8px] pr-[9px] pt-[8px] top-0 w-[282.797px]" data-name="Container">
      <Container69 />
    </div>
  );
}

function Container67() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[191px] left-[700px] top-0 w-[300px]" data-name="Container">
      <Container68 />
    </div>
  );
}

function Container80() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[191px] left-[1000px] top-0 w-[300px]" data-name="Container" />;
}

function Text33() {
  return (
    <div className="h-[16px] relative shrink-0 w-[16.484px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#0a0a0a] text-[12px] whitespace-pre-wrap">👤</p>
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="bg-[#d1d5dc] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.016px] relative size-full">
        <Text33 />
      </div>
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="h-[24px] relative shrink-0 w-[101.344px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-2px]">Kristin Watson</p>
      </div>
    </div>
  );
}

function Text34() {
  return (
    <div className="bg-white h-[26px] relative rounded-[4px] shrink-0 w-[33.313px]" data-name="Text">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start px-[9px] py-[5px] relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#4a5565] text-[12px]">BA</p>
      </div>
    </div>
  );
}

function Container87() {
  return (
    <div className="content-stretch flex h-[26px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Paragraph10 />
      <Text34 />
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#6a7282] text-[14px] top-[-2px] w-[94px] whitespace-pre-wrap">11 AM - 12 PM</p>
    </div>
  );
}

function Container86() {
  return (
    <div className="flex-[1_0_0] h-[50px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Container87 />
        <Paragraph11 />
      </div>
    </div>
  );
}

function Container84() {
  return (
    <div className="content-stretch flex gap-[8px] h-[50px] items-start relative shrink-0 w-full" data-name="Container">
      <Container85 />
      <Container86 />
    </div>
  );
}

function Container83() {
  return (
    <div className="bg-[#fefce8] h-[76px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#fff085] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="content-stretch flex flex-col items-start pb-px pt-[13px] px-[13px] relative size-full">
        <Container84 />
      </div>
    </div>
  );
}

function Container82() {
  return (
    <div className="absolute content-stretch flex flex-col h-[191px] items-start left-[9px] pl-[8px] pr-[9px] pt-[8px] top-0 w-[293px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <Container83 />
    </div>
  );
}

function Container81() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[191px] left-[1300px] top-0 w-[300px]" data-name="Container">
      <Container82 />
    </div>
  );
}

function Container63() {
  return (
    <div className="h-[191px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <Container64 />
      <Container65 />
      <Container66 />
      <Container67 />
      <Container80 />
      <Container81 />
    </div>
  );
}

function Container89() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-0 pl-[16px] pr-[17px] py-[16px] size-[100px] top-0" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#6a7282] text-[14px] text-center w-[42px] whitespace-pre-wrap">1 PM</p>
    </div>
  );
}

function Container90() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[100px] top-0 w-[300px]" data-name="Container" />;
}

function Container91() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[400px] top-0 w-[300px]" data-name="Container" />;
}

function Container92() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[700px] top-0 w-[300px]" data-name="Container" />;
}

function Container93() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[1000px] top-0 w-[300px]" data-name="Container" />;
}

function Text35() {
  return (
    <div className="h-[16px] relative shrink-0 w-[16.484px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#0a0a0a] text-[12px] whitespace-pre-wrap">👤</p>
      </div>
    </div>
  );
}

function Container97() {
  return (
    <div className="bg-[#d1d5dc] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.016px] relative size-full">
        <Text35 />
      </div>
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="h-[24px] relative shrink-0 w-[113.641px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-2px]">Leslie Alexander</p>
      </div>
    </div>
  );
}

function Text36() {
  return (
    <div className="bg-white h-[26px] relative rounded-[4px] shrink-0 w-[37.359px]" data-name="Text">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start px-[9px] py-[5px] relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#4a5565] text-[12px]">IBD</p>
      </div>
    </div>
  );
}

function Container99() {
  return (
    <div className="content-stretch flex h-[26px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Paragraph12 />
      <Text36 />
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#6a7282] text-[14px] top-[-2px] w-[95px] whitespace-pre-wrap">10 AM - 11 AM</p>
    </div>
  );
}

function Container98() {
  return (
    <div className="flex-[1_0_0] h-[50px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Container99 />
        <Paragraph13 />
      </div>
    </div>
  );
}

function Container96() {
  return (
    <div className="content-stretch flex gap-[8px] h-[50px] items-start relative shrink-0 w-full" data-name="Container">
      <Container97 />
      <Container98 />
    </div>
  );
}

function Container95() {
  return (
    <div className="absolute bg-[#fffbeb] content-stretch flex flex-col h-[76px] items-start left-[17px] pb-px pt-[13px] px-[13px] rounded-[10px] top-[9px] w-[265.797px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#fee685] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container96 />
    </div>
  );
}

function Container94() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[1300px] top-0 w-[300px]" data-name="Container">
      <Container95 />
    </div>
  );
}

function Container88() {
  return (
    <div className="h-[101px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <Container89 />
      <Container90 />
      <Container91 />
      <Container92 />
      <Container93 />
      <Container94 />
    </div>
  );
}

function Container101() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-0 pl-[16px] pr-[17px] py-[16px] size-[100px] top-0" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#6a7282] text-[14px] text-center w-[42px] whitespace-pre-wrap">2 PM</p>
    </div>
  );
}

function Container102() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[100px] top-0 w-[300px]" data-name="Container" />;
}

function Container103() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[400px] top-0 w-[300px]" data-name="Container" />;
}

function Container104() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[700px] top-0 w-[300px]" data-name="Container" />;
}

function Container105() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[1000px] top-0 w-[300px]" data-name="Container" />;
}

function Container106() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[1300px] top-0 w-[300px]" data-name="Container" />;
}

function Container100() {
  return (
    <div className="h-[101px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <Container101 />
      <Container102 />
      <Container103 />
      <Container104 />
      <Container105 />
      <Container106 />
    </div>
  );
}

function Container108() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-0 pl-[16px] pr-[17px] py-[16px] size-[100px] top-0" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#6a7282] text-[14px] text-center w-[42px] whitespace-pre-wrap">3 PM</p>
    </div>
  );
}

function Container109() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[100px] top-0 w-[300px]" data-name="Container" />;
}

function Container110() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[400px] top-0 w-[300px]" data-name="Container" />;
}

function Container111() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[700px] top-0 w-[300px]" data-name="Container" />;
}

function Container112() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[1000px] top-0 w-[300px]" data-name="Container" />;
}

function Container113() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[1300px] top-0 w-[300px]" data-name="Container" />;
}

function Container107() {
  return (
    <div className="h-[101px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <Container108 />
      <Container109 />
      <Container110 />
      <Container111 />
      <Container112 />
      <Container113 />
    </div>
  );
}

function Container115() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-0 pl-[16px] pr-[17px] py-[16px] size-[100px] top-0" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#6a7282] text-[14px] text-center w-[42px] whitespace-pre-wrap">4 PM</p>
    </div>
  );
}

function Container116() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[100px] top-0 w-[300px]" data-name="Container" />;
}

function Container117() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[400px] top-0 w-[300px]" data-name="Container" />;
}

function Container118() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[700px] top-0 w-[300px]" data-name="Container" />;
}

function Container119() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[1000px] top-0 w-[300px]" data-name="Container" />;
}

function Container120() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[1300px] top-0 w-[300px]" data-name="Container" />;
}

function Container114() {
  return (
    <div className="h-[101px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <Container115 />
      <Container116 />
      <Container117 />
      <Container118 />
      <Container119 />
      <Container120 />
    </div>
  );
}

function Container122() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-0 pl-[16px] pr-[17px] py-[16px] size-[100px] top-0" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#6a7282] text-[14px] text-center w-[42px] whitespace-pre-wrap">5 PM</p>
    </div>
  );
}

function Container123() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[100px] top-0 w-[300px]" data-name="Container" />;
}

function Container124() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[400px] top-0 w-[300px]" data-name="Container" />;
}

function Container125() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[700px] top-0 w-[300px]" data-name="Container" />;
}

function Container126() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[1000px] top-0 w-[300px]" data-name="Container" />;
}

function Container127() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[1300px] top-0 w-[300px]" data-name="Container" />;
}

function Container121() {
  return (
    <div className="h-[101px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <Container122 />
      <Container123 />
      <Container124 />
      <Container125 />
      <Container126 />
      <Container127 />
    </div>
  );
}

function Container129() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-0 pl-[16px] pr-[17px] py-[16px] size-[100px] top-0" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#6a7282] text-[14px] text-center w-[42px] whitespace-pre-wrap">6 PM</p>
    </div>
  );
}

function Container130() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[100px] top-0 w-[300px]" data-name="Container" />;
}

function Container131() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[400px] top-0 w-[300px]" data-name="Container" />;
}

function Container132() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[700px] top-0 w-[300px]" data-name="Container" />;
}

function Container133() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[1000px] top-0 w-[300px]" data-name="Container" />;
}

function Container134() {
  return <div className="absolute border-[#e5e7eb] border-r border-solid h-[100px] left-[1300px] top-0 w-[300px]" data-name="Container" />;
}

function Container128() {
  return (
    <div className="h-[101px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <Container129 />
      <Container130 />
      <Container131 />
      <Container132 />
      <Container133 />
      <Container134 />
    </div>
  );
}

function Container21() {
  return (
    <div className="bg-white h-[938px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="content-stretch flex flex-col items-start p-px relative size-full">
        <Container22 />
        <Container33 />
        <Container51 />
        <Container63 />
        <Container88 />
        <Container100 />
        <Container107 />
        <Container114 />
        <Container121 />
        <Container128 />
      </div>
    </div>
  );
}

function AppointmentCalendar() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[920px] items-start overflow-clip pr-[24px] relative shrink-0 w-[1631px]" data-name="AppointmentCalendar">
      <Container20 />
      <Container21 />
    </div>
  );
}

function Container17() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[24px] h-[1016px] items-start left-[256px] overflow-clip pl-[32px] pt-[32px] top-[64px] w-[1624px]" data-name="Container">
      <Container18 />
      <AppointmentCalendar />
    </div>
  );
}

export default function AppointmentCalenderVersion() {
  return (
    <div className="bg-white relative size-full" data-name="Appointment Calender Version 2">
      <App />
      <div className="absolute bottom-0 h-[1080px] left-0 pointer-events-none top-0">
        <SideBar />
      </div>
      <div className="absolute bottom-0 h-[1080px] left-[256px] pointer-events-none top-0">
        <TopBar />
      </div>
      <Container17 />
    </div>
  );
}