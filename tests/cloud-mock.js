// Browser-only fake for exercising the account UI without real credentials.
(() => {
  const rows = {}, listeners = [];
  const session = id => id ? { user:{ id, email:id+'@example.test', user_metadata:{full_name:id} } } : null;
  const emit = id => listeners.forEach(fn => fn('SIGNED_IN', session(id)));
  window.__cloudMock = { rows, emit };
  const auth = {
    onAuthStateChange(fn) { listeners.push(fn); setTimeout(() => fn('INITIAL_SESSION', null), 0); },
    async signInWithOAuth() { emit('alice'); return {error:null}; },
    async signOut() { emit(null); return {error:null}; }
  };
  function from() {
    let id, version, operation = 'read', value;
    const query = {
      select() { return query; },
      eq(key, val) { if (key === 'user_id') id = val; if (key === 'version') version = val; return query; },
      insert(v) { operation = 'insert'; value = v; id = v.user_id; return query; },
      update(v) { operation = 'update'; value = v; return query; },
      single() { return query; },
      maybeSingle() { return query; },
      then(resolve, reject) {
        let result;
        if (operation === 'insert') {
          if (rows[id]) result = {error:{code:'23505'}};
          else { rows[id] = structuredClone(value); result = {data:{version:1},error:null}; }
        } else if (operation === 'update') {
          if (!rows[id] || rows[id].version !== version) result = {data:null,error:null};
          else { Object.assign(rows[id],structuredClone(value)); result = {data:{version:value.version},error:null}; }
        } else result = {data:rows[id] ? structuredClone(rows[id]) : null,error:null};
        return Promise.resolve(result).then(resolve,reject);
      }
    };
    return query;
  }
  window.WannaFirebaseAdapter = { createClient: () => ({auth,from}) };
})();
