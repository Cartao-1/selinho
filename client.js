// Cria o cliente Supabase único usado por todas as páginas.
(function () {
  const C = window.SELINHO || {};
  const ok = C.SUPABASE_URL && C.SUPABASE_ANON_KEY && !/COLE_AQUI/.test(C.SUPABASE_URL + C.SUPABASE_ANON_KEY);
  window.supaConfigured = !!ok;
  window.supa = ok && window.supabase
    ? window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
      })
    : null;
  if (!window.supa) {
    document.addEventListener("DOMContentLoaded", function () {
      const d = document.createElement("div");
      d.style.cssText = "position:fixed;z-index:9999;left:0;right:0;top:0;padding:12px 16px;background:#b3261e;color:#fff;font:600 14px system-ui;text-align:center";
      d.textContent = "Falta configurar o Supabase: edite config.js com a URL e a chave anon do seu projeto.";
      document.body.appendChild(d);
    });
  }
})();
