import "./AboutPage.css";
import { useNavigate } from "react-router-dom";
import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function AboutPage() {
  const navigate = useNavigate();

  const liquidTextRef = useRef(null);
    const liquidInkRef = useRef(null);
    const headingRef = useRef(null);

  /* ==============================
     LIQUID TEXT INTERACTION
  ============================== */

  useLayoutEffect(() => {
  const area = liquidTextRef.current;
  const ink = liquidInkRef.current;

  if (!area || !ink) return;

  const position = {
    x: 0,
    y: 0,
    radius: 0,
  };

  const target = {
    x: 0,
    y: 0,
  };

  // 잉크 움직임 설정
  const moveX = gsap.quickTo(position, "x", {
    duration: 0.65,
    ease: "power2.out",
  });

  const moveY = gsap.quickTo(position, "y", {
    duration: 0.65,
    ease: "power2.out",
  });

  const moveRadius = gsap.quickTo(position, "radius", {
    duration: 0.8,
    ease: "power2.out",
  });


  // 마우스 진입
  const handleEnter = (e) => {
    const rect = ink.getBoundingClientRect();

    target.x = e.clientX - rect.left;
    target.y = e.clientY - rect.top;

    moveX(target.x, target.x);
    moveY(target.y, target.y);

    moveRadius(120);
  };


  // 마우스 이동
  const handleMove = (e) => {
    const rect = ink.getBoundingClientRect();

    target.x = e.clientX - rect.left;
    target.y = e.clientY - rect.top;

    moveX(target.x);
    moveY(target.y);
  };


  // 마우스 벗어남
  const handleLeave = () => {
    moveRadius(0);
  };


  // 유기적인 잉크 마스크 생성
  const updateLiquid = (time) => {

    const { x, y, radius } = position;

    if (radius < 0.5) {
      ink.style.opacity = "0";
      return;
    }

    const r = Math.max(0.1, radius);

    const velocityX = target.x - x;
    const velocityY = target.y - y;

    const stretch = Math.min(
      Math.hypot(velocityX, velocityY) * 0.12,
      r * 0.35
    );

    const masks = [];


    // 중심 잉크 영역
    masks.push(`
      radial-gradient(
        ellipse ${r + stretch}px ${r * 0.8}px
        at ${x}px ${y}px,
        #000 35%,
        transparent 100%
      )
    `);


    // 주변에서 일렁이는 잉크 영역
    for (let i = 0; i < 6; i++) {

      const angle =
        (Math.PI * 2 * i) / 6 + time * 0.25;

      const distance =
        r * (0.55 + Math.sin(time * 1.8 + i) * 0.18);

      const blobX =
        x + Math.cos(angle) * distance;

      const blobY =
        y + Math.sin(angle) * distance;

      const blobSize =
        r * (0.48 + Math.sin(time * 2.2 + i * 1.5) * 0.15);

      masks.push(`
        radial-gradient(
          ellipse ${blobSize}px ${blobSize * 0.85}px
          at ${blobX}px ${blobY}px,
          #000 25%,
          transparent 100%
        )
      `);
    }


    // 이동 방향으로 이어지는 잉크
    const trailX = x - velocityX * 0.18;
    const trailY = y - velocityY * 0.18;

    masks.push(`
      radial-gradient(
        circle ${r * 0.65}px
        at ${trailX}px ${trailY}px,
        #000 20%,
        transparent 100%
      )
    `);


    // 마스크 적용
    const mask = masks.join(",");

    ink.style.maskImage = mask;
    ink.style.webkitMaskImage = mask;

    ink.style.opacity = Math.min(1, radius / 20);
  };


  // 매 프레임 잉크 형태 업데이트
  gsap.ticker.add(updateLiquid);


  area.addEventListener("mouseenter", handleEnter);
  area.addEventListener("mousemove", handleMove);
  area.addEventListener("mouseleave", handleLeave);


  return () => {
    area.removeEventListener("mouseenter", handleEnter);
    area.removeEventListener("mousemove", handleMove);
    area.removeEventListener("mouseleave", handleLeave);

    gsap.ticker.remove(updateLiquid);

    moveX.tween.kill();
    moveY.tween.kill();
    moveRadius.tween.kill();

    ink.style.opacity = "0";
  };

}, []);

    
    
    
    /* ==============================
   WHO I AM REVEAL ANIMATION
============================== */

useLayoutEffect(() => {
  const heading = headingRef.current;

  const ctx = gsap.context(() => {

    const chars = heading.querySelectorAll(
      ".about-heading-char"
    );

    const lines = heading.querySelectorAll(
      ".about-heading-line"
    );

    const tl = gsap.timeline({
  scrollTrigger: {
    trigger: heading,
    start: "top 75%",
    end: "bottom 15%",
    toggleActions: "restart reset restart reset",
  },
});

    // WHO I AM — 왼쪽에서 오른쪽으로 마스킹
    tl.fromTo(
      chars,
      {
        clipPath: "inset(0 100% 0 0)",
      },
      {
        clipPath: "inset(0 0% 0 0)",
        duration: 0.65,
        stagger: 0.055,
        ease: "power2.inOut",
      }
    );

    // 이름과 직무 — 아래에서 위로 등장
    tl.fromTo(
      lines,
      {
        yPercent: 110,
        opacity: 0,
      },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.95,
        stagger: 0.17,
        ease: "power3.out",
      },
      "-=0.5"
    );

  }, heading);

  return () => ctx.revert();

}, []);
    
    
    

  return (
    <div className="about-page">

      {/* 01. WHO I AM */}
      <section
  className="about-heading"
  ref={headingRef}
>
  <h4 aria-label="WHO I AM">
    {"WHO I AM".split("").map((char, index) => (
      <span
        className="about-heading-char"
        key={index}
        aria-hidden="true"
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ))}
  </h4>

  <h2>
    <span className="about-heading-mask">
      <span className="about-heading-line">
        Kim Junghyun
      </span>
    </span>

    <span className="about-heading-mask">
      <span className="about-heading-line">
        Content Designer
      </span>
    </span>
  </h2>
</section>


      {/* 02. 자기소개 및 상세 정보 */}
      <section className="about-content">

        {/* 왼쪽 스크롤 영역 */}
        <div className="about-left">

          {/* 자기소개 */}
          <div className="about-intro-text">

            {/* LIQUID TEXT */}
            <div
              className="liquid-text"
              ref={liquidTextRef}
            >

              {/* 기본 회색 텍스트 */}
              <h2 className="liquid-text-base">
                디지털 미디어 환경에서
                <br />
                구현을 고려하여 인터랙션을 직접 설계하는
                <br />
                콘텐츠 디자이너
              </h2>

              {/* 검은색 텍스트 레이어 */}
              <h2
                className="liquid-text-ink"
                ref={liquidInkRef}
                aria-hidden="true"
              >
                디지털 미디어 환경에서
                <br />
                구현을 고려하여 인터랙션을 직접 설계하는
                <br />
                콘텐츠 디자이너
              </h2>

            </div>

            <p>
              콘텐츠의 목적과 메시지를 시각적으로 해석하고,
              <br />
              이를 디지털 환경에서 실제 경험으로 연결하는 디자인을 지향합니다.
              <br />
              디자인과 퍼블리싱 경험을 바탕으로 시각적 완성도뿐 아니라 실제 구현 가능성까지 함께 고려합니다.
            </p>

          </div>


          {/* 03. 상세 정보 */}
          <section className="about-info">

            {/* EXPERIENCE */}
            <div className="about-experience">
              <h4>EXPERIENCE</h4>

              <div className="experience-item">
                <span>2022~2024</span>
                <p>디지털미디어디자인 전문학사 졸업</p>
              </div>

              <div className="experience-item">
                <span>2025~2027</span>
                <p>디지털미디어디자인 학사학위 전공심화 졸업</p>
              </div>
            </div>


            {/* WHAT I DO */}
            <div className="about-skills">
              <h4>WHAT I DO</h4>

              <div className="skill-item">
                <h5>DESIGN</h5>
                <p>Brand / Graphic / UI / Content</p>
              </div>

              <div className="skill-item">
                <h5>INTERACTION</h5>
                <p>Web / Motion / Interactive</p>
              </div>

              <div className="skill-item">
                <h5>TOOLS</h5>
                <p>Figma / Photoshop / Illustrator</p>
                <p>HTML / CSS / JavaScript / GSAP</p>
              </div>
            </div>


            {/* PROJECT MAP */}
            <div className="about-project-map">
              <h4>PROJECT MAP</h4>

              <p>NOMERO — Brand Content</p>
              <p>HARA KENYA — Interactive Content</p>
              <p>MYUNGHWARANG — Educational Content</p>
              <p>Cote a Cote — Rebranding</p>
            </div>

          </section>

        </div>


        {/* 오른쪽 고정 이미지 영역 */}
        <div className="about-profile">
          {/* 추후 프로필 이미지 삽입 */}
        </div>

      </section>


      {/* 04. WORK */}
      <section className="about-work">
        <button
          type="button"
          onClick={() => navigate("/work")}
        >
          Work <span>↗</span>
        </button>
      </section>

    </div>
  );
}

export default AboutPage;