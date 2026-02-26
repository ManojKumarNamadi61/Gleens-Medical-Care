import svgPaths from "./svg-h2coea7oo5";
import imgImageWithFallback from "figma:asset/1d630a65e2b80ce0b5245350646e7b2926e4b1fe.png";

function Text() {
  return (
    <div className="h-[24px] relative shrink-0 w-[14.375px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[16px] text-white top-[-2px]">M</p>
      </div>
    </div>
  );
}

function Container1() {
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

function Container() {
  return (
    <div className="h-[32px] relative shrink-0 w-[92.203px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container1 />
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

function Company() {
  return (
    <div className="h-[64px] relative shrink-0 w-full" data-name="company">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-px px-[24px] relative size-full">
          <Container />
          <Button />
        </div>
      </div>
    </div>
  );
}

function TextInput() {
  return (
    <div className="absolute bg-[#f9fafb] h-[38px] left-0 rounded-[10px] top-0 w-[206px]" data-name="Text Input">
      <div className="content-stretch flex items-center overflow-clip pl-[40px] pr-[12px] py-[8px] relative rounded-[inherit] size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4a5565] text-[14px]">Search</p>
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
        <p className="absolute font-['Consolas:Regular','Noto_Sans_Symbols2:Regular',sans-serif] h-[13px] leading-[16px] left-[8.11px] not-italic text-[#0a0a0a] text-[12px] top-[4px] w-[10px] whitespace-pre-wrap">⌘</p>
      </div>
    </div>
  );
}

function Kbd1() {
  return (
    <div className="bg-white h-[22px] relative rounded-[4px] shrink-0 w-[20.609px]" data-name="Kbd">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Consolas:Regular',sans-serif] h-[20px] justify-center leading-[0] left-[7.11px] not-italic text-[#0a0a0a] text-[12px] top-[11px] w-[7px]">
          <p className="leading-[16px] whitespace-pre-wrap">K</p>
        </div>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute content-stretch flex gap-[4px] h-[22px] items-start left-[142.39px] top-[8px] w-[51.609px]" data-name="Container">
      <Kbd />
      <Kbd1 />
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[38px] relative shrink-0 w-full" data-name="Container">
      <TextInput />
      <Icon1 />
      <Container4 />
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-white content-stretch flex flex-col h-[72px] items-start pb-px pt-[17px] px-[17px] relative rounded-[14px] shrink-0 w-[240px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container3 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full">
      <Company />
      <Container2 />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[16px] relative shrink-0 w-full" data-name="Paragraph">
      <div className="content-stretch flex items-start px-[8px] relative size-full">
        <p className="flex-[1_0_0] font-['Jost:Medium',sans-serif] font-medium leading-[16px] min-h-px min-w-px relative text-[#99a1af] text-[12px] whitespace-pre-wrap">Main Menu</p>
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
    <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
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
          <path d={svgPaths.p25397b80} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p18406864} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2241fff0} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2c4f400} id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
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
    <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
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
          <path d={svgPaths.p1cec7ff0} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p35ba4680} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3fe4b600} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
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
    <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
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
    <div className="relative shrink-0 size-[17.359px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.3594 17.3594">
        <g id="Icon">
          <path d="M5.78646 1.44661V4.33984" id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.44661" />
          <path d="M11.5729 1.44661V4.33984" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.44661" />
          <path d={svgPaths.p274c7180} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.44661" />
          <path d="M2.16992 7.23307H15.1895" id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.44661" />
          <path d={svgPaths.pae69b60} id="Vector_5" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.44661" />
        </g>
      </svg>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[48px] relative shrink-0 w-[165px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-[-3.36px] text-[#4a5565] text-[16px] top-[12px] w-[168px] whitespace-pre-wrap">Appointment Scheduling</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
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
    <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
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
    <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[12px] relative size-full">
          <Icon7 />
          <Text7 />
        </div>
      </div>
    </div>
  );
}

function Navigation() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[308px] items-start relative shrink-0 w-full" data-name="Navigation">
      <Link />
      <Link1 />
      <Link2 />
      <Link3 />
      <Link4 />
      <Link5 />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[336px] items-start relative shrink-0 w-full" data-name="Container">
      <Paragraph />
      <Navigation />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[16px] relative shrink-0 w-full" data-name="Paragraph">
      <div className="content-stretch flex items-start px-[12px] relative size-full">
        <p className="flex-[1_0_0] font-['Jost:Medium',sans-serif] font-medium leading-[16px] min-h-px min-w-px relative text-[#99a1af] text-[12px] whitespace-pre-wrap">Account to Schedule</p>
      </div>
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d="M8.33333 10H11.6667" id="Vector" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M8.33333 6.66667H11.6667" id="Vector_2" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p16bb4600} id="Vector_3" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3b103700} id="Vector_4" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p24196980} id="Vector_5" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[24px] relative shrink-0 w-[91.531px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#e0773b] text-[16px] top-[-2px]">Departments</p>
      </div>
    </div>
  );
}

function Link6() {
  return (
    <div className="bg-[#ecfdf5] h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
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
    <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[12px] relative size-full">
          <Icon9 />
          <Text9 />
        </div>
      </div>
    </div>
  );
}

function Navigation1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[92px] items-start relative shrink-0 w-full" data-name="Navigation">
      <Link6 />
      <Link7 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[120px] items-start relative shrink-0 w-full" data-name="Container">
      <Paragraph1 />
      <Navigation1 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[480px] items-start relative shrink-0 w-full" data-name="Container">
      <Container7 />
      <Container8 />
    </div>
  );
}

