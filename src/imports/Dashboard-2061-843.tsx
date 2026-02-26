import svgPaths from "./svg-7wpmeigphv";
import imgContainer from "figma:asset/f5da0f4437e884085f758ad54801c3c6968eecd4.png";
import imgVector from "figma:asset/5db6728de1fe566a9c0117532091e0e723bb9bd9.png";
import imgVector1 from "figma:asset/abd1f249274b184d93b813476bfba1da83fba1b1.png";
import imgVector2 from "figma:asset/bdda8f02805fe2de6728269360160e14fabe49a8.png";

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
        <p className="absolute font-['Consolas:Regular','Noto_Sans:Regular',sans-serif] h-[13px] leading-[16px] left-[8.11px] text-[#0a0a0a] text-[12px] top-[4px] w-[10px] whitespace-pre-wrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100, 'wght' 400" }}>
          ⌘
        </p>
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

function Frame() {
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
          <path d={svgPaths.p1fc96a00} id="Vector" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p33089d00} id="Vector_2" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p49cfa80} id="Vector_3" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p1cfbf300} id="Vector_4" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[24px] relative shrink-0 w-[77.109px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#e0773b] text-[16px] top-[-2px]">Dashboard</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="bg-[#ecfdf5] h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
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
    <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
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

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] h-[703px] items-center relative shrink-0 w-full">
      <Frame />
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
        <Frame1 />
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

function Icon13() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M8 1.33333V14.6667" id="Vector" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p5120400} id="Vector_2" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container14() {
  return (
    <div className="bg-[#cbfbf1] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon13 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#001200] text-[16px] top-[-2px]">Billing Insights</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[32px] relative shrink-0 w-[142.203px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container14 />
        <Heading1 />
      </div>
    </div>
  );
}

function Icon14() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[45.83%] left-3/4 right-[16.67%] top-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[45.83%] left-[16.67%] right-3/4 top-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon14 />
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container13 />
      <Button1 />
    </div>
  );
}

function Container19() {
  return <div className="bg-[#10b981] rounded-[33554400px] shrink-0 size-[8px]" data-name="Container" />;
}

function Text13() {
  return (
    <div className="flex-[1_0_0] h-[16px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px]">Consultation</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[16px] relative shrink-0 w-[83.016px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container19 />
        <Text13 />
      </div>
    </div>
  );
}

function Text14() {
  return (
    <div className="h-[16px] relative shrink-0 w-[66px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#4a5565] text-[12px]">$63,022.00</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="h-[16px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[2px] relative size-full">
          <Container18 />
          <Text14 />
        </div>
      </div>
    </div>
  );
}

function Container22() {
  return <div className="bg-[#f59e0b] rounded-[33554400px] shrink-0 size-[8px]" data-name="Container" />;
}

function Text15() {
  return (
    <div className="flex-[1_0_0] h-[16px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px]">Surgery</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="h-[16px] relative shrink-0 w-[56.672px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container22 />
        <Text15 />
      </div>
    </div>
  );
}

function Text16() {
  return (
    <div className="h-[16px] relative shrink-0 w-[65px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#4a5565] text-[12px]">$32,525.00</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[16px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[2px] relative size-full">
          <Container21 />
          <Text16 />
        </div>
      </div>
    </div>
  );
}

function Container25() {
  return <div className="bg-[#ef4444] rounded-[33554400px] shrink-0 size-[8px]" data-name="Container" />;
}

function Text17() {
  return (
    <div className="flex-[1_0_0] h-[16px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px]">Diagnostic Tests</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="h-[16px] relative shrink-0 w-[100.859px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container25 />
        <Text17 />
      </div>
    </div>
  );
}

function Text18() {
  return (
    <div className="h-[16px] relative shrink-0 w-[66px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#4a5565] text-[12px]">$15,452.00</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="h-[16px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[2px] relative size-full">
          <Container24 />
          <Text18 />
        </div>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="absolute content-stretch flex flex-col h-[93px] items-center justify-between left-[136px] top-[4px] w-[317px]" data-name="Container">
      <Container17 />
      <Container20 />
      <Container23 />
    </div>
  );
}

function Text19() {
  return (
    <div className="h-[16px] relative shrink-0 w-[52.5px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px]">Total Care</p>
      </div>
    </div>
  );
}

function Text20() {
  return (
    <div className="h-[24px] relative shrink-0 w-[25.875px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#001200] text-[16px] top-[-2px]">120</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="absolute content-stretch flex flex-col items-center justify-center left-0 size-[112px] top-0" data-name="Container">
      <Text19 />
      <Text20 />
    </div>
  );
}

function Container26() {
  return (
    <div className="absolute left-0 size-[112px] top-0" data-name="Container">
      <Container27 />
    </div>
  );
}

function Icon15() {
  return (
    <div className="relative size-[112px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 112 112">
        <g id="Icon">
          <path d={svgPaths.pd1bd700} id="Vector" stroke="var(--stroke-0, #FEE2E2)" strokeWidth="20" />
          <path d={svgPaths.pd1bd700} id="Vector_2" stroke="var(--stroke-0, #EF4444)" strokeDasharray="22.4 89.6" strokeWidth="20" />
          <path d={svgPaths.pd1bd700} id="Vector_3" stroke="var(--stroke-0, #F59E0B)" strokeDasharray="33.6 78.4" strokeWidth="20" />
          <path d={svgPaths.pd1bd700} id="Vector_4" stroke="var(--stroke-0, #10B981)" strokeDasharray="56 56" strokeWidth="20" />
        </g>
      </svg>
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[112px] relative shrink-0 w-full" data-name="Container">
      <Container16 />
      <Container26 />
      <div className="absolute flex items-center justify-center left-px size-[112px] top-[-4px]" style={{ "--transform-inner-width": "1184.796875", "--transform-inner-height": "154" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <Icon15 />
        </div>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[230px] items-start justify-between left-0 p-[25px] rounded-[14px] top-0 w-[503px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container12 />
      <Container15 />
    </div>
  );
}

function Icon16() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p32887f80} id="Vector" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3baa1080} id="Vector_2" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p188b8380} id="Vector_3" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3694d280} id="Vector_4" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container31() {
  return (
    <div className="bg-[#cbfbf1] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon16 />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#001200] text-[16px] top-[-2px]">Patient Record</p>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="h-[32px] relative shrink-0 w-[142.297px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container31 />
        <Heading2 />
      </div>
    </div>
  );
}

function Icon17() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[45.83%] left-3/4 right-[16.67%] top-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[45.83%] left-[16.67%] right-3/4 top-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon17 />
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container30 />
      <Button2 />
    </div>
  );
}

function Text21() {
  return (
    <div className="absolute h-[40px] left-0 top-0 w-[58.219px]" data-name="Text">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Jost:Medium',sans-serif] font-medium h-[46px] justify-center leading-[0] left-0 text-[#001200] text-[42px] top-[19.5px] w-[77px]">
        <p className="leading-[40px] whitespace-pre-wrap">365</p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="h-[43px] relative shrink-0 w-full" data-name="Container">
      <Text21 />
    </div>
  );
}

function Icon18() {
  return (
    <div className="absolute left-0 size-[12px] top-[2px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d="M8 3.5H11V6.5" id="Vector" stroke="var(--stroke-0, #00C950)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p3a7e7417} id="Vector_2" stroke="var(--stroke-0, #00C950)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Text22() {
  return (
    <div className="h-[16px] relative shrink-0 w-[171.313px]" data-name="Text">
      <Icon18 />
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[16px] left-[16px] text-[#4a5565] text-[12px] top-[-1px]">+142 Increased vs last month</p>
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col h-[71px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container33 />
      <Text22 />
    </div>
  );
}

function Container36() {
  return <div className="bg-[#10b981] rounded-[33554400px] shrink-0 size-[8px]" data-name="Container" />;
}

function Text23() {
  return (
    <div className="flex-[1_0_0] h-[16px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px]">120 Inpatients</p>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="h-[16px] relative shrink-0 w-[91.047px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container36 />
        <Text23 />
      </div>
    </div>
  );
}

function Container38() {
  return <div className="bg-[#f59e0b] rounded-[33554400px] shrink-0 size-[8px]" data-name="Container" />;
}

function Text24() {
  return (
    <div className="flex-[1_0_0] h-[16px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px]">120 Inpatients</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="h-[16px] relative shrink-0 w-[91.047px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container38 />
        <Text24 />
      </div>
    </div>
  );
}

function Container40() {
  return <div className="bg-[#ef4444] rounded-[33554400px] shrink-0 size-[8px]" data-name="Container" />;
}

function Text25() {
  return (
    <div className="flex-[1_0_0] h-[16px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px]">120 Inpatients</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="h-[16px] relative shrink-0 w-[91.047px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container40 />
        <Text25 />
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container35 />
      <Container37 />
      <Container39 />
    </div>
  );
}

function Container28() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[230px] items-start justify-between left-[533px] p-[25px] rounded-[14px] top-0 w-[503px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container29 />
      <Container32 />
      <Container34 />
    </div>
  );
}

function Icon19() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p90824c0} id="Vector" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M12 11.3333V6" id="Vector_2" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8.66667 11.3333V3.33333" id="Vector_3" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M5.33333 11.3333V9.33333" id="Vector_4" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container44() {
  return (
    <div className="bg-[#cbfbf1] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon19 />
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#001200] text-[16px] top-[-2px]">Surgeries Performed</p>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="h-[32px] relative shrink-0 w-[183.703px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container44 />
        <Heading3 />
      </div>
    </div>
  );
}

function Icon20() {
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

function Button3() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon20 />
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container43 />
      <Button3 />
    </div>
  );
}

function Icon21() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p3155f180} id="Vector" stroke="var(--stroke-0, #00C950)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.pea6a680} id="Vector_2" stroke="var(--stroke-0, #00C950)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text26() {
  return (
    <div className="h-[16px] relative shrink-0 w-[39.797px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#4a5565] text-[12px]">Elective</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[16px] items-center left-0 top-0 w-[170.828px]" data-name="Container">
      <Icon21 />
      <Text26 />
    </div>
  );
}

