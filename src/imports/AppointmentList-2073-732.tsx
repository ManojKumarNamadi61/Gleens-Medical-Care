import svgPaths from "./svg-a08th08rj2";
import imgImageWillyBenChen from "figma:asset/212ee5254f4dddc9a9044a42a31236e74462ecbc.png";
import imgImageWillyBenChen1 from "figma:asset/32603aa2bb5a605bdf4f394aa9dbfdb440bdd68e.png";
import imgImageWillyBenChen2 from "figma:asset/ebde54bf51c82f376a63af7bac8d85cd3d57126d.png";
import imgImageWillyBenChen3 from "figma:asset/c50aecc3d639d993708863451867f2935a00537d.png";
import imgImageWillyBenChen4 from "figma:asset/33bccd736b09bb834328c66866fd7f9eb4a133e0.png";
import imgImageWillyBenChen5 from "figma:asset/d0400c167c2b5599f72e19a01b70f51fb477fb65.png";
import imgImageWillyBenChen6 from "figma:asset/415ac49c979a1fa575f59368eef75d26bf4b88fd.png";
import imgImageWillyBenChen7 from "figma:asset/9339e8071ddc4a28f74cc84386e921889ce03be1.png";
import imgImageWillyBenChen8 from "figma:asset/91384c304e8bcb902c9b8cc86cc02f1392840deb.png";
import imgImageWillyBenChen9 from "figma:asset/7042a84b3d6a7edb0157de0a7bf383dd2673a1be.png";
import imgImageWillyBenChen10 from "figma:asset/90e1ecc9b7453f0b3384e42cc6e8033e35e6d658.png";

function Frame() {
  return <div className="absolute h-[64px] left-[256px] top-0 w-[1664px]" />;
}

function App() {
  return (
    <div className="absolute bg-[#f9fafb] h-[1080px] left-0 top-0 w-[1920px]" data-name="App">
      <Frame />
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

function Icon() {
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

function Text() {
  return (
    <div className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#4a5565] text-[14px]">Last Update: Jan 2024-Oct 2024</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="bg-[#f9fafb] flex-[1_0_0] h-[38px] min-h-px min-w-px relative rounded-[10px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center px-[13px] py-px relative size-full">
          <Icon />
          <Text />
        </div>
      </div>
    </div>
  );
}

function Icon1() {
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

function Button() {
  return (
    <div className="bg-white h-[32px] relative rounded-[8px] shrink-0 w-[134.047px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon1 />
        <p className="-translate-x-1/2 absolute font-['Jost:Regular',sans-serif] font-normal leading-[20px] left-[79px] text-[#001200] text-[14px] text-center top-[4px]">Export to CSV</p>
      </div>
    </div>
  );
}

function Icon2() {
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

function Button1() {
  return (
    <div className="bg-[#e0773b] h-[36px] relative rounded-[8px] shrink-0 w-[152.781px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon2 />
        <p className="-translate-x-1/2 absolute font-['Jost:Regular',sans-serif] font-normal leading-[20px] left-[88px] text-[14px] text-center text-white top-[6px]">Generate Report</p>
      </div>
    </div>
  );
}

function Icon3() {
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

function Button2() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[36px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8px] px-[8px] relative size-full">
        <Icon3 />
      </div>
    </div>
  );
}

function Icon4() {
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

function Button3() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[36px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8px] px-[8px] relative size-full">
        <Icon4 />
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[20px] relative shrink-0 w-[19.234px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#ec003f] text-[14px] text-center whitespace-pre-wrap">👤</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="bg-[#ffe4e6] flex-[1_0_0] h-[32px] min-h-px min-w-px relative rounded-[33554400px]" data-name="Container">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.016px] relative size-full">
          <Text1 />
        </div>
      </div>
    </div>
  );
}

function Icon5() {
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

function Button4() {
  return (
    <div className="flex-[1_0_0] h-[44px] min-h-px min-w-px relative rounded-[10px]" data-name="Button">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center px-[6px] relative size-full">
          <Container3 />
          <Icon5 />
        </div>
      </div>
    </div>
  );
}

function Icon6() {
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

function Button5() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[36px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8px] px-[8px] relative size-full">
        <Icon6 />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[44px] relative shrink-0 w-[200px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Button2 />
        <Button3 />
        <Button4 />
        <Button5 />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="h-[44px] relative shrink-0 w-[780.672px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
        <Container1 />
        <Button />
        <Button1 />
        <Container2 />
      </div>
    </div>
  );
}

function TopBar() {
  return (
    <div className="bg-white content-stretch flex h-[64px] items-center justify-between pb-px pointer-events-auto px-[24px] sticky top-0 w-[1664px]" data-name="TopBar">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <Heading />
      <Container />
    </div>
  );
}

function Icon7() {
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

function Button6() {
  return (
    <div className="bg-[#f3f4f6] relative rounded-[10px] shrink-0 size-[40px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon7 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Mansfield:Medium',sans-serif] leading-[32px] left-0 not-italic text-[#001200] text-[16px] top-[-1px]">Appointments</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[40px] relative shrink-0 w-[150px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
        <Button6 />
        <Heading1 />
      </div>
    </div>
  );
}

function UilCalender({ className }: { className?: string }) {
  return (
    <div className={className || "relative shrink-0 size-[16px]"} data-name="uil:calender">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute inset-[8.33%]" data-name="Vector">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
            <path d={svgPaths.p3271f780} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[16px] text-center text-white">Calendar View</p>
      </div>
    </div>
  );
}

function Button7() {
  return (
    <div className="bg-[#e0773b] content-stretch flex gap-[8px] h-[40px] items-center px-[24px] relative rounded-[10px] shrink-0 w-[191.016px]" data-name="Button">
      <UilCalender />
      <Text2 />
    </div>
  );
}

function Icon8() {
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

function Text3() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[16px] text-center text-white">Add New Patient</p>
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="bg-[#e0773b] content-stretch flex gap-[8px] h-[40px] items-center px-[24px] relative rounded-[10px] shrink-0 w-[191.016px]" data-name="Button">
      <Icon8 />
      <Text3 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="relative shrink-0 w-[1083.016px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-center justify-end relative w-full">
        <Button7 />
        <Button8 />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute content-stretch flex h-[40px] items-center justify-between left-[288px] top-[96px] w-[1597px]" data-name="Container">
      <Container5 />
      <Frame1 />
    </div>
  );
}

function Button9() {
  return (
    <div className="bg-[#ecfdf5] h-[36px] relative rounded-[8px] shrink-0 w-[160px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#00bc7d] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-px pt-[9px] px-[17px] relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[21px] relative shrink-0 text-[#00bc7d] text-[14px] text-center w-[150px] whitespace-pre-wrap">All Appointments(100)</p>
      </div>
    </div>
  );
}

function Button10() {
  return (
    <div className="bg-white h-[36px] relative rounded-[8px] shrink-0 w-[125px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[21px] relative shrink-0 text-[#4a5565] text-[14px] text-center w-[109px] whitespace-pre-wrap">Upcoming (10)</p>
      </div>
    </div>
  );
}

function Button11() {
  return (
    <div className="bg-white h-[36px] relative rounded-[8px] shrink-0 w-[125px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[21px] relative shrink-0 text-[#4a5565] text-[14px] text-center w-full whitespace-pre-wrap">Today (50)</p>
      </div>
    </div>
  );
}

function Button12() {
  return (
    <div className="bg-white h-[36px] relative rounded-[8px] shrink-0 w-[125px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[21px] relative shrink-0 text-[#4a5565] text-[14px] text-center w-[84px] whitespace-pre-wrap">Complete (1)</p>
      </div>
    </div>
  );
}

function Button13() {
  return (
    <div className="bg-white h-[36px] relative rounded-[8px] shrink-0 w-[125px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[21px] relative shrink-0 text-[#4a5565] text-[14px] text-center w-[84px] whitespace-pre-wrap">Cancelled (2)</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[36px] items-start left-0 top-px w-[708px]" data-name="Container">
      <Button9 />
      <Button10 />
      <Button11 />
      <Button12 />
      <Button13 />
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
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[16.5px]">Patient</p>
    </div>
  );
}

function HeaderCell2() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[57px] left-[399px] top-0 w-[243px]" data-name="Header Cell">
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[16.5px]">Doctor</p>
    </div>
  );
}

function HeaderCell3() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[57px] left-[643px] top-0 w-[109px]" data-name="Header Cell">
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[16.5px]">Age</p>
    </div>
  );
}

function HeaderCell4() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[57px] left-[752px] top-0 w-[197px]" data-name="Header Cell">
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[16.5px]">{`Date & Time`}</p>
    </div>
  );
}

