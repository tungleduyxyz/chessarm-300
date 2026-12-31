import fs from 'node:fs'
const read=p=>fs.readFileSync(p,'utf8')
fs.writeFileSync('Review.html',read('viewer.in.html').replace('/*SOURCE*/',()=> '/*'+read('node_modules/three/LICENSE')+'*/\nconst T={};(function(exports){'+read('node_modules/three/build/three.cjs')+'})(T);\n'+read('assembly.js')+'\nconst plan='+JSON.stringify(read('PLAN.md'))))