function Text27() {
  return (
    <div className="absolute content-stretch flex h-[32px] items-start left-0 top-0 w-[38.813px]" data-name="Text">
      <p className="font-['Arial:Regular',sans-serif] leading-[32px] not-italic relative shrink-0 text-[#001200] text-[24px]">720</p>
    </div>
  );
}

function Text28() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-[46.81px] top-[13px] w-[28.438px]" data-name="Text">
      <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#00c950] text-[12px]">↑14%</p>
    </div>
  );
}

function Container48() {
  return (
    <div className="absolute h-[32px] left-0 top-[24px] w-[170.828px]" data-name="Container">
      <Text27 />
      <Text28 />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-0 top-[60px] w-[170.828px]" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#4a5565] text-[12px] whitespace-pre-wrap">vs last month</p>
    </div>
  );
}

function Container49() {
  return <div className="absolute bg-gradient-to-b from-[#e0773b] h-[48px] left-0 rounded-[4px] to-[rgba(224,119,59,0.5)] top-[84px] w-[208px]" data-name="Container" />;
}

function Container46() {
  return (
    <div className="h-[132px] relative shrink-0 w-[208px]" data-name="Container">
      <Container47 />
      <Container48 />
      <Paragraph2 />
      <Container49 />
    </div>
  );
}

function Icon22() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p3155f180} id="Vector" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.pea6a680} id="Vector_2" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text29() {
  return (
    <div className="h-[16px] relative shrink-0 w-[58.344px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#4a5565] text-[12px]">Emergency</p>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[16px] items-center left-0 top-0 w-[170.828px]" data-name="Container">
      <Icon22 />
      <Text29 />
    </div>
  );
}

function Text30() {
  return (
    <div className="absolute content-stretch flex h-[32px] items-start left-0 top-0 w-[38.813px]" data-name="Text">
      <p className="font-['Arial:Regular',sans-serif] leading-[32px] not-italic relative shrink-0 text-[#001200] text-[24px]">480</p>
    </div>
  );
}

function Text31() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-[46.81px] top-[13px] w-[28.438px]" data-name="Text">
      <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#e0773b] text-[12px]">↑12%</p>
    </div>
  );
}

function Container52() {
  return (
    <div className="absolute h-[32px] left-0 top-[24px] w-[170.828px]" data-name="Container">
      <Text30 />
      <Text31 />
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-0 top-[60px] w-[170.828px]" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#4a5565] text-[12px] whitespace-pre-wrap">vs last month</p>
    </div>
  );
}

function Container54() {
  return <div className="bg-gradient-to-r flex-[1_0_0] from-[rgba(224,119,59,0.5)] h-[21.594px] min-h-px min-w-px rounded-[6px] to-[#e0773b]" data-name="Container" />;
}

function Container55() {
  return <div className="bg-gradient-to-r flex-[1_0_0] from-[rgba(224,119,59,0.5)] h-[31.188px] min-h-px min-w-px rounded-[6px] to-[#e0773b]" data-name="Container" />;
}

function Container56() {
  return <div className="bg-gradient-to-r flex-[1_0_0] from-[rgba(224,119,59,0.5)] h-[16.797px] min-h-px min-w-px rounded-[6px] to-[#e0773b]" data-name="Container" />;
}

function Container57() {
  return <div className="bg-gradient-to-r flex-[1_0_0] from-[rgba(224,119,59,0.5)] h-[36px] min-h-px min-w-px rounded-[6px] to-[#e0773b]" data-name="Container" />;
}

function Container58() {
  return <div className="bg-gradient-to-r flex-[1_0_0] from-[rgba(224,119,59,0.5)] h-[26.391px] min-h-px min-w-px rounded-[6px] to-[#e0773b]" data-name="Container" />;
}

function Container59() {
  return <div className="bg-gradient-to-r flex-[1_0_0] from-[rgba(224,119,59,0.5)] h-[40.797px] min-h-px min-w-px rounded-[6px] to-[#e0773b]" data-name="Container" />;
}

function Container60() {
  return <div className="bg-gradient-to-r flex-[1_0_0] from-[rgba(224,119,59,0.5)] h-[21.594px] min-h-px min-w-px rounded-[6px] to-[#e0773b]" data-name="Container" />;
}

function Container61() {
  return <div className="bg-gradient-to-r flex-[1_0_0] from-[rgba(224,119,59,0.5)] h-[31.188px] min-h-px min-w-px rounded-[6px] to-[#e0773b]" data-name="Container" />;
}

function Container62() {
  return <div className="bg-gradient-to-r flex-[1_0_0] from-[rgba(224,119,59,0.5)] h-[36px] min-h-px min-w-px rounded-[6px] to-[#e0773b]" data-name="Container" />;
}

function Container63() {
  return <div className="bg-gradient-to-r flex-[1_0_0] from-[rgba(224,119,59,0.5)] h-[26.391px] min-h-px min-w-px rounded-[6px] to-[#e0773b]" data-name="Container" />;
}

function Container64() {
  return <div className="bg-gradient-to-r flex-[1_0_0] from-[rgba(224,119,59,0.5)] h-[31.188px] min-h-px min-w-px rounded-[6px] to-[#e0773b]" data-name="Container" />;
}

function Container65() {
  return <div className="bg-gradient-to-r flex-[1_0_0] from-[rgba(224,119,59,0.5)] h-[33.594px] min-h-px min-w-px rounded-[6px] to-[#e0773b]" data-name="Container" />;
}

function Container53() {
  return (
    <div className="absolute content-stretch flex gap-[2px] h-[48px] items-end left-0 pr-[-0.047px] top-[84px] w-[205px]" data-name="Container">
      <Container54 />
      <Container55 />
      <Container56 />
      <Container57 />
      <Container58 />
      <Container59 />
      <Container60 />
      <Container61 />
      <Container62 />
      <Container63 />
      <Container64 />
      <Container65 />
    </div>
  );
}

function Container50() {
  return (
    <div className="h-[132px] relative shrink-0 w-[205px]" data-name="Container">
      <Container51 />
      <Container52 />
      <Paragraph3 />
      <Container53 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-0 top-0 w-[452px]">
      <Container46 />
      <Container50 />
    </div>
  );
}

function Container45() {
  return (
    <div className="h-[132px] relative shrink-0 w-full" data-name="Container">
      <Frame2 />
    </div>
  );
}

function Container41() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[16px] h-[230px] items-start left-[1066px] pb-px pt-[25px] px-[25px] rounded-[14px] top-0 w-[503px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container42 />
      <Container45 />
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[230px] relative shrink-0 w-full" data-name="Container">
      <Container11 />
      <Container28 />
      <Container41 />
    </div>
  );
}

function Icon23() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_2061_868)" id="Icon">
          <path d="M8 4V8L10.6667 9.33333" id="Vector" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p39ee6532} id="Vector_2" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
        <defs>
          <clipPath id="clip0_2061_868">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container69() {
  return (
    <div className="bg-[#d0fae5] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon23 />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[16px] top-[-2px]">Doctor Availability</p>
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div className="h-[32px] relative shrink-0 w-[168.625px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container69 />
        <Heading4 />
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="h-[38px] relative rounded-[10px] shrink-0 w-[127.813px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(224,119,59,0.25)] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start px-[17px] py-[9px] relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#e0773b] text-[14px] text-center">See All Doctors</p>
      </div>
    </div>
  );
}

function Container67() {
  return (
    <div className="content-stretch flex h-[38px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container68 />
      <Button4 />
    </div>
  );
}

function Container72() {
  return (
    <div className="absolute left-0 rounded-[6px] size-[85px] top-0" data-name="Container">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgContainer} />
    </div>
  );
}

function DotsVertical() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="dots-vertical">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_2061_950)" id="dots-vertical">
          <g id="Vector" />
          <path d={svgPaths.p3c9d7600} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p289d1880} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p10d72ac0} id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_2061_950">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-white content-stretch flex items-center p-[4px] relative rounded-[6px] shrink-0" data-name="Component 1">
      <div aria-hidden="true" className="absolute border border-[#e7e8eb] border-solid inset-[-1px] pointer-events-none rounded-[7px] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05)]" />
      <DotsVertical />
    </div>
  );
}

function Action() {
  return (
    <div className="h-[40px] relative shrink-0" data-name="Action">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center relative">
        <Component />
      </div>
    </div>
  );
}

function Heading5() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-between relative shrink-0 w-[236px]" data-name="Heading 4">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#101828] text-[24px] text-center">Dr. James Wilson</p>
      <Action />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="content-stretch flex h-[16px] items-center pl-[4px] pr-[2px] relative shrink-0 w-[88px]" data-name="Paragraph">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-center">Orthopaedic</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Heading5 />
      <Paragraph4 />
    </div>
  );
}

function Container75() {
  return <div className="bg-[#f0b100] rounded-[33554400px] shrink-0 size-[8px]" data-name="Container" />;
}

function Text32() {
  return (
    <div className="h-[16px] relative shrink-0 w-[48.531px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-center">On Break</p>
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="content-stretch flex gap-[8px] h-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <Container75 />
      <Text32 />
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Jost:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px relative text-[#4a5565] text-[12px] whitespace-pre-wrap">Back at 1:30 PM</p>
    </div>
  );
}

function Container73() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[36px] items-start px-[4px] relative shrink-0 w-[179px]" data-name="Container">
      <Container74 />
      <Paragraph5 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[101px] top-0 w-[179px]">
      <Frame4 />
      <Container73 />
    </div>
  );
}

function Button5() {
  return (
    <div className="absolute bg-[#e0773b] content-stretch flex h-[32px] items-start left-[101px] py-[8px] rounded-[6px] top-[112px] w-[236px]" data-name="Button">
      <p className="flex-[1_0_0] font-['Jost:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px relative text-[12px] text-center text-white whitespace-pre-wrap">Book Appointment</p>
    </div>
  );
}

