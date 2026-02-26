import svgPaths from "./svg-bq6x3yl58l";
import imgContainer from "figma:asset/f5da0f4437e884085f758ad54801c3c6968eecd4.png";
import imgVector from "figma:asset/5db6728de1fe566a9c0117532091e0e723bb9bd9.png";
import imgVector1 from "figma:asset/abd1f249274b184d93b813476bfba1da83fba1b1.png";
import imgVector2 from "figma:asset/bdda8f02805fe2de6728269360160e14fabe49a8.png";

function Icon() {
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

function Container() {
  return (
    <div className="bg-[#cbfbf1] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="basis-0 grow h-[24px] min-h-px min-w-px relative shrink-0" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#001200] text-[16px] text-nowrap top-[-2px]">Billing Insights</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[32px] relative shrink-0 w-[142.203px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container />
        <Heading1 />
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[45.83%] left-3/4 right-[16.67%] top-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[45.83%] left-[16.67%] right-3/4 top-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon1 />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container1 />
      <Button />
    </div>
  );
}

function Container3() {
  return (
    <div className="bg-[#10b981] relative rounded-[3.35544e+07px] shrink-0 size-[8px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Text() {
  return (
    <div className="basis-0 grow h-[16px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-nowrap">Consultation</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[16px] relative shrink-0 w-[83.016px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container3 />
        <Text />
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[16px] relative shrink-0 w-[66px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-nowrap">$63,022.00</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[16px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[2px] py-0 relative size-full">
          <Container4 />
          <Text1 />
        </div>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="bg-[#f59e0b] relative rounded-[3.35544e+07px] shrink-0 size-[8px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Text2() {
  return (
    <div className="basis-0 grow h-[16px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-nowrap">Surgery</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="h-[16px] relative shrink-0 w-[56.672px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container6 />
        <Text2 />
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[16px] relative shrink-0 w-[65px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-nowrap">$32,525.00</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="h-[16px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[2px] py-0 relative size-full">
          <Container7 />
          <Text3 />
        </div>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="bg-[#ef4444] relative rounded-[3.35544e+07px] shrink-0 size-[8px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Text4() {
  return (
    <div className="basis-0 grow h-[16px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-nowrap">Diagnostic Tests</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[16px] relative shrink-0 w-[100.859px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container9 />
        <Text4 />
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[16px] relative shrink-0 w-[66px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-nowrap">$15,452.00</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[16px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[2px] py-0 relative size-full">
          <Container10 />
          <Text5 />
        </div>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute content-stretch flex flex-col h-[93px] items-center justify-between left-[136px] top-[4px] w-[317px]" data-name="Container">
      <Container5 />
      <Container8 />
      <Container11 />
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[16px] relative shrink-0 w-[52.5px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-nowrap">Total Care</p>
      </div>
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[24px] relative shrink-0 w-[25.875px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#001200] text-[16px] text-nowrap top-[-2px]">120</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute content-stretch flex flex-col items-center justify-center left-0 size-[112px] top-0" data-name="Container">
      <Text6 />
      <Text7 />
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute left-0 size-[112px] top-0" data-name="Container">
      <Container13 />
    </div>
  );
}

function Icon2() {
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
      <Container12 />
      <Container14 />
      <div className="absolute flex items-center justify-center left-px size-[112px] top-[-4px]" style={{ "--transform-inner-width": "300", "--transform-inner-height": "150" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <Icon2 />
        </div>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="h-[24px] relative shrink-0 w-[55.141px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#4a5565] text-[16px] text-nowrap top-[-2px]">Doctors</p>
      </div>
    </div>
  );
}

function Icon3() {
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

function Container17() {
  return (
    <div className="bg-[#cbfbf1] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon3 />
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="basis-0 grow h-[24px] min-h-px min-w-px relative shrink-0" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#001200] text-[16px] text-nowrap top-[-2px]">Patient Record</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[32px] relative shrink-0 w-[142.297px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container17 />
        <Heading3 />
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="absolute bg-[#f9fafb] h-[38px] left-0 rounded-[10px] top-0 w-[206px]" data-name="Text Input">
      <div className="content-stretch flex items-center overflow-clip pl-[40px] pr-[12px] py-[8px] relative rounded-[inherit] size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4a5565] text-[14px] text-nowrap">Search</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#00bc7d] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <div className="h-[24px] relative shrink-0 w-[14.375px]" data-name="Text">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
            <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[16px] text-nowrap text-white top-[-2px]">M</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container18 />
      <div className="relative shrink-0 size-[20px]" data-name="Button">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
          <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
            <div className="absolute inset-[45.83%]" data-name="Vector">
              <div className="absolute inset-[-50%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
                  <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </svg>
              </div>
            </div>
            <div className="absolute bottom-[45.83%] left-3/4 right-[16.67%] top-[45.83%]" data-name="Vector">
              <div className="absolute inset-[-50%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
                  <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </svg>
              </div>
            </div>
            <div className="absolute bottom-[45.83%] left-[16.67%] right-3/4 top-[45.83%]" data-name="Vector">
              <div className="absolute inset-[-50%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
                  <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[24px] relative shrink-0 w-[54.031px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#4a5565] text-[16px] text-nowrap top-[-2px]">Reports</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[24px] relative shrink-0 w-[123.891px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#4a5565] text-[16px] text-nowrap top-[-2px]">Bill and Payments</p>
      </div>
    </div>
  );
}

function Icon5() {
  return (
    <div className="h-[24px] relative shrink-0 w-[84.75px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#4a5565] text-[16px] text-nowrap top-[-2px]">Integrations</p>
      </div>
    </div>
  );
}

function Text9() {
  return (
    <div className="bg-white content-stretch flex flex-col h-[174px] items-start pb-px pt-[17px] px-[17px] relative rounded-[14px] shrink-0 w-[240px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="content-stretch flex flex-col gap-[4px] h-[140px] items-start relative shrink-0 w-full" data-name="Navigation">
        <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[12px] items-center pl-[12px] pr-0 py-0 relative size-full">
              <div className="relative shrink-0 size-[20px]" data-name="Icon">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                  <g id="Icon">
                    <path d={svgPaths.p1f78d2b0} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                    <path d={svgPaths.p3b27f100} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  </g>
                </svg>
              </div>
              <div className="h-[24px] relative shrink-0 w-[56.859px]" data-name="Text">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                  <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#4a5565] text-[16px] text-nowrap top-[-2px]">Settings</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[12px] items-center pl-[12px] pr-0 py-0 relative size-full">
              <div className="relative shrink-0 size-[20px]" data-name="Icon">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                  <g clipPath="url(#clip0_2002_844)" id="Icon">
                    <path d={svgPaths.p213add00} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  </g>
                  <defs>
                    <clipPath id="clip0_2002_844">
                      <rect fill="white" height="20" width="20" />
                    </clipPath>
                  </defs>
                </svg>
              </div>
              <Icon5 />
            </div>
          </div>
        </div>
        <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[12px] items-center pl-[12px] pr-0 py-0 relative size-full">
              <div className="relative shrink-0 size-[20px]" data-name="Icon">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                  <g clipPath="url(#clip0_2002_969)" id="Icon">
                    <path d={svgPaths.p14d24500} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                    <path d={svgPaths.p1aab8280} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                    <path d="M10 14.1667H10.0083" id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  </g>
                  <defs>
                    <clipPath id="clip0_2002_969">
                      <rect fill="white" height="20" width="20" />
                    </clipPath>
                  </defs>
                </svg>
              </div>
              <div className="h-[24px] relative shrink-0 w-[84.078px]" data-name="Text">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                  <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#4a5565] text-[16px] text-nowrap top-[-2px]">Help Center</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="relative shrink-0 size-[17.359px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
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

function Container22() {
  return (
    <div className="bg-[#10b981] relative rounded-[3.35544e+07px] shrink-0 size-[8px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Text10() {
  return (
    <div className="basis-0 grow h-[16px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-nowrap">120 Inpatients</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="h-[16px] relative shrink-0 w-[91.047px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container22 />
        <Text10 />
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="bg-[#f59e0b] relative rounded-[3.35544e+07px] shrink-0 size-[8px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Text11() {
  return (
    <div className="basis-0 grow h-[16px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-nowrap">120 Inpatients</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="h-[16px] relative shrink-0 w-[91.047px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container24 />
        <Text11 />
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="bg-[#ef4444] relative rounded-[3.35544e+07px] shrink-0 size-[8px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Text12() {
  return (
    <div className="basis-0 grow h-[16px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-nowrap">120 Inpatients</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="h-[16px] relative shrink-0 w-[91.047px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container26 />
        <Text12 />
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container23 />
      <Container25 />
      <Container27 />
    </div>
  );
}

function Container29() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[230px] items-start justify-between left-[533px] p-[25px] rounded-[14px] top-0 w-[503px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container19 />
      <div className="content-stretch flex flex-col h-[71px] items-start justify-between relative shrink-0 w-full" data-name="Container">
        <div className="h-[43px] relative shrink-0 w-full" data-name="Container">
          <div className="absolute h-[40px] left-0 top-0 w-[58.219px]" data-name="Text">
            <div className="absolute flex flex-col font-['Jost:Medium',sans-serif] font-medium h-[46px] justify-center leading-[0] left-0 text-[#001200] text-[42px] top-[19.5px] translate-y-[-50%] w-[77px]">
              <p className="leading-[40px]">365</p>
            </div>
          </div>
        </div>
        <div className="h-[16px] relative shrink-0 w-[171.313px]" data-name="Text">
          <div className="absolute left-0 size-[12px] top-[2px]" data-name="Icon">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <g id="Icon">
                <path d="M8 3.5H11V6.5" id="Vector" stroke="var(--stroke-0, #00C950)" strokeLinecap="round" strokeLinejoin="round" />
                <path d={svgPaths.p3a7e7417} id="Vector_2" stroke="var(--stroke-0, #00C950)" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </svg>
          </div>
          <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[16px] left-[16px] text-[#4a5565] text-[12px] text-nowrap top-[-1px]">+142 Increased vs last month</p>
        </div>
      </div>
      <Container28 />
    </div>
  );
}

function Icon6() {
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

function Container30() {
  return (
    <div className="bg-[#cbfbf1] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon6 />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="basis-0 grow h-[24px] min-h-px min-w-px relative shrink-0" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#001200] text-[16px] text-nowrap top-[-2px]">Surgeries Performed</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="h-[32px] relative shrink-0 w-[183.703px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container30 />
        <Heading4 />
      </div>
    </div>
  );
}

function Icon7() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[45.83%] left-3/4 right-[16.67%] top-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[45.83%] left-[16.67%] right-3/4 top-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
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
        <Icon7 />
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container31 />
      <Button2 />
    </div>
  );
}

function Icon8() {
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

function Text13() {
  return (
    <div className="h-[16px] relative shrink-0 w-[39.797px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#4a5565] text-[12px] text-nowrap">Elective</p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[16px] items-center left-0 top-0 w-[170.828px]" data-name="Container">
      <Icon8 />
      <Text13 />
    </div>
  );
}

function Text14() {
  return (
    <div className="absolute content-stretch flex h-[32px] items-start left-0 top-0 w-[38.813px]" data-name="Text">
      <p className="font-['Arial:Regular',sans-serif] leading-[32px] not-italic relative shrink-0 text-[#001200] text-[24px] text-nowrap">720</p>
    </div>
  );
}

function Text15() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-[46.81px] top-[13px] w-[28.438px]" data-name="Text">
      <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#00c950] text-[12px] text-nowrap">↑14%</p>
    </div>
  );
}

function Container34() {
  return (
    <div className="absolute h-[32px] left-0 top-[24px] w-[170.828px]" data-name="Container">
      <Text14 />
      <Text15 />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-0 top-[60px] w-[170.828px]" data-name="Paragraph">
      <p className="basis-0 font-['Arial:Regular',sans-serif] grow leading-[16px] min-h-px min-w-px not-italic relative shrink-0 text-[#4a5565] text-[12px]">vs last month</p>
    </div>
  );
}

function Container35() {
  return <div className="absolute bg-gradient-to-b from-[#e0773b] h-[48px] left-0 rounded-[4px] to-[rgba(224,119,59,0.5)] top-[84px] w-[208px]" data-name="Container" />;
}

function Container36() {
  return (
    <div className="h-[132px] relative shrink-0 w-[208px]" data-name="Container">
      <Container33 />
      <Container34 />
      <Paragraph />
      <Container35 />
    </div>
  );
}

function Icon9() {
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

function Text16() {
  return (
    <div className="h-[16px] relative shrink-0 w-[58.344px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#4a5565] text-[12px] text-nowrap">Emergency</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[16px] items-center left-0 top-0 w-[170.828px]" data-name="Container">
      <Icon9 />
      <Text16 />
    </div>
  );
}

function Text17() {
  return (
    <div className="absolute content-stretch flex h-[32px] items-start left-0 top-0 w-[38.813px]" data-name="Text">
      <p className="font-['Arial:Regular',sans-serif] leading-[32px] not-italic relative shrink-0 text-[#001200] text-[24px] text-nowrap">480</p>
    </div>
  );
}

function Text18() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-[46.81px] top-[13px] w-[28.438px]" data-name="Text">
      <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#e0773b] text-[12px] text-nowrap">↑12%</p>
    </div>
  );
}

function Container38() {
  return (
    <div className="absolute h-[32px] left-0 top-[24px] w-[170.828px]" data-name="Container">
      <Text17 />
      <Text18 />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-0 top-[60px] w-[170.828px]" data-name="Paragraph">
      <p className="basis-0 font-['Arial:Regular',sans-serif] grow leading-[16px] min-h-px min-w-px not-italic relative shrink-0 text-[#4a5565] text-[12px]">vs last month</p>
    </div>
  );
}

function Container39() {
  return (
    <div className="basis-0 bg-gradient-to-r from-[rgba(224,119,59,0.5)] grow h-[21.594px] min-h-px min-w-px relative rounded-[6px] shrink-0 to-[#e0773b]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Container40() {
  return (
    <div className="basis-0 bg-gradient-to-r from-[rgba(224,119,59,0.5)] grow h-[31.188px] min-h-px min-w-px relative rounded-[6px] shrink-0 to-[#e0773b]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Container41() {
  return (
    <div className="basis-0 bg-gradient-to-r from-[rgba(224,119,59,0.5)] grow h-[16.797px] min-h-px min-w-px relative rounded-[6px] shrink-0 to-[#e0773b]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Container42() {
  return (
    <div className="basis-0 bg-gradient-to-r from-[rgba(224,119,59,0.5)] grow h-[36px] min-h-px min-w-px relative rounded-[6px] shrink-0 to-[#e0773b]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Container43() {
  return (
    <div className="basis-0 bg-gradient-to-r from-[rgba(224,119,59,0.5)] grow h-[26.391px] min-h-px min-w-px relative rounded-[6px] shrink-0 to-[#e0773b]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Container44() {
  return (
    <div className="basis-0 bg-gradient-to-r from-[rgba(224,119,59,0.5)] grow h-[40.797px] min-h-px min-w-px relative rounded-[6px] shrink-0 to-[#e0773b]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Container45() {
  return (
    <div className="basis-0 bg-gradient-to-r from-[rgba(224,119,59,0.5)] grow h-[33.594px] min-h-px min-w-px relative rounded-[6px] shrink-0 to-[#e0773b]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Container46() {
  return (
    <div className="absolute content-stretch flex gap-[2px] h-[48px] items-end left-0 pl-0 pr-[-0.047px] py-0 top-[84px] w-[205px]" data-name="Container">
      <Container39 />
      <Container40 />
      <Container41 />
      <Container42 />
      <Container43 />
      <Container44 />
      <Container39 />
      <Container40 />
      <Container42 />
      <Container43 />
      <Container40 />
      <Container45 />
    </div>
  );
}

function Container47() {
  return (
    <div className="h-[132px] relative shrink-0 w-[205px]" data-name="Container">
      <Container37 />
      <Container38 />
      <Paragraph1 />
      <Container46 />
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-0 top-0 w-[452px]">
      <Container36 />
      <Container47 />
    </div>
  );
}

function Container48() {
  return (
    <div className="h-[132px] relative shrink-0 w-full" data-name="Container">
      <Frame />
    </div>
  );
}

function Container49() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[16px] h-[230px] items-start left-[1066px] pb-px pt-[25px] px-[25px] rounded-[14px] top-0 w-[503px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container32 />
      <Container48 />
    </div>
  );
}

function Container50() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[1080px] items-center left-0 pb-[24px] pl-0 pr-px pt-0 top-0 w-[288px]" data-name="Sidebar">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 w-full" data-name="Side bar">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[75px] items-center relative w-full">
          <div className="content-stretch flex flex-col gap-[32px] h-[703px] items-center relative shrink-0 w-full">
            <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full">
              <div className="h-[64px] relative shrink-0 w-full" data-name="company">
                <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
                <div className="flex flex-row items-center size-full">
                  <div className="content-stretch flex items-center justify-between pb-px pt-0 px-[24px] relative size-full">
                    <div className="h-[32px] relative shrink-0 w-[92.203px]" data-name="Container">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
                        <Button1 />
                        <div className="basis-0 grow h-[24px] min-h-px min-w-px relative shrink-0" data-name="Text">
                          <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                            <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#096] text-[16px] text-nowrap top-[-2px]">Company Name</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="relative shrink-0 size-[16px]" data-name="Button">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                        <div className="h-[16px] overflow-clip relative shrink-0 w-full" data-name="Icon">
                          <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Vector">
                            <div className="absolute inset-[-8.33%_-16.67%]">
                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 10">
                                <path d={svgPaths.p2ab2d800} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white content-stretch flex flex-col h-[72px] items-start pb-px pt-[17px] px-[17px] relative rounded-[14px] shrink-0 w-[240px]" data-name="Container">
                <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
                <div className="h-[38px] relative shrink-0 w-full" data-name="Container">
                  <Icon4 />
                  <div className="absolute left-[12px] size-[16px] top-[11px]" data-name="Icon">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                      <g id="Icon">
                        <path d="M14 14L11.1067 11.1067" id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                        <path d={svgPaths.p107a080} id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                      </g>
                    </svg>
                  </div>
                  <div className="absolute content-stretch flex gap-[4px] h-[22px] items-start left-[142.39px] top-[8px] w-[51.609px]" data-name="Container">
                    <div className="basis-0 bg-white grow h-[22px] min-h-px min-w-px relative rounded-[4px] shrink-0" data-name="Kbd">
                      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[4px]" />
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                        <p className="absolute font-['Consolas:Regular','Noto_Sans:Regular',sans-serif] h-[13px] leading-[16px] left-[8.11px] text-[#0a0a0a] text-[12px] top-[4px] w-[10px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100, 'wght' 400" }}>
                          ⌘
                        </p>
                      </div>
                    </div>
                    <div className="bg-white h-[22px] relative rounded-[4px] shrink-0 w-[20.609px]" data-name="Kbd">
                      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[4px]" />
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                        <div className="absolute flex flex-col font-['Consolas:Regular',sans-serif] h-[20px] justify-center leading-[0] left-[7.11px] not-italic text-[#0a0a0a] text-[12px] top-[11px] translate-y-[-50%] w-[7px]">
                          <p className="leading-[16px]">K</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="basis-0 bg-white content-stretch flex flex-col grow items-start min-h-px min-w-px pb-px pt-[17px] px-[17px] relative rounded-[14px] shrink-0 w-[240px]" data-name="Container">
              <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
              <div className="content-stretch flex flex-col gap-[24px] h-[480px] items-start relative shrink-0 w-full" data-name="Container">
                <div className="content-stretch flex flex-col gap-[12px] h-[336px] items-start relative shrink-0 w-full" data-name="Container">
                  <div className="h-[16px] relative shrink-0 w-full" data-name="Paragraph">
                    <div className="size-full">
                      <div className="content-stretch flex items-start px-[8px] py-0 relative size-full">
                        <p className="basis-0 font-['Jost:Medium',sans-serif] font-medium grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#99a1af] text-[12px]">Main Menu</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[4px] h-[308px] items-start relative shrink-0 w-full" data-name="Navigation">
                    <div className="bg-[#ecfdf5] h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex gap-[12px] items-center pl-[12px] pr-0 py-0 relative size-full">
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
                          <div className="h-[24px] relative shrink-0 w-[77.109px]" data-name="Text">
                            <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                              <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#e0773b] text-[16px] text-nowrap top-[-2px]">Dashboard</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex gap-[12px] items-center pl-[12px] pr-0 py-0 relative size-full">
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
                          <Container16 />
                        </div>
                      </div>
                    </div>
                    <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex gap-[12px] items-center pl-[12px] pr-0 py-0 relative size-full">
                          <div className="relative shrink-0 size-[20px]" data-name="Icon">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                              <g id="Icon">
                                <path d={svgPaths.p1cec7ff0} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                                <path d={svgPaths.p35ba4680} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                                <path d={svgPaths.p3fe4b600} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                              </g>
                            </svg>
                          </div>
                          <div className="h-[24px] relative shrink-0 w-[147.203px]" data-name="Text">
                            <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                              <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#4a5565] text-[16px] text-nowrap top-[-2px]">Patient Management</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-0 relative size-full">
                          <Container21 />
                          <div className="h-[48px] relative shrink-0 w-[165px]" data-name="Text">
                            <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                              <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-[-3.36px] text-[#4a5565] text-[16px] top-[12px] w-[168px]">Appointment Scheduling</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex gap-[12px] items-center pl-[12px] pr-0 py-0 relative size-full">
                          <div className="relative shrink-0 size-[20px]" data-name="Icon">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                              <g id="Icon">
                                <path d="M10 1.66667V18.3333" id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                                <path d={svgPaths.p3055a600} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                              </g>
                            </svg>
                          </div>
                          <Container20 />
                        </div>
                      </div>
                    </div>
                    <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex gap-[12px] items-center pl-[12px] pr-0 py-0 relative size-full">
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
                          <Text8 />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[12px] h-[120px] items-start relative shrink-0 w-full" data-name="Container">
                  <div className="h-[16px] relative shrink-0 w-full" data-name="Paragraph">
                    <div className="size-full">
                      <div className="content-stretch flex items-start px-[12px] py-0 relative size-full">
                        <p className="basis-0 font-['Jost:Medium',sans-serif] font-medium grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#99a1af] text-[12px]">Account to Schedule</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[4px] h-[92px] items-start relative shrink-0 w-full" data-name="Navigation">
                    <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex gap-[12px] items-center pl-[12px] pr-0 py-0 relative size-full">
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
                          <div className="h-[24px] relative shrink-0 w-[91.531px]" data-name="Text">
                            <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                              <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#4a5565] text-[16px] text-nowrap top-[-2px]">Departments</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Link">
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex gap-[12px] items-center pl-[12px] pr-0 py-0 relative size-full">
                          <div className="relative shrink-0 size-[20px]" data-name="Icon">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                              <g clipPath="url(#clip0_2002_851)" id="Icon">
                                <path d={svgPaths.p24c7c480} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                              </g>
                              <defs>
                                <clipPath id="clip0_2002_851">
                                  <rect fill="white" height="20" width="20" />
                                </clipPath>
                              </defs>
                            </svg>
                          </div>
                          <div className="h-[24px] relative shrink-0 w-[61.5px]" data-name="Text">
                            <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                              <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#4a5565] text-[16px] text-nowrap top-[-2px]">Contacts</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Text9 />
        </div>
      </div>
    </div>
  );
}

function Icon10() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_2002_1076)" id="Icon">
          <path d="M8 4V8L10.6667 9.33333" id="Vector" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p39ee6532} id="Vector_2" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
        <defs>
          <clipPath id="clip0_2002_1076">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container51() {
  return (
    <div className="bg-[#d0fae5] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon10 />
      </div>
    </div>
  );
}

function Heading5() {
  return (
    <div className="basis-0 grow h-[24px] min-h-px min-w-px relative shrink-0" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[16px] text-nowrap top-[-2px]">Doctor Availability</p>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="h-[32px] relative shrink-0 w-[168.625px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container51 />
        <Heading5 />
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="h-[38px] relative rounded-[10px] shrink-0 w-[127.813px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(224,119,59,0.25)] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start px-[17px] py-[9px] relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#e0773b] text-[14px] text-center text-nowrap">See All Doctors</p>
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex h-[38px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container52 />
      <Button3 />
    </div>
  );
}

function Container54() {
  return (
    <div className="absolute left-0 rounded-[6px] size-[85px] top-0" data-name="Container">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[6px] size-full" src={imgContainer} />
    </div>
  );
}

function DotsVertical() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="dots-vertical">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_2002_931)" id="dots-vertical">
          <g id="Vector"></g>
          <path d={svgPaths.p3c9d7600} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p289d1880} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p10d72ac0} id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_2002_931">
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

function Heading2() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-between relative shrink-0 w-[236px]" data-name="Heading 4">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#101828] text-[24px] text-center text-nowrap">Dr. James Wilson</p>
      <Action />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="content-stretch flex h-[16px] items-center pl-[4px] pr-[2px] py-0 relative shrink-0 w-[88px]" data-name="Paragraph">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-center text-nowrap">Orthopaedic</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Heading2 />
      <Paragraph2 />
    </div>
  );
}

function Container55() {
  return (
    <div className="bg-[#f0b100] relative rounded-[3.35544e+07px] shrink-0 size-[8px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Text19() {
  return (
    <div className="h-[16px] relative shrink-0 w-[48.531px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-center text-nowrap">On Break</p>
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="content-stretch flex gap-[8px] h-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <Container55 />
      <Text19 />
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Jost:Regular',sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[12px]">Back at 1:30 PM</p>
    </div>
  );
}

function Container57() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[36px] items-start px-[4px] py-0 relative shrink-0 w-[179px]" data-name="Container">
      <Container56 />
      <Paragraph3 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[101px] top-0 w-[179px]">
      <Frame2 />
      <Container57 />
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute bg-[#e0773b] content-stretch flex h-[32px] items-start left-[101px] px-0 py-[8px] rounded-[6px] top-[112px] w-[236px]" data-name="Button">
      <p className="basis-0 font-['Jost:Regular',sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[12px] text-center text-white">Book Appointment</p>
    </div>
  );
}

function Container58() {
  return (
    <div className="h-[144px] relative shrink-0 w-[337px]" data-name="Container">
      <Container54 />
      <Frame1 />
      <Button4 />
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex flex-col h-[176px] items-start p-[16px] relative rounded-[14px] shrink-0 w-[368px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container58 />
    </div>
  );
}

function Container60() {
  return (
    <div className="absolute left-0 rounded-[6px] size-[85px] top-0" data-name="Container">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[6px] size-full" src={imgContainer} />
    </div>
  );
}

function DotsVertical1() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="dots-vertical">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_2002_931)" id="dots-vertical">
          <g id="Vector"></g>
          <path d={svgPaths.p3c9d7600} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p289d1880} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p10d72ac0} id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_2002_931">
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
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#101828] text-[24px] text-center text-nowrap">
        <span>{`Dr. `}</span>Michael Chen
      </p>
      <Action1 />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="content-stretch flex h-[16px] items-center pl-[4px] pr-[2px] py-0 relative shrink-0 w-[88px]" data-name="Paragraph">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-center text-nowrap">Orthopaedic</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Heading6 />
      <Paragraph4 />
    </div>
  );
}

function Container61() {
  return (
    <div className="bg-[#00c950] relative rounded-[3.35544e+07px] shrink-0 size-[8px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Text20() {
  return (
    <div className="h-[16px] relative shrink-0 w-[48.531px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#4a5565] text-[12px] text-center text-nowrap">Available Now</p>
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="content-stretch flex gap-[8px] h-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <Container61 />
      <Text20 />
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Jost:Regular',sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[12px]">Back at 1:30 PM</p>
    </div>
  );
}

function Container63() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[36px] items-start px-[4px] py-0 relative shrink-0 w-[179px]" data-name="Container">
      <Container62 />
      <Paragraph5 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[101px] top-0 w-[179px]">
      <Frame6 />
      <Container63 />
    </div>
  );
}

function Button5() {
  return (
    <div className="absolute bg-[#f3f4f6] content-stretch flex h-[32px] items-start left-[101px] px-0 py-[8px] rounded-[6px] top-[112px] w-[236px]" data-name="Button">
      <p className="basis-0 font-['Jost:Regular',sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#99a1af] text-[12px] text-center">Currently Away</p>
    </div>
  );
}

function Container64() {
  return (
    <div className="h-[144px] relative shrink-0 w-[337px]" data-name="Container">
      <Container60 />
      <Frame7 />
      <Button5 />
    </div>
  );
}

function Container65() {
  return (
    <div className="content-stretch flex flex-col h-[176px] items-start p-[16px] relative rounded-[14px] shrink-0 w-[368px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container64 />
    </div>
  );
}

function Container66() {
  return (
    <div className="absolute left-0 rounded-[6px] size-[85px] top-0" data-name="Container">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[6px] size-full" src={imgContainer} />
    </div>
  );
}

function DotsVertical2() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="dots-vertical">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_2002_931)" id="dots-vertical">
          <g id="Vector"></g>
          <path d={svgPaths.p3c9d7600} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p289d1880} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p10d72ac0} id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_2002_931">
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
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#101828] text-[24px] text-center text-nowrap">
        <span>{`Dr. `}</span>Emily Rodriguez
      </p>
      <Action2 />
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="content-stretch flex h-[16px] items-center pl-[4px] pr-[2px] py-0 relative shrink-0 w-[88px]" data-name="Paragraph">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-center text-nowrap">Orthopaedic</p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Heading7 />
      <Paragraph6 />
    </div>
  );
}

function Container67() {
  return (
    <div className="bg-[#fb2c36] relative rounded-[3.35544e+07px] shrink-0 size-[8px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Text21() {
  return (
    <div className="h-[16px] relative shrink-0 w-[48.531px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-center text-nowrap">In Surgery</p>
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div className="content-stretch flex gap-[8px] h-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <Container67 />
      <Text21 />
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Jost:Regular',sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[12px]">Specializes in child care</p>
    </div>
  );
}

function Container69() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[36px] items-start px-[4px] py-0 relative shrink-0 w-[179px]" data-name="Container">
      <Container68 />
      <Paragraph7 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[101px] top-0 w-[179px]">
      <Frame8 />
      <Container69 />
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute bg-[#e0773b] content-stretch flex h-[32px] items-start left-[101px] px-0 py-[8px] rounded-[6px] top-[112px] w-[236px]" data-name="Button">
      <p className="basis-0 font-['Jost:Regular',sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[12px] text-center text-white">Currently Away</p>
    </div>
  );
}

function Container70() {
  return (
    <div className="h-[144px] relative shrink-0 w-[337px]" data-name="Container">
      <Container66 />
      <Frame9 />
      <Button6 />
    </div>
  );
}

function Container71() {
  return (
    <div className="content-stretch flex flex-col h-[176px] items-start p-[16px] relative rounded-[14px] shrink-0 w-[368px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container70 />
    </div>
  );
}

function Container72() {
  return (
    <div className="absolute left-0 rounded-[6px] size-[85px] top-0" data-name="Container">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[6px] size-full" src={imgContainer} />
    </div>
  );
}

function DotsVertical3() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="dots-vertical">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_2002_931)" id="dots-vertical">
          <g id="Vector"></g>
          <path d={svgPaths.p3c9d7600} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p289d1880} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p10d72ac0} id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_2002_931">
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
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#101828] text-[24px] text-center text-nowrap">Dr.Sarah Johnson</p>
      <Action3 />
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="content-stretch flex h-[16px] items-center pl-[4px] pr-[2px] py-0 relative shrink-0 w-[88px]" data-name="Paragraph">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-center text-nowrap">Orthopaedic</p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Heading8 />
      <Paragraph8 />
    </div>
  );
}

function Container73() {
  return (
    <div className="bg-[#f0b100] relative rounded-[3.35544e+07px] shrink-0 size-[8px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Text22() {
  return (
    <div className="h-[16px] relative shrink-0 w-[48.531px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-center text-nowrap">On Break</p>
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="content-stretch flex gap-[8px] h-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <Container73 />
      <Text22 />
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Jost:Regular',sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[12px]">Available for consultation</p>
    </div>
  );
}

function Container75() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[36px] items-start px-[4px] py-0 relative shrink-0 w-[179px]" data-name="Container">
      <Container74 />
      <Paragraph9 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[101px] top-0 w-[179px]">
      <Frame10 />
      <Container75 />
    </div>
  );
}

