import svgPaths from "./svg-v5why3c7wh";
import imgRectangle1 from "figma:asset/2cc5f3d92cf659f842576bcaa5a0d705f39575d0.png";
import imgRectangle2 from "figma:asset/5bf9720982417bfe38b35e98fe0cd4a5c9f2de5b.png";
import { imgRectangle } from "./svg-irrn8";

function Group3() {
  return (
    <div className="absolute contents inset-[30.48%_59.88%_31.27%_1.87%]" data-name="Group">
      <div className="absolute inset-[30.48%_59.88%_31.27%_1.87%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[104.02px_116.33px] mask-size-[567px_548px]" data-name="Rectangle" style={{ maskImage: `url('${imgRectangle}')` }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle1} />
        </div>
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents inset-[30.48%_59.88%_31.27%_1.87%]" data-name="Group">
      <Group3 />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-[30.48%_59.88%_31.27%_1.87%]" data-name="Group">
      <Group2 />
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents inset-[30.48%_59.88%_31.27%_1.87%]" data-name="Group">
      <div className="absolute inset-[30.48%_59.88%_31.27%_1.87%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[104.02px_116.33px] mask-size-[567px_548px]" data-name="Rectangle" style={{ maskImage: `url('${imgRectangle}')` }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle2} />
        </div>
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents inset-[30.48%_59.88%_31.27%_1.87%]" data-name="Group">
      <Group5 />
    </div>
  );
}

function MaskGroup() {
  return (
    <div className="absolute contents inset-[30.48%_59.88%_31.27%_1.87%]" data-name="Mask group">
      <Group1 />
      <Group4 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents inset-[30.48%_59.88%_31.27%_1.87%]" data-name="Group">
      <MaskGroup />
    </div>
  );
}

