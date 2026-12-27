const d={time:'Siklus',quality:'MEDIUM',master:.8,effects:.8,ambience:.5,sens:1,fov:105,tilt:15,shake:1,sky:'sky1',intro:false,money:300,up:{motor:0,battery:0,stability:0,signal:0,frame:0}};
let s={};try{s=JSON.parse(localStorage.getItem('fpv'))||{}}catch{}
export const save={...d,...s,up:{...d.up,...s.up}};
export const store=()=>{try{localStorage.setItem('fpv',JSON.stringify(save))}catch{}};