function Container5() {
  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px pb-px pt-[17px] px-[17px] relative rounded-[14px] w-[240px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container6 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] h-[703px] items-center relative shrink-0 w-full">
      <Frame2 />
      <Container5 />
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
    <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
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
    <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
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
    <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[12px] relative size-full">
          <Icon12 />
          <Text12 />
        </div>
      </div>
    </div>
  );
}

function Navigation2() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[140px] items-start relative shrink-0 w-full" data-name="Navigation">
      <Link8 />
      <Link9 />
      <Link10 />
    </div>
  );
}

function Container9() {
  return (
    <div className="bg-white content-stretch flex flex-col h-[174px] items-start pb-px pt-[17px] px-[17px] relative rounded-[14px] shrink-0 w-[240px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Navigation2 />
    </div>
  );
}

function SideBar() {
  return (
    <div className="relative shrink-0 w-full" data-name="Side bar">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[75px] items-center relative w-full">
        <Frame3 />
        <Container9 />
      </div>
    </div>
  );
}

function Sidebar() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[1080px] items-center left-0 pb-[24px] pr-px top-0 w-[288px]" data-name="Sidebar">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <SideBar />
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

function Container11() {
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

function Container13() {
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
          <Container13 />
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

function Container12() {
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

function Container10() {
  return (
    <div className="h-[44px] relative shrink-0 w-[780.672px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
        <Container11 />
        <Button1 />
        <Button2 />
        <Container12 />
      </div>
    </div>
  );
}

function TopBar() {
  return (
    <div className="bg-white content-stretch flex h-[64px] items-center justify-between pb-px pointer-events-auto px-[24px] sticky top-0 w-[1632px]" data-name="TopBar">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <Heading />
      <Container10 />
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
        <p className="absolute font-['Mansfield:Medium',sans-serif] leading-[32px] left-0 not-italic text-[#001200] text-[16px] top-[-1px]">All Department</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[40px] relative shrink-0 w-[138.625px]" data-name="Container">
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
    <div className="h-[24px] relative shrink-0 w-[154px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[16px] text-center text-white">Add New Department</p>
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="bg-[#e0773b] content-stretch flex gap-[8px] h-[40px] items-center px-[12px] relative rounded-[10px] shrink-0" data-name="Button">
      <Icon21 />
      <Text15 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="relative shrink-0 w-[1083.016px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-end relative w-full">
        <Button8 />
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container15 />
      <Frame1 />
    </div>
  );
}

function Icon22() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M5.33333 1.33333V4" id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 1.33333V4" id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3ee34580} id="Vector_3" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M2 6.66667H14" id="Vector_4" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text16() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#4a5565] text-[16px] top-[-2px]">Last Update: Jan 2024-Oct 2024</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="bg-white h-[46px] relative rounded-[10px] shrink-0 w-[285.813px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center px-[17px] py-px relative size-full">
        <Icon22 />
        <Text16 />
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex h-[48px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container17 />
    </div>
  );
}

function Icon23() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_2069_3326)" id="Icon">
          <path d={svgPaths.p14d24500} id="Vector" stroke="var(--stroke-0, #00BC7D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M10 5.83333V10L12.5 12.5" id="Vector_2" stroke="var(--stroke-0, #00BC7D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
        <defs>
          <clipPath id="clip0_2069_3326">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Heading2() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[16px] top-[-2px]">Department Statices</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[24px] relative shrink-0 w-[170.516px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Icon23 />
        <Heading2 />
      </div>
    </div>
  );
}

function Container23() {
  return <div className="bg-[#00bc7d] rounded-[33554400px] shrink-0 size-[12px]" data-name="Container" />;
}

function Text17() {
  return (
    <div className="flex-[1_0_0] h-[21px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[21px] left-0 text-[#4a5565] text-[14px] top-[-1px]">Patient In</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="h-[21px] relative shrink-0 w-[78.094px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container23 />
        <Text17 />
      </div>
    </div>
  );
}

function Container25() {
  return <div className="bg-[#f59e0b] rounded-[33554400px] shrink-0 size-[12px]" data-name="Container" />;
}

function Text18() {
  return (
    <div className="flex-[1_0_0] h-[21px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[21px] left-0 text-[#4a5565] text-[14px] top-[-1px]">Patient Out</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="h-[21px] relative shrink-0 w-[89.672px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container25 />
        <Text18 />
      </div>
    </div>
  );
}

