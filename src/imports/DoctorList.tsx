import svgPaths from "./svg-n0yxm9mzzu";
import imgImageWillyBenChen from "figma:asset/212ee5254f4dddc9a9044a42a31236e74462ecbc.png";
import imgImageWillyBenChen1 from "figma:asset/32603aa2bb5a605bdf4f394aa9dbfdb440bdd68e.png";
import imgImageWillyBenChen2 from "figma:asset/ebde54bf51c82f376a63af7bac8d85cd3d57126d.png";
import imgImageWillyBenChen3 from "figma:asset/c50aecc3d639d993708863451867f2935a00537d.png";
import imgImageWillyBenChen4 from "figma:asset/33bccd736b09bb834328c66866fd7f9eb4a133e0.png";
import imgImageWillyBenChen5 from "figma:asset/d0400c167c2b5599f72e19a01b70f51fb477fb65.png";
import imgImageWillyBenChen6 from "figma:asset/415ac49c979a1fa575f59368eef75d26bf4b88fd.png";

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

function Frame8() {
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

function Frame9() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] h-[703px] items-center relative shrink-0 w-full">
      <Frame8 />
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
        <Frame9 />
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
        <p className="absolute font-['Mansfield:Medium',sans-serif] leading-[32px] left-0 not-italic text-[#001200] text-[16px] top-[-1px]">All Doctors</p>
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

function List() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="list">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_2069_4037)" id="list">
          <g id="Vector" />
          <path d="M5.25 3.5H11.6667" id="Vector_2" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5.25 7H11.6667" id="Vector_3" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5.25 10.5H11.6667" id="Vector_4" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2.91667 3.5V3.50583" id="Vector_5" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2.91667 7V7.00583" id="Vector_6" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2.91667 10.5V10.5058" id="Vector_7" stroke="var(--stroke-0, #E0773B)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_2069_4037">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ListView() {
  return (
    <div className="bg-[#f3f4f6] content-stretch flex items-center p-[5px] relative rounded-[6px] shrink-0" data-name="List View">
      <List />
    </div>
  );
}

function LayoutGrid() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="layout-grid">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_2069_4030)" id="layout-grid">
          <g id="Vector" />
          <path d={svgPaths.p3efdfb00} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p3eb96540} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p560c000} id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p27cd1480} id="Vector_5" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_2069_4030">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ListView1() {
  return (
    <div className="content-stretch flex items-center justify-center p-[5px] relative rounded-[5px] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05)] shrink-0" data-name="List View">
      <LayoutGrid />
    </div>
  );
}

function GridView() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Grid View">
      <ListView />
      <ListView1 />
    </div>
  );
}

function Grid() {
  return (
    <div className="bg-white content-stretch flex gap-[4px] h-[40px] items-center justify-center p-[4px] relative rounded-[10px] shrink-0 w-[75px]" data-name="Grid">
      <div aria-hidden="true" className="absolute border border-[rgba(0,188,125,0.25)] border-solid inset-[-1px] pointer-events-none rounded-[11px] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05)]" />
      <GridView />
    </div>
  );
}

function Filter() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="filter">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_2065_651)" id="filter">
          <g id="Vector" />
          <path d={svgPaths.p1446ba00} id="Vector_2" stroke="var(--stroke-0, #00BC7D)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_2065_651">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ActionRight() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[40px] items-center px-[12px] py-[6px] relative rounded-[10px] shrink-0 w-[90px]" data-name="Action Right">
      <div aria-hidden="true" className="absolute border border-[rgba(0,188,125,0.25)] border-solid inset-[-1px] pointer-events-none rounded-[11px] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05)]" />
      <Filter />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#00bc7d] text-[14px] whitespace-nowrap">
        <p className="leading-[21px]">Filter</p>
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
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[16px] text-center text-white">Add New Doctor</p>
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="bg-[#e0773b] content-stretch flex gap-[8px] h-[40px] items-center px-[24px] relative rounded-[10px] shrink-0 w-[191.016px]" data-name="Button">
      <Icon21 />
      <Text15 />
    </div>
  );
}

function Frame() {
  return (
    <div className="relative shrink-0 w-[1083.016px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-center justify-end relative w-full">
        <Grid />
        <ActionRight />
        <Button8 />
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute content-stretch flex h-[40px] items-center justify-between left-[320px] top-[96px] w-[1576px]" data-name="Container">
      <Container15 />
      <Frame />
    </div>
  );
}

function Text16() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Jost:Regular',sans-serif] font-normal leading-[21px] left-[18.5px] text-[#00bc7d] text-[14px] text-center top-0 w-[37px] whitespace-pre-wrap">All (9)</p>
    </div>
  );
}

