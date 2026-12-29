// Blender eşyaları (blender/esya_film.py -> esya_aktar.py): kova, strafor, baba. Her biri tek ağ, tek malzeme; bir kez yüklenir.
const B={};
export const esyaGlb=(gl,ad)=>B[ad]??=gl.loadAsync(ad+".glb").then(g=>{let o;g.scene.traverse(q=>{if(q.isMesh)o=q});for(const k of["map","normalMap","roughnessMap"])if(o.material[k])o.material[k].anisotropy=8;if(ad=="kova"){o.material.color.setScalar(1.18);o.material.aoMapIntensity=.6}return{geo:o.geometry,mat:o.material}},e=>{delete B[ad];throw e});
