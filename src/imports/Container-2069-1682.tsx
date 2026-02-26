import svgPaths from "./svg-b4p4y25fd4";

function PrimitiveLabel() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[14px] relative shrink-0 text-[#001200] text-[14px]">Patient Type</p>
    </div>
  );
}

function RadioButton() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[20px]" data-name="Radio Button">
      <div aria-hidden="true" className="absolute border-6 border-[#00bc7d] border-solid inset-0 pointer-events-none rounded-[33554400px]" />
    </div>
  );
}

function Text() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#4a5565] text-[16px] top-[-2px]">Existing Patient</p>
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="h-[24px] relative shrink-0 w-[140px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <RadioButton />
        <Text />
      </div>
    </div>
  );
}

function RadioButton1() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[20px]" data-name="Radio Button">
      <div aria-hidden="true" className="absolute border-2 border-[#d1d5dc] border-solid inset-0 pointer-events-none rounded-[33554400px]" />
    </div>
  );
}

function Text1() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#4a5565] text-[16px] top-[-2px]">New Patient</p>
      </div>
    </div>
  );
}

function Label1() {
  return (
    <div className="h-[24px] relative shrink-0 w-[79.75px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <RadioButton1 />
        <Text1 />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex gap-[16px] h-[32px] items-start pt-[8px] relative shrink-0 w-full" data-name="Container">
      <Label />
      <Label1 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <PrimitiveLabel />
      <Container1 />
    </div>
  );
}

function DoctorRegistrationForm() {
  return (
    <div className="absolute bg-[#00bc7d] content-stretch flex items-center justify-center left-0 rounded-[33554400px] size-[32px] top-0" data-name="DoctorRegistrationForm">
      <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[16px] text-white">1</p>
    </div>
  );
}

function CardTitle() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="CardTitle">
      <DoctorRegistrationForm />
      <p className="absolute font-['Mansfield:Medium',sans-serif] leading-[16px] left-[40px] not-italic text-[#001200] text-[16px] top-[6px]">Personal Information</p>
    </div>
  );
}

function PrimitiveLabel1() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[14px] relative shrink-0 text-[#001200] text-[14px]">Search Patient</p>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon" opacity="0.5">
          <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Input() {
  return (
    <div className="h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between px-[12px] py-[4px] relative size-full">
          <p className="font-['Jost:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#717182] text-[14px]">Search by Name / Phone Number</p>
          <Icon />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[58px] items-start relative shrink-0 w-full" data-name="Container">
      <PrimitiveLabel1 />
      <Input />
    </div>
  );
}

function PrimitiveLabel2() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[14px] relative shrink-0 text-[#001200] text-[14px]">Mobile Number *</p>
    </div>
  );
}

function Input1() {
  return (
    <div className="h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] relative size-full">
          <p className="font-['Jost:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#717182] text-[14px]">Enter mobile number</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container3() {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel2 />
      <Input1 />
    </div>
  );
}

function PrimitiveLabel3() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[14px] relative shrink-0 text-[#001200] text-[14px]">Full Name *</p>
    </div>
  );
}

function Input2() {
  return (
    <div className="h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] relative size-full">
          <p className="font-['Jost:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#717182] text-[14px]">Enter full name</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container4() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel3 />
      <Input2 />
    </div>
  );
}

function DoctorRegistrationForm1() {
  return (
    <div className="gap-[16px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="DoctorRegistrationForm">
      <Container3 />
      <Container4 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
      <Container2 />
      <DoctorRegistrationForm1 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
      <CardTitle />
      <Frame2 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full">
      <Frame1 />
      <Frame3 />
    </div>
  );
}

function Card() {
  return (
    <div className="bg-white h-[336px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="content-stretch flex flex-col items-start p-[25px] relative size-full">
        <Frame4 />
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute h-[309px] left-0 rounded-[14px] top-0 w-[1133px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[16px] left-[11.55px] top-[8px] w-[8.906px]" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[16px] text-white top-0">2</p>
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute bg-[#00bc7d] left-0 rounded-[33554400px] size-[32px] top-0" data-name="Container">
      <Paragraph />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute h-[16px] left-[40px] top-[6px] w-[116.141px]" data-name="Paragraph">
      <p className="absolute font-['Mansfield:Medium',sans-serif] leading-[16px] left-0 not-italic text-[#001200] text-[16px] top-[-1px]">Appointment Details</p>
    </div>
  );
}

function Container7() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Container">
      <Container8 />
      <Paragraph1 />
    </div>
  );
}