function Button9() {
  return (
    <div className="bg-[#ecfdf5] h-[36px] relative rounded-[8px] shrink-0 w-[70.656px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#00bc7d] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-px pt-[9px] px-[17px] relative size-full">
        <Text16 />
      </div>
    </div>
  );
}

function Text17() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Jost:Regular',sans-serif] font-normal leading-[21px] left-[37.5px] text-[#4a5565] text-[14px] text-center top-0 w-[75px] whitespace-pre-wrap">Available (5)</p>
    </div>
  );
}

function Button10() {
  return (
    <div className="bg-white flex-[1_0_0] h-[36px] min-h-px min-w-px relative rounded-[8px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-px pt-[9px] px-[17px] relative size-full">
        <Text17 />
      </div>
    </div>
  );
}

function Text18() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Jost:Regular',sans-serif] font-normal leading-[21px] left-[24px] text-[#4a5565] text-[14px] text-center top-0 w-[48px] whitespace-pre-wrap">Busy (3)</p>
    </div>
  );
}

function Button11() {
  return (
    <div className="bg-white h-[36px] relative rounded-[8px] shrink-0 w-[81.438px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-px pt-[9px] px-[17px] relative size-full">
        <Text18 />
      </div>
    </div>
  );
}

function Text19() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Jost:Regular',sans-serif] font-normal leading-[21px] left-[30px] text-[#4a5565] text-[14px] text-center top-0 w-[60px] whitespace-pre-wrap">Offline (1)</p>
    </div>
  );
}

function Button12() {
  return (
    <div className="bg-white h-[36px] relative rounded-[8px] shrink-0 w-[93.688px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-px pt-[9px] px-[17px] relative size-full">
        <Text19 />
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[36px] items-start left-0 top-px w-[390.016px]" data-name="Container">
      <Button9 />
      <Button10 />
      <Button11 />
      <Button12 />
    </div>
  );
}

function TextInput1() {
  return (
    <div className="absolute bg-[#f9fafb] h-[38px] left-0 rounded-[10px] top-0 w-[300px]" data-name="Text Input">
      <div className="content-stretch flex items-center overflow-clip pl-[40px] pr-[16px] relative rounded-[inherit] size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[14px] text-[rgba(10,10,10,0.5)]">Search doctors...</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Icon22() {
  return (
    <div className="absolute left-[12px] size-[16px] top-[11px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p107a080} id="Vector" stroke="var(--stroke-0, #99A1AF)" />
          <path d="M14 14L11.1 11.1" id="Vector_2" stroke="var(--stroke-0, #99A1AF)" />
        </g>
      </svg>
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute h-[38px] left-[1276px] top-0 w-[300px]" data-name="Container">
      <TextInput1 />
      <Icon22 />
    </div>
  );
}

function Container16() {
  return (
    <div className="absolute h-[38px] left-[320px] top-[160px] w-[1576px]" data-name="Container">
      <Container17 />
      <Container18 />
    </div>
  );
}

function PrimitiveButton() {
  return <div className="absolute bg-[#f3f3f5] border border-[rgba(0,0,0,0.1)] border-solid left-[24px] rounded-[4px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] size-[16px] top-[19px]" data-name="Primitive.button" />;
}

function HeaderCell() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[56.5px] left-0 top-0 w-[73.5px]" data-name="Header Cell">
      <PrimitiveButton />
    </div>
  );
}

function HeaderCell1() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[57px] left-[73px] top-0 w-[326px]" data-name="Header Cell">
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[16.5px]">Doctor Name</p>
    </div>
  );
}

function HeaderCell2() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[57px] left-[399px] top-0 w-[243px]" data-name="Header Cell">
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[16.5px]">Specialization</p>
    </div>
  );
}

function HeaderCell3() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[57px] left-[643px] top-0 w-[109px]" data-name="Header Cell">
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[16.5px]">Fees</p>
    </div>
  );
}

function HeaderCell4() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[57px] left-[752px] top-0 w-[197px]" data-name="Header Cell">
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[16.5px]">Last Appointment</p>
    </div>
  );
}

function HeaderCell5() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[57px] left-[948px] top-0 w-[143px]" data-name="Header Cell">
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[16.5px]">Experience</p>
    </div>
  );
}

function HeaderCell6() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[57px] left-[1090px] top-0 w-[223px]" data-name="Header Cell">
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[16.5px]">Availability / Timing</p>
    </div>
  );
}

function HeaderCell7() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[57px] left-[1312px] top-0 w-[169px]" data-name="Header Cell">
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[16.5px]">Status</p>
    </div>
  );
}

