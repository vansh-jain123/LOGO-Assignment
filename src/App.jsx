import { useState } from "react";
import courseImg from "./assets/Mask_group.png";
import boyImg from "./assets/boyss.png";
import girlImg from "./assets/girlsss.png";

// ── Data ──────────────────────────────────────────────────────────────────────

const ageGroups = [
  "1-2","2-3","3-4","4-5","5-6","6-7","7-8",
  "8-9","9-10","10-11","11-12","12-13","13-14",
  "14-15","15-16","16-17","17-18","17-18","18-19","19-20",
];
const ageColors = [
  "border-yellow-400 text-yellow-600","border-yellow-400 text-yellow-600",
  "border-yellow-400 text-yellow-600","border-yellow-400 text-yellow-600",
  "border-yellow-400 text-yellow-600","border-yellow-400 text-yellow-600",
  "border-pink-500 text-pink-600","border-pink-500 text-pink-600",
  "border-purple-500 text-purple-600","border-purple-500 text-purple-600",
  "border-purple-500 text-purple-600","border-green-500 text-green-600",
  "border-green-500 text-green-600","border-green-500 text-green-600",
  "border-cyan-500 text-cyan-600","border-cyan-500 text-cyan-600",
  "border-cyan-500 text-cyan-600","border-cyan-500 text-cyan-600",
  "border-cyan-500 text-cyan-600",
];

const courses = [
  { id:1,selling:true,rating:"4.9",learners:"200+",
    tags:["English","Intermediate","4 classes"],
    tagColors:["border-yellow-400 text-yellow-600","border-pink-400 text-pink-600","border-green-500 text-green-600"],
    title:"Summer robotics camp: fun projects with auto arduino, Tink...",
    description:"Build circuits & smart projects like alarms, weather stations, etc",
    instructor:"Daniel james",age:"7-10 yrs",duration:"45",price:"299",category:"Coding"},
  { id:2,selling:false,rating:"4.9",learners:"200+",
    tags:["English","Intermediate","4 classes"],
    tagColors:["border-yellow-400 text-yellow-600","border-pink-400 text-pink-600","border-green-500 text-green-600"],
    title:"Summer robotics camp: fun projects with auto arduino, Tink...",
    description:"Build circuits & smart projects like alarms, weather stations, etc",
    instructor:"Daniel james",age:"7-10 yrs",duration:"45",price:"299",category:"Public speaking"},
  { id:3,selling:false,rating:"4.9",learners:"200+",
    tags:["English","Intermediate","4 classes"],
    tagColors:["border-yellow-400 text-yellow-600","border-pink-400 text-pink-600","border-green-500 text-green-600"],
    title:"Summer robotics camp: fun projects with auto arduino, Tink...",
    description:"Build circuits & smart projects like alarms, weather stations, etc",
    instructor:"Daniel james",age:"7-10 yrs",duration:"45",price:"299",category:"Chess"},
  { id:4,selling:false,rating:"4.9",learners:"200+",
    tags:["English","Intermediate","4 classes"],
    tagColors:["border-yellow-400 text-yellow-600","border-pink-400 text-pink-600","border-green-500 text-green-600"],
    title:"Summer robotics camp: fun projects with auto arduino, Tink...",
    description:"Build circuits & smart projects like alarms, weather stations, etc",
    instructor:"Daniel james",age:"7-10 yrs",duration:"45",price:"299",category:"Home work help"},
  { id:5,selling:false,rating:"4.8",learners:"150+",
    tags:["English","Beginner","6 classes"],
    tagColors:["border-yellow-400 text-yellow-600","border-blue-400 text-blue-600","border-green-500 text-green-600"],
    title:"App building bootcamp: Create your first mobile app from scratch",
    description:"Learn to build real mobile apps step by step with simple tools",
    instructor:"Sarah Lee",age:"10-14 yrs",duration:"60",price:"399",category:"App building"},
  { id:6,selling:true,rating:"4.7",learners:"300+",
    tags:["English","Advanced","8 classes"],
    tagColors:["border-yellow-400 text-yellow-600","border-red-400 text-red-600","border-green-500 text-green-600"],
    title:"Chess mastery: strategies and tactics for young champions",
    description:"From basics to tournament-level tactics and strategy",
    instructor:"Mark Chen",age:"8-16 yrs",duration:"50",price:"249",category:"Chess"},
];

