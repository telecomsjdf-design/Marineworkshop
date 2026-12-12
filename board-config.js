/* Leaderboard settings. Safe to edit on GitHub.
   Option A (more reliable): paste a Supabase project URL and public "anon" key, then run supabase.sql once.
   Option B (no account): leave blank. Scores then sync through the open Gun network using the peers below. */
window.BOARD_CFG={
  supabaseUrl:'',
  supabaseKey:'',
  peers:['https://gun-manhattan.herokuapp.com/gun','https://peer.wallie.io/gun','https://relay.peer.ooo/gun']
};