function HeaderCell8() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[57px] left-[1481.5px] top-[-0.25px] w-[113px]" data-name="Header Cell">
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[21px] left-[11.5px] not-italic text-[#4a5565] text-[14px] top-[16.25px]">Actions</p>
    </div>
  );
}

function TableRow() {
  return (
    <div className="absolute bg-[#f9fafb] border-[#e5e7eb] border-b border-solid h-[57px] left-0 top-0 w-[1594px]" data-name="Table Row">
      <HeaderCell />
      <HeaderCell1 />
      <HeaderCell2 />
      <HeaderCell3 />
      <HeaderCell4 />
      <HeaderCell5 />
      <HeaderCell6 />
      <HeaderCell7 />
      <HeaderCell8 />
    </div>
  );
}

function TableHeader() {
  return (
    <div className="absolute h-[57px] left-0 top-0 w-[1595px]" data-name="Table Header">
      <TableRow />
    </div>
  );
}

function PrimitiveButton1() {
  return <div className="absolute bg-[#f3f3f5] border border-[rgba(0,0,0,0.1)] border-solid left-[24px] rounded-[4px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] size-[16px] top-[27.5px]" data-name="Primitive.button" />;
}

function TableCell() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-0 top-0 w-[73.5px]" data-name="Table Cell">
      <PrimitiveButton1 />
    </div>
  );
}

function ImageWillyBenChen() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[40px]" data-name="Image (Willy Ben Chen)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgImageWillyBenChen} />
    </div>
  );
}

function Text20() {
  return (
    <div className="h-[21px] relative shrink-0 w-[92.813px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#101828] text-[14px] top-[-1px]">Willy Ben Chen</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[204.875px]" data-name="Container">
      <ImageWillyBenChen />
      <Text20 />
    </div>
  );
}

function TableCell1() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[74px] top-0 w-[325px]" data-name="Table Cell">
      <Container20 />
    </div>
  );
}

function TableCell2() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[72px] left-[399px] top-px w-[243px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Cardiologist</p>
    </div>
  );
}

function TableCell3() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[642px] top-0 w-[110px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">$458</p>
    </div>
  );
}

function TableCell4() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[752px] top-0 w-[197px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">10-02-1998</p>
    </div>
  );
}

function TableCell5() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[949px] top-0 w-[142px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">8+ Years</p>
    </div>
  );
}

function TableCell6() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1091px] top-0 w-[222px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[18px] not-italic text-[#4a5565] text-[14px] top-[26px]">Morning: 10:00 AM – 1:00 PM</p>
    </div>
  );
}

function StatusBadge() {
  return (
    <div className="absolute bg-[#eff6ff] content-stretch flex h-[27px] items-center justify-center left-[24px] rounded-[33554400px] top-[23.5px] w-[61.797px]" data-name="StatusBadge">
      <p className="font-['Arial:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#155dfc] text-[14px]">Active</p>
    </div>
  );
}

function TableCell7() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1312px] top-0 w-[169px]" data-name="Table Cell">
      <StatusBadge />
    </div>
  );
}

function Icon23() {
  return (
    <div className="absolute left-[4px] size-[20px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p39a1e780} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3986d480} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2b624e00} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Button13() {
  return (
    <div className="absolute left-[24px] rounded-[4px] size-[28px] top-[21.5px]" data-name="Button">
      <Icon23 />
    </div>
  );
}

function TableCell8() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1482px] top-[-1px] w-[113px]" data-name="Table Cell">
      <Button13 />
    </div>
  );
}

function TableRow1() {
  return (
    <div className="absolute border-[#e5e7eb] border-b border-solid h-[73px] left-0 top-0 w-[1595px]" data-name="Table Row">
      <TableCell />
      <TableCell1 />
      <TableCell2 />
      <TableCell3 />
      <TableCell4 />
      <TableCell5 />
      <TableCell6 />
      <TableCell7 />
      <TableCell8 />
    </div>
  );
}

function PrimitiveButton2() {
  return <div className="absolute bg-[#f3f3f5] border border-[rgba(0,0,0,0.1)] border-solid left-[24px] rounded-[4px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] size-[16px] top-[27.5px]" data-name="Primitive.button" />;
}

function TableCell9() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-0 top-0 w-[73.5px]" data-name="Table Cell">
      <PrimitiveButton2 />
    </div>
  );
}

function ImageWillyBenChen1() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[40px]" data-name="Image (Willy Ben Chen)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgImageWillyBenChen1} />
    </div>
  );
}

function Text21() {
  return (
    <div className="h-[21px] relative shrink-0 w-[92.813px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#101828] text-[14px] top-[-1px]">Nicholas Robertson</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[204.875px]" data-name="Container">
      <ImageWillyBenChen1 />
      <Text21 />
    </div>
  );
}