function ClipPathGroup() {
  return (
    <div className="absolute contents inset-[36.3%_64.58%_36.3%_7.07%]" data-name="Clip path group">
      <Group />
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute inset-[46%_55.8%_42.21%_36.9%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 146.146 235.688">
        <g id="Group">
          <path d={svgPaths.p3ba74d40} fill="var(--fill-0, #FF2828)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute contents inset-[46%_55.8%_42.21%_36.9%]" data-name="Group">
      <Group8 />
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents inset-[46%_55.8%_42.21%_36.9%]" data-name="Group">
      <Group7 />
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute inset-[46%_46.28%_42.21%_46.21%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 150.188 235.688">
        <g id="Group">
          <path d={svgPaths.p3384df00} fill="var(--fill-0, #FF2828)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute contents inset-[46%_46.28%_42.21%_46.21%]" data-name="Group">
      <Group11 />
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute contents inset-[46%_46.28%_42.21%_46.21%]" data-name="Group">
      <Group10 />
    </div>
  );
}

function Group14() {
  return (
    <div className="absolute inset-[45.95%_33.62%_42.2%_56.24%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 202.708 237.042">
        <g id="Group">
          <path d={svgPaths.p27c4e000} fill="var(--fill-0, #FF2828)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group13() {
  return (
    <div className="absolute contents inset-[45.95%_33.62%_42.2%_56.24%]" data-name="Group">
      <Group14 />
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute contents inset-[45.95%_33.62%_42.2%_56.24%]" data-name="Group">
      <Group13 />
    </div>
  );
}

function Group17() {
  return (
    <div className="absolute inset-[45.95%_20.56%_42.2%_69.31%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 202.708 237.042">
        <g id="Group">
          <path d={svgPaths.p135b16f0} fill="var(--fill-0, #FF2828)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group16() {
  return (
    <div className="absolute contents inset-[45.95%_20.56%_42.2%_69.31%]" data-name="Group">
      <Group17 />
    </div>
  );
}

function Group15() {
  return (
    <div className="absolute contents inset-[45.95%_20.56%_42.2%_69.31%]" data-name="Group">
      <Group16 />
    </div>
  );
}

function Group20() {
  return (
    <div className="absolute inset-[45.81%_8.93%_41.94%_81.54%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 190.594 245.06">
        <g id="Group">
          <path d={svgPaths.p2cd9cef1} fill="var(--fill-0, #FF2828)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group19() {
  return (
    <div className="absolute contents inset-[45.81%_8.93%_41.94%_81.54%]" data-name="Group">
      <Group20 />
    </div>
  );
}

function Group18() {
  return (
    <div className="absolute contents inset-[45.81%_8.93%_41.94%_81.54%]" data-name="Group">
      <Group19 />
    </div>
  );
}

function Group23() {
  return (
    <div className="absolute inset-[60.71%_60.86%_37.16%_37.03%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.2708 42.4583">
        <g id="Group">
          <path d={svgPaths.p1a09d980} fill="var(--fill-0, #7A0000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group22() {
  return (
    <div className="absolute contents inset-[60.71%_60.86%_37.16%_37.03%]" data-name="Group">
      <Group23 />
    </div>
  );
}

function Group21() {
  return (
    <div className="absolute contents inset-[60.71%_60.86%_37.16%_37.03%]" data-name="Group">
      <Group22 />
    </div>
  );
}

function Group26() {
  return (
    <div className="absolute inset-[60.71%_58.49%_37.16%_39.78%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34.5209 42.4583">
        <g id="Group">
          <path d={svgPaths.p366fae80} fill="var(--fill-0, #7A0000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group25() {
  return (
    <div className="absolute contents inset-[60.71%_58.49%_37.16%_39.78%]" data-name="Group">
      <Group26 />
    </div>
  );
}

function Group24() {
  return (
    <div className="absolute contents inset-[60.71%_58.49%_37.16%_39.78%]" data-name="Group">
      <Group25 />
    </div>
  );
}

function Group29() {
  return (
    <div className="absolute inset-[60.71%_56.2%_37.16%_41.89%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 38.3334 42.4583">
        <g id="Group">
          <path d={svgPaths.p3d66c700} fill="var(--fill-0, #7A0000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group28() {
  return (
    <div className="absolute contents inset-[60.71%_56.2%_37.16%_41.89%]" data-name="Group">
      <Group29 />
    </div>
  );
}

function Group27() {
  return (
    <div className="absolute contents inset-[60.71%_56.2%_37.16%_41.89%]" data-name="Group">
      <Group28 />
    </div>
  );
}

function Group32() {
  return (
    <div className="absolute inset-[60.71%_55.37%_37.16%_44.24%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.79168 42.4583">
        <g id="Group">
          <path d={svgPaths.p1ecaef00} fill="var(--fill-0, #7A0000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group31() {
  return (
    <div className="absolute contents inset-[60.71%_55.37%_37.16%_44.24%]" data-name="Group">
      <Group32 />
    </div>
  );
}

function Group30() {
  return (
    <div className="absolute contents inset-[60.71%_55.37%_37.16%_44.24%]" data-name="Group">
      <Group31 />
    </div>
  );
}

function Group35() {
  return (
    <div className="absolute inset-[60.68%_52.99%_37.13%_44.99%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.3907 43.7917">
        <g id="Group">
          <path d={svgPaths.p19da6480} fill="var(--fill-0, #7A0000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group34() {
  return (
    <div className="absolute contents inset-[60.68%_52.99%_37.13%_44.99%]" data-name="Group">
      <Group35 />
    </div>
  );
}

function Group33() {
  return (
    <div className="absolute contents inset-[60.68%_52.99%_37.13%_44.99%]" data-name="Group">
      <Group34 />
    </div>
  );
}

function Group38() {
  return (
    <div className="absolute inset-[60.68%_50.54%_37.13%_47.18%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45.6512 43.7917">
        <g id="Group">
          <path d={svgPaths.p2b486f00} fill="var(--fill-0, #7A0000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group37() {
  return (
    <div className="absolute contents inset-[60.68%_50.54%_37.13%_47.18%]" data-name="Group">
      <Group38 />
    </div>
  );
}

function Group36() {
  return (
    <div className="absolute contents inset-[60.68%_50.54%_37.13%_47.18%]" data-name="Group">
      <Group37 />
    </div>
  );
}

function Group41() {
  return (
    <div className="absolute inset-[60.71%_48.49%_37.16%_49.83%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33.6667 42.4583">
        <g id="Group">
          <path d={svgPaths.p281cc7f0} fill="var(--fill-0, #7A0000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group40() {
  return (
    <div className="absolute contents inset-[60.71%_48.49%_37.16%_49.83%]" data-name="Group">
      <Group41 />
    </div>
  );
}

function Group39() {
  return (
    <div className="absolute contents inset-[60.71%_48.49%_37.16%_49.83%]" data-name="Group">
      <Group40 />
    </div>
  );
}

function Group44() {
  return (
    <div className="absolute inset-[60.68%_45.26%_37.13%_52.72%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.3907 43.7917">
        <g id="Group">
          <path d={svgPaths.p19da6480} fill="var(--fill-0, #7A0000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group43() {
  return (
    <div className="absolute contents inset-[60.68%_45.26%_37.13%_52.72%]" data-name="Group">
      <Group44 />
    </div>
  );
}

function Group42() {
  return (
    <div className="absolute contents inset-[60.68%_45.26%_37.13%_52.72%]" data-name="Group">
      <Group43 />
    </div>
  );
}

function Group47() {
  return (
    <div className="absolute inset-[60.71%_43.12%_37.16%_55.15%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34.5209 42.4583">
        <g id="Group">
          <path d={svgPaths.p3ebc1900} fill="var(--fill-0, #7A0000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group46() {
  return (
    <div className="absolute contents inset-[60.71%_43.12%_37.16%_55.15%]" data-name="Group">
      <Group47 />
    </div>
  );
}

function Group45() {
  return (
    <div className="absolute contents inset-[60.71%_43.12%_37.16%_55.15%]" data-name="Group">
      <Group46 />
    </div>
  );
}

function Group50() {
  return (
    <div className="absolute inset-[60.71%_40.82%_37.16%_57.36%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36.5209 42.4583">
        <g id="Group">
          <path d={svgPaths.p322e6400} fill="var(--fill-0, #7A0000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group49() {
  return (
    <div className="absolute contents inset-[60.71%_40.82%_37.16%_57.36%]" data-name="Group">
      <Group50 />
    </div>
  );
}

function Group48() {
  return (
    <div className="absolute contents inset-[60.71%_40.82%_37.16%_57.36%]" data-name="Group">
      <Group49 />
    </div>
  );
}

function Group53() {
  return (
    <div className="absolute inset-[60.71%_38.5%_37.16%_59.49%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.125 42.4583">
        <g id="Group">
          <path d={svgPaths.p221dbf80} fill="var(--fill-0, #7A0000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group52() {
  return (
    <div className="absolute contents inset-[60.71%_38.5%_37.16%_59.49%]" data-name="Group">
      <Group53 />
    </div>
  );
}

function Group51() {
  return (
    <div className="absolute contents inset-[60.71%_38.5%_37.16%_59.49%]" data-name="Group">
      <Group52 />
    </div>
  );
}

function Group56() {
  return (
    <div className="absolute inset-[60.71%_36.45%_37.16%_61.82%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34.5209 42.4583">
        <g id="Group">
          <path d={svgPaths.p3d436f00} fill="var(--fill-0, #7A0000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group55() {
  return (
    <div className="absolute contents inset-[60.71%_36.45%_37.16%_61.82%]" data-name="Group">
      <Group56 />
    </div>
  );
}

function Group54() {
  return (
    <div className="absolute contents inset-[60.71%_36.45%_37.16%_61.82%]" data-name="Group">
      <Group55 />
    </div>
  );
}

function Group59() {
  return (
    <div className="absolute inset-[60.71%_34.12%_37.16%_64.04%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36.7292 42.4803">
        <g id="Group">
          <path d={svgPaths.p1f624300} fill="var(--fill-0, #7A0000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group58() {
  return (
    <div className="absolute contents inset-[60.71%_34.12%_37.16%_64.04%]" data-name="Group">
      <Group59 />
    </div>
  );
}

function Group57() {
  return (
    <div className="absolute contents inset-[60.71%_34.12%_37.16%_64.04%]" data-name="Group">
      <Group58 />
    </div>
  );
}

export default function Gelnns() {
  return (
    <div className="relative size-full" data-name="Gelnns 1">
      <ClipPathGroup />
      <Group6 />
      <Group9 />
      <Group12 />
      <Group15 />
      <Group18 />
      <Group21 />
      <Group24 />
      <Group27 />
      <Group30 />
      <Group33 />
      <Group36 />
      <Group39 />
      <Group42 />
      <Group45 />
      <Group48 />
      <Group51 />
      <Group54 />
      <Group57 />
    </div>
  );
}