function HeaderCell5() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[57px] left-[948px] top-0 w-[143px]" data-name="Header Cell">
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[16.5px]">Duration</p>
    </div>
  );
}

function HeaderCell6() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[57px] left-[1090px] top-0 w-[223px]" data-name="Header Cell">
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[16.5px]">Type</p>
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
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[21px] left-[12.5px] not-italic text-[#4a5565] text-[14px] top-[17.25px]">Action</p>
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

function Text4() {
  return (
    <div className="h-[21px] relative shrink-0 w-[92.813px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#101828] text-[14px] top-[-1px]">Willy Ben Chen</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[204.875px]" data-name="Container">
      <ImageWillyBenChen />
      <Text4 />
    </div>
  );
}

function TableCell1() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[74px] top-0 w-[325px]" data-name="Table Cell">
      <Container9 />
    </div>
  );
}

function TableCell2() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[72px] left-[399px] top-px w-[243px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Dr. Sarah Johnson</p>
    </div>
  );
}

function TableCell3() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[642px] top-0 w-[110px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">27</p>
    </div>
  );
}

function TableCell4() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[752px] top-0 w-[197px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">
        10-02-2025
        <br aria-hidden="true" />
        10:00 AM
      </p>
    </div>
  );
}

function TableCell5() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[949px] top-0 w-[142px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">30 min</p>
    </div>
  );
}

function TableCell6() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1091px] top-0 w-[222px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Check-up</p>
    </div>
  );
}

function StatusBadge() {
  return (
    <div className="absolute bg-[#eff6ff] content-stretch flex h-[27px] items-center justify-center left-[22px] px-[12px] py-[4px] rounded-[33554400px] top-[23px] w-[90px]" data-name="StatusBadge">
      <p className="font-['Arial:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#155dfc] text-[14px]">Confirmed</p>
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

function Icon9() {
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
      <Icon9 />
    </div>
  );
}

function TableCell8() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1482px] top-[-1px] w-[113px]" data-name="Table Cell">
      <Button14 />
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

function Text5() {
  return (
    <div className="h-[21px] relative shrink-0 w-[92.813px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#101828] text-[14px] top-[-1px]">Nicholas Robertson</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[204.875px]" data-name="Container">
      <ImageWillyBenChen1 />
      <Text5 />
    </div>
  );
}

function TableCell10() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[74px] top-0 w-[325px]" data-name="Table Cell">
      <Container10 />
    </div>
  );
}

function TableCell11() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[72px] left-[399px] top-px w-[243px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Dr. Michael Chen</p>
    </div>
  );
}

function TableCell12() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[642px] top-0 w-[110px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">22</p>
    </div>
  );
}