function TableCell10() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[74px] top-0 w-[325px]" data-name="Table Cell">
      <Container21 />
    </div>
  );
}

function TableCell11() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[72px] left-[399px] top-px w-[243px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Orthopedic Surgeon</p>
    </div>
  );
}

function TableCell12() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[642px] top-0 w-[110px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">$635</p>
    </div>
  );
}

function TableCell13() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[752px] top-0 w-[197px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">10-02-1990</p>
    </div>
  );
}

function TableCell14() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[949px] top-0 w-[142px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">5+ Years</p>
    </div>
  );
}

function TableCell15() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1091px] top-0 w-[222px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[22px] not-italic text-[#4a5565] text-[14px] top-[26px]">Evening: 5:00 PM – 8:00 PM</p>
    </div>
  );
}

function StatusBadge1() {
  return (
    <div className="absolute bg-[#fef2f2] content-stretch flex h-[27px] items-center justify-center left-[23.63px] rounded-[33554400px] top-[23.5px] w-[66.047px]" data-name="StatusBadge">
      <p className="font-['Arial:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#e7000b] text-[14px]">Inactive</p>
    </div>
  );
}

function TableCell16() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1312px] top-0 w-[169px]" data-name="Table Cell">
      <StatusBadge1 />
    </div>
  );
}

function Icon24() {
  return (
    <div className="absolute left-[4px] size-[20px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p39a1e780} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3986d480} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2b624e00} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Button14() {
  return (
    <div className="absolute left-[24px] rounded-[4px] size-[28px] top-[21.5px]" data-name="Button">
      <Icon24 />
    </div>
  );
}

function TableCell17() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1482px] top-[-1px] w-[113px]" data-name="Table Cell">
      <Button14 />
    </div>
  );
}

function TableRow2() {
  return (
    <div className="absolute border-[#e5e7eb] border-b border-solid h-[73px] left-0 top-[72px] w-[1595px]" data-name="Table Row">
      <TableCell9 />
      <TableCell10 />
      <TableCell11 />
      <TableCell12 />
      <TableCell13 />
      <TableCell14 />
      <TableCell15 />
      <TableCell16 />
      <TableCell17 />
    </div>
  );
}

function PrimitiveButton3() {
  return <div className="absolute bg-[#f3f3f5] border border-[rgba(0,0,0,0.1)] border-solid left-[24px] rounded-[4px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] size-[16px] top-[27.5px]" data-name="Primitive.button" />;
}

function TableCell18() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-0 top-0 w-[73.5px]" data-name="Table Cell">
      <PrimitiveButton3 />
    </div>
  );
}

function ImageWillyBenChen2() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[40px]" data-name="Image (Willy Ben Chen)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgImageWillyBenChen2} />
    </div>
  );
}

function Text22() {
  return (
    <div className="h-[21px] relative shrink-0 w-[92.813px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#101828] text-[14px] top-[-1px]">Sarah Mitchell</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[204.875px]" data-name="Container">
      <ImageWillyBenChen2 />
      <Text22 />
    </div>
  );
}

function TableCell19() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[74px] top-0 w-[325px]" data-name="Table Cell">
      <Container22 />
    </div>
  );
}

function TableCell20() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[72px] left-[399px] top-px w-[243px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Pediatrician</p>
    </div>
  );
}

function TableCell21() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[642px] top-0 w-[110px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">$635</p>
    </div>
  );
}

function TableCell22() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[752px] top-0 w-[197px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">10-02-1997</p>
    </div>
  );
}

function TableCell23() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[949px] top-0 w-[142px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">8+ Years</p>
    </div>
  );
}

function TableCell24() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1091px] top-0 w-[222px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[22px] not-italic text-[#4a5565] text-[14px] top-[26px]">Evening: 5:00 PM – 8:00 PM</p>
    </div>
  );
}

function StatusBadge2() {
  return (
    <div className="absolute bg-[#fef2f2] content-stretch flex h-[27px] items-center justify-center left-[27px] rounded-[33554400px] top-[23px] w-[66.047px]" data-name="StatusBadge">
      <p className="font-['Arial:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#e7000b] text-[14px]">Inactive</p>
    </div>
  );
}

function TableCell25() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1312px] top-0 w-[169px]" data-name="Table Cell">
      <StatusBadge2 />
    </div>
  );
}

function Icon25() {
  return (
    <div className="absolute left-[4px] size-[20px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p39a1e780} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3986d480} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2b624e00} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Button15() {
  return (
    <div className="absolute left-[24px] rounded-[4px] size-[28px] top-[21.5px]" data-name="Button">
      <Icon25 />
    </div>
  );
}

function TableCell26() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1482px] top-[-1px] w-[113px]" data-name="Table Cell">
      <Button15 />
    </div>
  );
}

