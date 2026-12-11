(() => {
  // Reuse original controls without sharing saved entries with the source classrooms.
  for(const method of ['getItem','setItem','removeItem']){
    const unwrapped=Storage.prototype[method];
    Storage.prototype[method]=function(k,...args){
      const key=String(k);
      const scoped=this===window.localStorage && !key.startsWith('room_ok:') && key!=='dubaero_owner' ? 'shinmasan-lab:'+key:key;
      return unwrapped.call(this,scoped,...args);
    };
  }
})();
