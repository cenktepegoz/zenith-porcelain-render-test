import {PDFDocument,PDFName,PDFString,rgb} from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {capabilityResource as resource} from '../app/capability-resource.ts';
import company from '../app/company-data.json' with {type:'json'};
import {locationIds,locationDetails,locationHref,companyLocation} from '../app/location-pages.ts';
const pdf=await PDFDocument.create();pdf.registerFontkit(fontkit);
const regular=await pdf.embedFont(await readFile('public/fonts/barlow-regular.ttf'),{subset:true});
const bold=await pdf.embedFont(await readFile('public/fonts/barlow-semibold.ttf'),{subset:true});
const W=595.28,H=841.89,M=46,C=W-M*2,ink=rgb(.08,.22,.17),muted=rgb(.28,.31,.29),paper=rgb(.97,.965,.95),revision=`${resource.code} · Revision ${resource.version}`;
let page,y;
function text(value,{size=11,font=regular,color=muted,x=M,width=C,line=15,gap=8}={}){
 let row='';for(const word of String(value).replace(/[–—]/g,'-').split(/\s+/)){const next=row?row+' '+word:word;if(font.widthOfTextAtSize(next,size)>width&&row){page.drawText(row,{x,y,size,font,color});y-=line;row=word;}else row=next;}
 if(row){page.drawText(row,{x,y,size,font,color});y-=line;}y-=gap;if(y<47)throw Error('Capability PDF content exceeds page area');
}
function title(value){for(const line of value.split('\n'))text(line,{size:27,font:bold,color:ink,line:31,gap:0});y-=15;}
function heading(value){y-=7;text(value,{size:13,font:bold,color:ink,line:17,gap:5});}
function link(label,url,{x=M,size=10}={}){
 const baseline=y;text(label,{size,color:ink,x,line:14,gap:3});
 page.drawLine({start:{x,y:baseline-2},end:{x:x+regular.widthOfTextAtSize(label,size),y:baseline-2},color:ink,thickness:.45});
 const annotation=pdf.context.obj({Type:'Annot',Subtype:'Link',Rect:[x,baseline-2,x+regular.widthOfTextAtSize(label,size),baseline+size+2],Border:[0,0,0],A:{Type:'Action',S:'URI',URI:PDFString.of(url)}});page.node.addAnnot(pdf.context.register(annotation));
}
function start(number){page=pdf.addPage([W,H]);page.drawRectangle({x:0,y:0,width:W,height:H,color:paper});y=H-45;text('ZENITH PORCELAIN',{size:12,font:bold,color:ink,gap:18});page.drawLine({start:{x:M,y:35},end:{x:W-M,y:35},color:rgb(.75,.78,.75),thickness:.6});page.drawText(`${revision} | Facts reviewed ${company.reviewed}`,{x:M,y:22,size:8,font:regular,color:muted});page.drawText(`${number} / 2`,{x:W-M-19,y:22,size:8,font:regular,color:muted});}
start(1);title('From selected slab\nto finished component.');text(company.descriptionEn,{size:11,line:16,gap:9});
heading('Fabrication scope');for(const service of company.services)text('• '+service.en,{size:10.7,line:14,gap:2});
heading('Production capabilities');text(company.equipment.join(' · '),{size:10.7,line:15,gap:7});
heading('Measurement, installation and shipping');text(company.scope.en,{size:10.7,line:15,gap:8});
heading('Prepare a project brief');text('Send the destination, component type, quantity, dimensions, drawings, selected slab and requested date. Confirm supports, cut-outs, sample approval, packing, transport, unloading and installation responsibilities in the written proposal.',{size:10.7,line:15,gap:4});link('Prepare an export or OEM enquiry','https://zenithporcelain.com/en/export-oem');text('The website prepares an enquiry for WhatsApp; you complete the sending step. This profile is not a quotation, product certificate or warranty.',{size:9.2,line:12,gap:0});
start(2);title('Company identity\nand visiting information.');text(company.organization.legalName,{size:10.6,font:bold,color:ink,line:15,gap:3});
for(const field of company.organization.identifier)text(`${field.propertyID==='Ticaret Sicil No'?'Trade registry':field.propertyID}: ${field.value}`,{size:10.3,line:14,gap:0});text(`Initial registration: ${company.organization.foundingDate}`,{size:10.3,line:14,gap:7});heading('Four locations in Türkiye');text(company.visitingHours.en,{size:10.7,line:15,gap:10});
const top=y;
for(let i=0;i<locationIds.length;i++){
 const id=locationIds[i],loc=companyLocation(id),x=M+(i%2)*(C/2+10);y=top-Math.floor(i/2)*126;
 text(locationDetails[id].en,{x,width:C/2-14,size:12,font:bold,color:ink,line:15,gap:5});text(`${loc.address.streetAddress}, ${'postalCode' in loc.address?loc.address.postalCode+' ':''}${loc.address.addressLocality} / ${loc.address.addressRegion}, Türkiye`,{x,width:C/2-14,size:10.3,line:14,gap:5});link('Location and visit details','https://zenithporcelain.com'+locationHref(id,true),{x,size:9.5});
}
y=top-258;text(`The former ${company.formerFactory.addressLabel} factory location is permanently closed. Confirm your visit, sample availability and public-holiday hours before travelling.`,{size:10.2,line:14,gap:6});heading('Project contact');text(`Telephone: ${company.organization.telephone}   |   WhatsApp: ${company.whatsapp}`,{size:10.5,line:15,gap:2});link(company.organization.email,`mailto:${company.organization.email}`);link('Current company profile and legal identity','https://zenithporcelain.com/en/company-profile');text(company.warranty.en,{size:9.5,line:13,gap:0});
pdf.setTitle(resource.title);pdf.setAuthor(company.organization.name);pdf.setSubject(`${revision}; company facts reviewed ${company.reviewed}`);pdf.setCreator('Zenith Porcelain company-data build');pdf.setProducer('pdf-lib');pdf.setCreationDate(new Date(company.reviewed+'T00:00:00Z'));pdf.setModificationDate(new Date(company.reviewed+'T00:00:00Z'));pdf.catalog.set(PDFName.of('Lang'),PDFString.of('en'));
const bytes=await pdf.save();await writeFile('public'+resource.pdf,bytes);await mkdir('qa',{recursive:true});await writeFile('qa/capability-pdf-manifest.json',JSON.stringify({url:resource.pdf,revision,pages:2,reviewed:company.reviewed,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')},null,2)+'\n');console.log('Generated capability PDF from shared company data:',bytes.length,'bytes');