function TableCell13() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[752px] top-0 w-[197px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">
        10-02-2025
        <br aria-hidden="true" />
        10:30 AM
      </p>
    </div>
  );
}

function TableCell14() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[949px] top-0 w-[142px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">45 min</p>
    </div>
  );
}

function TableCell15() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1091px] top-0 w-[222px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Consultation</p>
    </div>
  );
}

function StatusBadge1() {
  return (
    <div className="absolute bg-[#fef2f2] content-stretch flex h-[27px] items-start left-[24px] px-[12px] py-[4px] rounded-[33554400px] top-[24px] w-[90px]" data-name="StatusBadge">
      <p className="font-['Arial:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#e7000b] text-[14px]">Cancelled</p>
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

function Icon10() {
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
      <Icon10 />
    </div>
  );
}

function TableCell17() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1482px] top-[-1px] w-[113px]" data-name="Table Cell">
      <Button15 />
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

function Text6() {
  return (
    <div className="h-[21px] relative shrink-0 w-[92.813px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#101828] text-[14px] top-[-1px]">Sarah Mitchell</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[204.875px]" data-name="Container">
      <ImageWillyBenChen2 />
      <Text6 />
    </div>
  );
}

function TableCell19() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[74px] top-0 w-[325px]" data-name="Table Cell">
      <Container11 />
    </div>
  );
}

function TableCell20() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[72px] left-[399px] top-px w-[243px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Dr. James Wilson</p>
    </div>
  );
}

function TableCell21() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[642px] top-0 w-[110px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">33</p>
    </div>
  );
}

function TableCell22() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[752px] top-0 w-[197px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">
        10-02-2025
        <br aria-hidden="true" />
        11:15 AM
      </p>
    </div>
  );
}

function TableCell23() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[949px] top-0 w-[142px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">25 min</p>
    </div>
  );
}

function TableCell24() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1091px] top-0 w-[222px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Follow-up</p>
    </div>
  );
}

function StatusBadge2() {
  return (
    <div className="absolute bg-[#f0fdf4] content-stretch flex h-[27px] items-start left-[23px] px-[12px] py-[4px] rounded-[33554400px] top-[23px] w-[90px]" data-name="StatusBadge">
      <p className="font-['Arial:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#00a63e] text-[14px] w-[75px] whitespace-pre-wrap">Completed</p>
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

function Icon11() {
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
      <Icon11 />
    </div>
  );
}

function TableCell26() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1482px] top-[-1px] w-[113px]" data-name="Table Cell">
      <Button16 />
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

function Text7() {
  return (
    <div className="h-[21px] relative shrink-0 w-[92.813px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#101828] text-[14px] top-[-1px]">James Wong</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[204.875px]" data-name="Container">
      <ImageWillyBenChen3 />
      <Text7 />
    </div>
  );
}

function TableCell28() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[74px] top-0 w-[325px]" data-name="Table Cell">
      <Container12 />
    </div>
  );
}

function TableCell29() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[72px] left-[399px] top-px w-[243px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Dr. Lisa Patel</p>
    </div>
  );
}

function TableCell30() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[642px] top-0 w-[110px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">19</p>
    </div>
  );
}

function TableCell31() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[752px] top-0 w-[197px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">
        10-02-2025
        <br aria-hidden="true" />
        12:05 PM
      </p>
    </div>
  );
}

function TableCell32() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[949px] top-0 w-[142px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">45 min</p>
    </div>
  );
}

function TableCell33() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1091px] top-0 w-[222px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Dental Cleaning</p>
    </div>
  );
}

function StatusBadge3() {
  return (
    <div className="absolute bg-[#889e0b] content-stretch flex h-[27px] items-center justify-center left-[24px] rounded-[33554400px] top-[24px] w-[90px]" data-name="StatusBadge">
      <p className="font-['Arial:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#f9f4e9] text-[14px]">In Progress</p>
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

function Icon12() {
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
      <Icon12 />
    </div>
  );
}

function TableCell35() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1482px] top-[-1px] w-[113px]" data-name="Table Cell">
      <Button17 />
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

function Text8() {
  return (
    <div className="h-[21px] relative shrink-0 w-[92.813px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#101828] text-[14px] top-[-1px]">Lina Garcia</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[204.875px]" data-name="Container">
      <ImageWillyBenChen4 />
      <Text8 />
    </div>
  );
}

function TableCell37() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[74px] top-0 w-[325px]" data-name="Table Cell">
      <Container13 />
    </div>
  );
}

function TableCell38() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[72px] left-[399px] top-px w-[243px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Dr. Emily Rodriguez</p>
    </div>
  );
}

function TableCell39() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[642px] top-0 w-[110px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">23</p>
    </div>
  );
}

function TableCell40() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[752px] top-0 w-[197px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">
        10-02-2025
        <br aria-hidden="true" />
        12:50 PM
      </p>
    </div>
  );
}

function TableCell41() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[949px] top-0 w-[142px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">45 min</p>
    </div>
  );
}

function TableCell42() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1091px] top-0 w-[222px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">X-Ray</p>
    </div>
  );
}

function StatusBadge4() {
  return (
    <div className="absolute bg-[#fef2f2] content-stretch flex h-[27px] items-start left-[24px] px-[12px] py-[4px] rounded-[33554400px] top-[24px] w-[90px]" data-name="StatusBadge">
      <p className="font-['Arial:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#e7000b] text-[14px]">Cancelled</p>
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

function Icon13() {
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
      <Icon13 />
    </div>
  );
}

function TableCell44() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1482px] top-[-1px] w-[113px]" data-name="Table Cell">
      <Button18 />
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

function Text9() {
  return (
    <div className="h-[21px] relative shrink-0 w-[92.813px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#101828] text-[14px] top-[-1px]">Emily Watford</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[204.875px]" data-name="Container">
      <ImageWillyBenChen5 />
      <Text9 />
    </div>
  );
}

