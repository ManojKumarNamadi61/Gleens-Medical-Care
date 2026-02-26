import svgPaths from "./svg-6nqg267zcu";
import imgImageDoctor from "figma:asset/157ba9dff9a59f2795ecedc027218b6a143ffb56.png";
import imgImageDoctor1 from "figma:asset/38a206fb8e8ae67f2c21bf285ae485abe38d6454.png";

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
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[16px] text-center text-white">Add New Department</p>
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="bg-[#e0773b] content-stretch flex gap-[8px] h-[40px] items-center px-[12px] relative rounded-[10px] shrink-0 w-[206px]" data-name="Button">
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

function Text17() {
  return (
    <div className="h-[42px] relative shrink-0 w-[38.453px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Arial:Regular',sans-serif] justify-center leading-[0] left-[19.23px] not-italic text-[#001200] text-[28px] text-center top-[21px] w-[38px]">
          <p className="leading-[42px] whitespace-pre-wrap">❤️</p>
        </div>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="bg-[#e8f5f1] content-stretch flex items-center justify-center pr-[0.016px] relative rounded-[12px] shrink-0 size-[56px]" data-name="Container">
      <Text17 />
    </div>
  );
}

function Icon23() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-3/4 left-[45.83%] right-[45.83%] top-[16.67%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[16.67%] left-[45.83%] right-[45.83%] top-3/4" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button9() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] px-[4px] relative rounded-[6px] shrink-0 size-[28px]" data-name="Button">
      <Icon23 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Container18 />
      <Button9 />
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Jost:Medium',sans-serif] font-medium leading-[24px] left-0 text-[#101828] text-[16px] top-[-2px]">Cardiology</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[57px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Jost:Regular',sans-serif] font-normal h-[59px] justify-center leading-[0] left-0 text-[#4a5565] text-[16px] top-[27.5px] w-[371px]">
        <p className="leading-[24px] whitespace-pre-wrap">Focuses on diagnosis and treatment of heart-related conditions, arrhythmias, and cardiovascular diseases.</p>
      </div>
    </div>
  );
}

function ImageDoctor() {
  return (
    <div className="absolute left-0 rounded-[33554400px] size-[32px] top-0" data-name="Image (Doctor)">
      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[33554400px] size-full" src={imgImageDoctor} />
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 rounded-[33554400px]" />
    </div>
  );
}

function ImageDoctor1() {
  return (
    <div className="absolute left-[24px] rounded-[33554400px] size-[32px] top-0" data-name="Image (Doctor)">
      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[33554400px] size-full" src={imgImageDoctor1} />
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 rounded-[33554400px]" />
    </div>
  );
}

function Container21() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid pointer-events-none relative size-full">
        <ImageDoctor />
        <ImageDoctor1 />
      </div>
    </div>
  );
}

function Text18() {
  return (
    <div className="h-[24px] relative shrink-0 w-[28.203px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-[13.61px] text-[12px] text-center text-white top-0 w-[29px] whitespace-pre-wrap">+10</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="bg-[#00bc7d] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.016px] relative size-full">
        <Text18 />
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[32px] relative shrink-0 w-[76px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container21 />
        <Container22 />
      </div>
    </div>
  );
}

function Button10() {
  return (
    <div className="h-[24px] relative shrink-0 w-[82px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[40px] not-italic text-[#4a5565] text-[16px] text-center top-[-2px]">See Details</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container20 />
      <Button10 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame4 />
      <Heading2 />
      <Paragraph2 />
      <Container19 />
    </div>
  );
}

function DepartmentCard() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[25px] relative rounded-[16px] shrink-0 w-[493px]" data-name="DepartmentCard">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Frame5 />
    </div>
  );
}

