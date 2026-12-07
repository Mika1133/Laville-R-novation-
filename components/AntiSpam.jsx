"use client";
import {useEffect,useRef,useState} from "react";
import Script from "next/script";
export default function AntiSpam({siteKey,onToken,resetKey=0}){
 const ref=useRef(null),[ready,setReady]=useState(false),[error,setError]=useState(false);
 useEffect(()=>{if(!ready||!window.turnstile||!ref.current)return;setError(false);onToken("");const id=window.turnstile.render(ref.current,{sitekey:siteKey,action:"laville_request",callback:onToken,"expired-callback":()=>onToken(""),"error-callback":()=>{onToken("");setError(true)}});return()=>window.turnstile?.remove(id)},[ready,siteKey,onToken,resetKey]);
 return <><Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={()=>setReady(true)} onError={()=>setError(true)}/><div ref={ref}/>{error&&<p role="alert">La vérification anti-spam n’est pas disponible. Réessayez.</p>}</>
}
