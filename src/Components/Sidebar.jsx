import { ChevronLast, ChevronFirst } from "lucide-react";
import { useContext, createContext, useState, useEffect, useRef, useLayoutEffect } from "react";
import SidebarItem from '../Components/Sidebaritem';
import {CirclePlus,Search} from 'lucide-react';
import { eventBus } from "../Hooks/eventBus";
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import axios from "axios";
import { Navigate, useNavigate } from "react-router-dom";

export const SidebarContext = createContext();

export default function Sidebar() {
  const [expanded, setExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [quizzes,setQuizzes]=useState([])
  const [page, setPage] = useState(0);
  const [load, setLoad] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const loaderRef = useRef(null);
  const navigate=useNavigate()
  const [searchValue,setSearchValue]=useState("")
  const controllerRef = useRef(null);
  const liste=useRef()

  const fetchQuizzes = async (pagenum)=>{
    if (controllerRef.current) controllerRef.current.abort(); 
    controllerRef.current = new AbortController();
    setLoad(true);
    try{
      const res= await axios.get(`http://localhost:8080/quiz-attempts/userquiz?page=${pagenum}&size=10`,{withCredentials:true, signal: controllerRef.current.signal})
      console.log(res.data.content)
      if (res.data.content.length===0){
        setHasMore(false);
      }
      else{
        setQuizzes((prev)=>{const newQuizzes = res.data.content.filter(
          q => !prev.some(p => p.id === q.id)
        );
        return [...prev, ...newQuizzes];})
        setPage(pagenum+1);
      }
    }
      catch(err){
        console.log(err)
      }
      finally{
        setLoad(false);
      }
  }


  useEffect(()=>{
    fetchQuizzes(0);
    const handler = (quiz) => setQuizzes((prev) => [quiz, ...prev]);
    eventBus.on("quizAdded", handler);
    return () => eventBus.off("quizAdded", handler);
  },[])
  
  useEffect(() => {
  if (!hasMore || !loaderRef.current || !liste.current) return;
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !load) {
       
        fetchQuizzes(page);
        
      }
    },
    { root: liste.current, threshold: 0 }
  );

  observer.observe(loaderRef.current);

  return () => {
    if (loaderRef.current) observer.unobserve(loaderRef.current);
  };
}, [load, page, hasMore, expanded]);


  const handleClick=(id)=>{
    navigate(`/quiz/${id}`)
  }
  
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
       if (mobile !== isMobile) {
      setIsMobile(mobile);
      if (!mobile) {
        setIsMobileOpen(false);
      }
    }
    };

    window.addEventListener("resize", handleResize);
    return () => {window.removeEventListener("resize", handleResize)
    };
  }, [isMobile]);

  const toggleSidebar = () => {
    if (isMobile) setIsMobileOpen((prev) => !prev);
    else setExpanded((prev) => !prev);
  };
  return (
    <>
      {isMobile && !isMobileOpen && (
        <button onClick={toggleSidebar} className="fixed top-20 left-4 z-50 p-2 bg-white rounded-full shadow-md">
          <ChevronLast />
        </button>
      )}

      {isMobile && isMobileOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" onClick={() => setIsMobileOpen(false)}/>
      )}

      <aside
        className={`
          fixed lg:static top-[73px] left-0 z-50
          h-screen lg:h-[calc(100vh-73px)]
          bg-white shadow-sm
          transition-all duration-300
          ${isMobile ? "w-64" : expanded ? "w-64" : "w-16"}
          ${isMobile ? (isMobileOpen ? "translate-x-0" : "-translate-x-full") : ""}
        `}
      >
        <nav className="h-full flex flex-col">
          <div className="p-4 pb-2 flex justify-between items-center h-16">
          <img src="https://static.vecteezy.com/system/resources/previews/050/703/026/non_2x/speech-bubble-for-comic-text-quiz-cartoon-comic-sign-effects-explosion-png.png"
            className={`transition-[width,opacity] duration-300 overflow-hidden ${expanded ? "w-15 opacity-100" : "w-0 opacity-0"}`} alt="logo"/>
          <button onClick={toggleSidebar} className="p-1.5 rounded-lg bg-transparent hover:bg-gray-100">
            {isMobile ? <ChevronFirst /> : expanded ? <ChevronFirst /> : <ChevronLast />}
          </button>
      </div>

          <SidebarContext.Provider value={{ expanded,isMobileOpen,setExpanded }}>
            <ul className="flex-1 px-2">
              <SidebarItem icon={<CirclePlus size={20} />} text="New Quiz" onClick={() => navigate('/')}/>
              <SidebarItem type="search" icon={<Search size={20} />} text="Search Quiz" value={searchValue} onChange={(e) => setSearchValue(e.target.value)}/>
            </ul>
            {expanded && (
            <div className="flex-4 flex flex-col mt-2 px-2 min-h-0">
              <div className="px-2 py-1 font-semibold overflow-hidden text-black whitespace-nowrap flex-shrink-0">
                Quiz History
              </div>
              <ul ref={liste} className="flex-1 overflow-y-auto mt-1 min-h-0">
                {quizzes.map((quiz) => (
                  <li key={quiz.id} className="py-1">
                    <div onClick={() => handleClick(quiz.id)} className="h-[40px] flex items-center px-3 rounded-md cursor-pointer hover:bg-gray-100 transition-colors">
                      <span className="text-sm text-black font-medium whitespace-nowrap">
                        {quiz.titre}
                      </span>
                    </div>
                  </li>
                ))}
                {load &&
                  Array.from({ length: 3 }).map((_, i) => (
                    <li key={`skeleton-${i}`} className="py-2 px-3">
                      <Skeleton height={40} width="100%" />
                    </li>
                  ))}
                <li className="h-0.5"ref={loaderRef}></li>
              </ul>
            </div>
            )}
          </SidebarContext.Provider>
        </nav>
      </aside>
    </>
  );
}
