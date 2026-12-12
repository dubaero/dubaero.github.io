(function(){
  const key='room_ok:/shinmasan/';
  let allowed=false;
  try{allowed=localStorage.getItem('dubaero_owner')==='1'||Number(localStorage.getItem(key))>Date.now();}catch{}
  // Temporary open entrance for today's Shinmasan class only (Korean time).
  if(!allowed&&['/shinmasan/','/shinmasan/index.html'].includes(location.pathname)){
    const closesAt=Date.parse('2026-12-12T13:00:00+09:00');
    if(Date.now()<closesAt){
      try{localStorage.setItem(key,String(closesAt));allowed=true;}catch{}
    }
  }
  if(!allowed){location.replace('/lectures/?room=shinmasan');return;}
  document.addEventListener('DOMContentLoaded',()=>{document.body.hidden=false;},{once:true});
})();
