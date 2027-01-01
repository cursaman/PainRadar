"use client";
import {useState,useEffect,useRef} from "react";

const samples = [
 ["배달","배달비 부담",2456,138,"묶음 배달 매칭","같은 건물의 주문을 모아 각자 절약할 수 있는 배달비를 미리 보여줍니다.",88,72,85],
 ["헬스장","복잡한 환불 절차",1284,115,"회원권 환불 계산기","계약 조건과 남은 이용 기간을 입력하면 예상 환불액과 신청 순서를 안내합니다.",80,88,95],
 ["카페","콘센트 좌석 부족",896,92,"콘센트 좌석 지도","매장별 콘센트 위치와 노트북 사용 가능 시간을 표시합니다.",52,71,82],
 ["헬스장","운동 기구 대기 시간",982,76,"운동 기구 대기 알림","기구의 QR 코드를 스캔해 순서를 예약하고 차례가 되면 알림을 받습니다.",79,84,68],
 ["카페","방문 전 혼잡도 확인 불가",632,64,"빈자리 알리미","카페가 잔여 좌석을 갱신하면 주변 이용자에게 보여줍니다.",63,78,65],
 ["헬스장","불투명한 PT 가격",756,52,"PT 견적 비교","회차별 수업료와 추가 비용을 같은 기준으로 비교합니다.",67,74,82],
 ["배달","공동 주문 정산 불편",518,41,"공동 주문 정산 링크","주문 링크에서 각자 메뉴를 고르고 배달비를 나눠 계산합니다.",40,51,90],
 ["육아","긴급 돌봄 예약 대기",1170,58,"돌봄 취소 자리 알림","원하는 시간대에 취소된 돌봄 예약을 지역별로 알려줍니다.",85,75,43],
 ["여행","체크인 전 짐 보관",825,37,"숙소 주변 짐 보관 지도","가방 크기와 보관 시간을 기준으로 인근 보관소를 비교합니다.",74,53,72],
 ["반려동물","동물병원 진료비 차이",1460,61,"진료 항목별 비용 비교","병원이 공개한 항목별 비용과 포함 서비스를 정리합니다.",82,75,59]
] as const;
const labels=["발생 빈도","증가 추세","지불 의향","해결 부족도","시장 접근성"];
const weights=[30,25,20,15,10];
const data=samples.map(([tag,title,total,rise,name,idea,pay,gap,access],id)=>{
 const raw=Array.from({length:30},(_,k)=>30+k*1.88+11*Math.sin(k*1.46+id)+8*Math.sin(k*.61+id)+((k*17+id*9)%13));
 const sum=raw.reduce((a,b)=>a+b);
 const daily=raw.map(n=>Math.round(n*total/sum));
 daily[29]+=total-daily.reduce((a,b)=>a+b);
 const factors=[Math.round(total/25),Math.min(100,Math.round(rise/1.4)),pay,gap,access];
 return {id,tag,title,total,rise,name,idea,daily,factors,score:Math.round(factors.reduce((s,n,i)=>s+n*weights[i],0)/100)};
});
const paths={
 search:"M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6",
 sun:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
 moon:"M20 15A9 9 0 0 1 9 3a9.3 9.3 0 1 0 11 12Z",
 trend:"M2 18l7-7 4 4 9-10m-7 0h7v7",
 chart:"M3 4v16h18M7 15l4-6 4 3 6-8",
 star:"M10 3Q10 12 2 13Q10 14 10 22Q11 14 19 13Q11 12 10 3ZM19 2v6m-3-3h6",
 arrow:"M4 12h16m-6-6 6 6-6 6", close:"M5 5l14 14M5 19L19 5"
};
function Icon({name}:{name:keyof typeof paths}){
 return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={paths[name]}/></svg>
}
function Waves(){
 return <svg className="waves" viewBox="0 0 1440 340" preserveAspectRatio="none" aria-hidden>
 {Array.from({length:45},(_,i)=><path key={i} d={`M-10 ${65+i*5} C170 ${30+i*9} 263 ${361-i*4} 540 235 S930 290 1120 ${205-i*1.5} S1350 ${42+i*6} 1460 ${120+i*3}`} fill="none" stroke="currentColor" strokeDasharray="1 5" strokeWidth="1.6" />)}
 </svg>
}
function Chart({item}:{item:typeof data[number]}){
 const [days,setDays]=useState(30);
 const [at,setAt]=useState<number|null>(null);
 const series=item.daily.slice(-days);
 const step=Math.ceil(Math.max(...series)/40)*10;
 const x=(i:number)=>i*460/(days-1), y=(v:number)=>144-v*36/step;
 const line=series.map((n,i)=>(i?"L":"M")+x(i)+","+y(n)).join(" ");
 const i=at??days-1;
 return <section className="card chart">
 <div className="row"><h2><Icon name="chart"/>언급량 추이</h2>
 <div className="switch">{[7,14,30].map(n=><button key={n} aria-pressed={days===n} onClick={()=>{setDays(n);setAt(null)}}>{n}일</button>)}</div></div>
 <div className="metric">{item.title} <strong>{series.reduce((a,b)=>a+b).toLocaleString("ko-KR")}<small>건</small></strong></div>
 <div className="plot" onPointerLeave={()=>setAt(null)} onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();setAt(Math.max(0,Math.min(days-1,Math.round((e.clientX-r.left)/r.width*(days-1)))))}}>
 <svg viewBox="0 0 460 144" preserveAspectRatio="none" width="100%" height="100%" aria-hidden>
 <defs><linearGradient id="area" x2="0" y2="1"><stop stopColor="currentColor" stopOpacity=".32"/><stop offset="1" stopColor="currentColor" stopOpacity=".01"/></linearGradient></defs>
 <path fill="url(#area)" d={line+" L460 144 H0Z"}/><path fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" d={line}/>
 </svg>
 {[0,1,2,3,4].map(n=><span key={n} style={{bottom:n*25+"%"}}>{step*n}</span>)}
 {[0,.25,.5,.75,1].map(n=><small key={n} style={{left:n*100+"%"}}>6/{Math.round((days-1)*n)+31-days}</small>)}
 <input type="range" min="0" max={days-1} value={i} aria-label="6월 일별 언급량" aria-valuetext={30-days+i+1+"일 "+series[i]+"건"} onChange={e=>setAt(+e.target.value)} onFocus={()=>setAt(i)} onBlur={()=>setAt(null)}/>
 <b style={{left:x(i)/4.6+"%",top:y(series[i])/1.44+"%"}}/>
 {at!==null&&<output style={{left:Math.max(14,Math.min(86,x(i)/4.6))+"%"}}>6/{31-days+i} · {series[i]}건</output>}
 </div></section>
}

