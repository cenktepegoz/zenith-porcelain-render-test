import "./media-attribution.css";
import evidence from '../lib/project-media-evidence.json';
export default function MediaAttribution({src,en=false}:{src:string;en?:boolean}){
 const record=evidence[src as keyof typeof evidence];
 if(!record)return null;
 const source=record.source;
 return <small className="media-attribution" data-media-attribution={src}>
  <span>{record.classification==='communication_visual'?(en?'Communication visual · not a documented installation photograph.':'İletişim görseli · belgeli bir uygulama fotoğrafı değildir.'):(en?'Design reference · Zenith fabrication or installation role is not documented.':'Tasarım referansı · Zenith’in üretim veya montaj rolü belgelenmemiştir.')}</span>
  {source?<><a href={source.url} target="_blank" rel="noopener noreferrer">{en?'Project source: ':'Proje kaynağı: '}{source.label} ↗</a><span>{en?'Project design credit: ':'Proje tasarım künyesi: '}{source.projectDesignCredit}</span></>:<span>{en?'Archive image · original source is awaiting confirmation.':'Arşiv görseli · özgün kaynak teyit bekliyor.'}</span>}
 </small>;
}