function TableCell46() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[74px] top-0 w-[325px]" data-name="Table Cell">
      <Container14 />
    </div>
  );
}

function TableCell47() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[72px] left-[399px] top-px w-[243px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Dr. Jennifer Lee</p>
    </div>
  );
}

function TableCell48() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[642px] top-0 w-[110px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">40</p>
    </div>
  );
}

function TableCell49() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[752px] top-0 w-[197px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">
        10-02-2025
        <br aria-hidden="true" />
        01:35 PM
      </p>
    </div>
  );
}

function TableCell50() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[949px] top-0 w-[142px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">45 min</p>
    </div>
  );
}

function TableCell51() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1091px] top-0 w-[222px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Therapy Session</p>
    </div>
  );
}

function StatusBadge5() {
  return (
    <div className="absolute bg-[#eff6ff] content-stretch flex h-[27px] items-center justify-center left-[22px] px-[12px] py-[4px] rounded-[33554400px] top-[23px] w-[90px]" data-name="StatusBadge">
      <p className="font-['Arial:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#155dfc] text-[14px]">Confirmed</p>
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

function Icon14() {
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
      <Icon14 />
    </div>
  );
}

function TableCell53() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1482px] top-[-1px] w-[113px]" data-name="Table Cell">
      <Button19 />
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

function Text10() {
  return (
    <div className="h-[21px] relative shrink-0 w-[92.813px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#101828] text-[14px] top-[-1px]">Ahmed Ibrahim</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[204.875px]" data-name="Container">
      <ImageWillyBenChen6 />
      <Text10 />
    </div>
  );
}

function TableCell55() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[74px] top-0 w-[325px]" data-name="Table Cell">
      <Container15 />
    </div>
  );
}

function TableCell56() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[72px] left-[399px] top-px w-[243px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Dr. Thomas Brown</p>
    </div>
  );
}

function TableCell57() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[642px] top-0 w-[110px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">37</p>
    </div>
  );
}

function TableCell58() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[752px] top-0 w-[197px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">
        10-02-2025
        <br aria-hidden="true" />
        01:50
      </p>
    </div>
  );
}

function TableCell59() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[949px] top-0 w-[142px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">15 min</p>
    </div>
  );
}

function TableCell60() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1091px] top-0 w-[222px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Consultation</p>
    </div>
  );
}

function StatusBadge6() {
  return (
    <div className="absolute bg-[#889e0b] content-stretch flex h-[27px] items-center justify-center left-[24px] rounded-[33554400px] top-[24px] w-[90px]" data-name="StatusBadge">
      <p className="font-['Arial:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#f9f4e9] text-[14px]">In Progress</p>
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

function Icon15() {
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

function Button20() {
  return (
    <div className="absolute left-[24px] rounded-[4px] size-[28px] top-[21.5px]" data-name="Button">
      <Icon15 />
    </div>
  );
}

function TableCell62() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1482px] top-[-1px] w-[113px]" data-name="Table Cell">
      <Button20 />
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

function PrimitiveButton8() {
  return <div className="absolute bg-[#f3f3f5] border border-[rgba(0,0,0,0.1)] border-solid left-[24px] rounded-[4px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] size-[16px] top-[27.5px]" data-name="Primitive.button" />;
}

function TableCell63() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-0 top-0 w-[73.5px]" data-name="Table Cell">
      <PrimitiveButton8 />
    </div>
  );
}

function ImageWillyBenChen7() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[40px]" data-name="Image (Willy Ben Chen)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgImageWillyBenChen7} />
    </div>
  );
}

function Text11() {
  return (
    <div className="h-[21px] relative shrink-0 w-[92.813px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#101828] text-[14px] top-[-1px]">David Miller</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[204.875px]" data-name="Container">
      <ImageWillyBenChen7 />
      <Text11 />
    </div>
  );
}

function TableCell64() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[74px] top-0 w-[325px]" data-name="Table Cell">
      <Container16 />
    </div>
  );
}

function TableCell65() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[72px] left-[399px] top-px w-[243px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Dr. Emily Rodriguez</p>
    </div>
  );
}

function TableCell66() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[642px] top-0 w-[110px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">37</p>
    </div>
  );
}

function TableCell67() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[752px] top-0 w-[197px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">
        10-02-2025
        <br aria-hidden="true" />
        04:00 PM
      </p>
    </div>
  );
}

function TableCell68() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[949px] top-0 w-[142px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">1 Hour</p>
    </div>
  );
}

function TableCell69() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1091px] top-0 w-[222px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Annual Physical</p>
    </div>
  );
}

function StatusBadge7() {
  return (
    <div className="absolute bg-[#889e0b] content-stretch flex h-[27px] items-center justify-center left-[24px] rounded-[33554400px] top-[24px] w-[90px]" data-name="StatusBadge">
      <p className="font-['Arial:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#f9f4e9] text-[14px]">In Progress</p>
    </div>
  );
}

function TableCell70() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1312px] top-0 w-[169px]" data-name="Table Cell">
      <StatusBadge7 />
    </div>
  );
}

function Icon16() {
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

function Button21() {
  return (
    <div className="absolute left-[24px] rounded-[4px] size-[28px] top-[21.5px]" data-name="Button">
      <Icon16 />
    </div>
  );
}

function TableCell71() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1482px] top-[-1px] w-[113px]" data-name="Table Cell">
      <Button21 />
    </div>
  );
}