function Container71() {
  return (
    <div className="h-[144px] relative shrink-0 w-[337px]" data-name="Container">
      <Container72 />
      <Frame3 />
      <Button5 />
    </div>
  );
}

function Container70() {
  return (
    <div className="content-stretch flex flex-col h-[176px] items-start p-[16px] relative rounded-[14px] shrink-0 w-[368px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container71 />
    </div>
  );
}

function Container78() {
  return (
    <div className="absolute left-0 rounded-[6px] size-[85px] top-0" data-name="Container">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgContainer} />
    </div>
  );
}

function DotsVertical1() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="dots-vertical">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_2061_950)" id="dots-vertical">
          <g id="Vector" />
          <path d={svgPaths.p3c9d7600} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p289d1880} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p10d72ac0} id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_2061_950">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Component1() {
  return (
    <div className="bg-white content-stretch flex items-center p-[4px] relative rounded-[6px] shrink-0" data-name="Component 1">
      <div aria-hidden="true" className="absolute border border-[#e7e8eb] border-solid inset-[-1px] pointer-events-none rounded-[7px] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05)]" />
      <DotsVertical1 />
    </div>
  );
}

function Action1() {
  return (
    <div className="h-[40px] relative shrink-0" data-name="Action">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center relative">
        <Component1 />
      </div>
    </div>
  );
}

function Heading6() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-between relative shrink-0 w-[236px]" data-name="Heading 4">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#101828] text-[24px] text-center">
        <span className="leading-[20px]">{`Dr. `}</span>
        <span className="leading-[20px]">Michael Chen</span>
      </p>
      <Action1 />
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="content-stretch flex h-[16px] items-center pl-[4px] pr-[2px] relative shrink-0 w-[88px]" data-name="Paragraph">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-center">Orthopaedic</p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Heading6 />
      <Paragraph6 />
    </div>
  );
}

function Container81() {
  return <div className="bg-[#00c950] rounded-[33554400px] shrink-0 size-[8px]" data-name="Container" />;
}

function Text33() {
  return (
    <div className="h-[16px] relative shrink-0 w-[48.531px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#4a5565] text-[12px] text-center">Available Now</p>
      </div>
    </div>
  );
}

function Container80() {
  return (
    <div className="content-stretch flex gap-[8px] h-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <Container81 />
      <Text33 />
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Jost:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px relative text-[#4a5565] text-[12px] whitespace-pre-wrap">Back at 1:30 PM</p>
    </div>
  );
}

function Container79() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[36px] items-start px-[4px] relative shrink-0 w-[179px]" data-name="Container">
      <Container80 />
      <Paragraph7 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[101px] top-0 w-[179px]">
      <Frame8 />
      <Container79 />
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute bg-[#f3f4f6] content-stretch flex h-[32px] items-start left-[101px] py-[8px] rounded-[6px] top-[112px] w-[236px]" data-name="Button">
      <p className="flex-[1_0_0] font-['Jost:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px relative text-[#99a1af] text-[12px] text-center whitespace-pre-wrap">Currently Away</p>
    </div>
  );
}

function Container77() {
  return (
    <div className="h-[144px] relative shrink-0 w-[337px]" data-name="Container">
      <Container78 />
      <Frame6 />
      <Button6 />
    </div>
  );
}

function Container76() {
  return (
    <div className="content-stretch flex flex-col h-[176px] items-start p-[16px] relative rounded-[14px] shrink-0 w-[368px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container77 />
    </div>
  );
}

function Container84() {
  return (
    <div className="absolute left-0 rounded-[6px] size-[85px] top-0" data-name="Container">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgContainer} />
    </div>
  );
}

function DotsVertical2() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="dots-vertical">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_2061_950)" id="dots-vertical">
          <g id="Vector" />
          <path d={svgPaths.p3c9d7600} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p289d1880} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p10d72ac0} id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_2061_950">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Component2() {
  return (
    <div className="bg-white content-stretch flex items-center p-[4px] relative rounded-[6px] shrink-0" data-name="Component 1">
      <div aria-hidden="true" className="absolute border border-[#e7e8eb] border-solid inset-[-1px] pointer-events-none rounded-[7px] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05)]" />
      <DotsVertical2 />
    </div>
  );
}

function Action2() {
  return (
    <div className="h-[40px] relative shrink-0" data-name="Action">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center relative">
        <Component2 />
      </div>
    </div>
  );
}

function Heading7() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-between relative shrink-0 w-[236px]" data-name="Heading 4">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#101828] text-[24px] text-center">
        <span className="leading-[20px]">{`Dr. `}</span>
        <span className="leading-[20px]">Emily Rodriguez</span>
      </p>
      <Action2 />
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="content-stretch flex h-[16px] items-center pl-[4px] pr-[2px] relative shrink-0 w-[88px]" data-name="Paragraph">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-center">Orthopaedic</p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Heading7 />
      <Paragraph8 />
    </div>
  );
}

function Container87() {
  return <div className="bg-[#fb2c36] rounded-[33554400px] shrink-0 size-[8px]" data-name="Container" />;
}

function Text34() {
  return (
    <div className="h-[16px] relative shrink-0 w-[48.531px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-center">In Surgery</p>
      </div>
    </div>
  );
}

function Container86() {
  return (
    <div className="content-stretch flex gap-[8px] h-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <Container87 />
      <Text34 />
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Jost:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px relative text-[#4a5565] text-[12px] whitespace-pre-wrap">Specializes in child care</p>
    </div>
  );
}

function Container85() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[36px] items-start px-[4px] relative shrink-0 w-[179px]" data-name="Container">
      <Container86 />
      <Paragraph9 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[101px] top-0 w-[179px]">
      <Frame10 />
      <Container85 />
    </div>
  );
}

function Button7() {
  return (
    <div className="absolute bg-[#e0773b] content-stretch flex h-[32px] items-start left-[101px] py-[8px] rounded-[6px] top-[112px] w-[236px]" data-name="Button">
      <p className="flex-[1_0_0] font-['Jost:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px relative text-[12px] text-center text-white whitespace-pre-wrap">Currently Away</p>
    </div>
  );
}

function Container83() {
  return (
    <div className="h-[144px] relative shrink-0 w-[337px]" data-name="Container">
      <Container84 />
      <Frame9 />
      <Button7 />
    </div>
  );
}

function Container82() {
  return (
    <div className="content-stretch flex flex-col h-[176px] items-start p-[16px] relative rounded-[14px] shrink-0 w-[368px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container83 />
    </div>
  );
}

function Container90() {
  return (
    <div className="absolute left-0 rounded-[6px] size-[85px] top-0" data-name="Container">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgContainer} />
    </div>
  );
}

function DotsVertical3() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="dots-vertical">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_2061_950)" id="dots-vertical">
          <g id="Vector" />
          <path d={svgPaths.p3c9d7600} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p289d1880} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p10d72ac0} id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_2061_950">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Component3() {
  return (
    <div className="bg-white content-stretch flex items-center p-[4px] relative rounded-[6px] shrink-0" data-name="Component 1">
      <div aria-hidden="true" className="absolute border border-[#e7e8eb] border-solid inset-[-1px] pointer-events-none rounded-[7px] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05)]" />
      <DotsVertical3 />
    </div>
  );
}

function Action3() {
  return (
    <div className="h-[40px] relative shrink-0" data-name="Action">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center relative">
        <Component3 />
      </div>
    </div>
  );
}

function Heading8() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-between relative shrink-0 w-[236px]" data-name="Heading 4">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#101828] text-[24px] text-center">
        <span className="leading-[20px]">Dr.</span>
        <span className="leading-[20px]">Sarah Johnson</span>
      </p>
      <Action3 />
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="content-stretch flex h-[16px] items-center pl-[4px] pr-[2px] relative shrink-0 w-[88px]" data-name="Paragraph">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-center">Orthopaedic</p>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Heading8 />
      <Paragraph10 />
    </div>
  );
}

function Container93() {
  return <div className="bg-[#f0b100] rounded-[33554400px] shrink-0 size-[8px]" data-name="Container" />;
}

function Text35() {
  return (
    <div className="h-[16px] relative shrink-0 w-[48.531px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-center">On Break</p>
      </div>
    </div>
  );
}

function Container92() {
  return (
    <div className="content-stretch flex gap-[8px] h-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <Container93 />
      <Text35 />
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Jost:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px relative text-[#4a5565] text-[12px] whitespace-pre-wrap">Available for consultation</p>
    </div>
  );
}

function Container91() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[36px] items-start px-[4px] relative shrink-0 w-[179px]" data-name="Container">
      <Container92 />
      <Paragraph11 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[101px] top-0 w-[179px]">
      <Frame12 />
      <Container91 />
    </div>
  );
}

function Button8() {
  return (
    <div className="absolute bg-[#f3f4f6] content-stretch flex h-[32px] items-start left-[101px] py-[8px] rounded-[6px] top-[112px] w-[236px]" data-name="Button">
      <p className="flex-[1_0_0] font-['Jost:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px relative text-[#99a1af] text-[12px] text-center whitespace-pre-wrap">Currently Away</p>
    </div>
  );
}

function Container89() {
  return (
    <div className="h-[144px] relative shrink-0 w-[337px]" data-name="Container">
      <Container90 />
      <Frame11 />
      <Button8 />
    </div>
  );
}

function Container88() {
  return (
    <div className="content-stretch flex flex-col h-[176px] items-start p-[16px] relative rounded-[14px] shrink-0 w-[368px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container89 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
      <Container70 />
      <Container76 />
      <Container82 />
      <Container88 />
    </div>
  );
}

function Container66() {
  return (
    <div className="bg-white h-[289px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[25px] relative size-full">
        <Container67 />
        <Frame5 />
      </div>
    </div>
  );
}

function Icon24() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p90824c0} id="Vector" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M12 11.3333V6" id="Vector_2" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8.66667 11.3333V3.33333" id="Vector_3" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M5.33333 11.3333V9.33333" id="Vector_4" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container97() {
  return (
    <div className="bg-[#dcfce7] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon24 />
      </div>
    </div>
  );
}

