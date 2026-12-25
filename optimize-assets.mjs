import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {dedup,prune,weld,simplify,textureCompress,meshopt,quantize} from '@gltf-transform/functions';
import {MeshoptEncoder,MeshoptDecoder,MeshoptSimplifier} from 'meshoptimizer';
import sharp from 'sharp';
import fs from 'node:fs';
await Promise.all([MeshoptEncoder.ready,MeshoptDecoder.ready,MeshoptSimplifier.ready]);
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder});
for(let name of ['vita','shino','fumi']){
 const inFile='assets-source/'+name+'.glb';const doc=await io.read(inFile);for(const mesh of doc.getRoot().listMeshes())for(const prim of mesh.listPrimitives())for(const target of [...prim.listTargets()]){prim.removeTarget(target);target.dispose()}
 for(const mesh of doc.getRoot().listMeshes())mesh.setWeights([]);
 for(const node of doc.getRoot().listNodes())node.setWeights([]);
 await doc.transform(dedup(),prune(),weld(),simplify({simplifier:MeshoptSimplifier,ratio:.5,error:.008}),textureCompress({encoder:sharp,targetFormat:'webp',resize:[384,384],quality:82}),dedup(),prune(),meshopt({encoder:MeshoptEncoder,level:'medium'}));
 await io.write('public/models/'+name+'.glb',doc);console.log(name,fs.statSync('public/models/'+name+'.glb').size);
}
