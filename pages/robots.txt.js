export async function getServerSideProps({req,res}) {
 const configured=process.env.NEXT_PUBLIC_SITE_URL;
 const host=req.headers['x-forwarded-host']||req.headers.host||'localhost:3000';
 const proto=req.headers['x-forwarded-proto']||'https';
 const origin=(configured||`${proto}://${host}`).replace(/\/$/,'');
 const isProduction=Boolean(configured)&&origin===`${proto}://${host}`;
 const lines=isProduction?['User-agent: *','Allow: /',`Sitemap: ${origin}/sitemap.xml`]:['User-agent: *','Disallow: /'];
 res.setHeader('Content-Type','text/plain; charset=utf-8');
 res.setHeader('Cache-Control','public, max-age=0, s-maxage=600');
 res.write(lines.join('\n')+'\n');res.end();
 return {props:{}};
}
export default function Robots(){return null}
