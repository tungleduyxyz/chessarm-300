import * as T from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import fs from 'node:fs'
globalThis.FileReader=class{async readAsArrayBuffer(b){this.result=await b.arrayBuffer();this.onloadend()}}
let src=fs.readFileSync('assembly.js','utf8')
let scene=Function('T',src+';return scene')(T)
let bin=await new GLTFExporter().parseAsync(scene,{binary:true})
fs.writeFileSync('Mechanics.glb',Buffer.from(bin))