function TableRow3() {
  return (
    <div className="absolute border-[#e5e7eb] border-b border-solid h-[73px] left-0 top-[145px] w-[1595px]" data-name="Table Row">
      <TableCell18 />
      <TableCell19 />
      <TableCell20 />
      <TableCell21 />
      <TableCell22 />
      <TableCell23 />
      <TableCell24 />
      <TableCell25 />
      <TableCell26 />
    </div>
  );
}

function PrimitiveButton4() {
  return <div className="absolute bg-[#f3f3f5] border border-[rgba(0,0,0,0.1)] border-solid left-[24px] rounded-[4px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] size-[16px] top-[27.5px]" data-name="Primitive.button" />;
}

function TableCell27() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-0 top-0 w-[73.5px]" data-name="Table Cell">
      <PrimitiveButton4 />
    </div>
  );
}

function ImageWillyBenChen3() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[40px]" data-name="Image (Willy Ben Chen)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgImageWillyBenChen3} />
    </div>
  );
}

function Text23() {
  return (
    <div className="h-[21px] relative shrink-0 w-[92.813px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#101828] text-[14px] top-[-1px]">James Wong</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[204.875px]" data-name="Container">
      <ImageWillyBenChen3 />
      <Text23 />
    </div>
  );
}

function TableCell28() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[74px] top-0 w-[325px]" data-name="Table Cell">
      <Container23 />
    </div>
  );
}

function TableCell29() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[72px] left-[399px] top-px w-[243px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Psychiatrist</p>
    </div>
  );
}

function TableCell30() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[642px] top-0 w-[110px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">$635</p>
    </div>
  );
}

function TableCell31() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[752px] top-0 w-[197px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">10-02-2000</p>
    </div>
  );
}

function TableCell32() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[949px] top-0 w-[142px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">8+ Years</p>
    </div>
  );
}

function TableCell33() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1091px] top-0 w-[222px]" data-name="Table Cell">
      <div className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[18px] not-italic text-[#4a5565] text-[14px] top-[15px] whitespace-nowrap">
        <p className="mb-0">Morning: 10:00 AM – 1:00 PM</p>
        <p>Evening: 5:00 PM – 8:00 PM</p>
      </div>
    </div>
  );
}

function StatusBadge3() {
  return (
    <div className="absolute bg-[#eff6ff] content-stretch flex h-[27px] items-start left-[24px] px-[12px] py-[4px] rounded-[33554400px] top-[23.5px] w-[61.797px]" data-name="StatusBadge">
      <p className="font-['Arial:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#155dfc] text-[14px]">Active</p>
    </div>
  );
}

function TableCell34() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1312px] top-0 w-[169px]" data-name="Table Cell">
      <StatusBadge3 />
    </div>
  );
}

function Icon26() {
  return (
    <div className="absolute left-[4px] size-[20px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p39a1e780} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3986d480} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2b624e00} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Button16() {
  return (
    <div className="absolute left-[24px] rounded-[4px] size-[28px] top-[21.5px]" data-name="Button">
      <Icon26 />
    </div>
  );
}

function TableCell35() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1482px] top-[-1px] w-[113px]" data-name="Table Cell">
      <Button16 />
    </div>
  );
}

function TableRow4() {
  return (
    <div className="absolute border-[#e5e7eb] border-b border-solid h-[73px] left-0 top-[217px] w-[1595px]" data-name="Table Row">
      <TableCell27 />
      <TableCell28 />
      <TableCell29 />
      <TableCell30 />
      <TableCell31 />
      <TableCell32 />
      <TableCell33 />
      <TableCell34 />
      <TableCell35 />
    </div>
  );
}

function PrimitiveButton5() {
  return <div className="absolute bg-[#f3f3f5] border border-[rgba(0,0,0,0.1)] border-solid left-[24px] rounded-[4px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] size-[16px] top-[27.5px]" data-name="Primitive.button" />;
}

function TableCell36() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-0 top-0 w-[73.5px]" data-name="Table Cell">
      <PrimitiveButton5 />
    </div>
  );
}

function ImageWillyBenChen4() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[40px]" data-name="Image (Willy Ben Chen)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgImageWillyBenChen4} />
    </div>
  );
}

function Text24() {
  return (
    <div className="h-[21px] relative shrink-0 w-[92.813px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#101828] text-[14px] top-[-1px]">Lina Garcia</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[204.875px]" data-name="Container">
      <ImageWillyBenChen4 />
      <Text24 />
    </div>
  );
}