function Heading9() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#001200] text-[16px] top-[-2px]">Patient Arrival Statistics</p>
      </div>
    </div>
  );
}

function Container96() {
  return (
    <div className="h-[32px] relative shrink-0 w-[203.578px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container97 />
        <Heading9 />
      </div>
    </div>
  );
}

function Icon25() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[45.83%] left-3/4 right-[16.67%] top-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[45.83%] left-[16.67%] right-3/4 top-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button9() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon25 />
      </div>
    </div>
  );
}

function Container95() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container96 />
      <Button9 />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[1.56%_0.5%_16.56%_6.46%]" data-name="Group">
      <div className="absolute inset-[-0.19%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 936 263">
          <g id="Group">
            <path d="M0 262.5H936" id="Vector" stroke="var(--stroke-0, #F0F0F0)" strokeDasharray="3 3" />
            <path d="M0 197H936" id="Vector_2" stroke="var(--stroke-0, #F0F0F0)" strokeDasharray="3 3" />
            <path d="M0 131.5H936" id="Vector_3" stroke="var(--stroke-0, #F0F0F0)" strokeDasharray="3 3" />
            <path d="M0 66H936" id="Vector_4" stroke="var(--stroke-0, #F0F0F0)" strokeDasharray="3 3" />
            <path d="M0 0.5H936" id="Vector_5" stroke="var(--stroke-0, #F0F0F0)" strokeDasharray="3 3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[1.56%_0.5%_16.56%_6.46%]" data-name="Group">
      <div className="absolute inset-[0_-0.05%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 937 262">
          <g id="Group">
            <path d="M0.5 0V262" id="Vector" stroke="var(--stroke-0, #F0F0F0)" strokeDasharray="3 3" />
            <path d="M134.214 0V262" id="Vector_2" stroke="var(--stroke-0, #F0F0F0)" strokeDasharray="3 3" />
            <path d="M267.929 0V262" id="Vector_3" stroke="var(--stroke-0, #F0F0F0)" strokeDasharray="3 3" />
            <path d="M401.643 0V262" id="Vector_4" stroke="var(--stroke-0, #F0F0F0)" strokeDasharray="3 3" />
            <path d="M535.357 0V262" id="Vector_5" stroke="var(--stroke-0, #F0F0F0)" strokeDasharray="3 3" />
            <path d="M669.071 0V262" id="Vector_6" stroke="var(--stroke-0, #F0F0F0)" strokeDasharray="3 3" />
            <path d="M802.786 0V262" id="Vector_7" stroke="var(--stroke-0, #F0F0F0)" strokeDasharray="3 3" />
            <path d="M936.5 0V262" id="Vector_8" stroke="var(--stroke-0, #F0F0F0)" strokeDasharray="3 3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents inset-[1.56%_0.5%_16.56%_6.46%]" data-name="Group">
      <Group1 />
      <Group2 />
    </div>
  );
}

