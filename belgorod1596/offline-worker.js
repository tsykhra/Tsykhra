// Если сети нет, выдаём только те общедоступные ресурсы, которые посетитель сохранил.
const key='whitehill-exhibit-1',base=self.registration.scope
const pack=['',...["apple-touch-icon.png","kreml-192.png","kreml-512.png","favicon.png","manifest.webmanifest","gate/excavation-2.png","gate/excavation-3.png","gate/excavation-4.png","gate/excavation-6.png","gate/excavation-7.png","gate/excavation-8.png","gate/excavation-9.png","gate/excavation-10.png","gate/excavation-11.png","gate/cracked.webp","gate/mud.webp","gate/stucco.webp","gate/stucco-n.webp","gate/base-sparse_grass.jpg","gate/base-aerial_grass_rock.jpg","gate/base-medieval_wood.jpg","gate/base-wood_trunk_wall.jpg","gate/base-thatch_roof_angled.jpg","gate/base-grass_ground.jpg","gate/base-gravel_road.jpg","gate/base-marble_cliff_02.jpg","gate/base-rock_face_03.jpg","gate/base-chalk.jpg","gate/loam.webp","gate/loam-n.webp","gate/turf.webp","gate/turf-n.webp","gate/timber.webp","gate/timber-n.webp","gate/roof.webp","gate/roof-n.webp","gate/panel.webp","gate/panel-n.webp","gate/moss.webp","gate/moss-n.webp","gate/fir.webp","gate/fir-n.webp","gate/day.sky.bin","gate/dawn.sky.bin","gate/morning.sky.bin","gate/cloud.sky.bin","gate/gold.sky.bin","gate/last.sky.bin","gate/sunset.sky.bin","gate/rain.sky.bin","gate/july.sky.bin","gate/pink.sky.bin","gate/belfast.sky.bin","gate/ember.sky.bin","gate/night.sky.bin","gate/city-day.light.bin?l=cdf2329c80","gate/city-dawn.light.bin?l=0f23281e26","gate/city-morning.light.bin?l=ef9ce2d6e2","gate/city-cloud.light.bin?l=e4c1d8b7c7","gate/city-gold.light.bin?l=229cb8873c","gate/city-last.light.bin?l=634dadcfbb","gate/city-sunset.light.bin?l=79105c3a50","gate/city-rain.light.bin?l=ec742d70be","gate/city-july.light.bin?l=be0307ec74","gate/city-pink.light.bin?l=a46945f8ef","gate/city-belfast.light.bin?l=8ea87633cf","gate/city-ember.light.bin?l=1d811508ff","gate/city-night.light.bin?l=3d4cf46d90","gate/city-fire.light.bin?l=4d6feb4360","gate/city-candle.light.bin?l=3185ffbdb8","gate/city-mix.light.bin?l=53614c17fe"]].map(name=>new URL(name,base).href)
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