function TableCell37() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[74px] top-0 w-[325px]" data-name="Table Cell">
      <Container24 />
    </div>
  );
}

function TableCell38() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[72px] left-[399px] top-px w-[243px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Oncologist</p>
    </div>
  );
}

function TableCell39() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[642px] top-0 w-[110px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">$635</p>
    </div>
  );
}

function TableCell40() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[752px] top-0 w-[197px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">10-02-2002</p>
    </div>
  );
}

function TableCell41() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[949px] top-0 w-[142px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">8+ Years</p>
    </div>
  );
}

function TableCell42() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1091px] top-0 w-[222px]" data-name="Table Cell">
      <div className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[18px] not-italic text-[#4a5565] text-[14px] top-[15px] whitespace-nowrap">
        <p className="mb-0">Morning: 10:00 AM – 1:00 PM</p>
        <p>Evening: 5:00 PM – 8:00 PM</p>
      </div>
    </div>
  );
}

function StatusBadge4() {
  return (
    <div className="absolute bg-[#fef2f2] content-stretch flex h-[27px] items-start left-[24px] px-[12px] py-[4px] rounded-[33554400px] top-[23px] w-[75px]" data-name="StatusBadge">
      <p className="font-['Arial:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#e7000b] text-[14px]">In active</p>
    </div>
  );
}

function TableCell43() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1312px] top-0 w-[169px]" data-name="Table Cell">
      <StatusBadge4 />
    </div>
  );
}

function Icon27() {
  return (
    <div className="absolute left-[4px] size-[20px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p39a1e780} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3986d480} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2b624e00} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Button17() {
  return (
    <div className="absolute left-[24px] rounded-[4px] size-[28px] top-[21.5px]" data-name="Button">
      <Icon27 />
    </div>
  );
}

function TableCell44() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1482px] top-[-1px] w-[113px]" data-name="Table Cell">
      <Button17 />
    </div>
  );
}

function TableRow5() {
  return (
    <div className="absolute border-[#e5e7eb] border-b border-solid h-[73px] left-0 top-[290px] w-[1595px]" data-name="Table Row">
      <TableCell36 />
      <TableCell37 />
      <TableCell38 />
      <TableCell39 />
      <TableCell40 />
      <TableCell41 />
      <TableCell42 />
      <TableCell43 />
      <TableCell44 />
    </div>
  );
}

function PrimitiveButton6() {
  return <div className="absolute bg-[#f3f3f5] border border-[rgba(0,0,0,0.1)] border-solid left-[24px] rounded-[4px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] size-[16px] top-[27.5px]" data-name="Primitive.button" />;
}

function TableCell45() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-0 top-0 w-[73.5px]" data-name="Table Cell">
      <PrimitiveButton6 />
    </div>
  );
}

function ImageWillyBenChen5() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[40px]" data-name="Image (Willy Ben Chen)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgImageWillyBenChen5} />
    </div>
  );
}

function Text25() {
  return (
    <div className="h-[21px] relative shrink-0 w-[92.813px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#101828] text-[14px] top-[-1px]">Emily Watford</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[204.875px]" data-name="Container">
      <ImageWillyBenChen5 />
      <Text25 />
    </div>
  );
}

function TableCell46() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[74px] top-0 w-[325px]" data-name="Table Cell">
      <Container25 />
    </div>
  );
}

function TableCell47() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[72px] left-[399px] top-px w-[243px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Neurosurgeon</p>
    </div>
  );
}

function TableCell48() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[642px] top-0 w-[110px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">$635</p>
    </div>
  );
}

function TableCell49() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[752px] top-0 w-[197px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">10-02-2005</p>
    </div>
  );
}

function TableCell50() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[949px] top-0 w-[142px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">8+ Years</p>
    </div>
  );
}

function TableCell51() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1091px] top-0 w-[222px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[22px] not-italic text-[#4a5565] text-[14px] top-[26px]">Evening: 5:00 PM – 8:00 PM</p>
    </div>
  );
}

function StatusBadge5() {
  return (
    <div className="absolute bg-[#eff6ff] content-stretch flex h-[27px] items-start left-[24px] px-[12px] py-[4px] rounded-[33554400px] top-[23.5px] w-[61.797px]" data-name="StatusBadge">
      <p className="font-['Arial:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#155dfc] text-[14px]">Active</p>
    </div>
  );
}

function TableCell52() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1312px] top-0 w-[169px]" data-name="Table Cell">
      <StatusBadge5 />
    </div>
  );
}

function Icon28() {
  return (
    <div className="absolute left-[4px] size-[20px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p39a1e780} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3986d480} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2b624e00} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Button18() {
  return (
    <div className="absolute left-[24px] rounded-[4px] size-[28px] top-[21.5px]" data-name="Button">
      <Icon28 />
    </div>
  );
}

function TableCell53() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1482px] top-[-1px] w-[113px]" data-name="Table Cell">
      <Button18 />
    </div>
  );
}