function Button7() {
  return (
    <div className="absolute bg-[#f3f4f6] content-stretch flex h-[32px] items-start left-[101px] px-0 py-[8px] rounded-[6px] top-[112px] w-[236px]" data-name="Button">
      <p className="basis-0 font-['Jost:Regular',sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#99a1af] text-[12px] text-center">Currently Away</p>
    </div>
  );
}

function Container76() {
  return (
    <div className="h-[144px] relative shrink-0 w-[337px]" data-name="Container">
      <Container72 />
      <Frame11 />
      <Button7 />
    </div>
  );
}

function Container77() {
  return (
    <div className="content-stretch flex flex-col h-[176px] items-start p-[16px] relative rounded-[14px] shrink-0 w-[368px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container76 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
      <Container59 />
      <Container65 />
      <Container71 />
      <Container77 />
    </div>
  );
}

function Container78() {
  return (
    <div className="bg-white h-[289px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start p-[25px] relative size-full">
          <Container53 />
          <Frame3 />
        </div>
      </div>
    </div>
  );
}

function Icon11() {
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

function Container79() {
  return (
    <div className="bg-[#dcfce7] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon11 />
      </div>
    </div>
  );
}

function Heading9() {
  return (
    <div className="basis-0 grow h-[24px] min-h-px min-w-px relative shrink-0" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#001200] text-[16px] text-nowrap top-[-2px]">Patient Arrival Statistics</p>
      </div>
    </div>
  );
}

function Container80() {
  return (
    <div className="h-[32px] relative shrink-0 w-[203.578px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container79 />
        <Heading9 />
      </div>
    </div>
  );
}

function Icon12() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[45.83%] left-3/4 right-[16.67%] top-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[45.83%] left-[16.67%] right-3/4 top-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon12 />
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container80 />
      <Button8 />
    </div>
  );
}