function TableRow8() {
  return (
    <div className="absolute border-[#e5e7eb] border-b border-solid h-[73px] left-0 top-[509px] w-[1595px]" data-name="Table Row">
      <TableCell63 />
      <TableCell64 />
      <TableCell65 />
      <TableCell66 />
      <TableCell67 />
      <TableCell68 />
      <TableCell69 />
      <TableCell70 />
      <TableCell71 />
    </div>
  );
}

function PrimitiveButton9() {
  return <div className="absolute bg-[#f3f3f5] border border-[rgba(0,0,0,0.1)] border-solid left-[24px] rounded-[4px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] size-[16px] top-[27.5px]" data-name="Primitive.button" />;
}

function TableCell72() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-0 top-0 w-[73.5px]" data-name="Table Cell">
      <PrimitiveButton9 />
    </div>
  );
}

function ImageWillyBenChen8() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[40px]" data-name="Image (Willy Ben Chen)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgImageWillyBenChen8} />
    </div>
  );
}

function Text12() {
  return (
    <div className="h-[21px] relative shrink-0 w-[92.813px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#101828] text-[14px] top-[-1px]">Amanda Clark</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[204.875px]" data-name="Container">
      <ImageWillyBenChen8 />
      <Text12 />
    </div>
  );
}

function TableCell73() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[74px] top-0 w-[325px]" data-name="Table Cell">
      <Container17 />
    </div>
  );
}

function TableCell74() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[72px] left-[399px] top-px w-[243px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Dr. Jennifer Lee</p>
    </div>
  );
}

function TableCell75() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[642px] top-0 w-[110px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">37</p>
    </div>
  );
}

function TableCell76() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[752px] top-0 w-[197px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">
        10-02-2025
        <br aria-hidden="true" />
        05:00
      </p>
    </div>
  );
}

function TableCell77() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[949px] top-0 w-[142px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">30 min</p>
    </div>
  );
}

function TableCell78() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1091px] top-0 w-[222px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Diabetes</p>
    </div>
  );
}

function StatusBadge8() {
  return (
    <div className="absolute bg-[#889e0b] content-stretch flex h-[27px] items-center justify-center left-[24px] rounded-[33554400px] top-[24px] w-[90px]" data-name="StatusBadge">
      <p className="font-['Arial:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#f9f4e9] text-[14px]">In Progress</p>
    </div>
  );
}

function TableCell79() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1312px] top-0 w-[169px]" data-name="Table Cell">
      <StatusBadge8 />
    </div>
  );
}

function Icon17() {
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

function Button22() {
  return (
    <div className="absolute left-[24px] rounded-[4px] size-[28px] top-[21.5px]" data-name="Button">
      <Icon17 />
    </div>
  );
}

function TableCell80() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1482px] top-[-1px] w-[113px]" data-name="Table Cell">
      <Button22 />
    </div>
  );
}

function TableRow9() {
  return (
    <div className="absolute border-[#e5e7eb] border-b border-solid h-[73px] left-0 top-[582px] w-[1595px]" data-name="Table Row">
      <TableCell72 />
      <TableCell73 />
      <TableCell74 />
      <TableCell75 />
      <TableCell76 />
      <TableCell77 />
      <TableCell78 />
      <TableCell79 />
      <TableCell80 />
    </div>
  );
}

function PrimitiveButton10() {
  return <div className="absolute bg-[#f3f3f5] border border-[rgba(0,0,0,0.1)] border-solid left-[24px] rounded-[4px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] size-[16px] top-[27.5px]" data-name="Primitive.button" />;
}

function TableCell81() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-0 top-0 w-[73.5px]" data-name="Table Cell">
      <PrimitiveButton10 />
    </div>
  );
}

function ImageWillyBenChen9() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[40px]" data-name="Image (Willy Ben Chen)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgImageWillyBenChen9} />
    </div>
  );
}

function Text13() {
  return (
    <div className="h-[21px] relative shrink-0 w-[92.813px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#101828] text-[14px] top-[-1px]">Kevin Martinez</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[204.875px]" data-name="Container">
      <ImageWillyBenChen9 />
      <Text13 />
    </div>
  );
}

function TableCell82() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[74px] top-0 w-[325px]" data-name="Table Cell">
      <Container18 />
    </div>
  );
}

function TableCell83() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[72px] left-[399px] top-px w-[243px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Dr. Sarah Johnson</p>
    </div>
  );
}

function TableCell84() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[642px] top-0 w-[110px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">37</p>
    </div>
  );
}

function TableCell85() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[752px] top-0 w-[197px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">
        10-02-2025
        <br aria-hidden="true" />
        05:30 PM
      </p>
    </div>
  );
}

function TableCell86() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[949px] top-0 w-[142px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">45 min</p>
    </div>
  );
}

function TableCell87() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1091px] top-0 w-[222px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Therapy Session</p>
    </div>
  );
}

function StatusBadge9() {
  return (
    <div className="absolute bg-[#889e0b] content-stretch flex h-[27px] items-center justify-center left-[24px] rounded-[33554400px] top-[24px] w-[90px]" data-name="StatusBadge">
      <p className="font-['Arial:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#f9f4e9] text-[14px]">In Progress</p>
    </div>
  );
}

function TableCell88() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1312px] top-0 w-[169px]" data-name="Table Cell">
      <StatusBadge9 />
    </div>
  );
}

function Icon18() {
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

function Button23() {
  return (
    <div className="absolute left-[24px] rounded-[4px] size-[28px] top-[21.5px]" data-name="Button">
      <Icon18 />
    </div>
  );
}

function TableCell89() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1482px] top-[-1px] w-[113px]" data-name="Table Cell">
      <Button23 />
    </div>
  );
}

function TableRow10() {
  return (
    <div className="absolute border-[#e5e7eb] border-b border-solid h-[73px] left-0 top-[654px] w-[1595px]" data-name="Table Row">
      <TableCell81 />
      <TableCell82 />
      <TableCell83 />
      <TableCell84 />
      <TableCell85 />
      <TableCell86 />
      <TableCell87 />
      <TableCell88 />
      <TableCell89 />
    </div>
  );
}