function Icon24() {
  return (
    <div className="absolute left-[13px] size-[16px] top-[9.5px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M5.33333 1.33333V4" id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 1.33333V4" id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1d4e9a00} id="Vector_3" stroke="var(--stroke-0, #99A1AF)" strokeWidth="1.33333" />
          <path d="M2 6.66667H14" id="Vector_4" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button9() {
  return (
    <div className="bg-white flex-[1_0_0] h-[35px] min-h-px min-w-px relative rounded-[10px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon24 />
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[58.5px] not-italic text-[#4a5565] text-[14px] text-center top-[6px]">Month</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="h-[35px] relative shrink-0 w-[291.141px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
        <Container22 />
        <Container24 />
        <Button9 />
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex h-[35px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container20 />
      <Container21 />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[4.55%_5.38%_13.64%_10.75%]" data-name="Group">
      <div className="absolute inset-[-0.28%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 468 181">
          <g id="Group">
            <path d="M0 180.5H468" id="Vector" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
            <path d="M0 135.5H468" id="Vector_2" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
            <path d="M0 90.5H468" id="Vector_3" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
            <path d="M0 45.5H468" id="Vector_4" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
            <path d="M0 0.5H468" id="Vector_5" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents inset-[4.55%_5.38%_13.64%_10.75%]" data-name="Group">
      <Group1 />
    </div>
  );
}

function RechartsZindex100R1M() {
  return (
    <div className="absolute contents inset-[4.55%_5.38%_13.64%_10.75%]" data-name="recharts-zindex--100-:r1m:">
      <Group />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[4.55%_38.92%_13.64%_61.08%]" data-name="Group">
      <div className="absolute inset-[0_-1px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 180">
          <g id="Group">
            <path d="M1 180V0" id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeDasharray="5 5" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-[18.86%_5.38%_64.77%_10.75%]" data-name="Group">
      <div className="absolute inset-[-3.92%_-0.11%_-3.89%_-0.12%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 469.047 38.8111">
          <g id="Group">
            <path d={svgPaths.p178aa000} id="recharts-line-:r1o:" stroke="var(--stroke-0, #00BC7D)" strokeWidth="3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute inset-[45.45%_5.38%_38.18%_10.75%]" data-name="Group">
      <div className="absolute inset-[-4.17%_0_-3.98%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 468.662 38.9317">
          <g id="Group">
            <path d={svgPaths.p8839b00} id="recharts-line-:r1p:" stroke="var(--stroke-0, #F59E0B)" strokeWidth="3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function RechartsZindex400R1T() {
  return (
    <div className="absolute contents inset-[4.55%_5.38%_13.64%_10.75%]" data-name="recharts-zindex-400-:r1t:">
      <Group2 />
      <Group3 />
      <Group4 />
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents inset-[88.42%_87.37%_4.76%_8.87%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[88.42%_87.37%_4.76%_8.87%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-center">Jan</p>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute contents inset-[88.42%_70.59%_4.76%_25.65%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[88.42%_70.59%_4.76%_25.65%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-center">Feb</p>
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute contents inset-[88.42%_53.73%_4.76%_42.33%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[88.42%_53.73%_4.76%_42.33%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-center">Mar</p>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute contents inset-[88.42%_37.13%_4.76%_59.28%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[88.42%_37.13%_4.76%_59.28%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-center">Apr</p>
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute contents inset-[88.42%_20%_4.76%_75.7%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[88.42%_20%_4.76%_75.7%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-center">May</p>
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute contents inset-[88.42%_3.49%_4.76%_92.74%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[88.42%_3.49%_4.76%_92.74%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-center">Jun</p>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents inset-[88.42%_3.49%_4.76%_8.87%]" data-name="Group">
      <Group6 />
      <Group7 />
      <Group8 />
      <Group9 />
      <Group10 />
      <Group11 />
    </div>
  );
}

function Group13() {
  return (
    <div className="absolute contents inset-[82.85%_90.68%_10.34%_6.81%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[82.85%_90.68%_10.34%_6.81%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-right">10</p>
    </div>
  );
}

function Group14() {
  return (
    <div className="absolute contents inset-[62.39%_90.68%_30.79%_6.63%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[62.39%_90.68%_30.79%_6.63%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-right">20</p>
    </div>
  );
}

function Group15() {
  return (
    <div className="absolute contents inset-[41.94%_90.68%_51.25%_6.45%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[41.94%_90.68%_51.25%_6.45%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-right">30</p>
    </div>
  );
}

function Group16() {
  return (
    <div className="absolute contents inset-[21.48%_90.68%_71.7%_6.45%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[21.48%_90.68%_71.7%_6.45%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-right">40</p>
    </div>
  );
}

function Group17() {
  return (
    <div className="absolute contents inset-[1.03%_90.68%_92.15%_6.63%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[1.03%_90.68%_92.15%_6.63%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-right">50</p>
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute contents inset-[1.03%_90.68%_10.34%_6.45%]" data-name="Group">
      <Group13 />
      <Group14 />
      <Group15 />
      <Group16 />
      <Group17 />
    </div>
  );
}

function RechartsZindex2000R() {
  return (
    <div className="absolute contents inset-[1.03%_3.49%_4.76%_6.45%]" data-name="recharts-zindex-2000-:r23:">
      <Group5 />
      <Group12 />
    </div>
  );
}

function Icon25() {
  return (
    <div className="absolute h-[220px] left-0 overflow-clip top-0 w-[558px]" data-name="Icon">
      <RechartsZindex100R1M />
      <RechartsZindex400R1T />
      <RechartsZindex2000R />
    </div>
  );
}

function Container26() {
  return (
    <div className="h-[220px] relative shrink-0 w-full" data-name="Container">
      <Icon25 />
    </div>
  );
}

function DepartmentStats() {
  return (
    <div className="bg-white col-[1] justify-self-stretch relative rounded-[14px] row-[1] self-stretch shrink-0" data-name="DepartmentStats">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="content-stretch flex flex-col gap-[24px] items-start pb-px pt-[25px] px-[25px] relative size-full">
        <Container19 />
        <Container26 />
      </div>
    </div>
  );
}

function Icon26() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_2069_3326)" id="Icon">
          <path d={svgPaths.p14d24500} id="Vector" stroke="var(--stroke-0, #00BC7D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M10 5.83333V10L12.5 12.5" id="Vector_2" stroke="var(--stroke-0, #00BC7D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
        <defs>
          <clipPath id="clip0_2069_3326">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Heading3() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[16px] top-[-2px]">Department Revenue</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="h-[24px] relative shrink-0 w-[172.609px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Icon26 />
        <Heading3 />
      </div>
    </div>
  );
}

function Icon27() {
  return (
    <div className="absolute left-[13px] size-[16px] top-[9.5px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M5.33333 1.33333V4" id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 1.33333V4" id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1d4e9a00} id="Vector_3" stroke="var(--stroke-0, #99A1AF)" strokeWidth="1.33333" />
          <path d="M2 6.66667H14" id="Vector_4" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button10() {
  return (
    <div className="bg-white h-[35px] relative rounded-[10px] shrink-0 w-[101.531px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon27 />
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[63px] not-italic text-[#4a5565] text-[14px] text-center top-[6px]">Monthly</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex h-[35px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container28 />
      <Button10 />
    </div>
  );
}

function Group19() {
  return (
    <div className="absolute inset-[4.55%_5.38%_13.64%_10.75%]" data-name="Group">
      <div className="absolute inset-[-0.28%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 468 181">
          <g id="Group">
            <path d="M0 180.5H468" id="Vector" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
            <path d="M0 135.5H468" id="Vector_2" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
            <path d="M0 90.5H468" id="Vector_3" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
            <path d="M0 45.5H468" id="Vector_4" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
            <path d="M0 0.5H468" id="Vector_5" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group18() {
  return (
    <div className="absolute contents inset-[4.55%_5.38%_13.64%_10.75%]" data-name="Group">
      <Group19 />
    </div>
  );
}

function RechartsZindex100R() {
  return (
    <div className="absolute contents inset-[4.55%_5.38%_13.64%_10.75%]" data-name="recharts-zindex--100-:r24:">
      <Group18 />
    </div>
  );
}

function Group22() {
  return (
    <div className="absolute inset-[31.82%_76.92%_13.64%_12.33%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 120">
        <g id="Group">
          <path d={svgPaths.p8b05100} fill="var(--fill-0, #D1F4E8)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group23() {
  return (
    <div className="absolute inset-[34.55%_62.94%_13.64%_26.31%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 114">
        <g id="Group">
          <path d={svgPaths.p1b9fc840} fill="var(--fill-0, #D1F4E8)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group24() {
  return (
    <div className="absolute inset-[27.73%_48.96%_13.64%_40.29%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 129">
        <g id="Group">
          <path d={svgPaths.p114e47c0} fill="var(--fill-0, #00BC7D)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group25() {
  return (
    <div className="absolute inset-[38.64%_34.98%_13.64%_54.27%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 105">
        <g id="Group">
          <path d={svgPaths.p5242c80} fill="var(--fill-0, #D1F4E8)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group26() {
  return (
    <div className="absolute inset-[35.91%_21%_13.64%_68.24%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 111">
        <g id="Group">
          <path d={svgPaths.p236f5700} fill="var(--fill-0, #D1F4E8)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group27() {
  return (
    <div className="absolute inset-[41.36%_7.03%_13.64%_82.22%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 99">
        <g id="Group">
          <path d={svgPaths.p517da00} fill="var(--fill-0, #D1F4E8)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group21() {
  return (
    <div className="absolute contents inset-[27.73%_7.03%_13.64%_12.33%]" data-name="Group">
      <Group22 />
      <Group23 />
      <Group24 />
      <Group25 />
      <Group26 />
      <Group27 />
    </div>
  );
}

function Group20() {
  return (
    <div className="absolute contents inset-[27.73%_7.03%_13.64%_12.33%]" data-name="Group">
      <Group21 />
    </div>
  );
}

function RechartsBarR() {
  return (
    <div className="absolute contents inset-[27.73%_7.03%_13.64%_12.33%]" data-name="recharts-bar-:r26:">
      <Group20 />
    </div>
  );
}

function RechartsZindex300R() {
  return (
    <div className="absolute contents inset-[27.73%_7.03%_13.64%_12.33%]" data-name="recharts-zindex-300-:r29:">
      <RechartsBarR />
    </div>
  );
}

function Group29() {
  return (
    <div className="absolute contents inset-[88.42%_80.38%_4.76%_15.86%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[88.42%_80.38%_4.76%_15.86%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-center">Jan</p>
    </div>
  );
}

function Group30() {
  return (
    <div className="absolute contents inset-[88.42%_66.4%_4.76%_29.84%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[88.42%_66.4%_4.76%_29.84%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-center">Feb</p>
    </div>
  );
}

function Group31() {
  return (
    <div className="absolute contents inset-[88.42%_52.33%_4.76%_43.73%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[88.42%_52.33%_4.76%_43.73%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-center">Mar</p>
    </div>
  );
}

function Group32() {
  return (
    <div className="absolute contents inset-[88.42%_38.53%_4.76%_57.89%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[88.42%_38.53%_4.76%_57.89%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-center">Apr</p>
    </div>
  );
}

function Group33() {
  return (
    <div className="absolute contents inset-[88.42%_24.19%_4.76%_71.51%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[88.42%_24.19%_4.76%_71.51%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-center">May</p>
    </div>
  );
}

function Group34() {
  return (
    <div className="absolute contents inset-[88.42%_10.48%_4.76%_85.75%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[88.42%_10.48%_4.76%_85.75%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-center">Jun</p>
    </div>
  );
}

function Group28() {
  return (
    <div className="absolute contents inset-[88.42%_10.48%_4.76%_15.86%]" data-name="Group">
      <Group29 />
      <Group30 />
      <Group31 />
      <Group32 />
      <Group33 />
      <Group34 />
    </div>
  );
}

function Group36() {
  return (
    <div className="absolute contents inset-[82.85%_90.68%_10.34%_6.45%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[82.85%_90.68%_10.34%_6.45%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-right">0K</p>
    </div>
  );
}

function Group37() {
  return (
    <div className="absolute contents inset-[62.39%_90.68%_30.79%_5.56%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[62.39%_90.68%_30.79%_5.56%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-right">15K</p>
    </div>
  );
}

function Group38() {
  return (
    <div className="absolute contents inset-[41.94%_90.68%_51.25%_5.2%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[41.94%_90.68%_51.25%_5.2%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-right">30K</p>
    </div>
  );
}

function Group39() {
  return (
    <div className="absolute contents inset-[21.48%_90.68%_71.7%_5.2%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[21.48%_90.68%_71.7%_5.2%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-right">45K</p>
    </div>
  );
}

function Group40() {
  return (
    <div className="absolute contents inset-[1.03%_90.68%_92.15%_5.2%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[1.03%_90.68%_92.15%_5.2%] leading-[normal] not-italic text-[#99a1af] text-[12px] text-right">60K</p>
    </div>
  );
}

function Group35() {
  return (
    <div className="absolute contents inset-[1.03%_90.68%_10.34%_5.2%]" data-name="Group">
      <Group36 />
      <Group37 />
      <Group38 />
      <Group39 />
      <Group40 />
    </div>
  );
}

function RechartsZindex2000R2G() {
  return (
    <div className="absolute contents inset-[1.03%_10.48%_4.76%_5.2%]" data-name="recharts-zindex-2000-:r2g:">
      <Group28 />
      <Group35 />
    </div>
  );
}

function Icon28() {
  return (
    <div className="absolute h-[220px] left-0 overflow-clip top-0 w-[558px]" data-name="Icon">
      <RechartsZindex100R />
      <RechartsZindex300R />
      <RechartsZindex2000R2G />
    </div>
  );
}

function Container29() {
  return (
    <div className="h-[220px] relative shrink-0 w-full" data-name="Container">
      <Icon28 />
    </div>
  );
}

function DepartmentRevenue() {
  return (
    <div className="bg-white col-[2] justify-self-stretch relative rounded-[14px] row-[1] self-stretch shrink-0" data-name="DepartmentRevenue">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="content-stretch flex flex-col gap-[24px] items-start pb-px pt-[25px] px-[25px] relative size-full">
        <Container27 />
        <Container29 />
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[329px] relative shrink-0 w-full" data-name="Container">
      <DepartmentStats />
      <DepartmentRevenue />
    </div>
  );
}

function Heading4() {
  return (
    <div className="h-[27px] relative shrink-0 w-[146.703px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[27px] left-0 text-[#101828] text-[18px] top-[-2px]">Department Head</p>
      </div>
    </div>
  );
}

function Icon29() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-3/4 left-1/2 right-[49.96%] top-1/4" data-name="Vector">
        <div className="absolute inset-[-0.83px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.67497 1.66667">
            <path d="M0.833335 0.833335H0.841635" id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-1/2 left-1/2 right-[49.96%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-0.83px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.67497 1.66667">
            <path d="M0.833335 0.833335H0.841635" id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-1/4 left-1/2 right-[49.96%] top-3/4" data-name="Vector">
        <div className="absolute inset-[-0.83px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.67497 1.66667">
            <path d="M0.833335 0.833335H0.841635" id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button11() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon29 />
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex h-[27px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Heading4 />
      <Button11 />
    </div>
  );
}

function ImageWithFallback() {
  return (
    <div className="h-[116px] relative shrink-0 w-full" data-name="ImageWithFallback">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageWithFallback} />
    </div>
  );
}

function Container32() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative rounded-[33554400px] shrink-0 size-[120px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip p-[4px] relative rounded-[inherit] size-full">
        <ImageWithFallback />
      </div>
      <div aria-hidden="true" className="absolute border-4 border-solid border-white inset-0 pointer-events-none rounded-[33554400px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Heading5() {
  return (
    <div className="h-[24px] relative shrink-0 w-[165px]" data-name="Heading 4">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[24px] top-[-2px]">Jude Bellingham</p>
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[21px] relative shrink-0 w-[140.563px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[21px] left-0 text-[#99a1af] text-[14px] top-[-1px]">Dept. Head Cardiology</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[205px] items-center justify-center py-[12px] relative shrink-0 w-full" data-name="Container">
      <Container32 />
      <Heading5 />
      <Paragraph2 />
    </div>
  );
}

function Icon30() {
  return (
    <div className="absolute left-0 size-[20px] top-[2px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_2069_3268)" id="Icon">
          <path d={svgPaths.p24c7c480} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
        <defs>
          <clipPath id="clip0_2069_3268">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[22px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[18px] left-0 text-[#99a1af] text-[12px] top-[-1px]">Phone Number</p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[21px] left-0 text-[#4a5565] text-[14px] top-[-1px]">+1(555) 764-1095</p>
    </div>
  );
}

function Container35() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3px] h-[45px] items-start left-[32px] top-0 w-[110px]" data-name="Container">
      <Paragraph3 />
      <Paragraph4 />
    </div>
  );
}

function Container34() {
  return (
    <div className="h-[45px] relative shrink-0 w-full" data-name="Container">
      <Icon30 />
      <Container35 />
    </div>
  );
}

function Icon31() {
  return (
    <div className="absolute left-0 size-[20px] top-[2px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p27aaa680} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2b3c0500} id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Jost:Regular',sans-serif] font-normal h-[19px] justify-center leading-[0] left-0 text-[#99a1af] text-[12px] top-[8.5px] w-[73px]">
        <p className="leading-[18px] whitespace-pre-wrap">Email Address</p>
      </div>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[21px] left-0 text-[#4a5565] text-[14px] top-[-1px]">hasnidterfick@maa.com</p>
    </div>
  );
}

function Container37() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3px] h-[41px] items-start left-[32px] top-0 w-[180px]" data-name="Container">
      <Paragraph5 />
      <Paragraph6 />
    </div>
  );
}

function Container36() {
  return (
    <div className="h-[45px] relative shrink-0 w-full" data-name="Container">
      <Icon31 />
      <Container37 />
    </div>
  );
}

function Icon32() {
  return (
    <div className="absolute h-[20px] left-0 top-[2px] w-[19.797px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.7969 20">
        <g id="Icon">
          <path d={svgPaths.p7e05780} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.64974" />
          <path d={svgPaths.p944a500} id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.64974" />
        </g>
      </svg>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal h-[22px] leading-[18px] left-0 text-[#99a1af] text-[12px] top-[-1px] w-[42px] whitespace-pre-wrap">Address</p>
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="h-[26px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[21px] left-0 text-[#4a5565] text-[14px] top-[-1px] w-[328px] whitespace-pre-wrap">23 Maple Street, Springfield,USA</p>
    </div>
  );
}

function Container39() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3px] h-[50px] items-start left-[32px] top-0 w-[328px]" data-name="Container">
      <Paragraph7 />
      <Paragraph8 />
    </div>
  );
}

function Container38() {
  return (
    <div className="h-[50px] relative shrink-0 w-full" data-name="Container">
      <Icon32 />
      <Container39 />
    </div>
  );
}

function Container33() {
  return (
    <div className="h-[187px] relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[12px] relative size-full">
        <Container34 />
        <Container36 />
        <Container38 />
      </div>
    </div>
  );
}

function Button12() {
  return (
    <div className="bg-[#e0773b] flex-[1_0_0] min-h-px min-w-px relative rounded-[10px]" data-name="Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[23px] py-[9px] relative w-full">
          <p className="font-['Arial:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-white">Book</p>
        </div>
      </div>
    </div>
  );
}

function Button13() {
  return (
    <div className="bg-[#f9fafb] flex-[1_0_0] min-h-px min-w-px relative rounded-[10px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[42px] py-[9px] relative w-full">
          <p className="font-['Arial:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#4a5565] text-[16px] text-center">Edit</p>
        </div>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex gap-[8px] h-[100px] items-center justify-center pt-px relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-solid border-t inset-0 pointer-events-none" />
      <Button12 />
      <Button13 />
    </div>
  );
}

function DepartmentHead() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[24px] h-[616px] items-start pb-px pt-[25px] px-[25px] relative rounded-[14px] shrink-0 w-[471px]" data-name="DepartmentHead">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container30 />
      <Container31 />
      <Container33 />
      <Container40 />
    </div>
  );
}

function Container43() {
  return <div className="bg-[#00bc7d] rounded-[33554400px] shrink-0 size-[8px]" data-name="Container" />;
}

function Heading6() {
  return (
    <div className="flex-[1_0_0] h-[27px] min-h-px min-w-px relative" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[27px] left-0 text-[#101828] text-[18px] top-[-2px]">Department Details</p>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="h-[27px] relative shrink-0 w-[175.188px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container43 />
        <Heading6 />
      </div>
    </div>
  );
}

function Icon33() {
  return (
    <div className="absolute left-[13px] size-[16px] top-[9.5px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M5.33333 1.33333V4" id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 1.33333V4" id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1d4e9a00} id="Vector_3" stroke="var(--stroke-0, #99A1AF)" strokeWidth="1.33333" />
          <path d="M2 6.66667H14" id="Vector_4" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button14() {
  return (
    <div className="bg-[#f9fafb] h-[35px] relative rounded-[10px] shrink-0 w-[101.531px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Icon33 />
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[63px] not-italic text-[#4a5565] text-[14px] text-center top-[6px]">Monthly</p>
    </div>
  );
}

function Text19() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[13px] not-italic text-[#4a5565] text-[16px] text-center top-[-2px]">Edit</p>
      </div>
    </div>
  );
}

function Icon34() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_2069_3285)" id="Icon">
          <path d={svgPaths.p1959cc00} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
        <defs>
          <clipPath id="clip0_2069_3285">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button15() {
  return (
    <div className="content-stretch flex gap-[8px] h-[35px] items-center px-[17px] py-px relative rounded-[10px] shrink-0 w-[85px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Text19 />
      <Icon34 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="relative shrink-0 w-[498.172px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center justify-end relative w-full">
        <Button14 />
        <Button15 />
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex h-[35px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container42 />
      <Frame10 />
    </div>
  );
}

function Container45() {
  return (
    <div className="bg-[rgba(0,188,125,0.13)] relative rounded-[33554400px] shrink-0 size-[56px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[48px] not-italic relative shrink-0 text-[#0a0a0a] text-[32px]">❤️</p>
      </div>
    </div>
  );
}

function Heading7() {
  return (
    <div className="absolute h-[24px] left-0 top-0 w-[805px]" data-name="Heading 4">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[16px] top-[-2px]">Cardiology</p>
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="absolute h-[45.5px] left-0 top-[32px] w-[805px]" data-name="Paragraph">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[22.75px] left-0 text-[#4a5565] text-[14px] top-[-2px] w-[780px] whitespace-pre-wrap">I am Pleased to be part of the Northwest Ohio Community since 2012. I provide Cardiologist Surgeon, medical and medication management.</p>
    </div>
  );
}

function Icon35() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p28b0a6c0} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p2f10900} id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6.66667 6H5.33333" id="Vector_3" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 8.66667H5.33333" id="Vector_4" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 11.3333H5.33333" id="Vector_5" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="h-[18px] relative shrink-0 w-[94.438px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Jost:Regular',sans-serif] font-normal h-[17px] justify-center leading-[0] left-0 text-[#99a1af] text-[12px] top-[8.5px] w-[95px]">
          <p className="leading-[18px] whitespace-pre-wrap">Patient Complaint</p>
        </div>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex gap-[8px] h-[18px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon35 />
      <Paragraph10 />
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[21px] left-0 text-[#001200] text-[14px] top-[-1px]">Pain in Abdominal region</p>
    </div>
  );
}

function Container48() {
  return (
    <div className="absolute bg-[#f9fafb] content-stretch flex flex-col gap-[12px] h-[93px] items-start left-0 p-[16px] rounded-[10px] top-0 w-[286px]" data-name="Container">
      <Container49 />
      <Paragraph11 />
    </div>
  );
}

function Icon36() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M8.33333 10H11.6667" id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8.33333 6.66667H11.6667" id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p124f5700} id="Vector_3" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p91828dc} id="Vector_4" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p2af3f500} id="Vector_5" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="h-[18px] relative shrink-0 w-[59.016px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[18px] left-0 text-[#99a1af] text-[12px] top-[-1px]">Flore/Ward</p>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="content-stretch flex gap-[8px] h-[18px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon36 />
      <Paragraph12 />
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[21px] left-0 text-[#101828] text-[14px] top-[-1px]">Floor 32, Ward 11</p>
    </div>
  );
}

function Container50() {
  return (
    <div className="absolute bg-[#f9fafb] content-stretch flex flex-col gap-[8px] h-[93px] items-center justify-center left-[313px] p-[16px] rounded-[10px] top-0 w-[285px]" data-name="Container">
      <Container51 />
      <Paragraph13 />
    </div>
  );
}

function Icon37() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M5.33333 1.33333V4" id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 1.33333V4" id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1d4e9a00} id="Vector_3" stroke="var(--stroke-0, #99A1AF)" strokeWidth="1.33333" />
          <path d="M2 6.66667H14" id="Vector_4" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Paragraph14() {
  return (
    <div className="h-[18px] relative shrink-0 w-[83.109px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[18px] left-0 not-italic text-[#99a1af] text-[12px] top-[-1px]">Admission Date</p>
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex gap-[8px] h-[18px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon37 />
      <Paragraph14 />
    </div>
  );
}

function Paragraph15() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#101828] text-[14px] top-[-1px]">24/10/2023</p>
    </div>
  );
}

function Container52() {
  return (
    <div className="absolute bg-[#f9fafb] content-stretch flex flex-col gap-[8px] h-[93px] items-center justify-center left-[625px] p-[16px] rounded-[10px] top-0 w-[286px]" data-name="Container">
      <Container53 />
      <Paragraph15 />
    </div>
  );
}

function Container47() {
  return (
    <div className="absolute h-[93px] left-0 top-[93px] w-[911px]" data-name="Container">
      <Container48 />
      <Container50 />
      <Container52 />
    </div>
  );
}

function Container46() {
  return (
    <div className="flex-[1_0_0] h-[186px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Heading7 />
        <Paragraph9 />
        <Container47 />
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex gap-[16px] h-[214px] items-start relative shrink-0 w-full" data-name="Container">
      <Container45 />
      <Container46 />
    </div>
  );
}

function DepartmentDetails() {
  return (
    <div className="bg-white h-[299px] relative rounded-[14px] shrink-0 w-full" data-name="DepartmentDetails">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[25px] relative size-full">
        <Container41 />
        <Container44 />
      </div>
    </div>
  );
}

function Heading8() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[16px] top-[-2px]">Reviews</p>
    </div>
  );
}

function Text20() {
  return (
    <div className="h-[21px] relative shrink-0 w-[9.031px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[14px] text-white top-[-1px]">A</p>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[40px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(0, 188, 125) 0%, rgb(224, 119, 59) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Text20 />
      </div>
    </div>
  );
}

function Heading9() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[21px] left-0 text-[#101828] text-[14px] top-[-1px]">Annette Black</p>
    </div>
  );
}

function Paragraph16() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[18px] left-0 text-[#99a1af] text-[12px] top-[-1px]">13 Oct 2024</p>
    </div>
  );
}

function Container58() {
  return (
    <div className="flex-[1_0_0] h-[39px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Heading9 />
        <Paragraph16 />
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="content-stretch flex gap-[12px] h-[40px] items-center relative shrink-0 w-full" data-name="Container">
      <Container57 />
      <Container58 />
    </div>
  );
}

function Icon38() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pfe57700} fill="var(--fill-0, #FBBF24)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon39() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pfe57700} fill="var(--fill-0, #FBBF24)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon40() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pfe57700} fill="var(--fill-0, #FBBF24)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon41() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pfe57700} fill="var(--fill-0, #FBBF24)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon42() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pfe57700} fill="var(--fill-0, #FBBF24)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex gap-[2px] h-[16px] items-start relative shrink-0 w-full" data-name="Container">
      <Icon38 />
      <Icon39 />
      <Icon40 />
      <Icon41 />
      <Icon42 />
    </div>
  );
}

function Paragraph17() {
  return (
    <div className="h-[105.625px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[21.125px] left-0 text-[#4a5565] text-[13px] top-[-0.81px] w-[277px] whitespace-pre-wrap">{`NextGen's dedication to sustainability and ethical practices resonates strongly.With today's consumers, positioning the brand as a responsible choice in the fashion world.`}</p>
    </div>
  );
}

function Container55() {
  return (
    <div className="bg-[#f9fafb] content-stretch flex flex-col gap-[12px] h-[201px] items-start p-[16px] relative rounded-[10px] shrink-0 w-[312px]" data-name="Container">
      <Container56 />
      <Container59 />
      <Paragraph17 />
    </div>
  );
}

function Text21() {
  return (
    <div className="h-[21px] relative shrink-0 w-[6.594px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[14px] text-white top-[-1px]">L</p>
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[40px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(0, 188, 121) 0%, rgb(224, 119, 59) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Text21 />
      </div>
    </div>
  );
}

function Heading10() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[21px] left-0 text-[#101828] text-[14px] top-[-1px]">Leslie Alexander</p>
    </div>
  );
}

function Paragraph18() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[18px] left-0 text-[#99a1af] text-[12px] top-[-1px]">13 Oct 2024</p>
    </div>
  );
}

function Container63() {
  return (
    <div className="flex-[1_0_0] h-[39px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Heading10 />
        <Paragraph18 />
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="content-stretch flex gap-[12px] h-[40px] items-center relative shrink-0 w-full" data-name="Container">
      <Container62 />
      <Container63 />
    </div>
  );
}

function Icon43() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pfe57700} fill="var(--fill-0, #FBBF24)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon44() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pfe57700} fill="var(--fill-0, #FBBF24)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon45() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pfe57700} fill="var(--fill-0, #FBBF24)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon46() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pfe57700} fill="var(--fill-0, #FBBF24)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon47() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pfe57700} fill="var(--fill-0, #FBBF24)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container64() {
  return (
    <div className="content-stretch flex gap-[2px] h-[16px] items-start relative shrink-0 w-full" data-name="Container">
      <Icon43 />
      <Icon44 />
      <Icon45 />
      <Icon46 />
      <Icon47 />
    </div>
  );
}

function Paragraph19() {
  return (
    <div className="h-[105.625px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[21.125px] left-0 text-[#4a5565] text-[13px] top-[-0.81px] w-[277px] whitespace-pre-wrap">{`NextGen's dedication to sustainability and ethical practices resonates strongly.With today's consumers, positioning the brand as a responsible choice in the fashion world.`}</p>
    </div>
  );
}

function Container60() {
  return (
    <div className="bg-[#f9fafb] content-stretch flex flex-col gap-[12px] h-[201px] items-start p-[16px] relative rounded-[10px] shrink-0 w-[313px]" data-name="Container">
      <Container61 />
      <Container64 />
      <Paragraph19 />
    </div>
  );
}

function Text22() {
  return (
    <div className="h-[21px] relative shrink-0 w-[9.031px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[14px] text-white top-[-1px]">A</p>
      </div>
    </div>
  );
}

function Container67() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[40px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(0, 188, 125) 0%, rgb(224, 119, 59) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Text22 />
      </div>
    </div>
  );
}

function Heading11() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[21px] left-0 text-[#101828] text-[14px] top-[-1px]">Alex Mathio</p>
    </div>
  );
}

function Paragraph20() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[18px] left-0 text-[#99a1af] text-[12px] top-[-1px]">13 Oct 2024</p>
    </div>
  );
}

function Container68() {
  return (
    <div className="flex-[1_0_0] h-[39px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Heading11 />
        <Paragraph20 />
      </div>
    </div>
  );
}

function Container66() {
  return (
    <div className="content-stretch flex gap-[12px] h-[40px] items-center relative shrink-0 w-full" data-name="Container">
      <Container67 />
      <Container68 />
    </div>
  );
}

function Icon48() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pfe57700} fill="var(--fill-0, #FBBF24)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon49() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pfe57700} fill="var(--fill-0, #FBBF24)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon50() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pfe57700} fill="var(--fill-0, #FBBF24)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon51() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pfe57700} fill="var(--fill-0, #FBBF24)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon52() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pfe57700} fill="var(--fill-0, #FBBF24)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container69() {
  return (
    <div className="content-stretch flex gap-[2px] h-[16px] items-start relative shrink-0 w-full" data-name="Container">
      <Icon48 />
      <Icon49 />
      <Icon50 />
      <Icon51 />
      <Icon52 />
    </div>
  );
}

function Paragraph21() {
  return (
    <div className="h-[21.125px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[21.125px] left-0 text-[#4a5565] text-[13px] top-[-1px]">{`NextGen's dedication to sustainability wi`}</p>
    </div>
  );
}

function Container65() {
  return (
    <div className="bg-[#f9fafb] content-stretch flex flex-col gap-[12px] h-[201px] items-start p-[16px] relative rounded-[10px] shrink-0 w-[312px]" data-name="Container">
      <Container66 />
      <Container69 />
      <Paragraph21 />
    </div>
  );
}

function Container54() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-name="Container">
      <Container55 />
      <Container60 />
      <Container65 />
    </div>
  );
}

function ReviewsSection() {
  return (
    <div className="bg-white relative rounded-[14px] shrink-0 w-full" data-name="ReviewsSection">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[25px] relative w-full">
        <Heading8 />
        <Container54 />
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[25px] items-start left-0 top-0 w-[1035px]">
      <DepartmentDetails />
      <ReviewsSection />
    </div>
  );
}

function Frame5() {
  return (
    <div className="h-[616px] relative shrink-0 w-[1033px]">
      <Frame6 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0">
      <DepartmentHead />
      <Frame5 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[1041px] items-start relative shrink-0 w-[1528px]">
      <Container16 />
      <Container18 />
      <Frame7 />
    </div>
  );
}

function Frame() {
  return (
    <div className="h-[1090px] relative rounded-[12px] shrink-0 w-full" data-name="frame">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="content-stretch flex flex-col items-start p-[25px] relative size-full">
        <Frame4 />
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-[1576px]">
      <Container14 />
      <Frame />
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[288px] px-[28px] py-[25px] top-[64px]">
      <Frame8 />
    </div>
  );
}

export default function DepartmentView() {
  return (
    <div className="bg-white relative size-full" data-name="Department View">
      <Sidebar />
      <div className="absolute bottom-0 h-[1283px] left-[288px] pointer-events-none top-0">
        <TopBar />
      </div>
      <Frame9 />
    </div>
  );
}