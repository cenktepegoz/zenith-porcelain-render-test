import "./media-attribution.css";
import evidence from '../lib/project-media-evidence.json';

export default function MediaAttribution({src,en=false}:{src:string;en?:boolean}){
 const source=evidence[src as keyof typeof evidence]?.source;
 if(!source)return null;
 return <small className="media-attribution" data-media-attribution={src}>
  <a href={source.url} target="_blank" rel="noopener noreferrer">{en?'Project source: ':'Proje kaynağı: '}{source.label} ↗</a>
  <span>{en?'Project design credit: ':'Proje tasarım künyesi: '}{source.projectDesignCredit}</span>
 </small>;
}