function PrimitiveButton11() {
  return <div className="absolute bg-[#f3f3f5] border border-[rgba(0,0,0,0.1)] border-solid left-[24px] rounded-[4px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] size-[16px] top-[27.5px]" data-name="Primitive.button" />;
}

function TableCell90() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-0 top-0 w-[73.5px]" data-name="Table Cell">
      <PrimitiveButton11 />
    </div>
  );
}

function ImageWillyBenChen10() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[40px]" data-name="Image (Willy Ben Chen)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgImageWillyBenChen10} />
    </div>
  );
}

function Text14() {
  return (
    <div className="h-[21px] relative shrink-0 w-[92.813px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#101828] text-[14px] top-[-1px]">Sophia Wilson</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[204.875px]" data-name="Container">
      <ImageWillyBenChen10 />
      <Text14 />
    </div>
  );
}

function TableCell91() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[74px] top-0 w-[325px]" data-name="Table Cell">
      <Container19 />
    </div>
  );
}

function TableCell92() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[72px] left-[399px] top-px w-[243px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Dr. Michael Chen</p>
    </div>
  );
}

function TableCell93() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[642px] top-0 w-[110px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">37</p>
    </div>
  );
}

function TableCell94() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[752px] top-0 w-[197px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">
        10-02-2025
        <br aria-hidden="true" />
        06:30 PM
      </p>
    </div>
  );
}

function TableCell95() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[949px] top-0 w-[142px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">60 min</p>
    </div>
  );
}

function TableCell96() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1091px] top-0 w-[222px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[24px] not-italic text-[#4a5565] text-[14px] top-[25px]">Dental Cleaning</p>
    </div>
  );
}

function StatusBadge10() {
  return (
    <div className="absolute bg-[#889e0b] content-stretch flex h-[27px] items-center justify-center left-[24px] rounded-[33554400px] top-[24px] w-[90px]" data-name="StatusBadge">
      <p className="font-['Arial:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#f9f4e9] text-[14px]">In Progress</p>
    </div>
  );
}

function TableCell97() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1312px] top-0 w-[169px]" data-name="Table Cell">
      <StatusBadge10 />
    </div>
  );
}

function Icon19() {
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

function Button24() {
  return (
    <div className="absolute left-[24px] rounded-[4px] size-[28px] top-[21.5px]" data-name="Button">
      <Icon19 />
    </div>
  );
}

function TableCell98() {
  return (
    <div className="absolute border-[#e5e7eb] border-r border-solid h-[73px] left-[1482px] top-[-1px] w-[113px]" data-name="Table Cell">
      <Button24 />
    </div>
  );
}

function TableRow11() {
  return (
    <div className="absolute border-[#e5e7eb] border-b border-solid h-[73px] left-0 top-[727px] w-[1595px]" data-name="Table Row">
      <TableCell90 />
      <TableCell91 />
      <TableCell92 />
      <TableCell93 />
      <TableCell94 />
      <TableCell95 />
      <TableCell96 />
      <TableCell97 />
      <TableCell98 />
    </div>
  );
}

function TableBody() {
  return (
    <div className="absolute h-[788px] left-0 top-[56px] w-[1595px]" data-name="Table Body">
      <TableRow1 />
      <TableRow2 />
      <TableRow3 />
      <TableRow4 />
      <TableRow5 />
      <TableRow6 />
      <TableRow7 />
      <TableRow8 />
      <TableRow9 />
      <TableRow10 />
      <TableRow11 />
    </div>
  );
}

function Table() {
  return (
    <div className="h-[844px] relative shrink-0 w-full" data-name="Table">
      <TableHeader />
      <TableBody />
    </div>
  );
}

function Button25() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[49.5px] not-italic text-[#99a1af] text-[16px] text-center top-[2px]">{`< Previous`}</p>
      </div>
    </div>
  );
}

function Button26() {
  return (
    <div className="bg-[#00bc7d] h-[32px] relative rounded-[4px] shrink-0 w-[32.625px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[16.5px] not-italic text-[16px] text-center text-white top-[2px]">1</p>
      </div>
    </div>
  );
}

function Button27() {
  return (
    <div className="h-[32px] relative rounded-[4px] shrink-0 w-[32.625px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[16.5px] not-italic text-[#4a5565] text-[16px] text-center top-[2px]">2</p>
      </div>
    </div>
  );
}

function Button28() {
  return (
    <div className="h-[32px] relative rounded-[4px] shrink-0 w-[32.625px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[16.5px] not-italic text-[#4a5565] text-[16px] text-center top-[2px]">3</p>
      </div>
    </div>
  );
}

function Text15() {
  return (
    <div className="h-[32px] relative shrink-0 w-[34.406px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[12px] not-italic text-[#4a5565] text-[16px] top-[2px]">...</p>
      </div>
    </div>
  );
}

function Button29() {
  return (
    <div className="h-[32px] relative rounded-[4px] shrink-0 w-[41.25px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[21px] not-italic text-[#4a5565] text-[16px] text-center top-[2px]">32</p>
      </div>
    </div>
  );
}

function Button30() {
  return (
    <div className="h-[32px] relative shrink-0 w-[72.438px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[36.5px] not-italic text-[#4a5565] text-[16px] text-center top-[2px]">{`Next >`}</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="h-[32px] relative shrink-0 w-[392.953px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Button25 />
        <Button26 />
        <Button27 />
        <Button28 />
        <Text15 />
        <Button29 />
        <Button30 />
      </div>
    </div>
  );
}