function RechartsZindex100R2K() {
  return (
    <div className="absolute contents inset-[1.56%_0.5%_16.56%_6.46%]" data-name="recharts-zindex--100-:r2k:">
      <Group />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-[4.49%_0.5%_75.04%_6.46%]" data-name="Group">
      <div className="absolute inset-[-1.52%_-0.01%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 936.174 67.4912">
          <g id="Group">
            <path d={svgPaths.p37ea9330} id="recharts-line-:r2m:" stroke="var(--stroke-0, #10B981)" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute inset-[24.96%_0.5%_60.42%_6.46%]" data-name="Group">
      <div className="absolute inset-[-2.13%_-0.01%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 936.122 48.7822">
          <g id="Group">
            <path d={svgPaths.pde0cd00} id="recharts-line-:r2n:" stroke="var(--stroke-0, #F59E0B)" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function RechartsZindex400R2R() {
  return (
    <div className="absolute contents inset-[4.49%_0.5%_60.42%_6.46%]" data-name="recharts-zindex-400-:r2r:">
      <Group3 />
      <Group4 />
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute inset-[83.44%_93.54%_14.69%_6.46%]" data-name="Group">
      <div className="absolute inset-[0_-0.5px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 6">
          <g id="Group">
            <path d="M0.5 6V0" id="Vector" stroke="var(--stroke-0, #666666)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute inset-[83.44%_80.25%_14.69%_19.75%]" data-name="Group">
      <div className="absolute inset-[0_-0.5px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 6">
          <g id="Group">
            <path d="M0.5 6V0" id="Vector" stroke="var(--stroke-0, #666666)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute inset-[83.44%_66.96%_14.69%_33.04%]" data-name="Group">
      <div className="absolute inset-[0_-0.5px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 6">
          <g id="Group">
            <path d="M0.5 6V0" id="Vector" stroke="var(--stroke-0, #666666)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute inset-[83.44%_53.66%_14.69%_46.34%]" data-name="Group">
      <div className="absolute inset-[0_-0.5px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 6">
          <g id="Group">
            <path d="M0.5 6V0" id="Vector" stroke="var(--stroke-0, #666666)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute inset-[83.44%_40.37%_14.69%_59.63%]" data-name="Group">
      <div className="absolute inset-[0_-0.5px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 6">
          <g id="Group">
            <path d="M0.5 6V0" id="Vector" stroke="var(--stroke-0, #666666)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group13() {
  return (
    <div className="absolute inset-[83.44%_27.08%_14.69%_72.92%]" data-name="Group">
      <div className="absolute inset-[0_-0.5px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 6">
          <g id="Group">
            <path d="M0.5 6V0" id="Vector" stroke="var(--stroke-0, #666666)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group14() {
  return (
    <div className="absolute inset-[83.44%_13.79%_14.69%_86.21%]" data-name="Group">
      <div className="absolute inset-[0_-0.5px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 6">
          <g id="Group">
            <path d="M0.5 6V0" id="Vector" stroke="var(--stroke-0, #666666)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group15() {
  return (
    <div className="absolute inset-[83.44%_0.5%_14.69%_99.5%]" data-name="Group">
      <div className="absolute inset-[0_-0.5px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 6">
          <g id="Group">
            <path d="M0.5 6V0" id="Vector" stroke="var(--stroke-0, #666666)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute contents inset-[83.44%_0.5%_14.69%_6.46%]" data-name="Group">
      <Group8 />
      <Group9 />
      <Group10 />
      <Group11 />
      <Group12 />
      <Group13 />
      <Group14 />
      <Group15 />
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents inset-[83.44%_0.5%_14.69%_6.46%]" data-name="Group">
      <Group7 />
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents inset-[83.44%_0.5%_14.69%_6.46%]" data-name="Group">
      <div className="absolute inset-[83.44%_0.5%_16.56%_6.46%]" data-name="Vector">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 936 1">
            <path d="M0 0.5H936" id="Vector" stroke="var(--stroke-0, #E5E7EB)" />
          </svg>
        </div>
      </div>
      <Group6 />
    </div>
  );
}

function Group19() {
  return (
    <div className="absolute inset-[83.44%_93.54%_16.56%_5.86%]" data-name="Group">
      <div className="absolute inset-[-0.5px_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 1">
          <g id="Group">
            <path d="M0 0.5H6" id="Vector" stroke="var(--stroke-0, #666666)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group20() {
  return (
    <div className="absolute inset-[62.97%_93.54%_37.03%_5.86%]" data-name="Group">
      <div className="absolute inset-[-0.5px_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 1">
          <g id="Group">
            <path d="M0 0.5H6" id="Vector" stroke="var(--stroke-0, #666666)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group21() {
  return (
    <div className="absolute inset-[42.5%_93.54%_57.5%_5.86%]" data-name="Group">
      <div className="absolute inset-[-0.5px_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 1">
          <g id="Group">
            <path d="M0 0.5H6" id="Vector" stroke="var(--stroke-0, #666666)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group22() {
  return (
    <div className="absolute inset-[22.03%_93.54%_77.97%_5.86%]" data-name="Group">
      <div className="absolute inset-[-0.5px_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 1">
          <g id="Group">
            <path d="M0 0.5H6" id="Vector" stroke="var(--stroke-0, #666666)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group23() {
  return (
    <div className="absolute inset-[1.56%_93.54%_98.44%_5.86%]" data-name="Group">
      <div className="absolute inset-[-0.5px_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 1">
          <g id="Group">
            <path d="M0 0.5H6" id="Vector" stroke="var(--stroke-0, #666666)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group18() {
  return (
    <div className="absolute contents inset-[1.56%_93.54%_16.56%_5.86%]" data-name="Group">
      <Group19 />
      <Group20 />
      <Group21 />
      <Group22 />
      <Group23 />
    </div>
  );
}

function Group17() {
  return (
    <div className="absolute contents inset-[1.56%_93.54%_16.56%_5.86%]" data-name="Group">
      <Group18 />
    </div>
  );
}

function Group16() {
  return (
    <div className="absolute contents inset-[1.56%_93.54%_16.56%_5.86%]" data-name="Group">
      <div className="absolute inset-[1.56%_93.54%_16.56%_6.46%]" data-name="Vector">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 262">
            <path d="M0.5 0V262" id="Vector" stroke="var(--stroke-0, #E5E7EB)" />
          </svg>
        </div>
      </div>
      <Group17 />
    </div>
  );
}

function RechartsZindex500R2S() {
  return (
    <div className="absolute contents inset-[1.56%_0.5%_14.69%_5.86%]" data-name="recharts-zindex-500-:r2s:">
      <Group5 />
      <Group16 />
    </div>
  );
}

function Group24() {
  return (
    <div className="absolute inset-[3.24%_0.1%_73.79%_6.06%]" data-name="Group">
      <div className="absolute inset-[-1.36%_-0.11%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 946 75.5">
          <g id="Group">
            <path d={svgPaths.p302d2400} fill="var(--fill-0, #10B981)" id="Vector" stroke="var(--stroke-0, #10B981)" strokeWidth="2" />
            <path d={svgPaths.p26c04500} fill="var(--fill-0, #10B981)" id="Vector_2" stroke="var(--stroke-0, #10B981)" strokeWidth="2" />
            <path d={svgPaths.p18529180} fill="var(--fill-0, #10B981)" id="Vector_3" stroke="var(--stroke-0, #10B981)" strokeWidth="2" />
            <path d={svgPaths.p872b700} fill="var(--fill-0, #10B981)" id="Vector_4" stroke="var(--stroke-0, #10B981)" strokeWidth="2" />
            <path d={svgPaths.p3d175480} fill="var(--fill-0, #10B981)" id="Vector_5" stroke="var(--stroke-0, #10B981)" strokeWidth="2" />
            <path d={svgPaths.p308ec980} fill="var(--fill-0, #10B981)" id="Vector_6" stroke="var(--stroke-0, #10B981)" strokeWidth="2" />
            <path d={svgPaths.pec17f00} fill="var(--fill-0, #10B981)" id="Vector_7" stroke="var(--stroke-0, #10B981)" strokeWidth="2" />
            <path d={svgPaths.p181e5400} fill="var(--fill-0, #10B981)" id="Vector_8" stroke="var(--stroke-0, #10B981)" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group25() {
  return (
    <div className="absolute inset-[23.71%_0.1%_59.17%_6.06%]" data-name="Group">
      <div className="absolute inset-[-1.83%_-0.11%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 946 56.7857">
          <g id="Group">
            <path d={svgPaths.p2eee58c0} fill="var(--fill-0, #F59E0B)" id="Vector" stroke="var(--stroke-0, #F59E0B)" strokeWidth="2" />
            <path d={svgPaths.p27e86800} fill="var(--fill-0, #F59E0B)" id="Vector_2" stroke="var(--stroke-0, #F59E0B)" strokeWidth="2" />
            <path d={svgPaths.p18529180} fill="var(--fill-0, #F59E0B)" id="Vector_3" stroke="var(--stroke-0, #F59E0B)" strokeWidth="2" />
            <path d={svgPaths.p1c81980} fill="var(--fill-0, #F59E0B)" id="Vector_4" stroke="var(--stroke-0, #F59E0B)" strokeWidth="2" />
            <path d={svgPaths.p2b37d480} fill="var(--fill-0, #F59E0B)" id="Vector_5" stroke="var(--stroke-0, #F59E0B)" strokeWidth="2" />
            <path d={svgPaths.p3e09bb00} fill="var(--fill-0, #F59E0B)" id="Vector_6" stroke="var(--stroke-0, #F59E0B)" strokeWidth="2" />
            <path d={svgPaths.pec17f00} fill="var(--fill-0, #F59E0B)" id="Vector_7" stroke="var(--stroke-0, #F59E0B)" strokeWidth="2" />
            <path d={svgPaths.p181e5400} fill="var(--fill-0, #F59E0B)" id="Vector_8" stroke="var(--stroke-0, #F59E0B)" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function RechartsZindex600R2T() {
  return (
    <div className="absolute contents inset-[3.24%_0.1%_59.17%_6.06%]" data-name="recharts-zindex-600-:r2t:">
      <Group24 />
      <Group25 />
    </div>
  );
}

function Group27() {
  return (
    <div className="absolute contents inset-[84.85%_92.5%_10.46%_5.42%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.85%_92.5%_10.46%_5.42%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-center">Jan</p>
    </div>
  );
}

function Group28() {
  return (
    <div className="absolute contents inset-[84.85%_79.2%_10.46%_18.71%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.85%_79.2%_10.46%_18.71%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-center">Feb</p>
    </div>
  );
}

function Group29() {
  return (
    <div className="absolute contents inset-[84.85%_65.86%_10.46%_31.95%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.85%_65.86%_10.46%_31.95%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-center">Mar</p>
    </div>
  );
}

function Group30() {
  return (
    <div className="absolute contents inset-[84.85%_52.67%_10.46%_45.34%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.85%_52.67%_10.46%_45.34%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-center">Apr</p>
    </div>
  );
}

function Group31() {
  return (
    <div className="absolute contents inset-[84.85%_39.18%_10.46%_58.44%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.85%_39.18%_10.46%_58.44%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-center">May</p>
    </div>
  );
}

function Group32() {
  return (
    <div className="absolute contents inset-[84.85%_26.04%_10.46%_71.88%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.85%_26.04%_10.46%_71.88%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-center">Jun</p>
    </div>
  );
}

function Group33() {
  return (
    <div className="absolute contents inset-[84.85%_12.94%_10.46%_85.37%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.85%_12.94%_10.46%_85.37%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-center">Jul</p>
    </div>
  );
}

function Group34() {
  return (
    <div className="absolute contents inset-[84.85%_-0.07%_10.46%_97.78%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.85%_-0.07%_10.46%_97.78%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-center">Aug</p>
    </div>
  );
}

function Group26() {
  return (
    <div className="absolute contents inset-[84.85%_-0.07%_10.46%_5.42%]" data-name="Group">
      <Group27 />
      <Group28 />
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
    <div className="absolute contents inset-[81.02%_94.33%_14.29%_3.38%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[81.02%_94.33%_14.29%_3.38%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-right">$0K</p>
    </div>
  );
}

function Group37() {
  return (
    <div className="absolute contents inset-[60.55%_94.33%_34.76%_3.38%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[60.55%_94.33%_34.76%_3.38%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-right">$7K</p>
    </div>
  );
}

function Group38() {
  return (
    <div className="absolute contents inset-[40.08%_94.33%_55.23%_2.78%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[40.08%_94.33%_55.23%_2.78%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-right">$14K</p>
    </div>
  );
}

function Group39() {
  return (
    <div className="absolute contents inset-[19.61%_94.33%_75.7%_2.78%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[19.61%_94.33%_75.7%_2.78%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-right">$21K</p>
    </div>
  );
}

function Group40() {
  return (
    <div className="absolute contents inset-[0.39%_94.33%_94.92%_2.58%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[0.39%_94.33%_94.92%_2.58%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-right">$28K</p>
    </div>
  );
}

function Group35() {
  return (
    <div className="absolute contents inset-[0.39%_94.33%_14.29%_2.58%]" data-name="Group">
      <Group36 />
      <Group37 />
      <Group38 />
      <Group39 />
      <Group40 />
    </div>
  );
}

function RechartsZindex2000R() {
  return (
    <div className="absolute contents inset-[0.39%_-0.07%_10.46%_2.58%]" data-name="recharts-zindex-2000-:r31:">
      <Group26 />
      <Group35 />
    </div>
  );
}

function Icon26() {
  return (
    <div className="absolute h-[320px] left-0 overflow-clip top-0 w-[1006px]" data-name="Icon">
      <RechartsZindex100R2K />
      <RechartsZindex400R2R />
      <RechartsZindex500R2S />
      <RechartsZindex600R2T />
      <RechartsZindex2000R />
    </div>
  );
}

function Icon27() {
  return (
    <div className="absolute left-0 size-[14px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_2061_956)" id="Icon">
          <path d={svgPaths.p3f3e12c0} fill="var(--fill-0, #10B981)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_2061_956">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text36() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-[18px] top-px w-[49.797px]" data-name="Text">
      <p className="font-['Arial:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#10b981] text-[12px] text-center">Patient In</p>
    </div>
  );
}

function P() {
  return (
    <div className="absolute h-[18px] left-[415.23px] top-0 w-[67.797px]" data-name="$P2">
      <Icon27 />
      <Text36 />
    </div>
  );
}

function Icon28() {
  return (
    <div className="absolute left-0 size-[14px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_2061_939)" id="Icon">
          <path d={svgPaths.p3f3e12c0} fill="var(--fill-0, #F59E0B)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_2061_939">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text37() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-[18px] top-px w-[59.719px]" data-name="Text">
      <p className="font-['Arial:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#f59e0b] text-[12px] text-center">Patient Out</p>
    </div>
  );
}

function P1() {
  return (
    <div className="absolute h-[18px] left-[493.03px] top-0 w-[77.719px]" data-name="$P2">
      <Icon28 />
      <Text37 />
    </div>
  );
}

function Bc() {
  return (
    <div className="absolute h-[18px] left-[5px] top-[297px] w-[996px]" data-name="bc2">
      <P />
      <P1 />
    </div>
  );
}

function Container98() {
  return (
    <div className="h-[320px] relative shrink-0 w-full" data-name="Container">
      <Icon26 />
      <Bc />
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-center">Patient In</p>
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal h-[29px] leading-[28px] left-[-2px] text-[#e0773b] text-[32px] top-[-0.5px] w-[63px] whitespace-pre-wrap">350</p>
    </div>
  );
}

function Container102() {
  return (
    <div className="h-[64px] relative shrink-0 w-[77px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[9px] items-start justify-center px-[4px] relative size-full">
        <Paragraph12 />
        <Paragraph13 />
      </div>
    </div>
  );
}

function Paragraph14() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-center">Patient Out</p>
    </div>
  );
}

function Paragraph15() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal h-[32px] leading-[28px] left-[-2px] text-[#e0773b] text-[32px] top-[-0.5px] w-[63px] whitespace-pre-wrap">211</p>
    </div>
  );
}

function Container103() {
  return (
    <div className="h-[64px] relative shrink-0 w-[77px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[9px] items-start justify-center px-[4px] relative size-full">
        <Paragraph14 />
        <Paragraph15 />
      </div>
    </div>
  );
}

function Container101() {
  return (
    <div className="content-stretch flex gap-[29px] h-[64px] items-center relative shrink-0 w-full" data-name="Container">
      <Container102 />
      <Container103 />
    </div>
  );
}

function Container100() {
  return (
    <div className="h-[64px] relative shrink-0 w-[183px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container101 />
      </div>
    </div>
  );
}

function Paragraph16() {
  return (
    <div className="h-[16px] relative shrink-0 w-[476px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="flex-[1_0_0] font-['Jost:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px relative text-[#4a5565] text-[18px] text-center whitespace-pre-wrap">April 2024</p>
      </div>
    </div>
  );
}

function Icon29() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M5.33333 1.33333V4" id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 1.33333V4" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3ee34580} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M2 6.66667H14" id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text38() {
  return (
    <div className="h-[16px] relative shrink-0 w-[154px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[18px]">Jan 2024-Oct 2024</p>
      </div>
    </div>
  );
}

function Container104() {
  return (
    <div className="h-[16px] relative shrink-0 w-[178px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Icon29 />
        <Text38 />
      </div>
    </div>
  );
}

function Container99() {
  return (
    <div className="bg-[#dcfce7] h-[96px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[32px] relative size-full">
          <Container100 />
          <Paragraph16 />
          <Container104 />
        </div>
      </div>
    </div>
  );
}

function Container94() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[24px] h-[538px] items-start pb-px pt-[25px] px-[25px] relative rounded-[14px] shrink-0 w-[1056.484px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container95 />
      <Container98 />
      <Container99 />
    </div>
  );
}

function Icon30() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p32c00400} id="Vector" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p2f10900} id="Vector_2" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6.66667 6H5.33333" id="Vector_3" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 8.66667H5.33333" id="Vector_4" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 11.3333H5.33333" id="Vector_5" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container108() {
  return (
    <div className="bg-[#dcfce7] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon30 />
      </div>
    </div>
  );
}

function Heading10() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[16px] top-[-2px]">Report</p>
      </div>
    </div>
  );
}

function Container107() {
  return (
    <div className="h-[32px] relative shrink-0 w-[87.234px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container108 />
        <Heading10 />
      </div>
    </div>
  );
}

function Button10() {
  return (
    <div className="h-[20px] relative shrink-0 w-[84.109px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#00bc7d] text-[14px] text-center">+ Add Report</p>
      </div>
    </div>
  );
}

function Container106() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container107 />
      <Button10 />
    </div>
  );
}

function Text39() {
  return (
    <div className="h-[16px] relative shrink-0 w-[57.031px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[12px] text-[rgba(224,119,59,0.25)]">Total Done</p>
      </div>
    </div>
  );
}

function Text40() {
  return (
    <div className="h-[36px] relative shrink-0 w-[56.906px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[36px] left-0 not-italic text-[#0a0a0a] text-[30px] top-[-3px]">75%</p>
      </div>
    </div>
  );
}

function Container110() {
  return (
    <div className="col-1 content-stretch flex flex-col items-center justify-center ml-[0.31px] mt-0 relative row-1 size-[316.691px]" data-name="Container">
      <Text39 />
      <Text40 />
    </div>
  );
}

function Icon31() {
  return (
    <div className="overflow-clip relative size-[316.691px]" data-name="Icon">
      <div className="absolute inset-[10%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 253.353 253.353">
          <path d={svgPaths.p696c400} id="Vector" stroke="var(--stroke-0, #E0773B)" strokeOpacity="0.5" strokeWidth="50" />
        </svg>
      </div>
      <div className="absolute inset-[10%]" data-name="Vector">
        <img alt="" className="block max-w-none size-full" height="253.353" src={imgVector} width="253.353" />
      </div>
      <div className="absolute inset-[10%]" data-name="Vector">
        <img alt="" className="block max-w-none size-full" height="253.353" src={imgVector1} width="253.353" />
      </div>
      <div className="absolute inset-[10%]" data-name="Vector">
        <img alt="" className="block max-w-none size-full" height="253.353" src={imgVector2} width="253.353" />
      </div>
    </div>
  );
}

function Group41() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid items-[start] justify-items-[start] leading-[0] relative shrink-0">
      <Container110 />
      <div className="col-1 flex items-center justify-center ml-0 mt-0 relative row-1 size-[316.691px]" style={{ "--transform-inner-width": "1184.796875", "--transform-inner-height": "926.046875" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <Icon31 />
        </div>
      </div>
    </div>
  );
}

function Container109() {
  return (
    <div className="content-stretch flex flex-col h-[316px] items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Group41 />
    </div>
  );
}

function Container114() {
  return <div className="bg-[#10b981] rounded-[33554400px] shrink-0 size-[8px]" data-name="Container" />;
}

function Text41() {
  return (
    <div className="flex-[1_0_0] h-[16px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px]">Urgent</p>
      </div>
    </div>
  );
}

function Container113() {
  return (
    <div className="h-[16px] relative shrink-0 w-[52.625px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container114 />
        <Text41 />
      </div>
    </div>
  );
}

function Text42() {
  return (
    <div className="h-[20px] relative shrink-0 w-[62.078px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#001200] text-[14px]">35% done</p>
      </div>
    </div>
  );
}

function Container112() {
  return (
    <div className="absolute content-stretch flex h-[20px] items-center justify-between left-0 top-0 w-[437px]" data-name="Container">
      <Container113 />
      <Text42 />
    </div>
  );
}

function Container117() {
  return <div className="bg-[#f59e0b] rounded-[33554400px] shrink-0 size-[8px]" data-name="Container" />;
}

function Text43() {
  return (
    <div className="flex-[1_0_0] h-[16px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px]">Moderate</p>
      </div>
    </div>
  );
}

function Container116() {
  return (
    <div className="h-[16px] relative shrink-0 w-[67.781px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container117 />
        <Text43 />
      </div>
    </div>
  );
}

function Text44() {
  return (
    <div className="h-[20px] relative shrink-0 w-[62.078px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#001200] text-[14px]">25% done</p>
      </div>
    </div>
  );
}

function Container115() {
  return (
    <div className="absolute content-stretch flex h-[20px] items-center justify-between left-0 top-[32px] w-[437px]" data-name="Container">
      <Container116 />
      <Text44 />
    </div>
  );
}

function Container120() {
  return <div className="bg-[#ef4444] rounded-[33554400px] shrink-0 size-[8px]" data-name="Container" />;
}

function Text45() {
  return (
    <div className="flex-[1_0_0] h-[16px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px]">Low</p>
      </div>
    </div>
  );
}

function Container119() {
  return (
    <div className="h-[16px] relative shrink-0 w-[37.359px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container120 />
        <Text45 />
      </div>
    </div>
  );
}

function Text46() {
  return (
    <div className="h-[20px] relative shrink-0 w-[62.078px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#001200] text-[14px]">15% done</p>
      </div>
    </div>
  );
}

function Container118() {
  return (
    <div className="absolute content-stretch flex h-[20px] items-center justify-between left-0 top-[64px] w-[437px]" data-name="Container">
      <Container119 />
      <Text46 />
    </div>
  );
}

function Container111() {
  return (
    <div className="h-[84px] relative shrink-0 w-full" data-name="Container">
      <Container112 />
      <Container115 />
      <Container118 />
    </div>
  );
}

function Container105() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[24px] h-[538px] items-start pb-px pt-[25px] px-[25px] relative rounded-[14px] shrink-0 w-[487px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container106 />
      <Container109 />
      <Container111 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex gap-[26px] items-center relative shrink-0 w-full">
      <Container94 />
      <Container105 />
    </div>
  );
}

function Icon32() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p32887f80} id="Vector" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p35b3faa0} id="Vector_2" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p188b8380} id="Vector_3" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3694d280} id="Vector_4" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container125() {
  return (
    <div className="bg-[#d0fae5] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon32 />
      </div>
    </div>
  );
}

