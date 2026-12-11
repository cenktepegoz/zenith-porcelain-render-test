import type {Metadata} from 'next';
import RenewalShell from '../../components/renewal/shell';
import DesignFilm from '../../components/renewal/design-film';
import {designFilm,designFilmSchema} from '../../lib/design-film';
const base='https://zenithporcelain.com';
export const metadata:Metadata={title:{absolute:"Kişiye Özel Mutfak Tasarım Filmi | Zenith Porcelain"},description:designFilm.description.tr,alternates:{canonical:designFilm.paths.tr,languages:{'tr-TR':base+designFilm.paths.tr,en:base+designFilm.paths.en,'x-default':base+designFilm.paths.tr}},openGraph:{type:'video.other',url:designFilm.paths.tr,title:designFilm.title.tr,description:designFilm.description.tr,images:[{url:designFilm.poster,width:720,height:1280}],videos:[{url:base+designFilm.content,type:'video/mp4',width:720,height:1280}]},twitter:{card:'summary_large_image',images:[designFilm.poster]}};
export default function Page(){return <RenewalShell><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(designFilmSchema(false))}}/><DesignFilm watch/></RenewalShell>;}
