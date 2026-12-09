(function(){
  const key='room_ok:/shinmasan/';
  let allowed=false;
  try{allowed=localStorage.getItem('dubaero_owner')==='1'||Number(localStorage.getItem(key))>Date.now();}catch{}
  if(!allowed){location.replace('/lectures/?room=shinmasan');return;}
  document.addEventListener('DOMContentLoaded',()=>{document.body.hidden=false;},{once:true});
})();