function Heading11() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Jost:Regular',sans-serif] font-normal h-[34px] justify-center leading-[0] left-0 text-[#101828] text-[16px] top-[15px] w-[80px]">
          <p className="leading-[24px] whitespace-pre-wrap">Patient List</p>
        </div>
      </div>
    </div>
  );
}

function Container124() {
  return (
    <div className="h-[32px] relative shrink-0 w-[135px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container125 />
        <Heading11 />
      </div>
    </div>
  );
}

function Icon33() {
  return (
    <div className="absolute left-[13px] size-[16px] top-[11px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pcaa3f40} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M11.3333 13.3333V2.66667" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p216cf1e0} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M4.66667 2.66667V13.3333" id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button11() {
  return (
    <div className="flex-[1_0_0] h-[38px] min-h-px min-w-px relative rounded-[10px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon33 />
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[59.5px] not-italic text-[#4a5565] text-[14px] text-center top-[7px]">Sort by</p>
      </div>
    </div>
  );
}

function Icon34() {
  return (
    <div className="absolute left-[13px] size-[16px] top-[11px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p12824f00} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button12() {
  return (
    <div className="h-[38px] relative rounded-[10px] shrink-0 w-[80.563px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon34 />
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[52px] not-italic text-[#4a5565] text-[14px] text-center top-[7px]">Filter</p>
      </div>
    </div>
  );
}

function Icon35() {
  return (
    <div className="absolute left-[13px] size-[16px] top-[11px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M8 10V2" id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p23ad1400} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p19411800} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button13() {
  return (
    <div className="h-[38px] relative rounded-[10px] shrink-0 w-[89.563px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon35 />
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[57.5px] not-italic text-[#4a5565] text-[14px] text-center top-[7px]">Export</p>
      </div>
    </div>
  );
}

function Container126() {
  return (
    <div className="h-[38px] relative shrink-0 w-[280.219px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Button11 />
        <Button12 />
        <Button13 />
      </div>
    </div>
  );
}

function Container123() {
  return (
    <div className="content-stretch flex h-[38px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container124 />
      <Container126 />
    </div>
  );
}

function Container122() {
  return (
    <div className="h-[87px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col items-start pb-px pt-[24px] px-[24px] relative size-full">
        <Container123 />
      </div>
    </div>
  );
}

function HeaderCell() {
  return (
    <div className="absolute content-stretch flex h-[40.5px] items-start left-0 px-[24px] py-[12px] top-0 w-[335.375px]" data-name="Header Cell">
      <p className="flex-[1_0_0] font-['Arial:Bold',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#6a7282] text-[12px] whitespace-pre-wrap">Patient Name</p>
    </div>
  );
}

function HeaderCell1() {
  return (
    <div className="absolute content-stretch flex h-[40.5px] items-start left-[335.38px] px-[24px] py-[12px] top-0 w-[251.188px]" data-name="Header Cell">
      <p className="flex-[1_0_0] font-['Arial:Bold',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#6a7282] text-[12px] whitespace-pre-wrap">ID Number</p>
    </div>
  );
}

function HeaderCell2() {
  return (
    <div className="absolute content-stretch flex h-[40.5px] items-start left-[586.56px] px-[24px] py-[12px] top-0 w-[229.672px]" data-name="Header Cell">
      <p className="flex-[1_0_0] font-['Arial:Bold',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#6a7282] text-[12px] whitespace-pre-wrap">Admission Date</p>
    </div>
  );
}

function HeaderCell3() {
  return (
    <div className="absolute content-stretch flex h-[40.5px] items-start left-[816.23px] px-[24px] py-[12px] top-0 w-[118.313px]" data-name="Header Cell">
      <p className="flex-[1_0_0] font-['Arial:Bold',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#6a7282] text-[12px] whitespace-pre-wrap">Age</p>
    </div>
  );
}

function HeaderCell4() {
  return (
    <div className="absolute content-stretch flex h-[40.5px] items-start left-[934.55px] px-[24px] py-[12px] top-0 w-[262.359px]" data-name="Header Cell">
      <p className="flex-[1_0_0] font-['Arial:Bold',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#6a7282] text-[12px] whitespace-pre-wrap">Diagnose</p>
    </div>
  );
}

function HeaderCell5() {
  return (
    <div className="absolute content-stretch flex h-[40.5px] items-start left-[1196.91px] px-[24px] py-[12px] top-0 w-[188.813px]" data-name="Header Cell">
      <p className="flex-[1_0_0] font-['Arial:Bold',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#6a7282] text-[12px] whitespace-pre-wrap">Status</p>
    </div>
  );
}

function HeaderCell6() {
  return (
    <div className="absolute content-stretch flex h-[40.5px] items-start left-[1385.72px] px-[24px] py-[12px] top-0 w-[220.281px]" data-name="Header Cell">
      <p className="flex-[1_0_0] font-['Arial:Bold',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#6a7282] text-[12px] whitespace-pre-wrap">Room Number</p>
    </div>
  );
}

function TableRow() {
  return (
    <div className="absolute h-[40.5px] left-0 top-0 w-[1606px]" data-name="Table Row">
      <HeaderCell />
      <HeaderCell1 />
      <HeaderCell2 />
      <HeaderCell3 />
      <HeaderCell4 />
      <HeaderCell5 />
      <HeaderCell6 />
    </div>
  );
}

function TableHeader() {
  return (
    <div className="absolute bg-[#f9fafb] border-[#e5e7eb] border-b border-solid h-[40.5px] left-0 top-0 w-[1606px]" data-name="Table Header">
      <TableRow />
    </div>
  );
}

function Container128() {
  return (
    <div className="bg-[#e5e7eb] relative rounded-[33554400px] shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#0a0a0a] text-[18px]">👩</p>
      </div>
    </div>
  );
}

function Text47() {
  return (
    <div className="h-[20px] relative shrink-0 w-[89.422px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px]">Sarah Johnson</p>
      </div>
    </div>
  );
}

function Container127() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[287.375px]" data-name="Container">
      <Container128 />
      <Text47 />
    </div>
  );
}

function TableCell() {
  return (
    <div className="absolute h-[73px] left-0 top-0 w-[335.375px]" data-name="Table Cell">
      <Container127 />
    </div>
  );
}

function TableCell1() {
  return (
    <div className="absolute h-[73px] left-[335.38px] top-0 w-[251.188px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">#BR263585643</p>
    </div>
  );
}

function TableCell2() {
  return (
    <div className="absolute h-[73px] left-[586.56px] top-0 w-[229.672px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">6 Jan 2024</p>
    </div>
  );
}

function TableCell3() {
  return (
    <div className="absolute h-[73px] left-[816.23px] top-0 w-[118.313px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">35</p>
    </div>
  );
}

function TableCell4() {
  return (
    <div className="absolute h-[73px] left-[934.55px] top-0 w-[262.359px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">General Medicine</p>
    </div>
  );
}

function Container129() {
  return <div className="absolute bg-[#00c950] left-[10px] rounded-[33554400px] size-[6px] top-[9px]" data-name="Container" />;
}

function Text48() {
  return (
    <div className="absolute bg-[#f0fdf4] h-[24px] left-[24px] rounded-[33554400px] top-[26px] w-[64.281px]" data-name="Text">
      <Container129 />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[16px] left-[22px] not-italic text-[#008236] text-[12px] top-[3px]">Active</p>
    </div>
  );
}

function TableCell5() {
  return (
    <div className="absolute h-[73px] left-[1196.91px] top-0 w-[188.813px]" data-name="Table Cell">
      <Text48 />
    </div>
  );
}

function TableCell6() {
  return (
    <div className="absolute h-[73px] left-[1385.72px] top-0 w-[220.281px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">205</p>
    </div>
  );
}

function TableRow1() {
  return (
    <div className="absolute border-[#e5e7eb] border-b border-solid h-[73px] left-0 top-0 w-[1606px]" data-name="Table Row">
      <TableCell />
      <TableCell1 />
      <TableCell2 />
      <TableCell3 />
      <TableCell4 />
      <TableCell5 />
      <TableCell6 />
    </div>
  );
}

function Container131() {
  return (
    <div className="bg-[#e5e7eb] relative rounded-[33554400px] shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#0a0a0a] text-[18px]">👨</p>
      </div>
    </div>
  );
}

function Text49() {
  return (
    <div className="h-[20px] relative shrink-0 w-[97.188px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px]">Jude Billingham</p>
      </div>
    </div>
  );
}

function Container130() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[287.375px]" data-name="Container">
      <Container131 />
      <Text49 />
    </div>
  );
}

function TableCell7() {
  return (
    <div className="absolute h-[73px] left-0 top-0 w-[335.375px]" data-name="Table Cell">
      <Container130 />
    </div>
  );
}

function TableCell8() {
  return (
    <div className="absolute h-[73px] left-[335.38px] top-0 w-[251.188px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">#BM545213201</p>
    </div>
  );
}

function TableCell9() {
  return (
    <div className="absolute h-[73px] left-[586.56px] top-0 w-[229.672px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">9 Jan 2024</p>
    </div>
  );
}

function TableCell10() {
  return (
    <div className="absolute h-[73px] left-[816.23px] top-0 w-[118.313px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">27</p>
    </div>
  );
}

function TableCell11() {
  return (
    <div className="absolute h-[73px] left-[934.55px] top-0 w-[262.359px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">Cardiology</p>
    </div>
  );
}

function Container132() {
  return <div className="absolute bg-[#00c950] left-[10px] rounded-[33554400px] size-[6px] top-[9px]" data-name="Container" />;
}

function Text50() {
  return (
    <div className="absolute bg-[#f0fdf4] h-[24px] left-[24px] rounded-[33554400px] top-[26px] w-[64.281px]" data-name="Text">
      <Container132 />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[16px] left-[22px] not-italic text-[#008236] text-[12px] top-[3px]">Active</p>
    </div>
  );
}

function TableCell12() {
  return (
    <div className="absolute h-[73px] left-[1196.91px] top-0 w-[188.813px]" data-name="Table Cell">
      <Text50 />
    </div>
  );
}

function TableCell13() {
  return (
    <div className="absolute h-[73px] left-[1385.72px] top-0 w-[220.281px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">275</p>
    </div>
  );
}

function TableRow2() {
  return (
    <div className="absolute border-[#e5e7eb] border-b border-solid h-[73px] left-0 top-[73px] w-[1606px]" data-name="Table Row">
      <TableCell7 />
      <TableCell8 />
      <TableCell9 />
      <TableCell10 />
      <TableCell11 />
      <TableCell12 />
      <TableCell13 />
    </div>
  );
}

function Container134() {
  return (
    <div className="bg-[#e5e7eb] relative rounded-[33554400px] shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#0a0a0a] text-[18px]">👩</p>
      </div>
    </div>
  );
}

function Text51() {
  return (
    <div className="h-[20px] relative shrink-0 w-[99.438px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px]">Leslie Alexander</p>
      </div>
    </div>
  );
}

function Container133() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[287.375px]" data-name="Container">
      <Container134 />
      <Text51 />
    </div>
  );
}

