'use client'
import { useEffect, useRef } from 'react'
export default function Page(){
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(()=>{
    const ws = new WebSocket('ws://localhost:8088')
    const cvs = ref.current!, ctx = cvs.getContext('2d')!
    let drawing = false
    const send = (x:number,y:number, t:'down'|'move'|'up')=> ws.readyState===1 && ws.send(JSON.stringify({x,y,t}))
    const pos = (e:MouseEvent)=> {
      const r = cvs.getBoundingClientRect(); return {x: e.clientX - r.left, y: e.clientY - r.top}
    }
    cvs.addEventListener('mousedown', e=>{drawing=true; const p=pos(e); send(p.x,p.y,'down')})
    cvs.addEventListener('mousemove', e=>{if(!drawing) return; const p=pos(e); send(p.x,p.y,'move')})
    window.addEventListener('mouseup', ()=>{ if(drawing){ drawing=false; send(0,0,'up') } })
    ws.onmessage = ev=>{
      const m = JSON.parse(ev.data)
      if(m.t==='down'){ ctx.beginPath(); ctx.moveTo(m.x,m.y) }
      if(m.t==='move'){ ctx.lineTo(m.x,m.y); ctx.stroke() }
    }
    return ()=> ws.close()
  },[])
  return <canvas ref={ref} width={900} height={500} style={{border:'1px solid #ddd'}}/>
}
