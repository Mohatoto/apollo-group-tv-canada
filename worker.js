export default {
 async fetch(request,env){
 const url=new URL(request.url)
   const response=await env.ASSETS.fetch(request)
   const headers=new Headers(response.headers)
   headers.set('X-Content-Type-Options','nosniff')
   headers.set('Referrer-Policy','strict-origin-when-cross-origin')
   headers.set('X-Frame-Options','SAMEORIGIN')
   headers.set('X-Site-Release','standalone-1')
   if(url.hostname.endsWith('.workers.dev')) headers.set('X-Robots-Tag','noindex')
   return new Response(response.body,{status:response.status,headers})
  }
}