function TableCell14() {
  return (
    <div className="absolute h-[73px] left-0 top-0 w-[335.375px]" data-name="Table Cell">
      <Container133 />
    </div>
  );
}

function TableCell15() {
  return (
    <div className="absolute h-[73px] left-[335.38px] top-0 w-[251.188px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">#BG4120165761</p>
    </div>
  );
}

function TableCell16() {
  return (
    <div className="absolute h-[73px] left-[586.56px] top-0 w-[229.672px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">11 Jan 2024</p>
    </div>
  );
}

function TableCell17() {
  return (
    <div className="absolute h-[73px] left-[816.23px] top-0 w-[118.313px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">45</p>
    </div>
  );
}

function TableCell18() {
  return (
    <div className="absolute h-[73px] left-[934.55px] top-0 w-[262.359px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">Gastroenterology</p>
    </div>
  );
}

function Container135() {
  return <div className="absolute bg-[#00c950] left-[10px] rounded-[33554400px] size-[6px] top-[9px]" data-name="Container" />;
}

function Text52() {
  return (
    <div className="absolute bg-[#f0fdf4] h-[24px] left-[24px] rounded-[33554400px] top-[26px] w-[64.281px]" data-name="Text">
      <Container135 />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[16px] left-[22px] not-italic text-[#008236] text-[12px] top-[3px]">Active</p>
    </div>
  );
}

function TableCell19() {
  return (
    <div className="absolute h-[73px] left-[1196.91px] top-0 w-[188.813px]" data-name="Table Cell">
      <Text52 />
    </div>
  );
}

function TableCell20() {
  return (
    <div className="absolute h-[73px] left-[1385.72px] top-0 w-[220.281px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">175</p>
    </div>
  );
}

function TableRow3() {
  return (
    <div className="absolute border-[#e5e7eb] border-b border-solid h-[73px] left-0 top-[146px] w-[1606px]" data-name="Table Row">
      <TableCell14 />
      <TableCell15 />
      <TableCell16 />
      <TableCell17 />
      <TableCell18 />
      <TableCell19 />
      <TableCell20 />
    </div>
  );
}

function Container137() {
  return (
    <div className="bg-[#e5e7eb] relative rounded-[33554400px] shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#0a0a0a] text-[18px]">👨</p>
      </div>
    </div>
  );
}

function Text53() {
  return (
    <div className="h-[20px] relative shrink-0 w-[83.859px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px]">Michael Chen</p>
      </div>
    </div>
  );
}

function Container136() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[287.375px]" data-name="Container">
      <Container137 />
      <Text53 />
    </div>
  );
}

