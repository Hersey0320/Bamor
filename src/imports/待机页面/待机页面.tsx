export default function Component() {
  return (
    <div className="bg-white relative size-full" data-name="待机页面">
      <div className="absolute left-[187px] size-[66px] top-[445px]">
        <div className="absolute inset-[-181.82%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 306 306">
            <g filter="url(#filter0_d_1_44)" id="Ellipse 3394" opacity="0.4">
              <circle cx="153" cy="153" fill="var(--fill-0, #C0CEFF)" fillOpacity="0.7" r="33" shapeRendering="crispEdges" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="306" id="filter0_d_1_44" width="306" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feMorphology in="SourceAlpha" operator="dilate" radius="60" result="effect1_dropShadow_1_44" />
                <feOffset />
                <feGaussianBlur stdDeviation="30" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.754167 0 0 0 0 0.80825 0 0 0 0 1 0 0 0 0.7 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_44" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_44" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <p className="-translate-x-1/2 absolute font-['Jersey_25:Regular',sans-serif] leading-[normal] left-[220.5px] not-italic text-[#c0ceff] text-[70px] text-center top-[276px] whitespace-nowrap">BAMOR</p>
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[normal] left-[220px] not-italic text-[#959cb6] text-[15px] text-center top-[369px] whitespace-nowrap">Connecting to BAMOR...</p>
    </div>
  );
}