function Group() {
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

function Group3() {
  return (
    <div className="absolute contents inset-[1.56%_0.5%_16.56%_6.46%]" data-name="Group">
      <Group />
      <Group2 />
    </div>
  );
}

function RechartsZindex100R2K() {
  return (
    <div className="absolute contents inset-[1.56%_0.5%_16.56%_6.46%]" data-name="recharts-zindex--100-:r2k:">
      <Group3 />
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute inset-[4.49%_0.5%_75.04%_6.46%]" data-name="Group">
      <div className="absolute inset-[-1.52%_-0.01%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 937 68">
          <g id="Group">
            <path d={svgPaths.p37ea9330} id="recharts-line-:r2m:" stroke="var(--stroke-0, #10B981)" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute inset-[24.96%_0.5%_60.42%_6.46%]" data-name="Group">
      <div className="absolute inset-[-2.13%_-0.01%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 937 49">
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
      <Group4 />
      <Group5 />
    </div>
  );
}

function Group6() {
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

function Group7() {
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

function Group8() {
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

function Group9() {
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

function Group10() {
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

function Group11() {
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

function Group12() {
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

function Group13() {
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

function Group14() {
  return (
    <div className="absolute contents inset-[83.44%_0.5%_14.69%_6.46%]" data-name="Group">
      <Group6 />
      <Group7 />
      <Group8 />
      <Group9 />
      <Group10 />
      <Group11 />
      <Group12 />
      <Group13 />
    </div>
  );
}

function Group15() {
  return (
    <div className="absolute contents inset-[83.44%_0.5%_14.69%_6.46%]" data-name="Group">
      <Group14 />
    </div>
  );
}

function Group16() {
  return (
    <div className="absolute contents inset-[83.44%_0.5%_14.69%_6.46%]" data-name="Group">
      <div className="absolute inset-[83.44%_0.5%_16.56%_6.46%]" data-name="Vector">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 936 1">
            <path d="M0 0.5H936" id="Vector" stroke="var(--stroke-0, #E5E7EB)" />
          </svg>
        </div>
      </div>
      <Group15 />
    </div>
  );
}

function Group17() {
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

function Group18() {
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

function Group19() {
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

function Group20() {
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

function Group21() {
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

function Group22() {
  return (
    <div className="absolute contents inset-[1.56%_93.54%_16.56%_5.86%]" data-name="Group">
      <Group17 />
      <Group18 />
      <Group19 />
      <Group20 />
      <Group21 />
    </div>
  );
}

function Group23() {
  return (
    <div className="absolute contents inset-[1.56%_93.54%_16.56%_5.86%]" data-name="Group">
      <Group22 />
    </div>
  );
}

function Group24() {
  return (
    <div className="absolute contents inset-[1.56%_93.54%_16.56%_5.86%]" data-name="Group">
      <div className="absolute inset-[1.56%_93.54%_16.56%_6.46%]" data-name="Vector">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 262">
            <path d="M0.5 0V262" id="Vector" stroke="var(--stroke-0, #E5E7EB)" />
          </svg>
        </div>
      </div>
      <Group23 />
    </div>
  );
}

function RechartsZindex500R2S() {
  return (
    <div className="absolute contents inset-[1.56%_0.5%_14.69%_5.86%]" data-name="recharts-zindex-500-:r2s:">
      <Group16 />
      <Group24 />
    </div>
  );
}

function Group25() {
  return (
    <div className="absolute inset-[3.24%_0.1%_73.79%_6.06%]" data-name="Group">
      <div className="absolute inset-[-1.36%_-0.11%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 946 76">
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

function Group26() {
  return (
    <div className="absolute inset-[23.71%_0.1%_59.17%_6.06%]" data-name="Group">
      <div className="absolute inset-[-1.83%_-0.11%_-1.82%_-0.11%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 946 57">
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
      <Group25 />
      <Group26 />
    </div>
  );
}

function Group27() {
  return (
    <div className="absolute contents inset-[84.85%_92.5%_10.46%_5.42%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.85%_92.5%_10.46%_5.42%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-center text-nowrap">Jan</p>
    </div>
  );
}

function Group28() {
  return (
    <div className="absolute contents inset-[84.85%_79.2%_10.46%_18.71%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.85%_79.2%_10.46%_18.71%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-center text-nowrap">Feb</p>
    </div>
  );
}

function Group29() {
  return (
    <div className="absolute contents inset-[84.85%_65.86%_10.46%_31.95%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.85%_65.86%_10.46%_31.95%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-center text-nowrap">Mar</p>
    </div>
  );
}

function Group30() {
  return (
    <div className="absolute contents inset-[84.85%_52.67%_10.46%_45.34%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.85%_52.67%_10.46%_45.34%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-center text-nowrap">Apr</p>
    </div>
  );
}

function Group31() {
  return (
    <div className="absolute contents inset-[84.85%_39.18%_10.46%_58.44%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.85%_39.18%_10.46%_58.44%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-center text-nowrap">May</p>
    </div>
  );
}

function Group32() {
  return (
    <div className="absolute contents inset-[84.85%_26.04%_10.46%_71.88%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.85%_26.04%_10.46%_71.88%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-center text-nowrap">Jun</p>
    </div>
  );
}

function Group33() {
  return (
    <div className="absolute contents inset-[84.85%_12.94%_10.46%_85.37%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.85%_12.94%_10.46%_85.37%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-center text-nowrap">Jul</p>
    </div>
  );
}

function Group34() {
  return (
    <div className="absolute contents inset-[84.85%_-0.07%_10.46%_97.78%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.85%_-0.07%_10.46%_97.78%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-center text-nowrap">Aug</p>
    </div>
  );
}

function Group35() {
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
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[81.02%_94.33%_14.29%_3.38%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-nowrap text-right">$0K</p>
    </div>
  );
}

function Group37() {
  return (
    <div className="absolute contents inset-[60.55%_94.33%_34.76%_3.38%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[60.55%_94.33%_34.76%_3.38%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-nowrap text-right">$7K</p>
    </div>
  );
}

function Group38() {
  return (
    <div className="absolute contents inset-[40.08%_94.33%_55.23%_2.78%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[40.08%_94.33%_55.23%_2.78%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-nowrap text-right">$14K</p>
    </div>
  );
}

function Group39() {
  return (
    <div className="absolute contents inset-[19.61%_94.33%_75.7%_2.78%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[19.61%_94.33%_75.7%_2.78%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-nowrap text-right">$21K</p>
    </div>
  );
}

function Group40() {
  return (
    <div className="absolute contents inset-[0.39%_94.33%_94.92%_2.58%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[0.39%_94.33%_94.92%_2.58%] leading-[normal] not-italic text-[#9ca3af] text-[12px] text-nowrap text-right">$28K</p>
    </div>
  );
}

function Group41() {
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
      <Group35 />
      <Group41 />
    </div>
  );
}

function Icon13() {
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

function Icon14() {
  return (
    <div className="absolute left-0 size-[14px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_2002_958)" id="Icon">
          <path d={svgPaths.p3f3e12c0} fill="var(--fill-0, #10B981)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_2002_958">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text23() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-[18px] top-px w-[49.797px]" data-name="Text">
      <p className="font-['Arial:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#10b981] text-[12px] text-center text-nowrap">Patient In</p>
    </div>
  );
}

function P() {
  return (
    <div className="absolute h-[18px] left-[415.23px] top-0 w-[67.797px]" data-name="$P2">
      <Icon14 />
      <Text23 />
    </div>
  );
}

function Icon15() {
  return (
    <div className="absolute left-0 size-[14px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_2002_992)" id="Icon">
          <path d={svgPaths.p3f3e12c0} fill="var(--fill-0, #F59E0B)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_2002_992">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text24() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-[18px] top-px w-[59.719px]" data-name="Text">
      <p className="font-['Arial:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#f59e0b] text-[12px] text-center text-nowrap">Patient Out</p>
    </div>
  );
}

function P1() {
  return (
    <div className="absolute h-[18px] left-[493.03px] top-0 w-[77.719px]" data-name="$P2">
      <Icon15 />
      <Text24 />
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

function Container82() {
  return (
    <div className="h-[320px] relative shrink-0 w-full" data-name="Container">
      <Icon13 />
      <Bc />
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-center text-nowrap">Patient In</p>
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal h-[29px] leading-[28px] left-[-2px] text-[#e0773b] text-[32px] top-[-0.5px] w-[63px]">350</p>
    </div>
  );
}

function Container83() {
  return (
    <div className="h-[64px] relative shrink-0 w-[77px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[9px] items-start justify-center px-[4px] py-0 relative size-full">
        <Paragraph10 />
        <Paragraph11 />
      </div>
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-center text-nowrap">Patient Out</p>
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal h-[32px] leading-[28px] left-[-2px] text-[#e0773b] text-[32px] top-[-0.5px] w-[63px]">211</p>
    </div>
  );
}

function Container84() {
  return (
    <div className="h-[64px] relative shrink-0 w-[77px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[9px] items-start justify-center px-[4px] py-0 relative size-full">
        <Paragraph12 />
        <Paragraph13 />
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="content-stretch flex gap-[29px] h-[64px] items-center relative shrink-0 w-full" data-name="Container">
      <Container83 />
      <Container84 />
    </div>
  );
}

function Container86() {
  return (
    <div className="h-[64px] relative shrink-0 w-[183px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container85 />
      </div>
    </div>
  );
}

function Paragraph14() {
  return (
    <div className="h-[16px] relative shrink-0 w-[476px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="basis-0 font-['Jost:Regular',sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[18px] text-center">April 2024</p>
      </div>
    </div>
  );
}

function Icon16() {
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

function Text25() {
  return (
    <div className="h-[16px] relative shrink-0 w-[154px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[18px] text-nowrap">Jan 2024-Oct 2024</p>
      </div>
    </div>
  );
}

function Container87() {
  return (
    <div className="h-[16px] relative shrink-0 w-[178px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Icon16 />
        <Text25 />
      </div>
    </div>
  );
}

function Container88() {
  return (
    <div className="bg-[#dcfce7] h-[96px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[32px] py-0 relative size-full">
          <Container86 />
          <Paragraph14 />
          <Container87 />
        </div>
      </div>
    </div>
  );
}

function Container89() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[24px] h-[538px] items-start pb-px pt-[25px] px-[25px] relative rounded-[14px] shrink-0 w-[1056.484px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container81 />
      <Container82 />
      <Container88 />
    </div>
  );
}

function Icon17() {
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

function Container90() {
  return (
    <div className="bg-[#dcfce7] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon17 />
      </div>
    </div>
  );
}

function Heading10() {
  return (
    <div className="basis-0 grow h-[24px] min-h-px min-w-px relative shrink-0" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[16px] text-nowrap top-[-2px]">Report</p>
      </div>
    </div>
  );
}

function Container91() {
  return (
    <div className="h-[32px] relative shrink-0 w-[87.234px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container90 />
        <Heading10 />
      </div>
    </div>
  );
}

function Button9() {
  return (
    <div className="h-[20px] relative shrink-0 w-[84.109px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#00bc7d] text-[14px] text-center text-nowrap">+ Add Report</p>
      </div>
    </div>
  );
}

function Container92() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container91 />
      <Button9 />
    </div>
  );
}

function Text26() {
  return (
    <div className="h-[16px] relative shrink-0 w-[57.031px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[12px] text-[rgba(224,119,59,0.25)] text-nowrap">Total Done</p>
      </div>
    </div>
  );
}

function Text27() {
  return (
    <div className="h-[36px] relative shrink-0 w-[56.906px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[36px] left-0 not-italic text-[#0a0a0a] text-[30px] text-nowrap top-[-3px]">75%</p>
      </div>
    </div>
  );
}

function Container93() {
  return (
    <div className="[grid-area:1_/_1] content-stretch flex flex-col items-center justify-center ml-[0.31px] mt-0 relative size-[316.691px]" data-name="Container">
      <Text26 />
      <Text27 />
    </div>
  );
}

function Icon18() {
  return (
    <div className="overflow-clip relative size-[316.691px]" data-name="Icon">
      <div className="absolute inset-[10%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 254 254">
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

function Group1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <Container93 />
      <div className="[grid-area:1_/_1] flex items-center justify-center ml-0 mt-0 relative size-[316.691px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <Icon18 />
        </div>
      </div>
    </div>
  );
}

function Container94() {
  return (
    <div className="content-stretch flex flex-col h-[316px] items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Group1 />
    </div>
  );
}

function Container95() {
  return (
    <div className="bg-[#10b981] relative rounded-[3.35544e+07px] shrink-0 size-[8px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Text28() {
  return (
    <div className="basis-0 grow h-[16px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-nowrap">Urgent</p>
      </div>
    </div>
  );
}

function Container96() {
  return (
    <div className="h-[16px] relative shrink-0 w-[52.625px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container95 />
        <Text28 />
      </div>
    </div>
  );
}

function Text29() {
  return (
    <div className="h-[20px] relative shrink-0 w-[62.078px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#001200] text-[14px] text-nowrap">35% done</p>
      </div>
    </div>
  );
}

function Container97() {
  return (
    <div className="absolute content-stretch flex h-[20px] items-center justify-between left-0 top-0 w-[437px]" data-name="Container">
      <Container96 />
      <Text29 />
    </div>
  );
}

function Container98() {
  return (
    <div className="bg-[#f59e0b] relative rounded-[3.35544e+07px] shrink-0 size-[8px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Text30() {
  return (
    <div className="basis-0 grow h-[16px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-nowrap">Moderate</p>
      </div>
    </div>
  );
}

function Container99() {
  return (
    <div className="h-[16px] relative shrink-0 w-[67.781px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container98 />
        <Text30 />
      </div>
    </div>
  );
}

function Text31() {
  return (
    <div className="h-[20px] relative shrink-0 w-[62.078px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#001200] text-[14px] text-nowrap">25% done</p>
      </div>
    </div>
  );
}

function Container100() {
  return (
    <div className="absolute content-stretch flex h-[20px] items-center justify-between left-0 top-[32px] w-[437px]" data-name="Container">
      <Container99 />
      <Text31 />
    </div>
  );
}

function Container101() {
  return (
    <div className="bg-[#ef4444] relative rounded-[3.35544e+07px] shrink-0 size-[8px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Text32() {
  return (
    <div className="basis-0 grow h-[16px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-nowrap">Low</p>
      </div>
    </div>
  );
}

function Container102() {
  return (
    <div className="h-[16px] relative shrink-0 w-[37.359px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container101 />
        <Text32 />
      </div>
    </div>
  );
}

function Text33() {
  return (
    <div className="h-[20px] relative shrink-0 w-[62.078px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#001200] text-[14px] text-nowrap">15% done</p>
      </div>
    </div>
  );
}

function Container103() {
  return (
    <div className="absolute content-stretch flex h-[20px] items-center justify-between left-0 top-[64px] w-[437px]" data-name="Container">
      <Container102 />
      <Text33 />
    </div>
  );
}

function Container104() {
  return (
    <div className="h-[84px] relative shrink-0 w-full" data-name="Container">
      <Container97 />
      <Container100 />
      <Container103 />
    </div>
  );
}

function Container105() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[24px] h-[538px] items-start pb-px pt-[25px] px-[25px] relative rounded-[14px] shrink-0 w-[487px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container92 />
      <Container94 />
      <Container104 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[26px] items-center relative shrink-0 w-full">
      <Container89 />
      <Container105 />
    </div>
  );
}

function Icon19() {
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

function Container106() {
  return (
    <div className="bg-[#d0fae5] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon19 />
      </div>
    </div>
  );
}

function Heading11() {
  return (
    <div className="basis-0 grow h-[32px] min-h-px min-w-px relative shrink-0" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute flex flex-col font-['Jost:Regular',sans-serif] font-normal h-[34px] justify-center leading-[0] left-0 text-[#101828] text-[16px] top-[15px] translate-y-[-50%] w-[80px]">
          <p className="leading-[24px]">Patient List</p>
        </div>
      </div>
    </div>
  );
}

function Container107() {
  return (
    <div className="h-[32px] relative shrink-0 w-[135px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container106 />
        <Heading11 />
      </div>
    </div>
  );
}

function Icon20() {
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

function Button10() {
  return (
    <div className="basis-0 grow h-[38px] min-h-px min-w-px relative rounded-[10px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon20 />
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[59.5px] not-italic text-[#4a5565] text-[14px] text-center text-nowrap top-[7px] translate-x-[-50%]">Sort by</p>
      </div>
    </div>
  );
}

function Icon21() {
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

function Button11() {
  return (
    <div className="h-[38px] relative rounded-[10px] shrink-0 w-[80.563px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon21 />
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[52px] not-italic text-[#4a5565] text-[14px] text-center text-nowrap top-[7px] translate-x-[-50%]">Filter</p>
      </div>
    </div>
  );
}

function Icon22() {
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

function Button12() {
  return (
    <div className="h-[38px] relative rounded-[10px] shrink-0 w-[89.563px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon22 />
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[57.5px] not-italic text-[#4a5565] text-[14px] text-center text-nowrap top-[7px] translate-x-[-50%]">Export</p>
      </div>
    </div>
  );
}

function Container108() {
  return (
    <div className="h-[38px] relative shrink-0 w-[280.219px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Button10 />
        <Button11 />
        <Button12 />
      </div>
    </div>
  );
}

function Container109() {
  return (
    <div className="content-stretch flex h-[38px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container107 />
      <Container108 />
    </div>
  );
}

function Container110() {
  return (
    <div className="h-[87px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <div className="size-full">
        <div className="content-stretch flex flex-col items-start pb-px pt-[24px] px-[24px] relative size-full">
          <Container109 />
        </div>
      </div>
    </div>
  );
}

function HeaderCell() {
  return (
    <div className="absolute content-stretch flex h-[40.5px] items-start left-0 px-[24px] py-[12px] top-0 w-[335.375px]" data-name="Header Cell">
      <p className="basis-0 font-['Arial:Bold',sans-serif] grow leading-[16px] min-h-px min-w-px not-italic relative shrink-0 text-[#6a7282] text-[12px]">Patient Name</p>
    </div>
  );
}

function HeaderCell1() {
  return (
    <div className="absolute content-stretch flex h-[40.5px] items-start left-[335.38px] px-[24px] py-[12px] top-0 w-[251.188px]" data-name="Header Cell">
      <p className="basis-0 font-['Arial:Bold',sans-serif] grow leading-[16px] min-h-px min-w-px not-italic relative shrink-0 text-[#6a7282] text-[12px]">ID Number</p>
    </div>
  );
}

function HeaderCell2() {
  return (
    <div className="absolute content-stretch flex h-[40.5px] items-start left-[586.56px] px-[24px] py-[12px] top-0 w-[229.672px]" data-name="Header Cell">
      <p className="basis-0 font-['Arial:Bold',sans-serif] grow leading-[16px] min-h-px min-w-px not-italic relative shrink-0 text-[#6a7282] text-[12px]">Admission Date</p>
    </div>
  );
}

function HeaderCell3() {
  return (
    <div className="absolute content-stretch flex h-[40.5px] items-start left-[816.23px] px-[24px] py-[12px] top-0 w-[118.313px]" data-name="Header Cell">
      <p className="basis-0 font-['Arial:Bold',sans-serif] grow leading-[16px] min-h-px min-w-px not-italic relative shrink-0 text-[#6a7282] text-[12px]">Age</p>
    </div>
  );
}

function HeaderCell4() {
  return (
    <div className="absolute content-stretch flex h-[40.5px] items-start left-[934.55px] px-[24px] py-[12px] top-0 w-[262.359px]" data-name="Header Cell">
      <p className="basis-0 font-['Arial:Bold',sans-serif] grow leading-[16px] min-h-px min-w-px not-italic relative shrink-0 text-[#6a7282] text-[12px]">Diagnose</p>
    </div>
  );
}

function HeaderCell5() {
  return (
    <div className="absolute content-stretch flex h-[40.5px] items-start left-[1196.91px] px-[24px] py-[12px] top-0 w-[188.813px]" data-name="Header Cell">
      <p className="basis-0 font-['Arial:Bold',sans-serif] grow leading-[16px] min-h-px min-w-px not-italic relative shrink-0 text-[#6a7282] text-[12px]">Status</p>
    </div>
  );
}

function HeaderCell6() {
  return (
    <div className="absolute content-stretch flex h-[40.5px] items-start left-[1385.72px] px-[24px] py-[12px] top-0 w-[220.281px]" data-name="Header Cell">
      <p className="basis-0 font-['Arial:Bold',sans-serif] grow leading-[16px] min-h-px min-w-px not-italic relative shrink-0 text-[#6a7282] text-[12px]">Room Number</p>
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
    <div className="absolute bg-[#f9fafb] border-[#e5e7eb] border-[0px_0px_1px] border-solid h-[40.5px] left-0 top-0 w-[1606px]" data-name="Table Header">
      <TableRow />
    </div>
  );
}

function Container111() {
  return (
    <div className="bg-[#e5e7eb] relative rounded-[3.35544e+07px] shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#0a0a0a] text-[18px] text-nowrap">👩</p>
      </div>
    </div>
  );
}

function Text34() {
  return (
    <div className="h-[20px] relative shrink-0 w-[89.422px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px] text-nowrap">Sarah Johnson</p>
      </div>
    </div>
  );
}

function Container112() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[287.375px]" data-name="Container">
      <Container111 />
      <Text34 />
    </div>
  );
}

function TableCell() {
  return (
    <div className="absolute h-[73px] left-0 top-0 w-[335.375px]" data-name="Table Cell">
      <Container112 />
    </div>
  );
}

function TableCell1() {
  return (
    <div className="absolute h-[73px] left-[335.38px] top-0 w-[251.188px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">#BR263585643</p>
    </div>
  );
}

function TableCell2() {
  return (
    <div className="absolute h-[73px] left-[586.56px] top-0 w-[229.672px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">6 Jan 2024</p>
    </div>
  );
}

function TableCell3() {
  return (
    <div className="absolute h-[73px] left-[816.23px] top-0 w-[118.313px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">35</p>
    </div>
  );
}

function TableCell4() {
  return (
    <div className="absolute h-[73px] left-[934.55px] top-0 w-[262.359px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">General Medicine</p>
    </div>
  );
}

function Container113() {
  return <div className="absolute bg-[#00c950] left-[10px] rounded-[3.35544e+07px] size-[6px] top-[9px]" data-name="Container" />;
}

function Text35() {
  return (
    <div className="absolute bg-[#f0fdf4] h-[24px] left-[24px] rounded-[3.35544e+07px] top-[26px] w-[64.281px]" data-name="Text">
      <Container113 />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[16px] left-[22px] not-italic text-[#008236] text-[12px] text-nowrap top-[3px]">Active</p>
    </div>
  );
}

function TableCell5() {
  return (
    <div className="absolute h-[73px] left-[1196.91px] top-0 w-[188.813px]" data-name="Table Cell">
      <Text35 />
    </div>
  );
}

function TableCell6() {
  return (
    <div className="absolute h-[73px] left-[1385.72px] top-0 w-[220.281px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">205</p>
    </div>
  );
}

function TableRow1() {
  return (
    <div className="absolute border-[#e5e7eb] border-[0px_0px_1px] border-solid h-[73px] left-0 top-0 w-[1606px]" data-name="Table Row">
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

function Container114() {
  return (
    <div className="bg-[#e5e7eb] relative rounded-[3.35544e+07px] shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#0a0a0a] text-[18px] text-nowrap">👨</p>
      </div>
    </div>
  );
}

function Text36() {
  return (
    <div className="h-[20px] relative shrink-0 w-[97.188px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px] text-nowrap">Jude Billingham</p>
      </div>
    </div>
  );
}

function Container115() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[287.375px]" data-name="Container">
      <Container114 />
      <Text36 />
    </div>
  );
}

function TableCell7() {
  return (
    <div className="absolute h-[73px] left-0 top-0 w-[335.375px]" data-name="Table Cell">
      <Container115 />
    </div>
  );
}

function TableCell8() {
  return (
    <div className="absolute h-[73px] left-[335.38px] top-0 w-[251.188px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">#BM545213201</p>
    </div>
  );
}

function TableCell9() {
  return (
    <div className="absolute h-[73px] left-[586.56px] top-0 w-[229.672px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">9 Jan 2024</p>
    </div>
  );
}

function TableCell10() {
  return (
    <div className="absolute h-[73px] left-[816.23px] top-0 w-[118.313px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">27</p>
    </div>
  );
}

function TableCell11() {
  return (
    <div className="absolute h-[73px] left-[934.55px] top-0 w-[262.359px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">Cardiology</p>
    </div>
  );
}

function Container116() {
  return <div className="absolute bg-[#00c950] left-[10px] rounded-[3.35544e+07px] size-[6px] top-[9px]" data-name="Container" />;
}

function Text37() {
  return (
    <div className="absolute bg-[#f0fdf4] h-[24px] left-[24px] rounded-[3.35544e+07px] top-[26px] w-[64.281px]" data-name="Text">
      <Container116 />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[16px] left-[22px] not-italic text-[#008236] text-[12px] text-nowrap top-[3px]">Active</p>
    </div>
  );
}

function TableCell12() {
  return (
    <div className="absolute h-[73px] left-[1196.91px] top-0 w-[188.813px]" data-name="Table Cell">
      <Text37 />
    </div>
  );
}

function TableCell13() {
  return (
    <div className="absolute h-[73px] left-[1385.72px] top-0 w-[220.281px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">275</p>
    </div>
  );
}

function TableRow2() {
  return (
    <div className="absolute border-[#e5e7eb] border-[0px_0px_1px] border-solid h-[73px] left-0 top-[73px] w-[1606px]" data-name="Table Row">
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

function Container117() {
  return (
    <div className="bg-[#e5e7eb] relative rounded-[3.35544e+07px] shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#0a0a0a] text-[18px] text-nowrap">👩</p>
      </div>
    </div>
  );
}

function Text38() {
  return (
    <div className="h-[20px] relative shrink-0 w-[99.438px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px] text-nowrap">Leslie Alexander</p>
      </div>
    </div>
  );
}

function Container118() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[287.375px]" data-name="Container">
      <Container117 />
      <Text38 />
    </div>
  );
}

function TableCell14() {
  return (
    <div className="absolute h-[73px] left-0 top-0 w-[335.375px]" data-name="Table Cell">
      <Container118 />
    </div>
  );
}

function TableCell15() {
  return (
    <div className="absolute h-[73px] left-[335.38px] top-0 w-[251.188px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">#BG4120165761</p>
    </div>
  );
}

function TableCell16() {
  return (
    <div className="absolute h-[73px] left-[586.56px] top-0 w-[229.672px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">11 Jan 2024</p>
    </div>
  );
}

function TableCell17() {
  return (
    <div className="absolute h-[73px] left-[816.23px] top-0 w-[118.313px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">45</p>
    </div>
  );
}

function TableCell18() {
  return (
    <div className="absolute h-[73px] left-[934.55px] top-0 w-[262.359px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">Gastroenterology</p>
    </div>
  );
}

function Container119() {
  return <div className="absolute bg-[#00c950] left-[10px] rounded-[3.35544e+07px] size-[6px] top-[9px]" data-name="Container" />;
}

function Text39() {
  return (
    <div className="absolute bg-[#f0fdf4] h-[24px] left-[24px] rounded-[3.35544e+07px] top-[26px] w-[64.281px]" data-name="Text">
      <Container119 />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[16px] left-[22px] not-italic text-[#008236] text-[12px] text-nowrap top-[3px]">Active</p>
    </div>
  );
}

function TableCell19() {
  return (
    <div className="absolute h-[73px] left-[1196.91px] top-0 w-[188.813px]" data-name="Table Cell">
      <Text39 />
    </div>
  );
}

function TableCell20() {
  return (
    <div className="absolute h-[73px] left-[1385.72px] top-0 w-[220.281px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">175</p>
    </div>
  );
}

function TableRow3() {
  return (
    <div className="absolute border-[#e5e7eb] border-[0px_0px_1px] border-solid h-[73px] left-0 top-[146px] w-[1606px]" data-name="Table Row">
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

function Container120() {
  return (
    <div className="bg-[#e5e7eb] relative rounded-[3.35544e+07px] shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#0a0a0a] text-[18px] text-nowrap">👨</p>
      </div>
    </div>
  );
}

function Text40() {
  return (
    <div className="h-[20px] relative shrink-0 w-[83.859px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px] text-nowrap">Michael Chen</p>
      </div>
    </div>
  );
}

function Container121() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[287.375px]" data-name="Container">
      <Container120 />
      <Text40 />
    </div>
  );
}

function TableCell21() {
  return (
    <div className="absolute h-[73px] left-0 top-0 w-[335.375px]" data-name="Table Cell">
      <Container121 />
    </div>
  );
}

function TableCell22() {
  return (
    <div className="absolute h-[73px] left-[335.38px] top-0 w-[251.188px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">#BR445896321</p>
    </div>
  );
}

function TableCell23() {
  return (
    <div className="absolute h-[73px] left-[586.56px] top-0 w-[229.672px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">12 Jan 2024</p>
    </div>
  );
}

function TableCell24() {
  return (
    <div className="absolute h-[73px] left-[816.23px] top-0 w-[118.313px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">52</p>
    </div>
  );
}

function TableCell25() {
  return (
    <div className="absolute h-[73px] left-[934.55px] top-0 w-[262.359px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">Neurology</p>
    </div>
  );
}

function Container122() {
  return <div className="absolute bg-[#00c950] left-[10px] rounded-[3.35544e+07px] size-[6px] top-[9px]" data-name="Container" />;
}

function Text41() {
  return (
    <div className="absolute bg-[#f0fdf4] h-[24px] left-[24px] rounded-[3.35544e+07px] top-[26px] w-[64.281px]" data-name="Text">
      <Container122 />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[16px] left-[22px] not-italic text-[#008236] text-[12px] text-nowrap top-[3px]">Active</p>
    </div>
  );
}

function TableCell26() {
  return (
    <div className="absolute h-[73px] left-[1196.91px] top-0 w-[188.813px]" data-name="Table Cell">
      <Text41 />
    </div>
  );
}

function TableCell27() {
  return (
    <div className="absolute h-[73px] left-[1385.72px] top-0 w-[220.281px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">310</p>
    </div>
  );
}

function TableRow4() {
  return (
    <div className="absolute border-[#e5e7eb] border-[0px_0px_1px] border-solid h-[73px] left-0 top-[219px] w-[1606px]" data-name="Table Row">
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

function Container123() {
  return (
    <div className="bg-[#e5e7eb] relative rounded-[3.35544e+07px] shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#0a0a0a] text-[18px] text-nowrap">👩</p>
      </div>
    </div>
  );
}

function Text42() {
  return (
    <div className="h-[20px] relative shrink-0 w-[99.031px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px] text-nowrap">Emily Rodriguez</p>
      </div>
    </div>
  );
}

function Container124() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[24px] top-[16.5px] w-[287.375px]" data-name="Container">
      <Container123 />
      <Text42 />
    </div>
  );
}

function TableCell28() {
  return (
    <div className="absolute h-[72.5px] left-0 top-0 w-[335.375px]" data-name="Table Cell">
      <Container124 />
    </div>
  );
}

function TableCell29() {
  return (
    <div className="absolute h-[72.5px] left-[335.38px] top-0 w-[251.188px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">#BM789456123</p>
    </div>
  );
}

function TableCell30() {
  return (
    <div className="absolute h-[72.5px] left-[586.56px] top-0 w-[229.672px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">13 Jan 2024</p>
    </div>
  );
}

function TableCell31() {
  return (
    <div className="absolute h-[72.5px] left-[816.23px] top-0 w-[118.313px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">38</p>
    </div>
  );
}

function TableCell32() {
  return (
    <div className="absolute h-[72.5px] left-[934.55px] top-0 w-[262.359px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">Pediatrics</p>
    </div>
  );
}

function Container125() {
  return <div className="absolute bg-[#00c950] left-[10px] rounded-[3.35544e+07px] size-[6px] top-[9px]" data-name="Container" />;
}

function Text43() {
  return (
    <div className="absolute bg-[#f0fdf4] h-[24px] left-[24px] rounded-[3.35544e+07px] top-[26px] w-[64.281px]" data-name="Text">
      <Container125 />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[16px] left-[22px] not-italic text-[#008236] text-[12px] text-nowrap top-[3px]">Active</p>
    </div>
  );
}

function TableCell33() {
  return (
    <div className="absolute h-[72.5px] left-[1196.91px] top-0 w-[188.813px]" data-name="Table Cell">
      <Text43 />
    </div>
  );
}

function TableCell34() {
  return (
    <div className="absolute h-[72.5px] left-[1385.72px] top-0 w-[220.281px]" data-name="Table Cell">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[24px] not-italic text-[#4a5565] text-[14px] text-nowrap top-[24.5px]">189</p>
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

function Container126() {
  return (
    <div className="bg-white h-[494px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="size-full">
        <div className="content-stretch flex flex-col items-start p-px relative size-full">
          <Container110 />
          <Table />
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-[1569.484px]">
      <div className="h-[230px] relative shrink-0 w-full" data-name="Container">
        <div className="absolute bg-white content-stretch flex flex-col h-[230px] items-start justify-between left-0 p-[25px] rounded-[14px] top-0 w-[503px]" data-name="Container">
          <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
          <Container2 />
          <Container15 />
        </div>
        <Container29 />
        <Container49 />
      </div>
      <Container78 />
      <Frame4 />
      <Container126 />
    </div>
  );
}

function MainCOntent() {
  return (
    <div className="absolute bg-white content-stretch flex items-center left-[288px] px-[31px] py-[32px] top-[64px] w-[1632px]" data-name="Main COntent">
      <Frame5 />
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[24px] relative shrink-0 w-[77.109px]" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Mansfield:Medium',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] text-nowrap top-[-2px]">Dashboard</p>
      </div>
    </div>
  );
}

function Icon23() {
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

function Text44() {
  return (
    <div className="basis-0 grow h-[20px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#4a5565] text-[14px] text-nowrap">Last Update: Jan 2024-Oct 2024</p>
      </div>
    </div>
  );
}

function Container127() {
  return (
    <div className="basis-0 bg-[#f9fafb] grow h-[38px] min-h-px min-w-px relative rounded-[10px] shrink-0" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center px-[13px] py-px relative size-full">
          <Icon23 />
          <Text44 />
        </div>
      </div>
    </div>
  );
}

function Icon24() {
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

function Button13() {
  return (
    <div className="bg-white h-[32px] relative rounded-[8px] shrink-0 w-[134.047px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon24 />
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[20px] left-[79px] text-[#001200] text-[14px] text-center text-nowrap top-[4px] translate-x-[-50%]">Export to CSV</p>
      </div>
    </div>
  );
}

function Icon25() {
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

function Button14() {
  return (
    <div className="bg-[#e0773b] h-[36px] relative rounded-[8px] shrink-0 w-[152.781px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon25 />
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[20px] left-[88px] text-[14px] text-center text-nowrap text-white top-[6px] translate-x-[-50%]">Generate Report</p>
      </div>
    </div>
  );
}

function Icon26() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[29.17%_8.33%_45.84%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-16.68%_-5%_-16.67%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 7">
            <path d={svgPaths.p27aaa680} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[16.67%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-6.25%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 15">
            <path d={svgPaths.p2b3c0500} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button15() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[36px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-0 pt-[8px] px-[8px] relative size-full">
        <Icon26 />
      </div>
    </div>
  );
}

function Icon27() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[87.5%_42.78%_8.33%_42.78%]" data-name="Vector">
        <div className="absolute inset-[-100.03%_-28.87%_-100.01%_-28.87%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 3">
            <path d={svgPaths.p1f8ebe00} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[8.33%_12.5%_29.17%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-6.67%_-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 15">
            <path d={svgPaths.p259fd370} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button16() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[36px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-0 pt-[8px] px-[8px] relative size-full">
        <Icon27 />
      </div>
    </div>
  );
}

function Text45() {
  return (
    <div className="h-[20px] relative shrink-0 w-[19.234px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="basis-0 font-['Arial:Regular',sans-serif] grow leading-[20px] min-h-px min-w-px not-italic relative shrink-0 text-[#ec003f] text-[14px] text-center">👤</p>
      </div>
    </div>
  );
}

function Container128() {
  return (
    <div className="basis-0 bg-[#ffe4e6] grow h-[32px] min-h-px min-w-px relative rounded-[3.35544e+07px] shrink-0" data-name="Container">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-0 pr-[0.016px] py-0 relative size-full">
          <Text45 />
        </div>
      </div>
    </div>
  );
}

function Icon28() {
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

function Button17() {
  return (
    <div className="basis-0 grow h-[44px] min-h-px min-w-px relative rounded-[10px] shrink-0" data-name="Button">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center px-[6px] py-0 relative size-full">
          <Container128 />
          <Icon28 />
        </div>
      </div>
    </div>
  );
}

function Icon29() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[45.83%] left-3/4 right-[16.67%] top-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[45.83%] left-[16.67%] right-3/4 top-[45.83%]" data-name="Vector">
        <div className="absolute inset-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
            <path d={svgPaths.p3815c300} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button18() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[36px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-0 pt-[8px] px-[8px] relative size-full">
        <Icon29 />
      </div>
    </div>
  );
}

function Container129() {
  return (
    <div className="h-[44px] relative shrink-0 w-[200px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Button15 />
        <Button16 />
        <Button17 />
        <Button18 />
      </div>
    </div>
  );
}

function Container130() {
  return (
    <div className="h-[44px] relative shrink-0 w-[780.672px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
        <Container127 />
        <Button13 />
        <Button14 />
        <Container129 />
      </div>
    </div>
  );
}

function TopBar() {
  return (
    <div className="bg-white content-stretch flex h-[64px] items-center justify-between pb-px pointer-events-auto pt-0 px-[24px] sticky top-0 w-[1632px]" data-name="TopBar">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <Heading />
      <Container130 />
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="bg-white relative size-full" data-name="Dashboard">
      <Container50 />
      <MainCOntent />
      <div className="absolute bottom-0 h-[1775px] left-[288px] pointer-events-none top-0">
        <TopBar />
      </div>
    </div>
  );
}