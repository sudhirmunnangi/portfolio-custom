import { useEffect, useRef, useState } from 'react';
import { Github, Linkedin, Mail, Download, MoveUpRight } from 'lucide-react';
export default function AvatarFinale() {
 const ref=useRef(null), [wave,setWave]=useState(false);
 useEffect(()=>{const el=ref.current;if(!el)return;const handle=e=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=el.getBoundingClientRect();el.style.setProperty('--head-x', `${((e.clientX-r.left)/r.width-.5)*18}px`);el.style.setProperty('--head-y', `${((e.clientY-r.top)/r.height-.5)*10}px`)};el.addEventListener('pointermove',handle);return()=>el.removeEventListener('pointermove',handle)},[]);
 return <section id="contact" className="finale section" ref={ref}>
  <div className="section-top"><span className="eyebrow">ISSUE 09 / THE FINALE</span><span className="comic-tag red">TO BE CONTINUED...</span></div>
  <div className="finale-layout">
   <div className="finale-copy reveal">
    <div className="mini-caps">THE NEXT CHAPTER STARTS HERE</div>
    <h2 className="super-title">LET'S MAKE<br/><span className="pink">SOMETHING</span><br/><span className="cyan">EPIC.</span></h2>
    <p>Have a problem worth solving? Let's collaborate on intelligent products, data platforms and real-world engineering.</p>
    <div className="contact-actions">
      <a className="comic-button pink-bg" href="mailto:sudhirmunnangi6@gmail.com"><Mail size={18}/> EMAIL ME <MoveUpRight size={18}/></a>
      <a className="comic-button line-button" href="/Sudhir_Resume.pdf" download><Download size={18}/> MY RESUME</a>
    </div>
    <div className="social-links"><a href="https://github.com/sudhirmunnangi" target="_blank" rel="noreferrer"><Github size={19}/> GITHUB</a><a href="https://www.linkedin.com/in/munnangi-sudhir-262b03424" target="_blank" rel="noreferrer"><Linkedin size={19}/> LINKEDIN</a></div>
   </div>
   <div className="avatar-stage" onClick={()=>{setWave(!wave)}} title="Click the portrait for a portal pulse">
     <div className="avatar-big-orbit"></div><div className="avatar-small-orbit"></div>
     <div className="avatar-speech">{wave?'⚡ LET’S BUILD IT!':'HEY! I’M SUDHIR.'}</div>
     <div className={`avatar-silhouette ${wave?'avatar-wave':''}`}><img src="/images/sudhir-portrait-small.webp" alt="Portrait of Munnangi Sudhir"/></div>
     <span className="floor-glow"></span><span className="avatar-label">[ SUDHIR.EXE ]</span>
     <span className="pop-star star-a">✦</span><span className="pop-star star-b">✦</span>
   </div>
  </div>
  <div className="bottom-bar"><span>© {new Date().getFullYear()} MUNNANGI SUDHIR</span><span>CODED WITH CURIOSITY. POWERED BY COFFEE & DATA.</span><a href="#top">BACK TO TOP ↑</a></div>
 </section>;
}