function MaterialSymbolsNeurology({ className }: { className?: string }) {
  return (
    <div className={className || "relative shrink-0 size-[36px]"} data-name="material-symbols:neurology">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute inset-[12.5%]" data-name="Vector">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 27">
            <path d={svgPaths.p3ba51500} fill="var(--fill-0, #E0773B)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="bg-[#e8f5f1] content-stretch flex items-center justify-center pr-[0.016px] relative rounded-[12px] shrink-0 size-[56px]" data-name="Container">
      <MaterialSymbolsNeurology />
    </div>
  );
}

function Icon24() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-3/4 left-[45.83%] right-[45.83%] top-[16.67%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[16.67%] left-[45.83%] right-[45.83%] top-3/4" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button11() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] px-[4px] relative rounded-[6px] shrink-0 size-[28px]" data-name="Button">
      <Icon24 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Container23 />
      <Button11 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Jost:Medium',sans-serif] font-medium leading-[24px] left-0 text-[#101828] text-[16px] top-[-2px]">Neurology</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[57px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Jost:Regular',sans-serif] font-normal h-[59px] justify-center leading-[0] left-0 text-[#4a5565] text-[16px] top-[27.5px] w-[454px]">
        <p className="leading-[24px] whitespace-pre-wrap">Provides expert care for brain, spine, and nerve disorders including stroke, epilepsy, and neurodegenerative diseases.</p>
      </div>
    </div>
  );
}

function ImageDoctor2() {
  return (
    <div className="absolute left-0 rounded-[33554400px] size-[32px] top-0" data-name="Image (Doctor)">
      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[33554400px] size-full" src={imgImageDoctor} />
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 rounded-[33554400px]" />
    </div>
  );
}

function ImageDoctor3() {
  return (
    <div className="absolute left-[24px] rounded-[33554400px] size-[32px] top-0" data-name="Image (Doctor)">
      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[33554400px] size-full" src={imgImageDoctor1} />
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 rounded-[33554400px]" />
    </div>
  );
}

function Container26() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid pointer-events-none relative size-full">
        <ImageDoctor2 />
        <ImageDoctor3 />
      </div>
    </div>
  );
}

function Text19() {
  return (
    <div className="h-[24px] relative shrink-0 w-[28.203px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-[13.61px] text-[12px] text-center text-white top-0 w-[29px] whitespace-pre-wrap">+10</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="bg-[#00bc7d] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.016px] relative size-full">
        <Text19 />
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="h-[32px] relative shrink-0 w-[76px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container26 />
        <Container27 />
      </div>
    </div>
  );
}

function Button12() {
  return (
    <div className="h-[24px] relative shrink-0 w-[82px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[40px] not-italic text-[#4a5565] text-[16px] text-center top-[-2px]">See Details</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container25 />
      <Button12 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame8 />
      <Heading3 />
      <Paragraph3 />
      <Container24 />
    </div>
  );
}

function DepartmentCard1() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[25px] relative rounded-[16px] shrink-0 w-[494px]" data-name="DepartmentCard">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Frame7 />
    </div>
  );
}

function HealthiconsCardiologyOutline({ className }: { className?: string }) {
  return (
    <div className={className || "relative shrink-0 size-[36px]"} data-name="healthicons:cardiology-outline">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute inset-[10.42%]" data-name="Vector">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28.5 28.5">
            <path clipRule="evenodd" d={svgPaths.p3ce8c900} fill="var(--fill-0, #E0773B)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="bg-[#e8f5f1] content-stretch flex items-center justify-center pr-[0.016px] relative rounded-[12px] shrink-0 size-[56px]" data-name="Container">
      <HealthiconsCardiologyOutline />
    </div>
  );
}

function Icon25() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-3/4 left-[45.83%] right-[45.83%] top-[16.67%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[16.67%] left-[45.83%] right-[45.83%] top-3/4" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button13() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] px-[4px] relative rounded-[6px] shrink-0 size-[28px]" data-name="Button">
      <Icon25 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Container28 />
      <Button13 />
    </div>
  );
}

