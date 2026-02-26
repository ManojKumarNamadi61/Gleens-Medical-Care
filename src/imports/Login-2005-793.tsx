import svgPaths from "./svg-57vap3avmp";
import clsx from "clsx";
import imgRectangle2 from "figma:asset/4dddebe81e2bc2829cfcb77eaf7114c9eabe198c.png";

function Input({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="bg-white h-[36px] relative rounded-[6px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#e7e8eb] border-solid inset-[-1px] pointer-events-none rounded-[7px] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05)]" />
      <div className="flex flex-row items-center size-full">{children}</div>
    </div>
  );
}
type WrapperProps = {
  additionalClassNames?: string;
};

function Wrapper({ children, additionalClassNames = "" }: React.PropsWithChildren<WrapperProps>) {
  return (
    <div className={clsx("size-[14px]", additionalClassNames)}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        {children}
      </svg>
    </div>
  );
}

function DividerContainerHelper() {
  return (
    <div className="basis-0 grow h-0 min-h-px min-w-px relative shrink-0">
      <div className="absolute inset-[-1px_0_0_0]" style={{ "--stroke-0": "rgba(231, 232, 235, 1)" } as React.CSSProperties}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 238.5 1">
          <line id="Line 74" stroke="var(--stroke-0, #E7E8EB)" x2="238.5" y1="0.5" y2="0.5" />
        </svg>
      </div>
    </div>
  );
}

