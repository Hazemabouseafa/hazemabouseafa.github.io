import {copyFileSync} from 'node:fs'
const files={
 'gsap.js':'gsap/dist/gsap.min.js',
 'scroll.js':'gsap/dist/ScrollTrigger.min.js',
 'icons.js':'lucide/dist/umd/lucide.min.js',
 'leaflet.js':'leaflet/dist/leaflet.js',
 'leaflet.css':'leaflet/dist/leaflet.css',
 'three.core.js':'three/build/three.core.js',
 'alex.woff2':'@fontsource-variable/alexandria/files/alexandria-arabic-wght-normal.woff2',
 'numbers.woff2':'@fontsource-variable/cairo/files/cairo-latin-wght-normal.woff2',
 'font.woff2':'@fontsource-variable/cairo/files/cairo-arabic-wght-normal.woff2'
}
for(const [dest,src] of Object.entries(files))copyFileSync('node_modules/'+src,'public/highspeed/'+dest)