function Heading4() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Jost:Medium',sans-serif] font-medium leading-[24px] left-0 text-[#101828] text-[16px] top-[-2px]">Cardiology</p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[57px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Jost:Regular',sans-serif] font-normal h-[59px] justify-center leading-[0] left-0 text-[#4a5565] text-[16px] top-[27.5px] w-[458px]">
        <p className="leading-[24px] whitespace-pre-wrap">Delivers medical care for infants, children, and adolescents from birth to young adulthood.</p>
      </div>
    </div>
  );
}

function ImageDoctor4() {
  return (
    <div className="absolute left-0 rounded-[33554400px] size-[32px] top-0" data-name="Image (Doctor)">
      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[33554400px] size-full" src={imgImageDoctor} />
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 rounded-[33554400px]" />
    </div>
  );
}

function ImageDoctor5() {
  return (
    <div className="absolute left-[24px] rounded-[33554400px] size-[32px] top-0" data-name="Image (Doctor)">
      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[33554400px] size-full" src={imgImageDoctor1} />
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 rounded-[33554400px]" />
    </div>
  );
}

function Container31() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid pointer-events-none relative size-full">
        <ImageDoctor4 />
        <ImageDoctor5 />
      </div>
    </div>
  );
}

function Text20() {
  return (
    <div className="h-[24px] relative shrink-0 w-[28.203px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-[13.61px] text-[12px] text-center text-white top-0 w-[29px] whitespace-pre-wrap">+10</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="bg-[#00bc7d] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.016px] relative size-full">
        <Text20 />
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="h-[32px] relative shrink-0 w-[76px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container31 />
        <Container32 />
      </div>
    </div>
  );
}

function Button14() {
  return (
    <div className="h-[24px] relative shrink-0 w-[82px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[40px] not-italic text-[#4a5565] text-[16px] text-center top-[-2px]">See Details</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container30 />
      <Button14 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame13 />
      <Heading4 />
      <Paragraph4 />
      <Container29 />
    </div>
  );
}

function DepartmentCard2() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[25px] relative rounded-[16px] shrink-0 w-[493px]" data-name="DepartmentCard">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Frame12 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full">
      <DepartmentCard />
      <DepartmentCard1 />
      <DepartmentCard2 />
    </div>
  );
}

function MedicalIconDermatology({ className }: { className?: string }) {
  return (
    <div className={className || "relative shrink-0 size-[36px]"} data-name="medical-icon:dermatology">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute inset-[40.67%_41.07%_29.38%_33.64%]" data-name="Vector">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.10631 10.7841">
            <path d={svgPaths.p3039700} fill="var(--fill-0, #E0773B)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[0.88%_1.06%_0.49%_0.31%]" data-name="Vector">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35.5067 35.5067">
            <path d={svgPaths.p1665f000} fill="var(--fill-0, #E0773B)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[40.27%_28.07%_33.65%_58.38%]" data-name="Vector">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.87744 9.39094">
            <path d={svgPaths.p2eb87c00} fill="var(--fill-0, #E0773B)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="bg-[#e8f5f1] content-stretch flex items-center justify-center pr-[0.016px] relative rounded-[12px] shrink-0 size-[56px]" data-name="Container">
      <MedicalIconDermatology />
    </div>
  );
}

function Icon26() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-3/4 left-[45.83%] right-[45.83%] top-[16.67%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[16.67%] left-[45.83%] right-[45.83%] top-3/4" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button15() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] px-[4px] relative rounded-[6px] shrink-0 size-[28px]" data-name="Button">
      <Icon26 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Container33 />
      <Button15 />
    </div>
  );
}

function Heading5() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Jost:Medium',sans-serif] font-medium leading-[0] left-0 text-[#101828] text-[16px] top-[-2px]">
        <span className="leading-[24px]">Dermatolog</span>
        <span className="leading-[24px]">y</span>
      </p>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[57px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Jost:Regular',sans-serif] font-normal h-[59px] justify-center leading-[0] left-0 text-[#4a5565] text-[16px] top-[27.5px] w-[371px]">
        <p className="leading-[24px] whitespace-pre-wrap">Offers treatments for skin conditions, cosmetic dermatology, and skincare management.</p>
      </div>
    </div>
  );
}