export default function Login() {
  return (
    <div className="bg-white relative size-full" data-name="Login">
      <div className="absolute bottom-0 h-[1080px] left-0 w-[960px]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle2} />
      </div>
      <div className="absolute bg-[#faf6ed] h-[1080px] overflow-clip right-0 top-1/2 translate-y-[-50%] w-[960px]" data-name="Form Section">
        <div className="absolute bg-[#f6f6f6] content-stretch flex flex-col items-center left-1/2 rounded-[8px] size-[600px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Login Container">
          <div className="bg-white h-[600px] relative rounded-[20px] shrink-0 w-full" data-name="Form Container">
            <div aria-hidden="true" className="absolute border border-[#e7e8eb] border-solid inset-0 pointer-events-none rounded-[20px] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05)]" />
            <div className="flex flex-col items-center justify-center size-full">
              <div className="content-stretch flex flex-col items-center justify-center p-[40px] relative size-full">
                <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-name="Form Fields Container">
                  <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Sign In Text Container">
                    <div className="flex flex-col font-['Mansfield:Bold',sans-serif] h-[61px] justify-center leading-[0] not-italic relative shrink-0 text-[#001200] text-[48px] w-full">
                      <p className="leading-[24px]">Sign In</p>
                    </div>
                    <p className="font-['Jost:Regular',sans-serif] font-normal leading-[21px] opacity-70 relative shrink-0 text-[#aaa] text-[14px] w-full">Please enter below details to access the dashboard</p>
                  </div>
                  <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Input Fields Container">
                    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Input Blank left icon">
                      <p className="font-['Jost:Medium',sans-serif] font-medium leading-[21px] relative shrink-0 text-[#001200] text-[14px] w-full">Email Address</p>
                      <Input>
                        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[6px] relative size-full">
                          <Wrapper additionalClassNames="relative shrink-0">
                            <g id="user">
                              <path d={svgPaths.p1d9f9900} id="Vector" stroke="var(--stroke-0, #001200)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.75" />
                              <path d={svgPaths.p28a015c0} id="Vector_2" stroke="var(--stroke-0, #001200)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.75" />
                            </g>
                          </Wrapper>
                          <div className="basis-0 flex flex-col font-['Jost:Regular',sans-serif] font-normal grow h-full justify-center leading-[0] min-h-px min-w-px relative shrink-0 text-[#aaa] text-[12px]">
                            <p className="leading-[21px]">Enter Email Address</p>
                          </div>
                        </div>
                      </Input>
                    </div>
                    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Input with Password">
                      <p className="font-['Jost:Medium',sans-serif] font-medium leading-[21px] relative shrink-0 text-[#001200] text-[14px] w-full">Password</p>
                      <Input>
                        <div className="content-stretch flex items-center px-[12px] py-[6px] relative size-full">
                          <div className="basis-0 content-stretch flex gap-[8px] grow h-full items-center min-h-px min-w-px relative shrink-0" data-name="Password">
                            <Wrapper additionalClassNames="relative shrink-0">
                              <g id="lock">
                                <path d={svgPaths.p35caf200} id="Vector" stroke="var(--stroke-0, #001200)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.75" />
                                <path d={svgPaths.p117c7600} id="Vector_2" stroke="var(--stroke-0, #001200)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.75" />
                                <path d={svgPaths.p21c346d0} id="Vector_3" stroke="var(--stroke-0, #001200)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.75" />
                              </g>
                            </Wrapper>
                            <div className="basis-0 flex flex-col font-['Inter:Regular',sans-serif] font-normal grow h-full justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#aaa] text-[14px]">
                              <p className="leading-[21px]">************</p>
                            </div>
                            <Wrapper additionalClassNames="relative shrink-0">
                              <g id="eye-off">
                                <path d={svgPaths.p2511e960} id="Vector" stroke="var(--stroke-0, #001200)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.75" />
                                <path d={svgPaths.p3f5c4d00} id="Vector_2" stroke="var(--stroke-0, #001200)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.75" />
                                <path d="M1.75 1.75L12.25 12.25" id="Vector_3" stroke="var(--stroke-0, #001200)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.75" />
                              </g>
                            </Wrapper>
                          </div>
                        </div>
                      </Input>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Remember Me and Forgot Password Container">
                      <div className="content-stretch flex gap-[10px] items-center justify-end relative shrink-0 w-full" data-name="Remember Me Container">
                        <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Remember Me Container">
                          <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name>
                            <div className="relative shrink-0 size-[16px]" data-name="Checkbox">
                              <div className="absolute inset-0" style={{ "--fill-0": "rgba(225, 120, 61, 1)" } as React.CSSProperties}>
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                                  <g id="Checkbox">
                                    <path d={svgPaths.p48a4580} fill="var(--fill-0, #E1783D)" />
                                    <path d={svgPaths.p81e0a00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
                                  </g>
                                </svg>
                              </div>
                            </div>
                            <div className="flex flex-col font-['Jost:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#001200] text-[14px] text-nowrap">
                              <p className="leading-[21px]">Remember Me</p>
                            </div>
                            <Wrapper additionalClassNames="absolute left-px top-[3.5px]">
                              <g id="check"></g>
                            </Wrapper>
                          </div>
                        </div>
                        <p className="font-['Jost:Regular',sans-serif] font-normal leading-[21px] relative shrink-0 text-[#ef1e1e] text-[14px] text-nowrap text-right">Forgot password?</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Login Button Container">
                      <div className="bg-[#e1783d] h-[38px] relative rounded-[6px] shrink-0 w-full" data-name="Button">
                        <div className="flex flex-row items-center justify-center size-full">
                          <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative size-full">
                            <p className="font-['Jost:Medium',sans-serif] font-medium leading-[21px] relative shrink-0 text-[14px] text-center text-nowrap text-white">Login</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Divider Container">
                      <DividerContainerHelper />
                      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] not-italic relative shrink-0 text-[#6c7688] text-[13px] text-nowrap">OR</p>
                      <DividerContainerHelper />
                    </div>
                    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="Social Buttons Container">
                      <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[6px] shrink-0" data-name="Social button">
                        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                          <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
                            <div className="bg-white relative shrink-0 size-[24px]" data-name="Google Logo">
                              <div className="absolute h-[23.001px] left-[0.5px] top-[0.5px] w-[23px]" data-name="logo googleg 48dp">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23 23.0005">
                                  <g id="logo googleg 48dp">
                                    <path clipRule="evenodd" d={svgPaths.p368b0300} fill="var(--fill-0, #2F80ED)" fillRule="evenodd" id="Shape" />
                                    <path clipRule="evenodd" d={svgPaths.p1e5c9670} fill="var(--fill-0, #27AE60)" fillRule="evenodd" id="Shape_2" />
                                    <path clipRule="evenodd" d={svgPaths.pa5b6370} fill="var(--fill-0, #E2B93B)" fillRule="evenodd" id="Shape_3" />
                                    <path clipRule="evenodd" d={svgPaths.p14f01400} fill="var(--fill-0, #EF1E1E)" fillRule="evenodd" id="Shape_4" />
                                    <g id="Shape_5"></g>
                                  </g>
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div aria-hidden="true" className="absolute border-[#e7e8eb] border-[1.1px] border-solid inset-0 pointer-events-none rounded-[6px]" />
                      </div>
                      <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[6px] shrink-0" data-name="Social button">
                        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
                          <div className="content-stretch flex flex-col items-center justify-center px-[12px] py-[8px] relative w-full">
                            <div className="relative shrink-0 size-[24px]" data-name="Apple Logo">
                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                                <g id="Apple Logo">
                                  <path d={svgPaths.p2c445b80} fill="var(--fill-0, #030303)" id="path4" />
                                </g>
                              </svg>
                            </div>
                          </div>
                        </div>
                        <div aria-hidden="true" className="absolute border-[#e7e8eb] border-[1.1px] border-solid inset-0 pointer-events-none rounded-[6px]" />
                      </div>
                    </div>
                    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Register Text Container">
                      <p className="font-['Inter:Regular',sans-serif] font-['Jost:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#0a1b39] text-[0px] text-[14px] text-nowrap">
                        <span className="text-[#001200]">Don’t have an account yet?</span> <span className="text-[#e1783d]">Register</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-1/2 not-italic text-[#0a1b39] text-[14px] text-center text-nowrap top-[955px] translate-x-[-50%]">Copyright @2025 - Our Clinic name</p>
      </div>
    </div>
  );
}