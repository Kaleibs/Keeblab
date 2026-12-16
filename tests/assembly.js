()=>{
  const save=st,results={};
  try{
    st=cloneSt(DEFAULT);
    Object.assign(st,{mode:"3d",view:"switches",std:"iso",size:"65",stab:"plate"});
    build3D();finishAssembly();
    const deck=K3.parts.deck,stabs=K3.stabG;
    const commit=()=>{clearTimeout(K3.pending);K3.pending=0;build3D()};
    st.sw=BASE_SW[0];commit();
    let a=K3.asm;
    results.switches=a?.mode==="switches"&&a.sw.length>0&&!a.st.length&&!a.caps.length&&
      K3.parts.deck===deck&&stabs===K3.stabG;
    a.s=performance.now()-225;stepAsm();
    const {im,rest}=a.sw[0],arr=im.instanceMatrix.array;
    results.midFlight=arr.some((v,i)=>i%16===13&&arr[i+2]===1&&v>rest[i]+.1)&&arr.includes(0);
    // Interrumpir un montaje con otra selección del mismo tipo y luego cambiar los stabs.
    st.sw=BASE_SW[3];commit();
    const replacement=K3.asm,sw=K3.swInst;
    results.restarted=replacement!==a&&replacement.mode==="switches"&&replacement.s>a.s;
    st.stab="screw";commit();
    a=K3.asm;
    results.stabs=a?.mode==="stabs"&&a.st.length>0&&!a.sw.length&&!a.caps.length&&
      K3.swInst===sw&&K3.parts.deck===deck&&stabs!==K3.stabG&&
      replacement.sw.every(({im,rest})=>im.instanceMatrix.array.every((v,i)=>v===rest[i]));
    a.s=performance.now()-200;stepAsm();
    results.stabFlight=a.st.some(q=>q.g.visible&&q.g.position.y>q.y+.1);
    st.stabModel="durock_v2";commit();
    a=K3.asm;finishAssembly();
    results.settled=a.mode==="stabs"&&a.st.every(q=>q.g.visible&&q.g.position.y===q.y);
    st.view="caps";commit();finishAssembly();
    applyPack(GMK[0]);commit();
    a=K3.asm;
    results.caps=a?.mode==="caps"&&a.caps.length>50&&!a.sw.length&&!a.st.length;
    a.s=performance.now()-275;stepAsm();
    results.capFlight=a.caps.some(q=>q.o.visible&&q.o.position.y>q.y+.05)&&a.caps.some(q=>!q.o.visible);
    finishAssembly();
    results.aligned=a.caps.every(q=>q.o.visible&&q.o.position.y===q.y&&q.o.rotation.x===q.rx&&q.o.rotation.z===q.rz);
    return results
  }finally{st=save;render();clearTimeout(K3.pending);K3.pending=0;build3D();finishAssembly();emptyTrash()}
}