function ImageDoctor6() {
  return (
    <div className="absolute left-0 rounded-[33554400px] size-[32px] top-0" data-name="Image (Doctor)">
      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[33554400px] size-full" src={imgImageDoctor} />
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 rounded-[33554400px]" />
    </div>
  );
}

function ImageDoctor7() {
  return (
    <div className="absolute left-[24px] rounded-[33554400px] size-[32px] top-0" data-name="Image (Doctor)">
      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[33554400px] size-full" src={imgImageDoctor1} />
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 rounded-[33554400px]" />
    </div>
  );
}

function Container36() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid pointer-events-none relative size-full">
        <ImageDoctor6 />
        <ImageDoctor7 />
      </div>
    </div>
  );
}

function Text21() {
  return (
    <div className="h-[24px] relative shrink-0 w-[28.203px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-[13.61px] text-[12px] text-center text-white top-0 w-[29px] whitespace-pre-wrap">+10</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="bg-[#00bc7d] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.016px] relative size-full">
        <Text21 />
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="h-[32px] relative shrink-0 w-[76px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container36 />
        <Container37 />
      </div>
    </div>
  );
}

function Button16() {
  return (
    <div className="h-[24px] relative shrink-0 w-[82px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[40px] not-italic text-[#4a5565] text-[16px] text-center top-[-2px]">See Details</p>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container35 />
      <Button16 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame16 />
      <Heading5 />
      <Paragraph5 />
      <Container34 />
    </div>
  );
}

function DepartmentCard3() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[25px] relative rounded-[16px] shrink-0 w-[493px]" data-name="DepartmentCard">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Frame15 />
    </div>
  );
}

function MaterialSymbolsGynecology({ className }: { className?: string }) {
  return (
    <div className={className || "relative shrink-0 size-[36px]"} data-name="material-symbols:gynecology">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute inset-[12.5%_4.17%_10.62%_4.17%]" data-name="Vector">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 27.675">
            <path d={svgPaths.p2072e580} fill="var(--fill-0, #E0773B)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="bg-[#e8f5f1] content-stretch flex items-center justify-center pr-[0.016px] relative rounded-[12px] shrink-0 size-[56px]" data-name="Container">
      <MaterialSymbolsGynecology />
    </div>
  );
}

function Icon27() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-3/4 left-[45.83%] right-[45.83%] top-[16.67%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[16.67%] left-[45.83%] right-[45.83%] top-3/4" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button17() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] px-[4px] relative rounded-[6px] shrink-0 size-[28px]" data-name="Button">
      <Icon27 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Container38 />
      <Button17 />
    </div>
  );
}

function Heading6() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Jost:Medium',sans-serif] font-medium leading-[0] left-0 text-[#101828] text-[16px] top-[-2px]">
        <span className="leading-[24px]">Gynecolog</span>
        <span className="leading-[24px]">y</span>
      </p>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[57px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Jost:Regular',sans-serif] font-normal h-[59px] justify-center leading-[0] left-0 text-[#4a5565] text-[16px] top-[27.5px] w-[454px]">
        <p className="leading-[24px] whitespace-pre-wrap">Cares for issues related to menstruation, fertility, pregnancy, and menopause.</p>
      </div>
    </div>
  );
}

function ImageDoctor8() {
  return (
    <div className="absolute left-0 rounded-[33554400px] size-[32px] top-0" data-name="Image (Doctor)">
      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[33554400px] size-full" src={imgImageDoctor} />
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 rounded-[33554400px]" />
    </div>
  );
}

