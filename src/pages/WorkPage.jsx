import { useState, useRef, useLayoutEffect } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import "./WorkPage.css";

const projects = [
  {
    id: "nomero",
    title: "NOMERO",
    category: "Brand Content",
    description:
      "개인의 취향과 라이프스타일을 존중하는 대체식 브랜드입니다. 브랜드의 가치와 메시지를 시각적 콘텐츠와 인터랙션을 통해 경험할 수 있도록 설계했습니다.",
    image: "./images/nomero.png",
  },
  {
    id: "hara",
    title: "HARA KENYA",
    category: "Interactive Content",
    description:
      "하라 켄야의 ‘비움’이라는 디자인 철학을 재해석한 웹 콘텐츠입니다. 철학을 단순히 전달하는 것을 넘어 사용자가 직접 경험할 수 있도록 인터랙션을 설계했습니다.",
    image: "./images/hara.png",
  },
  {
    id: "myunghwarang",
    title: "명화랑",
    category: "Educational Content",
    description:
      "명화 감상과 창작 활동을 연결하는 아동 미술 교육 콘텐츠입니다. 아동과 보호자의 서로 다른 관점을 고려하여 콘텐츠 구조와 온·오프라인 경험을 설계했습니다.",
    image: "./images/myunghwarang.png",
    },
  {
    id: "cote",
    title: "Cote a Cote",
    category: "Rebranding",
    description:
      "반려견과 보호자가 함께하는 일상의 가치를 담은 리브랜딩 프로젝트입니다. 기존 브랜드의 감성을 유지하며 시각적 정체성과 디지털 경험을 재구성했습니다.",
    image: "./images/cote.png",
  },
];

function WorkPage() {

  const [activeProject, setActiveProject] = useState(null);

const titleRef = useRef(null);
    const descriptionRef = useRef(null);
    const projectsRef = useRef(null);

useLayoutEffect(() => {
  const ctx = gsap.context(() => {

    // 타이틀 마스킹 등장
    gsap.fromTo(
      titleRef.current,
      {
        yPercent: 110,
        opacity: 0,
      },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
      }
    );

    // 프로젝트 설명 등장
    if (activeProject) {
      gsap.fromTo(
        descriptionRef.current,
        {
          x: 25,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.15,
          ease: "power2.out",
        }
      );
    }

  });

  return () => ctx.revert();

}, [activeProject]);

    /* ==============================
   PROJECT IMAGE REVEAL
============================== */

useLayoutEffect(() => {
  const ctx = gsap.context(() => {

    gsap.fromTo(
      ".work-project-item img",
      {
        yPercent: 100,
        opacity: 0,
      },
      {
        yPercent: 0,
        opacity: 1,
        duration: 1.25,
        stagger: 0.12,
        delay: 0.25,
        ease: "power3.out",
      }
    );

  }, projectsRef);

  return () => ctx.revert();

}, []);
    
    
  return (
    <main className="work-page">

      {/* 01. 공통 헤더 */}
      <header className="work-header">

        <Link to="/" className="work-header-name">
          Kim Junghyun
        </Link>

        <nav className="work-header-nav">
          <Link to="/">Home</Link>
          <Link to="/work">Work(4)</Link>
        </nav>

      </header>


      {/* 02. 타이틀 및 프로젝트 설명 */}
      {/* 02. 타이틀 및 프로젝트 설명 */}
<div className="work-heading">

  <div className="work-title">
    <h1
      ref={titleRef}
      className={activeProject ? "project-title" : ""}
    >
      {activeProject ? activeProject.title : "Work(4)"}
    </h1>
  </div>

  <div
    ref={descriptionRef}
    className={`work-description ${
      activeProject ? "is-active" : ""
    }`}
  >
    {activeProject && (
      <>
        <h4>{activeProject.category}</h4>
        <p>{activeProject.description}</p>
      </>
    )}
  </div>

</div>


      {/* 03. 프로젝트 이미지 */}
      <section
  className="work-projects"
  ref={projectsRef}
>

        {projects.map((project) => (
          <div
            className="work-project-item"
            key={project.id}
            onMouseEnter={() => setActiveProject(project)}
            onMouseLeave={() => setActiveProject(null)}
          >
            <img
              src={project.image}
              alt={project.title}
            />
          </div>
        ))}

      </section>

    </main>
  );
}

export default WorkPage;