import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { Loader, FloatingActions } from './components/layout.jsx'
import HomePage from './pages/HomePage.jsx'
import { ProjectArchive, ProjectDetail, NotFound } from './pages/ProjectPages.jsx'
import { projects } from './data.js'
function ScrollManager(){const location=useLocation();useEffect(()=>{if(location.hash){setTimeout(()=>document.querySelector(location.hash)?.scrollIntoView({behavior:'smooth'}),80)}else window.scrollTo({top:0,behavior:'instant'})},[location]);return null}

function App(){const location=useLocation();return <MotionConfig reducedMotion="user"><Loader/><ScrollManager/><AnimatePresence mode="wait" initial={false}><motion.div key={location.pathname} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.22}}><Routes location={location}><Route path="/" element={<HomePage/>}/><Route path="/index.html" element={<HomePage/>}/><Route path="/project.html" element={<ProjectArchive/>}/>{projects.map(p=><Route key={p.slug} path={`/projects/${p.slug}`} element={<ProjectDetail project={p}/>}/>)}<Route path="/projects/gingee-ongoing-home.html" element={<ProjectDetail project={projects.find(p=>p.slug==='gingee-rajesh-home.html')}/>}/><Route path="*" element={<NotFound/>}/></Routes></motion.div></AnimatePresence><FloatingActions/></MotionConfig>}
export default App
 