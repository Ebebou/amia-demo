// Aperçu seulement, jamais sur le site : aucun serveur ici, la réponse à une commande est donc simulée.
const vrai = window.fetch.bind(window);
window.fetch = async (u, o) => {
  if (!String(u).includes('api/commande.php')) return vrai(u, o);
  await new Promise((r) => setTimeout(r, 900));
  const { quantite } = JSON.parse(o.body), prix = Number(document.getElementById('page').dataset.prix);
  return new Response(JSON.stringify({ numero: '0001', quantite, total: quantite * prix }), { status: 201 });
};