export default function Home(){
 const [light,setLight]=useState(false), [q,setQ]=useState(""), [tag,setTag]=useState("전체");
 const [selected,setSelected]=useState(0), [all,setAll]=useState(false), [report,setReport]=useState(data[0]);
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{try{setLight(localStorage.theme==="light")}catch{}},[]);
 const clean=(s:string)=>s.replace(/\s/g,"").toLowerCase();
 const rows=data.filter(d=>(tag==="전체"||d.tag===tag)&&clean(d.tag+d.title+d.name+d.idea).includes(clean(q))).sort((a,b)=>b.rise-a.rise);
 const list=rows.slice(0,all?rows.length:5);
 const item=list.find(r=>r.id===selected)??list[0];
 function reset(t="전체",v=""){setTag(t);setQ(v);setAll(false);setSelected(-1)}
 function show(d:typeof report){setReport(d);dialog.current?.showModal()}
 return <div className={light?"site light":"site"} id="top">
 <header><nav><a className="brand" href="#top" onClick={()=>reset()}>
 <svg width="34" height="34" viewBox="0 0 36 36" fill="none" stroke="var(--mint)" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
 <path d="M32 15A14.5 14.5 0 1 1 22 4M26 17A8 8 0 1 1 18 10M18 18L31 5"/><circle cx="18" cy="18" r="2" fill="var(--mint)"/></svg>PainRadar</a>
 <a href="#trends">트렌드</a><a href="#ideas">사업 기회</a>
 <small>가상 데이터</small><button className="theme" aria-label={light?"다크 모드":"라이트 모드"} onClick={()=>{setLight(!light);try{localStorage.theme=light?"dark":"light"}catch{}}}><Icon name={light?"moon":"sun"}/></button>
 </nav></header>
 <div className="hero"><Waves/>
 <h1>불편함에서 <em>사업 기회</em>를 발견하세요</h1>
 <p>고객이 자주 겪는 문제와 시장의 변화를 한눈에 살펴보세요.</p>
 <form onSubmit={e=>{e.preventDefault();document.getElementById("trends")?.scrollIntoView()}}>
 <Icon name="search"/><input type="search" value={q} onChange={e=>reset("전체",e.target.value)} aria-label="시장 검색" placeholder="업종이나 불편한 점을 검색하세요"/><button aria-label="검색 결과 보기"><Icon name="arrow"/></button>
 </form>
 <div className="chips">{["전체",...new Set(data.map(d=>d.tag))].map(t=><button key={t} aria-pressed={tag===t} onClick={()=>reset(t)}>{t}</button>)}</div>
 </div>
 <main id="trends">{!item?<div className="card empty" role="status">일치하는 예시가 없어요. <button onClick={()=>reset()}>전체 보기</button></div>:<>
 <div className="grid">
 <section className="card ranks"><div className="row"><h2><Icon name="trend"/>급상승 불편사항</h2><small>6월 · 전월 대비</small></div>
 {list.map((d,i)=><button className="rank" key={d.id} aria-pressed={item.id===d.id} onClick={()=>setSelected(d.id)}>
 <b>{String(i+1).padStart(2,"0")}</b><strong>{d.title}</strong><small>{d.tag}</small>
 <svg viewBox="0 0 72 28" aria-hidden><polyline points={d.daily.filter((_,i)=>i%2).map((v,i)=>i*5+","+ (28-v*25/Math.max(...d.daily))).join(" ")} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/></svg>
 <em>+{d.rise}%</em></button>)}
 {rows.length>5&&<button className="more" onClick={()=>{setAll(!all);setSelected(-1)}}>{all?"접기":"전체 "+rows.length+"개 보기"} {all?"⌃":"⌄"}</button>}
 </section>
 <Chart item={item}/></div>
 <section id="ideas"><div className="row"><h2><Icon name="star"/>사업 기회</h2><small>예시 점수 높은 순</small></div>
 <div className="ideas">{[...rows].sort((a,b)=>b.score-a.score).map(d=>
 <button key={d.id} className="card idea" onClick={()=>show(d)}>
 <div className="row"><small>{d.tag}</small><em>기회 점수 <b>{d.score}</b></em></div>
 <h3>{d.name}</h3><p>{d.idea}</p><span>분석 보기 <Icon name="arrow"/></span>
 </button>)}</div></section></>}
 <footer>PainRadar 데모 · 모든 수치와 사업 아이디어는 설명을 위한 가상 예시입니다.</footer>
 </main>
 <dialog ref={dialog} aria-label="사업 기회 분석">
 <div className="row"><em>{report.tag} · {report.score}점</em><button aria-label="닫기" onClick={()=>dialog.current?.close()}><Icon name="close"/></button></div>
 <h2>{report.name}</h2><p>{report.title} · 6월 {report.total.toLocaleString("ko-KR")}건</p><p>{report.idea}</p>
 {labels.map((s,i)=><div className="factor" key={s}>{s} ({weights[i]}%)<meter min="0" max="100" value={report.factors[i]}/>{report.factors[i]}</div>)}
 <small>가상 데이터 기준입니다. 빈도는 월 2,500건, 추세는 증가율 140%를 100점으로 환산합니다. 나머지 세 항목은 가정한 값입니다. 각 점수에 괄호 안의 비중을 곱해 더한 후 반올림합니다.</small>
 </dialog></div>
}