const timeFilters = [
  {label:"Morning classes",    time:"8am - 12pm", icon:"🌅"},
  {label:"Afternoon classes",  time:"12pm - 4pm", icon:"☀️"},
  {label:"Evening classes",    time:"4pm - 8pm",  icon:"🌙"},
  {label:"Late evening classes",time:"8pm - 11pm",icon:"🌜"},
];

const categories = [
  {name:"Coding",        image:"https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=120&h=120&fit=crop"},
  {name:"Public speaking",image:"https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=120&h=120&fit=crop"},
  {name:"Chess",         image:"https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=120&h=120&fit=crop"},
  {name:"Home work help",image:"https://images.unsplash.com/photo-1512820790803-83ca734da794?w=120&h=120&fit=crop"},
  {name:"App building",  image:"https://images.unsplash.com/photo-1551650975-87deedd944c3?w=120&h=120&fit=crop"},
];

const teachers = [
  {name:"Andy Brew",creds:"M.Sc, B.Ed  |  15+ Years",students:"1000+ Students",subject:"Computer science"},
  {name:"Andy Brew",creds:"M.Sc, B.Ed  |  15+ Years",students:"1000+ Students",subject:"English"},
  {name:"Andy Brew",creds:"M.Sc, B.Ed  |  15+ Years",students:"1000+ Students",subject:"Early educator"},
  {name:"Andy Brew",creds:"M.Sc, B.Ed  |  15+ Years",students:"1000+ Students",subject:"Coding"},
  {name:"Andy Brew",creds:"M.Sc, B.Ed  |  15+ Years",students:"1000+ Students",subject:"Computer science"},
];

