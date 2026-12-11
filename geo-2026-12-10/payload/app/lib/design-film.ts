export const designFilm = {
 paths:{tr:'/videolar/kisiye-ozel-mutfak-tasarimi',en:'/en/videos/bespoke-kitchen-design'},
 content:'/media/zenith-kitchen-design-2026-12-11.mp4',
 poster:'/media/zenith-kitchen-design-2026-12-11.jpg',
 published:'2026-12-11',duration:'PT14.93S',
 title:{tr:'Yaşamınıza göre şekillenen mutfak.',en:'A kitchen shaped around your life.'},
 description:{tr:'Zenith Porcelain mutfak tasarım filmi: ada, ahşap masa, tezgâh ve depolama elemanlarının bir araya gelişi.',en:'A Zenith Porcelain kitchen design film bringing together an island, timber table, countertop and storage.'},
};
export function designFilmSchema(en=false){
 const lang=en?'en':'tr';const base='https://zenithporcelain.com';
 return {'@context':'https://schema.org','@type':'VideoObject','@id':base+designFilm.paths[lang]+'#video',name:designFilm.title[lang],description:designFilm.description[lang],thumbnailUrl:[base+designFilm.poster],uploadDate:designFilm.published,duration:designFilm.duration,contentUrl:base+designFilm.content,url:base+designFilm.paths[lang],publisher:{'@type':'Organization',name:'Zenith Porcelain',url:base}};
}