function ImageDoctor9() {
  return (
    <div className="absolute left-[24px] rounded-[33554400px] size-[32px] top-0" data-name="Image (Doctor)">
      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[33554400px] size-full" src={imgImageDoctor1} />
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 rounded-[33554400px]" />
    </div>
  );
}

function Container41() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid pointer-events-none relative size-full">
        <ImageDoctor8 />
        <ImageDoctor9 />
      </div>
    </div>
  );
}

function Text22() {
  return (
    <div className="h-[24px] relative shrink-0 w-[28.203px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-[13.61px] text-[12px] text-center text-white top-0 w-[29px] whitespace-pre-wrap">+10</p>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="bg-[#00bc7d] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.016px] relative size-full">
        <Text22 />
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="h-[32px] relative shrink-0 w-[76px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container41 />
        <Container42 />
      </div>
    </div>
  );
}

function Button18() {
  return (
    <div className="h-[24px] relative shrink-0 w-[82px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[40px] not-italic text-[#4a5565] text-[16px] text-center top-[-2px]">See Details</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container40 />
      <Button18 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame18 />
      <Heading6 />
      <Paragraph6 />
      <Container39 />
    </div>
  );
}

function DepartmentCard4() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[25px] relative rounded-[16px] shrink-0 w-[494px]" data-name="DepartmentCard">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Frame17 />
    </div>
  );
}

function MdiRadiologyBox({ className }: { className?: string }) {
  return (
    <div className={className || "relative shrink-0 size-[36px]"} data-name="mdi:radiology-box">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute inset-[12.5%]" data-name="Vector">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 27">
            <path d={svgPaths.p1202fd80} fill="var(--fill-0, #E0773B)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="bg-[#e8f5f1] content-stretch flex items-center justify-center pr-[0.016px] relative rounded-[12px] shrink-0 size-[56px]" data-name="Container">
      <MdiRadiologyBox />
    </div>
  );
}

function Icon28() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-3/4 left-[45.83%] right-[45.83%] top-[16.67%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[16.67%] left-[45.83%] right-[45.83%] top-3/4" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button19() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] px-[4px] relative rounded-[6px] shrink-0 size-[28px]" data-name="Button">
      <Icon28 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Container43 />
      <Button19 />
    </div>
  );
}

function Heading7() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Jost:Medium',sans-serif] font-medium leading-[0] left-0 text-[#101828] text-[16px] top-[-2px]">
        <span className="leading-[24px]">Radiolog</span>
        <span className="leading-[24px]">y</span>
      </p>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="h-[57px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Jost:Regular',sans-serif] font-normal h-[59px] justify-center leading-[0] left-0 text-[#4a5565] text-[16px] top-[27.5px] w-[458px]">
        <p className="leading-[24px] whitespace-pre-wrap">Performs diagnostic imaging tests like X-rays, MRIs, CT scans, and ultrasounds.</p>
      </div>
    </div>
  );
}

function ImageDoctor10() {
  return (
    <div className="absolute left-0 rounded-[33554400px] size-[32px] top-0" data-name="Image (Doctor)">
      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[33554400px] size-full" src={imgImageDoctor} />
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 rounded-[33554400px]" />
    </div>
  );
}

function ImageDoctor11() {
  return (
    <div className="absolute left-[24px] rounded-[33554400px] size-[32px] top-0" data-name="Image (Doctor)">
      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[33554400px] size-full" src={imgImageDoctor1} />
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 rounded-[33554400px]" />
    </div>
  );
}

function Container46() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid pointer-events-none relative size-full">
        <ImageDoctor10 />
        <ImageDoctor11 />
      </div>
    </div>
  );
}

function Text23() {
  return (
    <div className="h-[24px] relative shrink-0 w-[28.203px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-[13.61px] text-[12px] text-center text-white top-0 w-[29px] whitespace-pre-wrap">+10</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="bg-[#00bc7d] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.016px] relative size-full">
        <Text23 />
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="h-[32px] relative shrink-0 w-[76px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container46 />
        <Container47 />
      </div>
    </div>
  );
}

