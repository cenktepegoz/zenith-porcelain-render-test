"use client";

import {useEffect,useRef,type ImgHTMLAttributes,type SyntheticEvent} from "react";

type Props = ImgHTMLAttributes<HTMLImageElement> & { fallback?: string };

export default function ResilientImage({ fallback = "/images/zenith-hero-kitchen-1800.jpg", onError, ...props }: Props) {
  const imageRef=useRef<HTMLImageElement>(null);
  const applyFallback=(image:HTMLImageElement)=>{
    if(image.dataset.fallbackApplied==="true")return;
    image.dataset.fallbackApplied="true";
    // A picture source otherwise keeps winning over the fallback img.src.
    if(image.parentElement?.tagName==="PICTURE"){
      image.parentElement.querySelectorAll("source").forEach(source=>source.removeAttribute("srcset"));
    }
    image.removeAttribute("srcset");
    image.src=fallback;
  };
  useEffect(()=>{
    const image=imageRef.current;
    // The initial request can fail before React attaches its error handler.
    if(image?.complete&&image.naturalWidth===0&&(image.currentSrc||image.getAttribute("src")))applyFallback(image);
  },[fallback,props.src]);
  const handleError=(event:SyntheticEvent<HTMLImageElement>)=>{
    applyFallback(event.currentTarget);
    onError?.(event);
  };
  return <img key={typeof props.src==="string"?props.src:undefined} ref={imageRef} {...props} onError={handleError} decoding={props.decoding??"async"}/>;
}