function TableRow6() {
  return (
    <div className="absolute border-[#e5e7eb] border-b border-solid h-[73px] left-0 top-[363px] w-[1595px]" data-name="Table Row">
      <TableCell45 />
      <TableCell46 />
      <TableCell47 />
      <TableCell48 />
      <TableCell49 />
      <TableCell50 />
      <TableCell51 />
      <TableCell52 />
      <TableCell53 />
    </div>
  );
}

function PrimitiveButton7() {
  return <div className="absolute bg-[#f3f3f5] border border-[rgba(0,0,0,0.1)] border-solid left-[24px] rounded-[4px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] size-[16px] top-[27.5px]" data-name="Primitive.button" />;
}

function TableCell54() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-0 top-0 w-[73.5px]" data-name="Table Cell">
      <PrimitiveButton7 />
    </div>
  );
}

function ImageWillyBenChen6() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[40px]" data-name="Image (Willy Ben Chen)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgImageWillyBenChen6} />
    </div>
  );
}

function Text26() {
  return (
    <div className="h-[21px] relative shrink-0 w-[92.813px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#101828] text-[14px] top-[-1px]">Ahmed Ibrahim</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[204.875px]" data-name="Container">
      <ImageWillyBenChen6 />
      <Text26 />
    </div>
  );
}

function TableCell55() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[74px] top-0 w-[325px]" data-name="Table Cell">
      <Container26 />
    </div>
  );
}

function TableCell56() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[72px] left-[399px] top-px w-[243px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Pulmonologist</p>
    </div>
  );
}

function TableCell57() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[642px] top-0 w-[110px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">$635</p>
    </div>
  );
}

function TableCell58() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[752px] top-0 w-[197px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">10-02-1999</p>
    </div>
  );
}

function TableCell59() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[949px] top-0 w-[142px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">8+ Years</p>
    </div>
  );
}

function TableCell60() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1091px] top-0 w-[222px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[18px] not-italic text-[#4a5565] text-[14px] top-[26px]">Morning: 10:00 AM – 1:00 PM</p>
    </div>
  );
}

function StatusBadge6() {
  return (
    <div className="absolute bg-[#eff6ff] content-stretch flex h-[27px] items-start left-[23px] px-[12px] py-[4px] rounded-[33554400px] top-[23px] w-[61.797px]" data-name="StatusBadge">
      <p className="font-['Arial:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#155dfc] text-[14px]">Active</p>
    </div>
  );
}

function TableCell61() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1312px] top-0 w-[169px]" data-name="Table Cell">
      <StatusBadge6 />
    </div>
  );
}

function Icon29() {
  return (
    <div className="absolute left-[4px] size-[20px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p39a1e780} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3986d480} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2b624e00} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Button19() {
  return (
    <div className="absolute left-[24px] rounded-[4px] size-[28px] top-[21.5px]" data-name="Button">
      <Icon29 />
    </div>
  );
}

function TableCell62() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1482px] top-[-1px] w-[113px]" data-name="Table Cell">
      <Button19 />
    </div>
  );
}

function TableRow7() {
  return (
    <div className="absolute border-[#e5e7eb] border-b border-solid h-[73px] left-0 top-[436px] w-[1595px]" data-name="Table Row">
      <TableCell54 />
      <TableCell55 />
      <TableCell56 />
      <TableCell57 />
      <TableCell58 />
      <TableCell59 />
      <TableCell60 />
      <TableCell61 />
      <TableCell62 />
    </div>
  );
}

function TableBody() {
  return (
    <div className="absolute h-[512px] left-0 top-[56px] w-[1595px]" data-name="Table Body">
      <TableRow1 />
      <TableRow2 />
      <TableRow3 />
      <TableRow4 />
      <TableRow5 />
      <TableRow6 />
      <TableRow7 />
    </div>
  );
}

function Table() {
  return (
    <div className="h-[565px] relative shrink-0 w-full" data-name="Table">
      <TableHeader />
      <TableBody />
    </div>
  );
}

function Button20() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[49.5px] not-italic text-[#99a1af] text-[16px] text-center top-[2px]">{`< Previous`}</p>
      </div>
    </div>
  );
}

function Button21() {
  return (
    <div className="bg-[#00bc7d] h-[32px] relative rounded-[4px] shrink-0 w-[32.625px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[16.5px] not-italic text-[16px] text-center text-white top-[2px]">1</p>
      </div>
    </div>
  );
}