function Button20() {
  return (
    <div className="h-[24px] relative shrink-0 w-[82px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[40px] not-italic text-[#4a5565] text-[16px] text-center top-[-2px]">See Details</p>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container45 />
      <Button20 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame20 />
      <Heading7 />
      <Paragraph7 />
      <Container44 />
    </div>
  );
}

function DepartmentCard5() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[25px] relative rounded-[16px] shrink-0 w-[493px]" data-name="DepartmentCard">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Frame19 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full">
      <DepartmentCard3 />
      <DepartmentCard4 />
      <DepartmentCard5 />
    </div>
  );
}

function HealthiconsOrthopaedics({ className }: { className?: string }) {
  return (
    <div className={className || "relative shrink-0 size-[36px]"} data-name="healthicons:orthopaedics">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute inset-[12.5%]" data-name="Vector">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 27">
            <path clipRule="evenodd" d={svgPaths.p33264df0} fill="var(--fill-0, #E0773B)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="bg-[#e8f5f1] content-stretch flex items-center justify-center pr-[0.016px] relative rounded-[12px] shrink-0 size-[56px]" data-name="Container">
      <HealthiconsOrthopaedics />
    </div>
  );
}

function Icon29() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-3/4 left-[45.83%] right-[45.83%] top-[16.67%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[16.67%] left-[45.83%] right-[45.83%] top-3/4" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button21() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] px-[4px] relative rounded-[6px] shrink-0 size-[28px]" data-name="Button">
      <Icon29 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Container48 />
      <Button21 />
    </div>
  );
}

function Heading8() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Jost:Medium',sans-serif] font-medium leading-[24px] left-0 text-[#101828] text-[16px] top-[-2px]">Orthopaedics</p>
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="h-[57px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Jost:Regular',sans-serif] font-normal h-[59px] justify-center leading-[0] left-0 text-[#4a5565] text-[16px] top-[27.5px] w-[371px]">
        <p className="leading-[24px] whitespace-pre-wrap">Specializes in injuries and disorders of the skeletal system and associated muscles, joints, and ligaments.</p>
      </div>
    </div>
  );
}

function ImageDoctor12() {
  return (
    <div className="absolute left-0 rounded-[33554400px] size-[32px] top-0" data-name="Image (Doctor)">
      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[33554400px] size-full" src={imgImageDoctor} />
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 rounded-[33554400px]" />
    </div>
  );
}

function ImageDoctor13() {
  return (
    <div className="absolute left-[24px] rounded-[33554400px] size-[32px] top-0" data-name="Image (Doctor)">
      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[33554400px] size-full" src={imgImageDoctor1} />
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 rounded-[33554400px]" />
    </div>
  );
}

function Container51() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid pointer-events-none relative size-full">
        <ImageDoctor12 />
        <ImageDoctor13 />
      </div>
    </div>
  );
}

function Text24() {
  return (
    <div className="h-[24px] relative shrink-0 w-[28.203px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-[13.61px] text-[12px] text-center text-white top-0 w-[29px] whitespace-pre-wrap">+10</p>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="bg-[#00bc7d] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.016px] relative size-full">
        <Text24 />
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="h-[32px] relative shrink-0 w-[76px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container51 />
        <Container52 />
      </div>
    </div>
  );
}

function Button22() {
  return (
    <div className="h-[24px] relative shrink-0 w-[82px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[40px] not-italic text-[#4a5565] text-[16px] text-center top-[-2px]">See Details</p>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container50 />
      <Button22 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame23 />
      <Heading8 />
      <Paragraph8 />
      <Container49 />
    </div>
  );
}

function DepartmentCard6() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[25px] relative rounded-[16px] shrink-0 w-[493px]" data-name="DepartmentCard">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Frame22 />
    </div>
  );
}

