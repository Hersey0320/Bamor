import imgRectangle1471 from "./06049ceae0a031d2d2ca80f8babf84924f197d37.png";

function Group() {
  return (
    <div className="absolute capitalize contents font-['Inter:Medium',sans-serif] font-medium leading-[normal] left-[183px] not-italic top-[36px] whitespace-nowrap">
      <p className="absolute left-[199px] text-[10px] text-[rgba(255,255,255,0.6)] top-[36px]">humidity</p>
      <p className="absolute left-[183px] text-[25px] text-white top-[54px]">48.2%</p>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[68px] top-[20px]">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[80px] left-[calc(50%+0.5px)] pointer-events-none rounded-[50px] top-[calc(50%-418px)] w-[305px]">
        <div aria-hidden="true" className="absolute backdrop-blur-[15px] bg-[rgba(255,255,255,0.05)] inset-0 rounded-[50px]" />
        <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0px_0px_2px_0px_rgba(255,255,255,0.7),inset_0px_1px_1px_0px_rgba(255,255,255,0.5),inset_0px_0px_15px_0px_rgba(255,255,255,0.2),inset_0px_15px_30px_0px_rgba(255,255,255,0.2)]" />
      </div>
      <Group />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-white relative size-full" data-name="主控页面-模式切换-智能模式">
      <div className="absolute h-[420px] left-0 top-0 w-[440px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle1471} />
      </div>
      <Group1 />
      <div className="absolute h-[609px] left-0 pointer-events-none rounded-tl-[40px] rounded-tr-[40px] top-[347px] w-[440px]">
        <div aria-hidden="true" className="absolute backdrop-blur-[15px] bg-[rgba(255,255,255,0.05)] inset-0 rounded-tl-[40px] rounded-tr-[40px]" />
        <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0px_0px_2px_0px_rgba(255,255,255,0.7),inset_0px_1px_1px_0px_rgba(255,255,255,0.5),inset_0px_0px_15px_0px_rgba(255,255,255,0.2),inset_0px_15px_30px_0px_rgba(255,255,255,0.2)]" />
      </div>
    </div>
  );
}