function MedicalDetails() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[1084px]" data-name="medical details">
      <Container7 />
    </div>
  );
}

function PrimitiveLabel4() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[14px] relative shrink-0 text-[#001200] text-[14px]">Appointment Time*</p>
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon" opacity="0.5">
          <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Input3() {
  return (
    <div className="h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between px-[12px] py-[4px] relative size-full">
          <p className="font-['Jost:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#717182] text-[14px]">Select Time</p>
          <Icon1 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container9() {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel4 />
      <Input3 />
    </div>
  );
}

function PrimitiveLabel5() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[14px] relative shrink-0 text-[#001200] text-[14px]">Appointment Date*</p>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M5.33333 1.33333V4" id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 1.33333V4" id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3ee34580} id="Vector_3" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M2 6.66667H14" id="Vector_4" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Input4() {
  return (
    <div className="h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between px-[12px] py-[4px] relative size-full">
          <p className="font-['Jost:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#717182] text-[14px]">Select Date</p>
          <Icon2 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container10() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel5 />
      <Input4 />
    </div>
  );
}

function DoctorRegistrationForm2() {
  return (
    <div className="gap-[16px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-[1083px]" data-name="DoctorRegistrationForm">
      <Container9 />
      <Container10 />
    </div>
  );
}

function PrimitiveLabel6() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[14px] relative shrink-0 text-[#001200] text-[14px]">Reason for Visit</p>
    </div>
  );
}

function Textarea() {
  return (
    <div className="h-[100px] relative rounded-[8px] shrink-0 w-full" data-name="Textarea">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start px-[12px] py-[8px] relative size-full">
          <p className="font-['Jost:Regular',sans-serif] font-normal leading-[21px] relative shrink-0 text-[#717182] text-[14px]">Describe symptoms or reason for appointment</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function DoctorRegistrationForm3() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[122px] items-start relative shrink-0 w-[1083px]" data-name="DoctorRegistrationForm">
      <PrimitiveLabel6 />
      <Textarea />
    </div>
  );
}

function Container5() {
  return (
    <div className="bg-white h-[309px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[24px] items-start px-[24px] py-[25px] relative size-full">
        <Container6 />
        <MedicalDetails />
        <DoctorRegistrationForm2 />
        <DoctorRegistrationForm3 />
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute h-[163px] left-0 rounded-[14px] top-0 w-[1133px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="absolute h-[16px] left-[11.55px] top-[8px] w-[8.906px]" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[16px] text-white top-0">3</p>
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute bg-[#00bc7d] left-0 rounded-[33554400px] size-[32px] top-0" data-name="Container">
      <Paragraph2 />
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="absolute h-[16px] left-[40px] top-[6px] w-[167px]" data-name="Paragraph">
      <p className="absolute font-['Mansfield:Medium',sans-serif] leading-[16px] left-0 not-italic text-[#001200] text-[16px] top-[-1px]">{`Doctor & Department`}</p>
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Container">
      <Container14 />
      <Paragraph3 />
    </div>
  );
}

function MedicalDetails1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[1084px]" data-name="medical details">
      <Container13 />
    </div>
  );
}

function PrimitiveLabel7() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[14px] relative shrink-0 text-[#001200] text-[14px]">Select Doctor*</p>
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon" opacity="0.5">
          <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Input5() {
  return (
    <div className="h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between px-[12px] py-[4px] relative size-full">
          <p className="font-['Jost:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#717182] text-[14px]">Choose Doctor</p>
          <Icon3 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container15() {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel7 />
      <Input5 />
    </div>
  );
}

function PrimitiveLabel8() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[14px] relative shrink-0 text-[#001200] text-[14px]">Select Department*</p>
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon" opacity="0.5">
          <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Input6() {
  return (
    <div className="h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between px-[12px] py-[4px] relative size-full">
          <p className="font-['Jost:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#717182] text-[14px]">Choose Department</p>
          <Icon4 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container16() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel8 />
      <Input6 />
    </div>
  );
}

function DoctorRegistrationForm4() {
  return (
    <div className="gap-[16px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-[1083px]" data-name="DoctorRegistrationForm">
      <Container15 />
      <Container16 />
    </div>
  );
}

function Container11() {
  return (
    <div className="bg-white h-[163px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[24px] items-start px-[24px] py-[25px] relative size-full">
        <Container12 />
        <MedicalDetails1 />
        <DoctorRegistrationForm4 />
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute h-[163px] left-0 rounded-[14px] top-0 w-[1133px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="absolute h-[16px] left-[11.55px] top-[8px] w-[8.906px]" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[16px] text-white top-0">4</p>
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute bg-[#00bc7d] left-0 rounded-[33554400px] size-[32px] top-0" data-name="Container">
      <Paragraph4 />
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="absolute h-[16px] left-[40px] top-[6px] w-[167px]" data-name="Paragraph">
      <p className="absolute font-['Mansfield:Medium',sans-serif] leading-[16px] left-0 not-italic text-[#001200] text-[16px] top-[-1px]">{`Payment & Status`}</p>
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Container">
      <Container20 />
      <Paragraph5 />
    </div>
  );
}

function MedicalDetails2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[1084px]" data-name="medical details">
      <Container19 />
    </div>
  );
}

function PrimitiveLabel9() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[14px] relative shrink-0 text-[#001200] text-[14px]">Status *</p>
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon" opacity="0.5">
          <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Input7() {
  return (
    <div className="h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between px-[12px] py-[4px] relative size-full">
          <p className="font-['Jost:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#717182] text-[14px]">Pending.</p>
          <Icon5 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container21() {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel9 />
      <Input7 />
    </div>
  );
}

function PrimitiveLabel10() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[14px] relative shrink-0 text-[#001200] text-[14px]">Consultation Fee*</p>
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon" opacity="0.5">
          <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Input8() {
  return (
    <div className="h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between px-[12px] py-[4px] relative size-full">
          <p className="font-['Jost:Regular','Noto_Sans:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[14px] text-[rgba(113,113,130,0.5)]">₹ 500</p>
          <Icon6 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container22() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel10 />
      <Input8 />
    </div>
  );
}

function DoctorRegistrationForm5() {
  return (
    <div className="gap-[16px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-[1083px]" data-name="DoctorRegistrationForm">
      <Container21 />
      <Container22 />
    </div>
  );
}

function Container17() {
  return (
    <div className="bg-white h-[163px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[24px] items-start px-[24px] py-[25px] relative size-full">
        <Container18 />
        <MedicalDetails2 />
        <DoctorRegistrationForm5 />
      </div>
    </div>
  );
}

function Form() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-name="Form">
      <Card />
      <Container5 />
      <Container11 />
      <Container17 />
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-white h-[40px] relative rounded-[8px] shrink-0 w-[92px]" data-name="Button15">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[25px] py-[9px] relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#001200] text-[14px] text-center">Cancel</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#e0773b] h-[40px] relative rounded-[8px] shrink-0 w-[191.1px]" data-name="Button15">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-center text-white">Book Appointment</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex gap-[16px] h-[52px] items-center justify-end relative shrink-0 w-full" data-name="Container">
      <Button1 />
      <Button2 />
    </div>
  );
}

function FormWithButton() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[32px] items-start left-[34px] top-[89px] w-[1133px]" data-name="form with button">
      <Form />
      <Container23 />
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[30px] relative shrink-0 w-[223.828px]" data-name="Heading 2">
      <p className="absolute font-['Jost:Regular',sans-serif] font-normal leading-[30px] left-0 text-[#101828] text-[20px] top-[-3px]">Book New Appointment</p>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[20px] relative shrink-0 w-[12px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[6px] not-italic text-[#4a5565] text-[16px] text-center top-[-2px]">×</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#e5e7eb] content-stretch flex items-center justify-center pr-[0.016px] relative rounded-[100px] shrink-0 size-[24px]" data-name="Button">
      <Text2 />
    </div>
  );
}

function Frame() {
  return (
    <div className="relative shrink-0 w-[1133px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[885px] items-center justify-center relative w-full">
        <Heading />
        <Button />
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute bg-white content-stretch flex h-[65px] items-center left-0 pb-px px-[24px] top-0 w-[1200px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <Frame />
    </div>
  );
}

export default function Container() {
  return (
    <div className="bg-white overflow-clip relative rounded-[10px] size-full" data-name="Container">
      <FormWithButton />
      <Container24 />
    </div>
  );
}