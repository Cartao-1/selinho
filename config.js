// ═══════════════════════════════════════════════════════════════
//  CONFIGURAÇÃO — edite só este arquivo
//  Supabase → Project Settings → API → copie "Project URL" e a chave "anon public / publishable".
//  A chave anon PODE ficar no navegador: quem protege os dados é o RLS do schema.sql.
//  NUNCA coloque aqui a chave "service_role".
// ═══════════════════════════════════════════════════════════════
window.SELINHO = {
  SUPABASE_URL: "https://qqcpsfogzgaefsxlqwgn.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_qy5LxpxVgyxienRAMfKRmQ_6EJuXkEn",

  // Link de pagamento da assinatura (Kiwify, Hotmart, Mercado Pago, Stripe...).
  // Aparece quando o teste grátis acaba. Deixe "" para mostrar só o WhatsApp.
  CHECKOUT_URL: "",

  // true = o botão "Assinar" gera o link da InfinitePay sozinho e libera a conta ao pagar
  // (precisa das duas funções publicadas no Supabase: veja PASSO_A_PASSO_INFINITEPAY.md).
  AUTO_CHECKOUT: true,

  // Seu WhatsApp de suporte/vendas, só números com DDI. Ex: 5511999999999
  SUPPORT_WHATSAPP: "",
};