function MaterialSymbolsGastroenterology({ className }: { className?: string }) {
  return (
    <div className={className || "relative shrink-0 size-[36px]"} data-name="material-symbols:gastroenterology">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute inset-[8.33%_12.5%]" data-name="Vector">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 30">
            <path d={svgPaths.p3b725e80} fill="var(--fill-0, #E0773B)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="bg-[#e8f5f1] content-stretch flex items-center justify-center pr-[0.016px] relative rounded-[12px] shrink-0 size-[56px]" data-name="Container">
      <MaterialSymbolsGastroenterology />
    </div>
  );
}

function Icon30() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-3/4 left-[45.83%] right-[45.83%] top-[16.67%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[16.67%] left-[45.83%] right-[45.83%] top-3/4" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button23() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] px-[4px] relative rounded-[6px] shrink-0 size-[28px]" data-name="Button">
      <Icon30 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Container53 />
      <Button23 />
    </div>
  );
}

function Heading9() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Jost:Medium',sans-serif] font-medium leading-[0] left-0 text-[#101828] text-[16px] top-[-2px]">
        <span className="leading-[24px]">Gastroenterolog</span>
        <span className="leading-[24px]">y</span>
      </p>
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="h-[57px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Jost:Regular',sans-serif] font-normal h-[59px] justify-center leading-[0] left-0 text-[#4a5565] text-[16px] top-[27.5px] w-[454px]">
        <p className="whitespace-pre-wrap">
          <span className="leading-[24px]">{`Provides `}</span>
          <span className="font-['Jost:Regular',sans-serif] font-normal leading-[24px]">Treats disorders of the stomach, intestines, liver, and pancreas.</span>
        </p>
      </div>
    </div>
  );
}

function ImageDoctor14() {
  return (
    <div className="absolute left-0 rounded-[33554400px] size-[32px] top-0" data-name="Image (Doctor)">
      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[33554400px] size-full" src={imgImageDoctor} />
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 rounded-[33554400px]" />
    </div>
  );
}

function ImageDoctor15() {
  return (
    <div className="absolute left-[24px] rounded-[33554400px] size-[32px] top-0" data-name="Image (Doctor)">
      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[33554400px] size-full" src={imgImageDoctor1} />
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 rounded-[33554400px]" />
    </div>
  );
}

function Container56() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid pointer-events-none relative size-full">
        <ImageDoctor14 />
        <ImageDoctor15 />
      </div>
    </div>
  );
}

function Text25() {
  return (
    <div className="h-[24px] relative shrink-0 w-[28.203px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-[13.61px] text-[12px] text-center text-white top-0 w-[29px] whitespace-pre-wrap">+10</p>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="bg-[#00bc7d] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.016px] relative size-full">
        <Text25 />
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div className="h-[32px] relative shrink-0 w-[76px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container56 />
        <Container57 />
      </div>
    </div>
  );
}

function Button24() {
  return (
    <div className="h-[24px] relative shrink-0 w-[82px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[40px] not-italic text-[#4a5565] text-[16px] text-center top-[-2px]">See Details</p>
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container55 />
      <Button24 />
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame25 />
      <Heading9 />
      <Paragraph9 />
      <Container54 />
    </div>
  );
}

function DepartmentCard7() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[25px] relative rounded-[16px] shrink-0 w-[494px]" data-name="DepartmentCard">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Frame24 />
    </div>
  );
}

function MdiMedicine({ className }: { className?: string }) {
  return (
    <div className={className || "relative shrink-0 size-[36px]"} data-name="mdi:medicine">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute inset-[12.5%_8.28%]" data-name="Vector">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30.0415 27">
            <path d={svgPaths.p31b9fe00} fill="var(--fill-0, #E0773B)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container58() {
  return (
    <div className="bg-[#e8f5f1] content-stretch flex items-center justify-center pr-[0.016px] relative rounded-[12px] shrink-0 size-[56px]" data-name="Container">
      <MdiMedicine />
    </div>
  );
}

function Icon31() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-3/4 left-[45.83%] right-[45.83%] top-[16.67%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[16.67%] left-[45.83%] right-[45.83%] top-3/4" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button25() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] px-[4px] relative rounded-[6px] shrink-0 size-[28px]" data-name="Button">
      <Icon31 />
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Container58 />
      <Button25 />
    </div>
  );
}

