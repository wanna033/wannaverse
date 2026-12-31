import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, doc, getDoc, runTransaction, serverTimestamp } from 'firebase/firestore';

export function createClient(config) {
  const app = initializeApp(config);
  const auth = getAuth(app);
  const db = getFirestore(app);
  const provider = new GoogleAuthProvider();
  const mapUser = user => user && ({
    id: user.uid, email: user.email, user_metadata: { full_name: user.displayName }
  });
  return {
    auth: {
      onAuthStateChange(callback) {
        return onAuthStateChanged(auth, user => callback(user ? 'SIGNED_IN' : 'SIGNED_OUT', user ? {user:mapUser(user)} : null));
      },
      async signInWithOAuth() {
        try { await signInWithPopup(auth, provider); return {error:null}; }
        catch (error) { return {error}; }
      },
      async signOut() {
        try { await signOut(auth); return {error:null}; }
        catch (error) { return {error}; }
      }
    },
    from() {
      let id, version, operation = 'read', value;
      const query = {
        select() { return query; },
        eq(key, val) { if (key === 'user_id') id = val; if (key === 'version') version = val; return query; },
        insert(v) { operation = 'insert'; value = v; id = v.user_id; return query; },
        update(v) { operation = 'update'; value = v; return query; },
        single() { return execute(); },
        maybeSingle() { return execute(); }
      };
      async function execute() {
        try {
          const ref = doc(db, 'reading_profiles', id);
          if (operation === 'read') {
            const snapshot = await getDoc(ref);
            return {data:snapshot.exists() ? snapshot.data() : null, error:null};
          }
          return await runTransaction(db, async transaction => {
            const snapshot = await transaction.get(ref);
            if (operation === 'insert' && snapshot.exists()) return {error:{code:'23505'}};
            if (operation === 'update' && (!snapshot.exists() || snapshot.data().version !== version)) return {data:null,error:null};
            const next = {payload:JSON.parse(JSON.stringify(value.payload)), version:value.version, updatedAt:serverTimestamp()};
            transaction.set(ref, next);
            return {data:{version:next.version},error:null};
          });
        } catch (error) { return {error}; }
      }
      return query;
    }
  };
}