function Button31() {
  return (
    <div className="absolute h-[21px] left-[204.58px] top-0 w-[53.328px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[21px] left-[27px] not-italic text-[#00bc7d] text-[14px] text-center top-[-1px]">Show All</p>
    </div>
  );
}

function Container22() {
  return (
    <div className="h-[21px] relative shrink-0 w-[257.906px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[21px] left-0 not-italic text-[#4a5565] text-[14px] top-[-1px]">Showing 1 to 10 of 352 entries</p>
        <Button31 />
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[65px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pt-px px-[24px] relative size-full">
          <Container21 />
          <Container22 />
        </div>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute bg-white h-[911px] left-0 rounded-[10px] top-[69px] w-[1597px]" data-name="Container">
      <div className="content-stretch flex flex-col items-start justify-between overflow-clip p-px relative rounded-[inherit] size-full">
        <Table />
        <Container20 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function List() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="list">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_2065_616)" id="list">
          <g id="Vector" />
          <path d="M5.25 3.5H11.6667" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5.25 7H11.6667" id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5.25 10.5H11.6667" id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2.91667 3.5V3.50583" id="Vector_5" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2.91667 7V7.00583" id="Vector_6" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2.91667 10.5V10.5058" id="Vector_7" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_2065_616">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ListView() {
  return (
    <div className="content-stretch flex items-center p-[5px] relative rounded-[6px] shrink-0" data-name="List View">
      <List />
    </div>
  );
}

function LayoutGrid() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="layout-grid">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_2065_609)" id="layout-grid">
          <g id="Vector" />
          <path d={svgPaths.p3efdfb00} id="Vector_2" stroke="var(--stroke-0, #00BC7D)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p3eb96540} id="Vector_3" stroke="var(--stroke-0, #00BC7D)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p560c000} id="Vector_4" stroke="var(--stroke-0, #00BC7D)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p27cd1480} id="Vector_5" stroke="var(--stroke-0, #00BC7D)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_2065_609">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ListView1() {
  return (
    <div className="bg-[#f3f4f6] content-stretch flex items-center justify-center p-[5px] relative rounded-[5px] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05)] shrink-0" data-name="List View">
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
    <div className="bg-white content-stretch flex gap-[4px] h-[36px] items-center justify-center p-[4px] relative rounded-[10px] shrink-0 w-[75px]" data-name="Grid">
      <div aria-hidden="true" className="absolute border border-[#00bc7d] border-solid inset-[-1px] pointer-events-none rounded-[11px] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05)]" />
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
    <div className="bg-white content-stretch flex gap-[8px] h-[36px] items-center px-[12px] py-[6px] relative rounded-[10px] shrink-0 w-[90px]" data-name="Action Right">
      <div aria-hidden="true" className="absolute border border-[#00bc7d] border-solid inset-[-1px] pointer-events-none rounded-[11px] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05)]" />
      <Filter />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#00bc7d] text-[14px] whitespace-nowrap">
        <p className="leading-[21px]">Filter</p>
      </div>
    </div>
  );
}

function TextInput() {
  return (
    <div className="absolute bg-[#f9fafb] h-[38px] left-0 rounded-[10px] top-0 w-[280px]" data-name="Text Input">
      <div className="content-stretch flex items-center overflow-clip pl-[40px] pr-[16px] relative rounded-[inherit] size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[14px] text-[rgba(10,10,10,0.5)]">Search Patient...</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Icon20() {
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

function Container23() {
  return (
    <div className="h-[38px] relative shrink-0 w-[280px]" data-name="Container">
      <TextInput />
      <Icon20 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute content-stretch flex gap-[12px] items-start left-[1128px] top-0">
      <Grid />
      <ActionRight />
      <Container23 />
    </div>
  );
}

function Text16() {
  return (
    <div className="h-[20px] relative shrink-0 w-[12px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[6px] not-italic text-[#4a5565] text-[16px] text-center top-[-2px]">×</p>
      </div>
    </div>
  );
}

function Button32() {
  return (
    <div className="bg-[#e5e7eb] content-stretch flex items-center justify-center opacity-50 pr-[0.016px] relative rounded-[100px] shrink-0 size-[18px]" data-name="Button">
      <Text16 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="h-[48px] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pr-[10px] py-[10px] relative size-full">
          <p className="font-['Jost:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#001200] text-[18px]">Actions</p>
          <Button32 />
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
          <p className="font-['Jost:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4a5565] text-[12px]">View Details</p>
        </div>
      </div>
    </div>
  );
}

function CharmTick({ className }: { className?: string }) {
  return (
    <div className={className || "relative shrink-0 size-[12px]"} data-name="charm:tick">
      <div className="absolute inset-[29.69%_17.19%_23.44%_17.19%]" data-name="Vector">
        <div className="absolute inset-[-13.33%_-9.52%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.375 7.125">
            <path d={svgPaths.p17631500} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="h-[32px] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center pr-[10px] py-[10px] relative size-full">
          <CharmTick />
          <p className="font-['Jost:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4a5565] text-[12px]">Edit Appointment</p>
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
          <p className="font-['Jost:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4a5565] text-[12px]">Reschedule</p>
        </div>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="h-[32px] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pr-[10px] py-[10px] relative size-full">
          <p className="font-['Jost:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4a5565] text-[12px]">Mark as in progress</p>
        </div>
      </div>
    </div>
  );
}

function Frame8() {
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

function Frame9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[241px]">
      <Frame3 />
      <Frame4 />
      <Frame5 />
      <Frame6 />
      <Frame7 />
      <Frame8 />
    </div>
  );
}

function Popup() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[242px] items-start left-[1244px] p-[17px] rounded-[7px] top-[619px] w-[275px]" data-name="popup">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[7px] shadow-[2px_2px_5px_0px_rgba(0,0,0,0.1)]" />
      <Frame9 />
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute h-[38px] left-[288px] top-[168px] w-[1597px]" data-name="Container">
      <Container7 />
      <Container8 />
      <Frame2 />
      <Popup />
    </div>
  );
}

function Text17() {
  return (
    <div className="h-[24px] relative shrink-0 w-[14.375px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[16px] text-white top-[-2px]">M</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="bg-[#00bc7d] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Text17 />
      </div>
    </div>
  );
}

function Text18() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#096] text-[16px] top-[-2px]">Company Name</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="h-[32px] relative shrink-0 w-[92.203px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container26 />
        <Text18 />
      </div>
    </div>
  );
}

