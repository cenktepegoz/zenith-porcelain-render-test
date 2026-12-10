import {PDFDocument,PDFName,PDFString,PDFArray,decodePDFRawStream,rgb} from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import company from '../app/company-data.json' with {type:'json'};
import {handbookResource as resource} from '../app/handbook-resource.ts';
import {locationIds,locationDetails,locationHref,companyLocation} from '../app/location-pages.ts';
const source=await PDFDocument.load(await readFile('public'+resource.source));
if(source.getPageCount()!==31)throw Error('Approved handbook baseline must have 31 pages');
// Replace both legacy duration references in the approved process diagram itself.
const processPage=source.getPage(3),contents=source.context.lookup(processPage.node.get(PDFName.of('Contents')));
const streams=contents instanceof PDFArray?contents.asArray():[processPage.node.get(PDFName.of('Contents'))];let replacements=0;
for(const ref of streams){const stream=source.context.lookup(ref);const raw=Buffer.from(decodePDFRawStream(stream).decode()).toString('latin1');const revised=raw.replace(/5 y(?=\\)/g,()=>{replacements++;return '2 y';});source.context.assign(ref,source.context.flateStream(Buffer.from(revised,'latin1')));}
if(replacements!==2)throw Error('Expected exactly two legacy warranty durations on page 4');
const pdf=await PDFDocument.create();pdf.registerFontkit(fontkit);
const pages=await pdf.copyPages(source,Array.from({length:30},(_,i)=>i));for(const page of pages)pdf.addPage(page);
const regular=await pdf.embedFont(await readFile('public/fonts/barlow-regular.ttf'),{subset:true}),bold=await pdf.embedFont(await readFile('public/fonts/barlow-semibold.ttf'),{subset:true});
const W=595.28,H=841.89,M=46,C=W-M*2,ink=rgb(.09,.22,.17),paper=rgb(.97,.965,.95),white=rgb(1,1,1);let page=pdf.addPage([W,H]),y;
function text(value,{x=M,width=C,size=11,font=regular,color=ink,line=15,gap=7}={}){
 let row='';for(const word of String(value).replace(/[–—]/g,'-').split(/\s+/)){const next=row?row+' '+word:word;if(font.widthOfTextAtSize(next,size)>width&&row){page.drawText(row,{x,y,size,font,color});y-=line;row=word;}else row=next;}if(row){page.drawText(row,{x,y,size,font,color});y-=line;}y-=gap;if(y<45)throw Error('Handbook revision content exceeds page');
}
function link(label,url,{x=M}={}){const base=y;text(label,{x,size:9.3,line:13,gap:3});const width=regular.widthOfTextAtSize(label,9.3);page.drawLine({start:{x,y:base-2},end:{x:x+width,y:base-2},color:ink,thickness:.4});page.node.addAnnot(pdf.context.register(pdf.context.obj({Type:'Annot',Subtype:'Link',Rect:[x,base-2,x+width,base+10],Border:[0,0,0],A:{Type:'Action',S:'URI',URI:PDFString.of(url)}})));}
page.drawRectangle({x:0,y:0,width:W,height:H,color:paper});page.drawRectangle({x:0,y:H-275,width:W,height:275,color:ink});
y=H-65;text('Zenith Porcelain',{font:bold,size:19,line:25,color:white,gap:10});text('2 YIL GARANTİ',{font:bold,size:16,line:21,color:white,gap:10});text(company.warranty.tr,{size:10.6,line:15,color:white,gap:10});y=H-250;text(`WhatsApp ${company.whatsapp}  |  Tel ${company.organization.telephone}  |  ${company.organization.email}`,{size:9,color:white,line:13,gap:0});
y=H-320;text('Adresler ve ziyaret saatleri',{font:bold,size:14,line:19,gap:8});text(company.visitingHours.tr,{size:10.5,line:14,gap:10});const top=y;
for(let i=0;i<locationIds.length;i++){const id=locationIds[i],loc=companyLocation(id),x=M+(i%2)*(C/2+10);y=top-Math.floor(i/2)*108;text(locationDetails[id].tr,{font:bold,size:11.5,line:15,gap:5,x,width:C/2-15});text(`${loc.address.streetAddress}, ${loc.address.addressLocality} / ${loc.address.addressRegion}`,{size:10,line:14,gap:4,x,width:C/2-15});link('Ziyaret ayrıntıları','https://zenithporcelain.com'+locationHref(id),{x});}
y=top-225;text(`Eski ${company.formerFactory.addressLabel} fabrika adresi kapalıdır. Ziyaret öncesinde numune bulunurluğunu ve özel gün saatlerini teyit edin.`,{size:9.8,line:14,gap:12});text('Onaylı şirket standardı - sürüm notu',{font:bold,size:11,line:15,gap:5});text('Teknik bölümler ve örnek krokiler onaylı Rev. 1 olarak korunmuştur. Rev. 1.1, garanti kapsamı ile güncel şirket ve ziyaret bilgilerini yeniler. Uygulamada seçilen ürünün güncel üretici kılavuzu esas alınır.',{size:9.4,line:13,gap:4});
page.drawText(`${resource.code} · Rev. ${resource.version} · ${resource.reviewed}`,{x:M,y:27,size:8,font:regular,color:ink});page.drawText('31 / 31',{x:W-M-24,y:27,size:8,font:regular,color:ink});
const cover=pdf.getPage(0);cover.drawText(`${resource.code} · Güncel sürüm: Rev. ${resource.version} · ${resource.reviewed}`,{x:M,y:108,size:8,font:bold,color:ink});cover.drawText('Onaylı teknik bölümler Rev. 1 olarak korunmuştur. Garanti ve iletişim bilgileri son sayfada güncellenmiştir.',{x:M,y:94,size:7.5,font:regular,color:ink});
pdf.setTitle(`${resource.title} | Rev. ${resource.version}`);pdf.setAuthor(company.organization.name);pdf.setSubject(`Onaylı şirket standardı; teknik Rev. 1; garanti ve iletişim Rev. ${resource.version}`);pdf.setCreator('Zenith Porcelain approved handbook revision');pdf.setCreationDate(new Date(resource.reviewed+'T00:00:00Z'));pdf.setModificationDate(new Date(resource.reviewed+'T00:00:00Z'));pdf.catalog.set(PDFName.of('Lang'),PDFString.of('tr'));
const bytes=await pdf.save();await writeFile('public'+resource.pdf,bytes);await writeFile('app/lib/handbook-pdf-meta.json',JSON.stringify({bytes:bytes.length},null,2)+'\n');await mkdir('qa',{recursive:true});await writeFile('qa/handbook-revision-manifest.json',JSON.stringify({url:resource.pdf,pages:31,version:resource.version,technicalRevision:'1',bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex'),approvedByOwner:true},null,2)+'\n');console.log('Generated approved handbook revision:',bytes.length,'bytes');