function Heading10() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Jost:Medium',sans-serif] font-medium leading-[24px] left-0 text-[#101828] text-[16px] top-[-2px]">General Medicine</p>
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="h-[57px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Jost:Regular',sans-serif] font-normal h-[59px] justify-center leading-[0] left-0 text-[#4a5565] text-[16px] top-[27.5px] w-[458px]">
        <p className="leading-[24px] whitespace-pre-wrap">Manages routine check-ups, chronic conditions, and preventive healthcare.</p>
      </div>
    </div>
  );
}

function ImageDoctor16() {
  return (
    <div className="absolute left-0 rounded-[33554400px] size-[32px] top-0" data-name="Image (Doctor)">
      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[33554400px] size-full" src={imgImageDoctor} />
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 rounded-[33554400px]" />
    </div>
  );
}

function ImageDoctor17() {
  return (
    <div className="absolute left-[24px] rounded-[33554400px] size-[32px] top-0" data-name="Image (Doctor)">
      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[33554400px] size-full" src={imgImageDoctor1} />
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 rounded-[33554400px]" />
    </div>
  );
}

function Container61() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid pointer-events-none relative size-full">
        <ImageDoctor16 />
        <ImageDoctor17 />
      </div>
    </div>
  );
}

function Text26() {
  return (
    <div className="h-[24px] relative shrink-0 w-[28.203px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-[13.61px] text-[12px] text-center text-white top-0 w-[29px] whitespace-pre-wrap">+10</p>
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="bg-[#00bc7d] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.016px] relative size-full">
        <Text26 />
      </div>
    </div>
  );
}

function Container60() {
  return (
    <div className="h-[32px] relative shrink-0 w-[76px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container61 />
        <Container62 />
      </div>
    </div>
  );
}

function Button26() {
  return (
    <div className="h-[24px] relative shrink-0 w-[82px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[40px] not-italic text-[#4a5565] text-[16px] text-center top-[-2px]">See Details</p>
      </div>
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container60 />
      <Button26 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame27 />
      <Heading10 />
      <Paragraph10 />
      <Container59 />
    </div>
  );
}

function DepartmentCard8() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[25px] relative rounded-[16px] shrink-0 w-[493px]" data-name="DepartmentCard">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Frame26 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full">
      <DepartmentCard6 />
      <DepartmentCard7 />
      <DepartmentCard8 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
      <Frame6 />
      <Frame14 />
      <Frame21 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[894px] items-start relative shrink-0 w-[1528px]">
      <Container16 />
      <Frame9 />
    </div>
  );
}

function Frame() {
  return (
    <div className="h-[935px] relative rounded-[12px] shrink-0 w-full" data-name="frame">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="content-stretch flex flex-col items-start px-[19px] py-[25px] relative size-full">
        <Frame10 />
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[32px] h-[991px] items-start left-[28px] top-[25px] w-[1576px]">
      <Container14 />
      <Frame />
    </div>
  );
}

function Content() {
  return (
    <div className="absolute h-[1016px] left-[288px] top-[64px] w-[1632px]" data-name="content">
      <div className="absolute bg-white h-[1016px] left-0 top-0 w-[1632px]" data-name="cover" />
      <Frame11 />
    </div>
  );
}

export default function DepartmentList() {
  return (
    <div className="bg-white relative size-full" data-name="Department List">
      <Sidebar />
      <div className="absolute bottom-0 h-[1080px] left-[288px] pointer-events-none top-0">
        <TopBar />
      </div>
      <Content />
    </div>
  );
}