// ── All responsive CSS in one place ──────────────────────────────────────────
const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');
  *, *::before, *::after { box-sizing: border-box; }

  .scrollbar-hide { scrollbar-width:none; -ms-overflow-style:none; }
  .scrollbar-hide::-webkit-scrollbar { display:none; }
  .line-clamp-2 { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }

  /* ══ HERO ══════════════════════════════════════════════ */
  .hero {
    background: linear-gradient(135deg,#3b0a6e 0%,#5b1fa8 40%,#4a1280 70%,#2d0a55 100%);
    position:relative; overflow:hidden; width:100%;
    min-height:clamp(180px,38vw,580px);
    display:flex; align-items:center; justify-content:center;
  }
  .hero-kid { position:absolute; bottom:0; display:flex; flex-direction:column; }
  .hero-kid--left  { left:0;  align-items:flex-start; width:clamp(110px,22vw,360px); }
  .hero-kid--right { right:0; align-items:flex-end;   width:clamp(110px,22vw,360px); }
  .hero-kid img { width:100%; object-fit:contain; object-position:bottom; mix-blend-mode:lighten;
    height:clamp(150px,30vw,480px); }
  .hero-kid--right img { height:clamp(130px,28vw,450px); }

  .h-badge {
    background:rgba(255,255,255,0.18); backdrop-filter:blur(8px);
    border-radius:50px; border:1px solid rgba(255,255,255,0.25); position:relative; z-index:2;
  }
  .h-badge--courses {
    padding:5px 14px; align-self:flex-start;
    margin-left:clamp(40px,9vw,180px); margin-bottom:-38px;
    display:flex; flex-direction:column; align-items:center;
  }
  .h-badge--kids {
    padding:5px 14px; align-self:flex-end;
    margin-right:clamp(20px,6vw,80px); margin-bottom:-55px;
    display:flex; align-items:center; gap:6px;
  }
  .h-badge--rating {
    position:absolute; bottom:clamp(6px,1.5vw,20px); left:clamp(6px,1.5vw,18px);
    padding:4px 12px; display:flex; align-items:center; gap:5px;
  }

  .hero-center {
    position:relative; z-index:10; text-align:center; width:100%;
    padding: clamp(20px,4vw,60px) clamp(120px,23vw,340px);
  }
  .hero-center h1 {
    color:#fff; font-weight:900; font-size:clamp(13px,3vw,52px);
    line-height:1.2; margin:0 0 0.2em; text-shadow:0 2px 12px rgba(0,0,0,0.3);
  }
  .hero-center h2 {
    color:#f4e04d; font-weight:900; font-size:clamp(11px,2.6vw,44px);
    line-height:1.2; margin:0 0 clamp(8px,2.5vw,32px); text-shadow:0 2px 12px rgba(0,0,0,0.2);
  }
  .hero-search {
    display:flex; align-items:center; background:#fff; border-radius:50px;
    padding:clamp(3px,0.7vw,10px) clamp(4px,0.9vw,12px);
    gap:6px; box-shadow:0 4px 24px rgba(0,0,0,0.2); max-width:520px; margin:0 auto;
  }
  .hero-search input {
    flex:1; border:none; outline:none; background:transparent; min-width:0;
    font-size:clamp(8px,1.1vw,15px); color:#374151; font-family:inherit;
  }
  .hero-search button {
    background:linear-gradient(135deg,#a855f7,#7c3aed); color:#fff; font-weight:700;
    border:none; cursor:pointer; border-radius:50px; white-space:nowrap; font-family:inherit;
    padding:clamp(4px,0.7vw,11px) clamp(10px,1.5vw,26px); font-size:clamp(8px,1vw,15px);
    box-shadow:0 2px 12px rgba(124,58,237,0.5);
  }

  @media(max-width:768px){
    .hero { min-height:240px; }
    .hero-kid--left,.hero-kid--right { width:clamp(85px,21vw,145px); }
    .h-badge--courses { margin-left:28px; margin-bottom:-26px; }
    .h-badge--kids    { margin-right:8px;  margin-bottom:-38px; }
    .hero-center { padding:14px clamp(95px,23vw,160px); }
  }
  @media(max-width:480px){
    .hero { min-height:190px; }
    .hero-kid--left,.hero-kid--right { width:70px; }
    .h-badge--courses,.h-badge--kids,.h-badge--rating { display:none !important; }
    .hero-center { padding:10px 78px; }
    .hero-center h1 { font-size:11px; }
    .hero-center h2 { font-size:9px; margin-bottom:5px; }
    .hero-search { gap:3px; }
  }

  /* ══ NAVBAR ════════════════════════════════════════════ */
  @media(max-width:420px){
    .nav-register { display:none; }
  }

  /* ══ POPULAR CATEGORIES ════════════════════════════════ */
  .cat-grid {
    display:flex; flex-wrap:wrap; justify-content:center;
    gap:36px;          /* ← bigger gap between category cards */
    padding-top:64px; margin-top:4px;
  }
  .cat-card {
    flex-shrink:0; position:relative; cursor:pointer;
    display:flex; flex-direction:column; align-items:center;
    border-radius:16px; border:2px solid #e5e7eb; background:#fff;
    min-width:140px; padding:56px 16px 18px;
    transition:all 0.2s ease;
  }
  .cat-card:hover { border-color:#fb923c; box-shadow:0 6px 20px rgba(0,0,0,0.09); transform:translateY(-2px); }
  .cat-card.active { border-color:#f97316; background:#f97316; box-shadow:0 8px 28px rgba(249,115,22,0.3); }
  .cat-img {
    position:absolute; top:-44px; left:50%; transform:translateX(-50%);
    width:90px; height:90px; border-radius:14px; overflow:hidden;
    box-shadow:0 4px 14px rgba(0,0,0,0.18);
  }
  .cat-label { font-weight:700; font-size:14px; text-align:center; line-height:1.3; margin-top:4px; }
  .cat-card.active .cat-label { color:#fff; }
  .cat-card:not(.active) .cat-label { color:#374151; }

  @media(max-width:640px){
    .cat-grid { gap:22px; padding-top:54px; }
    .cat-card { min-width:112px; padding:50px 10px 14px; }
    .cat-img  { width:74px; height:74px; top:-36px; border-radius:10px; }
    .cat-label { font-size:12px; }
  }
  @media(max-width:380px){
    .cat-grid { gap:14px; }
    .cat-card { min-width:92px; }
  }

  /* ══ TEACHER CARDS ═════════════════════════════════════ */
  .teacher-grid {
    display:flex; flex-wrap:wrap; justify-content:center;
    gap:20px; padding-top:48px;
  }
  .teacher-card {
    flex-shrink:0; width:176px; display:flex; flex-direction:column;
    align-items:center; background:#fff; border-radius:16px;
    border:1px solid #f3f4f6; box-shadow:0 1px 4px rgba(0,0,0,0.06);
    text-align:center; position:relative; padding:44px 16px 20px; margin-top:36px;
  }
  @media(max-width:640px){
    .teacher-card { width:140px; padding:38px 10px 16px; }
  }

  /* ══ TIME FILTER ════════════════════════════════════════ */
  @media(max-width:560px){
    .time-btn { min-width:140px !important; padding:10px 14px !important; gap:12px !important; }
  }

  /* ══ COURSE SCROLL cards ════════════════════════════════ */
  @media(max-width:420px){
    .c-card { width:210px !important; }
  }
`;

// ── CourseCard ────────────────────────────────────────────────────────────────
function CourseCard({ course }) {
  const [carted, setCarted] = useState(false);
  return (
    <article className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative h-full">
      {course.selling && (
        <div className="absolute top-3 left-3 z-10 bg-orange-400 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-md">
          Selling Fast
        </div>
      )}
      <div style={{height:160}} className="relative overflow-hidden">
        <img src={courseImg} alt={course.title} className="w-full h-full object-cover hover:scale-105 transition-all duration-500" />
      </div>
      <div className="px-4 pt-3 flex items-center gap-1 text-xs text-gray-500 font-medium">
        <span className="text-yellow-400">⭐</span>
        <span className="font-bold text-gray-700">{course.rating}</span>
        <span>| {course.learners} learners</span>
      </div>
      <div className="px-4 pt-2 flex flex-wrap gap-1.5">
        {course.tags.map((tag,i) => (
          <span key={tag} className={`border rounded-full text-xs px-2.5 py-0.5 font-medium ${course.tagColors[i]}`}>{tag}</span>
        ))}
      </div>
      <div className="px-4 pt-2 pb-1">
        <h3 className="text-sm font-bold text-gray-900 leading-snug line-clamp-2">{course.title}</h3>
        {course.description && <p className="text-xs text-gray-400 mt-1 line-clamp-2">{course.description}</p>}
      </div>
      <div className="px-4 py-1 flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-gray-300 overflow-hidden flex-shrink-0">
          <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" alt="" className="w-full h-full object-cover" />
        </div>
        <span className="text-xs text-gray-500">By: <span className="font-semibold text-gray-700">{course.instructor}</span></span>
      </div>
      <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-3 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
            </svg>
            {course.age}
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
            </svg>
            {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <span className="text-gray-400">₹</span>
            <span className="font-bold text-gray-800">{course.price}</span>
          </span>
        </div>
        <button onClick={() => setCarted(!carted)}
          className={`p-2 rounded-lg border transition-all duration-200 hover:scale-110 ${
            carted ? "bg-purple-600 border-purple-600 text-white" : "border-gray-200 text-gray-500 hover:border-purple-400 hover:text-purple-500"
          }`}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
        </button>
      </div>
    </article>
  );
}

// ── CourseScroll ──────────────────────────────────────────────────────────────
function CourseScroll({ courses }) {
  const [ref, setRef] = useState(null);
  const scroll = dir => ref?.scrollBy({left:dir*300,behavior:"smooth"});
  return (
    <div className="relative">
      <button onClick={()=>scroll(-1)}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-9 h-9 bg-white border border-gray-200 rounded-full shadow-md items-center justify-center hover:shadow-lg transition-all hidden sm:flex">
        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <div ref={setRef} className="flex gap-4 sm:gap-5 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
        {courses.map((c,i) => (
          <div key={`${c.id}-${i}`} className="c-card flex-shrink-0 w-64 sm:w-72 snap-start">
            <CourseCard course={c} />
          </div>
        ))}
      </div>
      <button onClick={()=>scroll(1)}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-9 h-9 bg-white border border-gray-200 rounded-full shadow-md items-center justify-center hover:shadow-lg transition-all hidden sm:flex">
        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
      </button>
    </div>
  );
}

// ── Navbar ────────────────────────────────────────────────────────────────────
function Navbar() {
  return (
    <nav style={{background:"#fff",position:"sticky",top:0,zIndex:50,borderBottom:"1px solid #f3f4f6"}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-5 sm:gap-8">
          <span className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">Logo</span>
          <div className="relative flex items-center">
            <a href="#" className="text-purple-600 font-semibold text-sm pb-1">Course</a>
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-600 rounded-full"/>
          </div>
        </div>
        <div className="flex items-center gap-3 sm:gap-4">
          <button className="text-gray-700 font-medium text-sm">Login</button>
          <button className="nav-register bg-purple-600 text-white font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-full">
            Register for free
          </button>
        </div>
      </div>
    </nav>
  );
}

// ── HeroBanner ────────────────────────────────────────────────────────────────
function HeroBanner() {
  const [search, setSearch] = useState("");
  return (
    <section className="hero">

      {/* Boy LEFT */}
      <div className="hero-kid hero-kid--left">
        <div className="h-badge h-badge--courses">
          <span style={{color:"#fff",fontWeight:900,fontSize:"clamp(11px,1.8vw,22px)",lineHeight:1.1}}>500+</span>
          <span style={{color:"rgba(255,255,255,0.8)",fontSize:"clamp(7px,0.9vw,12px)"}}>Courses</span>
        </div>
        <img src={boyImg} alt="Boy student" />
        <div className="h-badge h-badge--rating">
          <span style={{fontSize:"clamp(9px,1.1vw,15px)"}}>⭐</span>
          <div>
            <div style={{color:"#fff",fontWeight:900,fontSize:"clamp(9px,1.3vw,17px)",lineHeight:1}}>4.9</div>
            <div style={{color:"rgba(255,255,255,0.75)",fontSize:"clamp(6px,0.7vw,10px)"}}>Rating</div>
          </div>
        </div>
      </div>

      {/* Girl RIGHT */}
      <div className="hero-kid hero-kid--right">
        <div className="h-badge h-badge--kids">
          <span style={{fontSize:"clamp(9px,1.1vw,15px)"}}>🎓</span>
          <div>
            <span style={{color:"#fff",fontWeight:900,fontSize:"clamp(10px,1.5vw,19px)"}}>10k+</span>
            <div style={{color:"rgba(255,255,255,0.8)",fontSize:"clamp(6px,0.7vw,10px)"}}>Happy kids</div>
          </div>
        </div>
        <img src={girlImg} alt="Girl student" />
      </div>

      {/* Centre */}
      <div className="hero-center">
        <h1>Learn a New Skill</h1>
        <h2>Everyday, Anytime, and Anywhere.</h2>
        <div className="hero-search">
          <svg style={{width:"clamp(12px,1.4vw,20px)",height:"clamp(12px,1.4vw,20px)",color:"#9ca3af",flexShrink:0,marginLeft:4}}
            fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="What do you want to learn today?" />
          <button>Search</button>
        </div>
      </div>
    </section>
  );
}

// ── AgeFilter ─────────────────────────────────────────────────────────────────
function AgeFilter({ activeAge, setActiveAge }) {
  return (
    <section className="py-8 sm:py-10 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">How Old Are You? 🎯</h2>
          <p className="text-gray-500 text-sm">Pick your age and find the perfect courses just for you! ✨</p>
        </div>
        <div className="flex flex-wrap justify-center gap-x-1 gap-y-2">
          {ageGroups.map((age,i) => (
            <button key={age+i} onClick={()=>setActiveAge(age===activeAge?null:age)}
              className={`border-2 rounded-xl px-3 py-2 text-center text-xs font-bold transition-all duration-200
                hover:scale-105 hover:shadow-md min-w-[50px] sm:min-w-[58px] ${ageColors[i]}
                ${activeAge===age?"bg-opacity-10 scale-105 shadow-md":"bg-white"}`}>
              <div>{age}</div><div>Years</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── NewLaunches ───────────────────────────────────────────────────────────────
function NewLaunches({ courses }) {
  return (
    <section className="py-8 sm:py-10 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-3xl px-4 sm:px-6 pt-6 sm:pt-8 pb-6 bg-white" style={{border:"2px"}}>
          <div className="text-center mb-2">
            <h2 className="text-2xl sm:text-4xl font-black text-gray-900">New Launches ⭐</h2>
            <p className="text-gray-400 text-sm mt-2">Our most loved courses that kids absolutely adore!</p>
          </div>
          <div className="mt-6"><CourseScroll courses={courses}/></div>
        </div>
      </div>
    </section>
  );
}

// ── PopularCategories ─────────────────────────────────────────────────────────
function PopularCategories({ activeCategory, setActiveCategory }) {
  const categoryCourses = courses.map((c,i) => ({
    ...c,
    tags:[categories[i%categories.length].name,"Intermediate"],
    tagColors:["border-orange-400 text-orange-600","border-pink-400 text-pink-600"],
  }));

  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-2">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Popular Categories</h2>
          <p className="text-gray-400 text-sm mt-2">Pick what you love most! These categories have everything you need to learn something awesome ✨</p>
        </div>

        {/* Category cards — gap:36px via .cat-grid */}
        <div className="cat-grid">
          {categories.map(cat => {
            const isActive = activeCategory === cat.name;
            return (
              <button key={cat.name} onClick={()=>setActiveCategory(cat.name)}
                className={`cat-card ${isActive?"active":""}`}>
                <div className="cat-img">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover"/>
                </div>
                <span className="cat-label">{cat.name}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 relative"><CourseScroll courses={categoryCourses}/></div>
      </div>
    </section>
  );
}

// ── TimeFilter ────────────────────────────────────────────────────────────────
function TimeFilter({ activeTime, setActiveTime }) {
  const timeCourses = courses.map(c => ({
    ...c,
    tags:["English","Intermediate",activeTime||"Morning class"],
    tagColors:["border-yellow-400 text-yellow-600","border-pink-400 text-pink-600","border-cyan-400 text-cyan-600"],
  }));
  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-3">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Filter with Time</h2>
          <p className="text-gray-400 text-sm mt-2">Choose the perfect time that fits your child's schedule</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-6 sm:mt-8">
          {timeFilters.map(tf => (
            <button key={tf.label} onClick={()=>setActiveTime(tf.label===activeTime?null:tf.label)}
              className={`time-btn flex items-center justify-between gap-4 sm:gap-6 px-4 sm:px-6 py-3 sm:py-4
                rounded-2xl border-2 transition-all duration-200 text-left hover:shadow-md
                ${activeTime===tf.label?"border-purple-500 bg-purple-50 shadow-md":"border-gray-200 bg-white"}`}
              style={{minWidth:175}}>
              <div>
                <div className="font-bold text-gray-800 text-sm">{tf.label}</div>
                <div className="text-gray-400 text-xs mt-0.5">{tf.time}</div>
              </div>
              <span className="text-xl sm:text-2xl opacity-70 flex-shrink-0">{tf.icon}</span>
            </button>
          ))}
        </div>
        <div className="mt-8 relative"><CourseScroll courses={timeCourses}/></div>
      </div>
    </section>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function CourseBrowsePage() {
  const [search,       setSearch]       = useState("");
  const [activeAge,    setActiveAge]    = useState(null);
  const [activeTime,   setActiveTime]   = useState(null);
  const [activeCategory,setActiveCategory] = useState("Coding");

  const filteredCourses = courses.filter(c =>
    !search ||
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.instructor.toLowerCase().includes(search.toLowerCase())
  );

  const webinarCourses = [...courses,...courses.slice(0,2)].map((c,i) => ({
    ...c, id:i+100, selling:i===0,
    tags:["English",`Starting at ${["4am","7pm","10am","3pm","6am","8pm"][i%6]}`],
    tagColors:["border-yellow-400 text-yellow-600","border-orange-400 text-orange-600"],
  }));

  return (
    <div className="min-h-screen bg-white" style={{fontFamily:"'Nunito', sans-serif"}}>
      <style>{globalCSS}</style>

      <Navbar />
      <HeroBanner />

      <AgeFilter activeAge={activeAge} setActiveAge={setActiveAge} />
      <NewLaunches courses={filteredCourses} />

      {/* Featured */}
      <section className="py-8 sm:py-10 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-5 sm:mb-6">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Featured Courses 🔥</h2>
            <p className="text-gray-400 text-sm mt-1">Hand-picked courses trending right now</p>
          </div>
          <CourseScroll courses={filteredCourses}/>
        </div>
      </section>

      {/* Most Loved */}
      <section className="py-8 sm:py-10 px-4 sm:px-6 bg-gradient-to-b from-purple-50/30 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-5 sm:mb-6">
            <h2 className="text-xl sm:text-3xl font-black text-gray-900">Our most loved courses that kids absolutely adore!</h2>
          </div>
          <CourseScroll courses={filteredCourses}/>
        </div>
      </section>

      {/* Top Teachers */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-gradient-to-b from-purple-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-4xl font-black text-gray-900">Learn from Top Teachers</h2>
            <p className="text-gray-400 text-sm mt-2">Expert instructors who make learning fun and engaging for every child</p>
          </div>
          <div className="teacher-grid">
            {teachers.map((t,i) => (
              <div key={i} className="teacher-card">
                <div className="absolute rounded-full overflow-hidden border-4 border-white shadow-md"
                  style={{width:72,height:72,top:-36,left:"50%",transform:"translateX(-50%)"}}>
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
                    alt={t.name} className="w-full h-full object-cover grayscale"/>
                </div>
                <div className="font-black text-gray-900 text-sm">{t.name}</div>
                <div className="text-gray-400 text-xs mt-1 leading-tight">{t.creds}</div>
                <div className="text-gray-400 text-xs">{t.students}</div>
                <div className="mt-3 bg-gray-100 text-gray-600 text-xs font-semibold px-3 py-1 rounded-full">{t.subject}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Webinar */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 bg-gray-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8 flex-wrap">
            <div className="hidden sm:flex items-center gap-1.5">
              {Array.from({length:10}).map((_,i)=>(
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-purple-400 opacity-60"/>
              ))}
              <div className="w-2 h-2 rotate-45 bg-purple-600 ml-1"/>
            </div>
            <h2 className="text-lg sm:text-2xl lg:text-3xl font-black text-gray-900 text-center">
              Webinar starting within 24 hrs
            </h2>
            <div className="hidden sm:flex items-center gap-1.5">
              <div className="w-2 h-2 rotate-45 bg-purple-600 mr-1"/>
              {Array.from({length:10}).map((_,i)=>(
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-purple-400 opacity-60"/>
              ))}
            </div>
          </div>
          <CourseScroll courses={webinarCourses}/>
        </div>
      </section>

      <PopularCategories activeCategory={activeCategory} setActiveCategory={setActiveCategory}/>
      <TimeFilter activeTime={activeTime} setActiveTime={setActiveTime}/>
    </div>
  );
}