function TableCell21() {
  return (
    <div className="absolute h-[73px] left-0 top-0 w-[335.375px]" data-name="Table Cell">
      <Container136 />
    </div>
  );
}

function TableCell22() {
  return (
    <div className="absolute h-[73px] left-[335.38px] top-0 w-[251.188px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">#BR445896321</p>
    </div>
  );
}

function TableCell23() {
  return (
    <div className="absolute h-[73px] left-[586.56px] top-0 w-[229.672px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">12 Jan 2024</p>
    </div>
  );
}

function TableCell24() {
  return (
    <div className="absolute h-[73px] left-[816.23px] top-0 w-[118.313px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">52</p>
    </div>
  );
}

function TableCell25() {
  return (
    <div className="absolute h-[73px] left-[934.55px] top-0 w-[262.359px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">Neurology</p>
    </div>
  );
}

function Container138() {
  return <div className="absolute bg-[#00c950] left-[10px] rounded-[33554400px] size-[6px] top-[9px]" data-name="Container" />;
}

function Text54() {
  return (
    <div className="absolute bg-[#f0fdf4] h-[24px] left-[24px] rounded-[33554400px] top-[26px] w-[64.281px]" data-name="Text">
      <Container138 />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[16px] left-[22px] not-italic text-[#008236] text-[12px] top-[3px]">Active</p>
    </div>
  );
}

function TableCell26() {
  return (
    <div className="absolute h-[73px] left-[1196.91px] top-0 w-[188.813px]" data-name="Table Cell">
      <Text54 />
    </div>
  );
}

function TableCell27() {
  return (
    <div className="absolute h-[73px] left-[1385.72px] top-0 w-[220.281px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">310</p>
    </div>
  );
}

function TableRow4() {
  return (
    <div className="absolute border-[#e5e7eb] border-b border-solid h-[73px] left-0 top-[219px] w-[1606px]" data-name="Table Row">
      <TableCell21 />
      <TableCell22 />
      <TableCell23 />
      <TableCell24 />
      <TableCell25 />
      <TableCell26 />
      <TableCell27 />
    </div>
  );
}

function Container140() {
  return (
    <div className="bg-[#e5e7eb] relative rounded-[33554400px] shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#0a0a0a] text-[18px]">👩</p>
      </div>
    </div>
  );
}

function Text55() {
  return (
    <div className="h-[20px] relative shrink-0 w-[99.031px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px]">Emily Rodriguez</p>
      </div>
    </div>
  );
}

function Container139() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[287.375px]" data-name="Container">
      <Container140 />
      <Text55 />
    </div>
  );
}

function TableCell28() {
  return (
    <div className="absolute h-[72.5px] left-0 top-0 w-[335.375px]" data-name="Table Cell">
      <Container139 />
    </div>
  );
}

function TableCell29() {
  return (
    <div className="absolute h-[72.5px] left-[335.38px] top-0 w-[251.188px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">#BM789456123</p>
    </div>
  );
}

function TableCell30() {
  return (
    <div className="absolute h-[72.5px] left-[586.56px] top-0 w-[229.672px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">13 Jan 2024</p>
    </div>
  );
}

function TableCell31() {
  return (
    <div className="absolute h-[72.5px] left-[816.23px] top-0 w-[118.313px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">38</p>
    </div>
  );
}

function TableCell32() {
  return (
    <div className="absolute h-[72.5px] left-[934.55px] top-0 w-[262.359px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">Pediatrics</p>
    </div>
  );
}

function Container141() {
  return <div className="absolute bg-[#00c950] left-[10px] rounded-[33554400px] size-[6px] top-[9px]" data-name="Container" />;
}

function Text56() {
  return (
    <div className="absolute bg-[#f0fdf4] h-[24px] left-[24px] rounded-[33554400px] top-[26px] w-[64.281px]" data-name="Text">
      <Container141 />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[16px] left-[22px] not-italic text-[#008236] text-[12px] top-[3px]">Active</p>
    </div>
  );
}

function TableCell33() {
  return (
    <div className="absolute h-[72.5px] left-[1196.91px] top-0 w-[188.813px]" data-name="Table Cell">
      <Text56 />
    </div>
  );
}

function TableCell34() {
  return (
    <div className="absolute h-[72.5px] left-[1385.72px] top-0 w-[220.281px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[24.5px]">189</p>
    </div>
  );
}

function TableRow5() {
  return (
    <div className="absolute h-[72.5px] left-0 top-[292px] w-[1606px]" data-name="Table Row">
      <TableCell28 />
      <TableCell29 />
      <TableCell30 />
      <TableCell31 />
      <TableCell32 />
      <TableCell33 />
      <TableCell34 />
    </div>
  );
}

function TableBody() {
  return (
    <div className="absolute h-[364.5px] left-0 top-[40.5px] w-[1606px]" data-name="Table Body">
      <TableRow1 />
      <TableRow2 />
      <TableRow3 />
      <TableRow4 />
      <TableRow5 />
    </div>
  );
}

function Table() {
  return (
    <div className="h-[405px] overflow-clip relative shrink-0 w-full" data-name="Table">
      <TableHeader />
      <TableBody />
    </div>
  );
}

function Container121() {
  return (
    <div className="bg-white h-[494px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="content-stretch flex flex-col items-start p-px relative size-full">
        <Container122 />
        <Table />
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-[1569.484px]">
      <Container10 />
      <Container66 />
      <Frame13 />
      <Container121 />
    </div>
  );
}

function MainCOntent() {
  return (
    <div className="absolute bg-white content-stretch flex items-center left-[288px] px-[31px] py-[32px] top-[64px] w-[1632px]" data-name="Main COntent">
      <Frame7 />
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

function Icon36() {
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

function Text57() {
  return (
    <div className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#4a5565] text-[14px]">Last Update: Jan 2024-Oct 2024</p>
      </div>
    </div>
  );
}

function Container143() {
  return (
    <div className="bg-[#f9fafb] flex-[1_0_0] h-[38px] min-h-px min-w-px relative rounded-[10px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center px-[13px] py-px relative size-full">
          <Icon36 />
          <Text57 />
        </div>
      </div>
    </div>
  );
}

function Icon37() {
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

function Button14() {
  return (
    <div className="bg-white h-[32px] relative rounded-[8px] shrink-0 w-[134.047px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon37 />
        <p className="-translate-x-1/2 absolute font-['Jost:Regular',sans-serif] font-normal leading-[20px] left-[79px] text-[#001200] text-[14px] text-center top-[4px]">Export to CSV</p>
      </div>
    </div>
  );
}

function Icon38() {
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

function Button15() {
  return (
    <div className="bg-[#e0773b] h-[36px] relative rounded-[8px] shrink-0 w-[152.781px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon38 />
        <p className="-translate-x-1/2 absolute font-['Jost:Regular',sans-serif] font-normal leading-[20px] left-[88px] text-[14px] text-center text-white top-[6px]">Generate Report</p>
      </div>
    </div>
  );
}

function Icon39() {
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

function Button16() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[36px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8px] px-[8px] relative size-full">
        <Icon39 />
      </div>
    </div>
  );
}

function Icon40() {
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

function Button17() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[36px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8px] px-[8px] relative size-full">
        <Icon40 />
      </div>
    </div>
  );
}

function Text58() {
  return (
    <div className="h-[20px] relative shrink-0 w-[19.234px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#ec003f] text-[14px] text-center whitespace-pre-wrap">👤</p>
      </div>
    </div>
  );
}

function Container145() {
  return (
    <div className="bg-[#ffe4e6] flex-[1_0_0] h-[32px] min-h-px min-w-px relative rounded-[33554400px]" data-name="Container">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.016px] relative size-full">
          <Text58 />
        </div>
      </div>
    </div>
  );
}

function Icon41() {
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

function Button18() {
  return (
    <div className="flex-[1_0_0] h-[44px] min-h-px min-w-px relative rounded-[10px]" data-name="Button">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center px-[6px] relative size-full">
          <Container145 />
          <Icon41 />
        </div>
      </div>
    </div>
  );
}

function Icon42() {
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

function Button19() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[36px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8px] px-[8px] relative size-full">
        <Icon42 />
      </div>
    </div>
  );
}

function Container144() {
  return (
    <div className="h-[44px] relative shrink-0 w-[200px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Button16 />
        <Button17 />
        <Button18 />
        <Button19 />
      </div>
    </div>
  );
}

function Container142() {
  return (
    <div className="h-[44px] relative shrink-0 w-[780.672px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
        <Container143 />
        <Button14 />
        <Button15 />
        <Container144 />
      </div>
    </div>
  );
}

function TopBar() {
  return (
    <div className="bg-white content-stretch flex h-[64px] items-center justify-between pb-px pointer-events-auto px-[24px] sticky top-0 w-[1632px]" data-name="TopBar">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <Heading />
      <Container142 />
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="bg-white relative size-full" data-name="Dashboard">
      <Sidebar />
      <MainCOntent />
      <div className="absolute bottom-0 h-[1775px] left-[288px] pointer-events-none top-0">
        <TopBar />
      </div>
    </div>
  );
}