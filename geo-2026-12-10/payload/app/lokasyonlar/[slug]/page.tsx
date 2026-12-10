import {notFound} from 'next/navigation';
import LocationDetail from '../../components/location-detail';
import {locationIds,locationDetails,locationIdFromSlug,locationMetadata} from '../../location-pages';
export const dynamicParams=false;
export function generateStaticParams(){return locationIds.map(id=>({slug:locationDetails[id].trSlug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const id=locationIdFromSlug(slug,false);if(!id)notFound();return locationMetadata(id,false);}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const id=locationIdFromSlug(slug,false);if(!id)notFound();return <LocationDetail id={id} en={false}/>;}
