import type {Metadata} from 'next';
import RenewalShell from '../../../components/renewal/shell';
import DesignFilm from '../../../components/renewal/design-film';
import {designFilm,designFilmSchema} from '../../../lib/design-film';
const base='https://zenithporcelain.com';
export const metadata:Metadata={title:{absolute:"Bespoke Kitchen Design Film | Zenith Porcelain"},description:designFilm.description.en,alternates:{canonical:designFilm.paths.en,languages:{'tr-TR':base+designFilm.paths.tr,en:base+designFilm.paths.en,'x-default':base+designFilm.paths.tr}},openGraph:{type:'video.other',url:designFilm.paths.en,title:designFilm.title.en,description:designFilm.description.en,images:[{url:designFilm.poster,width:720,height:1280}],videos:[{url:base+designFilm.content,type:'video/mp4',width:720,height:1280}]},twitter:{card:'summary_large_image',images:[designFilm.poster]}};
export default function Page(){return <RenewalShell en><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(designFilmSchema(true))}}/><DesignFilm watch en/></RenewalShell>;}
