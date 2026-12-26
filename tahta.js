// Kamış tahtası: köprüde yemli tutarken küpeşteye iple bağlanır, kamış V çentiğine dayanır. Ölçü ve bağlanış kullanıcının fotoğraflarından.
import {birlestir} from './birlestir.js';
export function tahta({T,V,mt,doku,Z=-.54,Y=1.12}){const g=new T.Group(),cam9=doku(mt([.64,.45,.24],.74),26,.0014,[1,1,1],"diffuseColor.rgb*=.80+.34*fb(vec3(vO.x*46.,vO.y*46.,vO.z*5.));diffuseColor.rgb*=mix(1.,.62,smoothstep(.66,.74,fb(vO*vec3(20.,20.,9.)+2.)));"),M=(q,m,x=0,y=0,z=0)=>{const o=new T.Mesh(q,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o};
 // yatay parça: arkası çatal, öne doğru genişler
 const s=new T.Shape([[-.043,-.20],[.043,-.20],[.034,.21],[.017,.21],[0,.145],[-.017,.21],[-.034,.21]].map(p=>new T.Vector2(...p)));const pl=new T.ExtrudeGeometry(s,{depth:.020,bevelEnabled:true,bevelSize:.0014,bevelThickness:.0014,bevelSegments:1});pl.rotateX(Math.PI/2);M(pl,cam9,0,.022,0);
 // dik parça: V çentik
 const d=new T.Shape([[-.045,-.012],[.045,-.012],[.047,.165],[.029,.165],[0,.085],[-.029,.165],[-.047,.165]].map(p=>new T.Vector2(...p)));M(new T.ExtrudeGeometry(d,{depth:.018,bevelEnabled:true,bevelSize:.0014,bevelThickness:.0014,bevelSegments:1}),cam9,0,.012,-.219);
 const bl=M(new T.BoxGeometry(.05,.022,.028),cam9,0,.032,-.186);bl.rotation.y=.05;
 // ip: tahtayı küpeşteye iki yerden sarar, ucu aşağı sarkar
 const ipm=mt([.030,.075,.082],.85),ip=(L,r=.0032)=>M(new T.TubeGeometry(new T.CatmullRomCurve3(L.map(p=>V(...p)),false,"catmullrom",.18),L.length*8,r,6),ipm);
 ip([[-.05,.026,-.165],[.05,.027,-.160],[.055,.0,-.10],[.052,-.072,-.075],[.02,-.078,.06],[-.045,-.072,.068],[-.05,.0,.085],[-.046,.027,.075],[.044,.028,.062],[.050,-.01,.070],[.046,-.09,.075],[.049,-.20,.078],[.043,-.265,.076]]);ip([[-.046,.026,.055],[.046,.027,.082],[.05,-.03,.088],[.0,-.08,.080],[-.052,-.03,.092],[-.046,.024,.088]]);
 const k=M(new T.TorusKnotGeometry(.0065,.0026,40,6,2,3),mt([.42,.03,.02],.6),.043,-.268,.076);k.scale.y=1.6;
 // el bezi
 const b=new T.CylinderGeometry(.012,.088,.21,40,16,true),a=b.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),u=(.105-y)/.21,t=Math.atan2(z,x),q=1+u*(.30*Math.sin(t*5+u*2)+.15*Math.sin(t*9+1.3));a.setXYZ(i,x*q,y-(.045*Math.sin(t*2+.6)+.02*Math.sin(t*5))*u,z*q*.62)}b.computeVertexNormals();const bez=doku(mt([.60,.63,.66],.96,0,{side:T.DoubleSide}),70,.005);M(b,bez,-.05,-.27,.115);ip([[-.045,.02,.082],[-.052,-.06,.11],[-.05,-.165,.115]],.0026);
 g.position.set(.22,Y,Z);
 // kamışın dayandığı duruş: V çentiğinin dibi ile arka çatal
 birlestir(T,g);const eg=.185;return{g,egim:eg,yer:V(.22,Y+.115-Math.tan(eg)*.50+.012,Z-.21+.50)}}
