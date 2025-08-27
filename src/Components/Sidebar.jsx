import { ChevronLast, ChevronFirst } from "lucide-react";
import { useContext, createContext, useState, useEffect, useRef, useLayoutEffect } from "react";
import SidebarItem from '../Components/Sidebaritem';
import {CirclePlus,Search} from 'lucide-react';
import { eventBus } from "../Hooks/eventBus";
import Skeleton from 'react-loading-skeleton';
import { toast } from "react-toastify";
import 'react-loading-skeleton/dist/skeleton.css';
import { createPortal } from "react-dom";
import logo from "../assets/image.png"

import { MoreVertical } from "lucide-react";

import axios from "axios";
import { Navigate, useNavigate } from "react-router-dom";

export const SidebarContext = createContext();

export default function Sidebar() {
  const [expanded, setExpanded] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [quizzes,setQuizzes]=useState([])
  const [page, setPage] = useState(0);
  const [load, setLoad] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const loaderRef = useRef(null);
  const navigate=useNavigate()
  const [searchValue,setSearchValue]=useState("")
  const controllerRef = useRef(null);
  const liste=useRef()
  const menuRef = useRef(null);

  const handleDelete = async (quizId) => {
  try {
    await axios.delete(`http://localhost:8080/quiz-attempts/delete?quizId=${quizId}`,{withCredentials:true});
    setQuizzes((prev) => prev.filter((q) => q.id !== quizId));
    toast.success("Quiz deleted successfully");
    setOpenMenuId(null);
  } catch (error) {
    console.error(error);
    toast.error("Failed to delete quiz attempt");
  }
};


  const fetchQuizzes = async (pagenum,search)=>{
    if (controllerRef.current) controllerRef.current.abort(); 
    controllerRef.current = new AbortController();
    setLoad(true);
    try{
      const res= await axios.get(`http://localhost:8080/quiz-attempts/searchByUser?page=${pagenum}&size=10&keyword=${encodeURIComponent(search)}`,{withCredentials:true, signal: controllerRef.current.signal})
      if (pagenum === 0) {
      setQuizzes(res.data.content);
      setHasMore(res.data.content.length > 0);
      setPage(1);
    } else {
      const newQuizzes = res.data.content;
      setQuizzes((prev) => [...prev, ...newQuizzes]);
      setHasMore(res.data.content.length > 0);
      setPage((prev) => prev + 1);
    }
    }
      catch(err){
        console.log(err)
      }
      finally{
        setLoad(false);
      }
  }
  useEffect(() => {
  const delayDebounce = setTimeout(() => {
    fetchQuizzes(0, searchValue);
  }, 400);
  return () => clearTimeout(delayDebounce);
  }, [searchValue]);

  useEffect(()=>{
    fetchQuizzes(0);
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    const handler = (quiz) => setQuizzes((prev) => [quiz, ...prev]);
    eventBus.on("quizAdded", handler);
    return () => {eventBus.off("quizAdded", handler)
      document.removeEventListener("mousedown", handleClickOutside)
    }
  },[])

  const handleMenuClick = (e, quizId) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    setMenuPosition({ top: rect.bottom-10, left: rect.right + 15 });
    setOpenMenuId(openMenuId === quizId ? null : quizId);
  };
  
  useEffect(() => {
  if (!hasMore || !loaderRef.current || !liste.current) return;
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !load) {
       
        fetchQuizzes(page,searchValue);
        
      }
    },
    { root: liste.current, threshold: 0 }
  );

  observer.observe(loaderRef.current);

  return () => {
    if (loaderRef.current) observer.unobserve(loaderRef.current);
  };
}, [load, page, hasMore, expanded,searchValue]);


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
          <img src={logo}
            className={`transition-[width,opacity] duration-300 overflow-hidden ${expanded ? "w-15 opacity-100" : "w-0 opacity-0"}`} alt="logo"/>
          <button onClick={toggleSidebar} className="p-1.5 rounded-lg bg-transparent hover:bg-gray-100">
            {isMobile ? <ChevronFirst /> : expanded ? <ChevronFirst /> : <ChevronLast />}
          </button>
      </div>

          <SidebarContext.Provider value={{ expanded,isMobileOpen,setExpanded }}>
            <ul className="flex-1 px-2">
              <SidebarItem icon={<CirclePlus size={20} />} text="New Quiz" onClick={() => navigate('/')}/>
              {expanded && (<div className="px-2 py-1 font-semibold overflow-hidden text-black whitespace-nowrap flex-shrink-0">
                Quiz History
              </div>)}
              <SidebarItem type="search" icon={<Search size={20} />} text="Search Quiz" value={searchValue} onChange={(e) => setSearchValue(e.target.value)}/>
            </ul>
            {expanded && (
            <div className="flex-4 flex flex-col mt-2 px-2 min-h-0">
              <ul ref={liste} className="flex-1 overflow-y-auto mt-1 min-h-0">
                {quizzes.map((quiz) => (
                  <li key={quiz.id} className="py-1">
                    <div 
                      onClick={() => handleClick(quiz.id)} 
                      className="h-[40px] flex items-center justify-between px-3 rounded-md cursor-pointer hover:bg-gray-100 transition-colors group relative"
                    >
                      <span className="text-sm text-black font-medium whitespace-nowrap">
                        {quiz.titre}
                      </span>

                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMenuClick(e, quiz.id)
                        }}
                        className="opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity"
                      >
                        <MoreVertical size={20} className="text-gray-500 hover:text-gray-700" />
                      </button>

                      {openMenuId === quiz.id && (
                        createPortal(
                        <div
                          ref={menuRef}
                          className="absolute bg-white  rounded shadow-lg z-50"
                          style={{ top: menuPosition.top, left: menuPosition.left }}
                        >
                          <button onClick={(e)=>{e.stopPropagation();handleDelete(openMenuId);navigate('/')}}className="px-3 py-2 text-sm text-red-600 cursor-pointer">Supprimer</button>
                        </div>,
                        document.body
                      )
                      )}
                    </div>
                  </li>
                ))}
                {load &&
                  Array.from({ length: 3 }).map((_, i) => (
                    <li key={`skeleton-${i}`} className="py-2 px-3">
                      <Skeleton height={30} width="100%" />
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
