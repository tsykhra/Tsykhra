// Если сети нет, выдаём только те общедоступные ресурсы, которые посетитель сохранил.
const key='whitehill-exhibit-1',base=self.registration.scope
const pack=['',...["apple-touch-icon.png","kreml-192.png","kreml-512.png","favicon.png","manifest.webmanifest","gate/excavation-2.png","gate/excavation-3.png","gate/excavation-4.png","gate/excavation-6.png","gate/excavation-7.png","gate/excavation-8.png","gate/excavation-9.png","gate/excavation-10.png","gate/excavation-11.png","gate/cracked.webp","gate/mud.webp","gate/stucco.webp","gate/stucco-n.webp","gate/base-sparse_grass.jpg","gate/base-aerial_grass_rock.jpg","gate/base-medieval_wood.jpg","gate/base-wood_trunk_wall.jpg","gate/base-thatch_roof_angled.jpg","gate/base-grass_ground.jpg","gate/base-gravel_road.jpg","gate/base-marble_cliff_02.jpg","gate/base-rock_face_03.jpg","gate/base-chalk.jpg","gate/loam.webp","gate/loam-n.webp","gate/turf.webp","gate/turf-n.webp","gate/timber.webp","gate/timber-n.webp","gate/roof.webp","gate/roof-n.webp","gate/panel.webp","gate/panel-n.webp","gate/moss.webp","gate/moss-n.webp","gate/fir.webp","gate/fir-n.webp","gate/day.sky.bin","gate/dawn.sky.bin","gate/morning.sky.bin","gate/cloud.sky.bin","gate/gold.sky.bin","gate/last.sky.bin","gate/sunset.sky.bin","gate/rain.sky.bin","gate/july.sky.bin","gate/pink.sky.bin","gate/belfast.sky.bin","gate/ember.sky.bin","gate/night.sky.bin","gate/city-day.light.bin?l=0c93344113","gate/city-dawn.light.bin?l=8f39ab711c","gate/city-morning.light.bin?l=f064f8b671","gate/city-cloud.light.bin?l=086e5ac46b","gate/city-gold.light.bin?l=fa92214633","gate/city-last.light.bin?l=6dd3fbe582","gate/city-sunset.light.bin?l=7e522fee5b","gate/city-rain.light.bin?l=486e1b1933","gate/city-july.light.bin?l=8d43cbbe9a","gate/city-pink.light.bin?l=2a709dbcb3","gate/city-belfast.light.bin?l=eeaeb170cf","gate/city-ember.light.bin?l=f2d054a6d4","gate/city-night.light.bin?l=da7b869028","gate/city-fire.light.bin?l=b9148c0451","gate/city-candle.light.bin?l=5039c1647c","gate/city-mix.light.bin?l=b0978f6aaf","gate/city-altar.light.bin?l=2e0596c386"]].map(name=>new URL(name,base).href)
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
