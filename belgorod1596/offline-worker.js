// Если сети нет, выдаём только те общедоступные ресурсы, которые посетитель сохранил.
const key='whitehill-exhibit-1',base=self.registration.scope
const pack=['',...["apple-touch-icon.png","kreml-192.png","kreml-512.png","favicon.png","manifest.webmanifest","gate/excavation-2.png","gate/excavation-3.png","gate/excavation-4.png","gate/excavation-6.png","gate/excavation-7.png","gate/excavation-8.png","gate/excavation-9.png","gate/excavation-10.png","gate/excavation-11.png","gate/cracked.webp","gate/mud.webp","gate/stucco.webp","gate/stucco-n.webp","gate/base-sparse_grass.jpg","gate/base-aerial_grass_rock.jpg","gate/base-medieval_wood.jpg","gate/base-wood_trunk_wall.jpg","gate/base-thatch_roof_angled.jpg","gate/base-grass_ground.jpg","gate/base-gravel_road.jpg","gate/base-marble_cliff_02.jpg","gate/base-rock_face_03.jpg","gate/base-chalk.jpg","gate/loam.webp","gate/loam-n.webp","gate/turf.webp","gate/turf-n.webp","gate/timber.webp","gate/timber-n.webp","gate/roof.webp","gate/roof-n.webp","gate/panel.webp","gate/panel-n.webp","gate/moss.webp","gate/moss-n.webp","gate/fir.webp","gate/fir-n.webp","gate/day.sky.bin","gate/dawn.sky.bin","gate/morning.sky.bin","gate/cloud.sky.bin","gate/gold.sky.bin","gate/last.sky.bin","gate/sunset.sky.bin","gate/rain.sky.bin","gate/july.sky.bin","gate/pink.sky.bin","gate/belfast.sky.bin","gate/ember.sky.bin","gate/night.sky.bin","gate/city-day.light.bin?l=5116104245","gate/city-dawn.light.bin?l=7a17342337","gate/city-morning.light.bin?l=fec9f94f8b","gate/city-cloud.light.bin?l=9d143f4f78","gate/city-gold.light.bin?l=80ed33e564","gate/city-last.light.bin?l=b2fb408a3b","gate/city-sunset.light.bin?l=585b86b308","gate/city-rain.light.bin?l=f98fcceb56","gate/city-july.light.bin?l=3dc12635d7","gate/city-pink.light.bin?l=ace6a95631","gate/city-belfast.light.bin?l=8130b77f82","gate/city-ember.light.bin?l=ad3cdf064c","gate/city-night.light.bin?l=99c3c64c8b","gate/city-fire.light.bin?l=e6cbb14dbb","gate/city-candle.light.bin?l=bef9754d21","gate/city-mix.light.bin?l=7328e5c96a"]].map(name=>new URL(name,base).href)
self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',ev=>ev.waitUntil(self.clients.claim()))
self.addEventListener('fetch',ev=>{
 const req=ev.request
 if(req.method!=='GET'||(req.mode!=='navigate'&&(req.cache==='no-store'||req.cache==='reload')))return
 const url=new URL(req.url)
 if(url.origin!==location.origin)return
 const addr=req.mode==='navigate'&&url.pathname===new URL(base).pathname?base:url.href
 if(!pack.includes(addr))return
 ev.respondWith((async()=>{
  try{return await fetch(req)}
  catch(e){
   const record=await (await caches.open(key)).match(addr)
   if(record)return record
   throw e
  }
 })())
})