function Button22() {
  return (
    <div className="h-[32px] relative rounded-[4px] shrink-0 w-[32.625px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[16.5px] not-italic text-[#4a5565] text-[16px] text-center top-[2px]">2</p>
      </div>
    </div>
  );
}

function Button23() {
  return (
    <div className="h-[32px] relative rounded-[4px] shrink-0 w-[32.625px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[16.5px] not-italic text-[#4a5565] text-[16px] text-center top-[2px]">3</p>
      </div>
    </div>
  );
}

function Text27() {
  return (
    <div className="h-[32px] relative shrink-0 w-[34.406px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[12px] not-italic text-[#4a5565] text-[16px] top-[2px]">...</p>
      </div>
    </div>
  );
}

function Button24() {
  return (
    <div className="h-[32px] relative rounded-[4px] shrink-0 w-[41.25px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[21px] not-italic text-[#4a5565] text-[16px] text-center top-[2px]">32</p>
      </div>
    </div>
  );
}

function Button25() {
  return (
    <div className="h-[32px] relative shrink-0 w-[72.438px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[36.5px] not-italic text-[#4a5565] text-[16px] text-center top-[2px]">{`Next >`}</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="h-[32px] relative shrink-0 w-[392.953px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Button20 />
        <Button21 />
        <Button22 />
        <Button23 />
        <Text27 />
        <Button24 />
        <Button25 />
      </div>
    </div>
  );
}

function Button26() {
  return (
    <div className="absolute h-[21px] left-[204.58px] top-0 w-[53.328px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[27px] not-italic text-[#00bc7d] text-[14px] text-center top-[-1px]">Show All</p>
    </div>
  );
}

function Container29() {
  return (
    <div className="h-[21px] relative shrink-0 w-[257.906px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#4a5565] text-[14px] top-[-1px]">Showing 1 to 10 of 352 entries</p>
        <Button26 />
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="h-[65px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pt-px px-[24px] relative size-full">
          <Container28 />
          <Container29 />
        </div>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="absolute bg-white h-[634px] left-[320px] rounded-[10px] top-[222px] w-[1576px]" data-name="Container">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Table />
        <Container27 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Text28() {
  return (
    <div className="h-[20px] relative shrink-0 w-[12px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[6px] not-italic text-[#4a5565] text-[16px] text-center top-[-2px]">×</p>
      </div>
    </div>
  );
}

function Button27() {
  return (
    <div className="bg-[#e5e7eb] content-stretch flex items-center justify-center opacity-50 pr-[0.016px] relative rounded-[100px] shrink-0 size-[18px]" data-name="Button">
      <Text28 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="h-[48px] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pr-[10px] py-[10px] relative size-full">
          <p className="font-['Jost:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#001200] text-[18px]">Actions</p>
          <Button27 />
        </div>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="h-[32px] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pr-[10px] py-[10px] relative size-full">
          <p className="font-['Jost:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4a5565] text-[12px]">{`View `}</p>
        </div>
      </div>
    </div>
  );
}

function CharmTick() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="charm:tick">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="charm:tick">
          <path d={svgPaths.p36eaaf80} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="h-[32px] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center pr-[10px] py-[10px] relative size-full">
          <CharmTick />
          <p className="font-['Jost:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4a5565] text-[12px]">{`Edit `}</p>
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="h-[32px] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pr-[10px] py-[10px] relative size-full">
          <p className="font-['Jost:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4a5565] text-[12px]">Disable</p>
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="h-[32px] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pr-[10px] py-[10px] relative size-full">
          <p className="font-['Jost:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#e0773b] text-[12px]">Book Appointment</p>
        </div>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="h-[32px] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pr-[10px] py-[10px] relative size-full">
          <p className="font-['Jost:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[14px] text-[red]">Cancel Appointment</p>
        </div>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame1 />
      <Frame2 />
      <Frame3 />
      <Frame4 />
      <Frame5 />
      <Frame6 />
    </div>
  );
}

function Popup() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[242px] items-start left-[1590px] p-[17px] rounded-[7px] top-[715px] w-[210px]" data-name="popup">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[7px] shadow-[2px_2px_5px_0px_rgba(0,0,0,0.1)]" />
      <Frame7 />
    </div>
  );
}

export default function DoctorList() {
  return (
    <div className="bg-white relative size-full" data-name="Doctor List">
      <Sidebar />
      <div className="absolute bottom-0 h-[1080px] left-[288px] pointer-events-none top-0">
        <TopBar />
      </div>
      <div className="absolute bg-white h-[1016px] left-[288px] top-[64px] w-[1632px]" data-name="cover" />
      <Container14 />
      <Container16 />
      <Container19 />
      <Popup />
    </div>
  );
}