function Icon21() {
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

function Button33() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon21 />
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute content-stretch flex h-[64px] items-center justify-between left-0 pb-px px-[24px] top-0 w-[255px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <Container25 />
      <Button33 />
    </div>
  );
}

function TextInput1() {
  return (
    <div className="absolute bg-[#f9fafb] h-[38px] left-0 rounded-[10px] top-0 w-[223px]" data-name="Text Input">
      <div className="content-stretch flex items-center overflow-clip pl-[40px] pr-[12px] py-[8px] relative rounded-[inherit] size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[14px] text-[rgba(10,10,10,0.5)]">Search</p>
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
        <p className="absolute font-['Consolas:Regular','Noto_Sans:Regular',sans-serif] leading-[16px] left-[7px] text-[#001200] text-[12px] top-[3px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100, 'wght' 400" }}>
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
        <p className="absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-[7px] not-italic text-[#001200] text-[12px] top-[3px]">K</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="absolute content-stretch flex gap-[4px] h-[22px] items-start left-[159.39px] top-[8px] w-[51.609px]" data-name="Container">
      <Kbd />
      <Kbd1 />
    </div>
  );
}

function Container27() {
  return (
    <div className="absolute h-[38px] left-[16px] top-[80px] w-[223px]" data-name="Container">
      <TextInput1 />
      <Icon22 />
      <Container28 />
    </div>
  );
}

function Container30() {
  return (
    <div className="h-[16px] relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex items-start px-[12px] relative size-full">
        <p className="flex-[1_0_0] font-['Mansfield:Medium',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#99a1af] text-[12px] whitespace-pre-wrap">Main Menu</p>
      </div>
    </div>
  );
}

function Icon23() {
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

function Text19() {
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
          <Icon23 />
          <Text19 />
        </div>
      </div>
    </div>
  );
}

function Icon24() {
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

function Text20() {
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
          <Icon24 />
          <Text20 />
        </div>
      </div>
    </div>
  );
}

function Icon25() {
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

function Text21() {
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
          <Icon25 />
          <Text21 />
        </div>
      </div>
    </div>
  );
}

function Icon26() {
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

function Text22() {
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
          <Icon26 />
          <Text22 />
        </div>
      </div>
    </div>
  );
}

function Icon27() {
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

function Text23() {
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
          <Icon27 />
          <Text23 />
        </div>
      </div>
    </div>
  );
}

function Icon28() {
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

function Text24() {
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
          <Icon28 />
          <Text24 />
        </div>
      </div>
    </div>
  );
}

function Container31() {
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

function Container29() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[312px] items-start relative shrink-0 w-full" data-name="Container">
      <Container30 />
      <Container31 />
    </div>
  );
}

function Container33() {
  return (
    <div className="h-[16px] relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex items-start px-[12px] relative size-full">
        <p className="flex-[1_0_0] font-['Mansfield:Medium',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#99a1af] text-[12px] whitespace-pre-wrap">Account to Schedule</p>
      </div>
    </div>
  );
}

function Icon29() {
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

function Text25() {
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
          <Icon29 />
          <Text25 />
        </div>
      </div>
    </div>
  );
}

function Icon30() {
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

function Text26() {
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
          <Icon30 />
          <Text26 />
        </div>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[84px] items-start relative shrink-0 w-full" data-name="Container">
      <Link6 />
      <Link7 />
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[112px] items-start relative shrink-0 w-full" data-name="Container">
      <Container33 />
      <Container34 />
    </div>
  );
}

function Navigation() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[32px] h-[568px] items-start left-0 px-[16px] top-[134px] w-[255px]" data-name="Navigation">
      <Container29 />
      <Container32 />
    </div>
  );
}

function Sidebar() {
  return (
    <div className="absolute bg-white border-[#e5e7eb] border-r border-solid h-[1080px] left-0 top-0 w-[256px]" data-name="Sidebar">
      <Container24 />
      <Container27 />
      <Navigation />
    </div>
  );
}

function Icon31() {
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

function Text27() {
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
          <Icon31 />
          <Text27 />
        </div>
      </div>
    </div>
  );
}

function Icon32() {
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

function Text28() {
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
          <Icon32 />
          <Text28 />
        </div>
      </div>
    </div>
  );
}

function Icon33() {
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

function Text29() {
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
          <Icon33 />
          <Text29 />
        </div>
      </div>
    </div>
  );
}

function Container35() {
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
      <Container35 />
    </div>
  );
}

export default function AppointmentList() {
  return (
    <div className="bg-white relative size-full" data-name="Appointment List">
      <App />
      <div className="absolute bottom-0 h-[1080px] left-[256px] pointer-events-none top-0">
        <TopBar />
      </div>
      <div className="absolute bg-white h-[1016px] left-[256px] top-[64px] w-[1664px]" data-name="Cover" />
      <Container4 />
      <Container6 />
      <div className="absolute bottom-0 h-[1080px] left-0 pointer-events-none top-0">
        <SideBar />
      </div>
    </div>
  );
}