function escapeXml(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
export async function getServerSideProps({req,res}) {
 const configured=process.env.NEXT_PUBLIC_SITE_URL;
 const host=req.headers['x-forwarded-host']||req.headers.host||'localhost:3000';
 const proto=req.headers['x-forwarded-proto']||'https';
 const origin=(configured||`${proto}://${host}`).replace(/\/$/,'');
 const xml=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escapeXml(origin+'/')}</loc></url></urlset>`;
 res.setHeader('Content-Type','application/xml; charset=utf-8');
 res.setHeader('Cache-Control','public, max-age=0, s-maxage=3600');
 res.write(xml);res.end();
 return {props:{}};
}
export default function Sitemap(){return null}
