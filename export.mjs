import * as T from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import fs from 'node:fs'
globalThis.FileReader=class{async readAsArrayBuffer(b){this.result=await b.arrayBuffer();this.onloadend()}}
let src=fs.readFileSync('assembly.js','utf8')
let scene=Function('T',src+';return scene')(T)
const meshes=new Map()
scene.traverse(o=>{
 if(!o.isMesh)return
 let key=JSON.stringify([o.geometry.type,o.geometry.parameters],(k,v)=>k==='uuid'?undefined:v)
 if(meshes.has(key))o.geometry=meshes.get(key)
 else meshes.set(key,o.geometry)
})
let bin=await new GLTFExporter().parseAsync(scene,{binary:true})
fs.writeFileSync('Mechanics.glb',Buffer.from(bin))
