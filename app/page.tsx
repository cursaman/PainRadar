"use client";
import {useState} from "react";
const data = [
 ["헬스장","환불 절차가 복잡해요",1284,"남은 기간과 위약금에 따른 환불액 계산기"],
 ["헬스장","운동 기구를 오래 기다려요",982,"기구별 대기 등록과 순서 알림 서비스"],
 ["카페","콘센트가 있는 자리를 찾기 어려워요",896,"좌석별 콘센트 위치를 표시한 매장 지도"],
 ["헬스장","PT 가격을 상담 전에 알 수 없어요",756,"회차별 가격과 추가 비용을 비교하는 견적표"],
 ["카페","방문 전에 혼잡도를 알고 싶어요",632,"매장에서 갱신하는 잔여 좌석 안내판"],
 ["배달","여러 명이 주문할 때 정산이 번거로워요",518,"공동 주문 링크로 메뉴와 배달비를 나누는 정산 도구"]
] as const;
export default function Home(){
 const [query,setQuery]=useState("");
 const rows=data.filter(([tag,title])=>(tag+title).toLowerCase().includes(query.trim().toLowerCase()));
 return <main>
 <header><strong>◉ PainRadar</strong><small>데모 · 가상 데이터</small></header>
 <section>
 <div className="radar" aria-hidden="true"/>
 <h1>고객은 어디서 불편을 느낄까?</h1>
 <p>키워드로 불만을 찾고, 항목을 열어 해결 아이디어를 살펴보세요.</p>
 <input type="search" aria-label="불편 검색" value={query} onChange={e=>setQuery(e.target.value)} placeholder="예) 헬스장, 환불, 대기"/>
 <nav>{["","헬스장","카페","배달"].map(t=><button key={t} aria-pressed={query===t} onClick={()=>setQuery(t)}>{t||"전체"}</button>)}</nav>
 </section>
 <h2 aria-live="polite">불편 사항 {rows.length}건 <span>언급량순</span></h2>
 {rows.map(([tag,title,count,idea])=><details key={title}>
 <summary><b>{tag}</b><div>{title}<div className="bar" style={{width:count/13+"%"}}/></div><em>{count.toLocaleString("ko-KR")}회</em></summary>
 <article><strong>해결 아이디어</strong> {idea}</article></details>)}
 {!rows.length&&<p>일치하는 예시가 없어요. 다른 키워드를 입력해 보세요.</p>}
 </main>
}
