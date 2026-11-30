// Couche de données : Supabase si configuré, sinon mode démonstration (localStorage).
(function () {
  const C = window.CONFIG;
  const configure = !!(C.supabaseUrl && C.supabaseKey);
  const TAILLE_MAX_CV = 5 * 1024 * 1024;
  const TYPES_CV = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];

  function verifierCV(f) {
    if (!f) throw new Error("Veuillez joindre votre CV.");
    if (f.size > TAILLE_MAX_CV) throw new Error("Le CV dépasse 5 Mo.");
    const ext = (f.name.split(".").pop() || "").toLowerCase();
    if (!TYPES_CV.includes(f.type) && !["pdf", "doc", "docx"].includes(ext)) throw new Error("Format accepté : PDF ou Word (.doc, .docx).");
  }

  // ---------------- Supabase ----------------
  function apiSupabase() {
    const sb = window.supabase.createClient(C.supabaseUrl, C.supabaseKey);
    const ok = ({ data, error }) => { if (error) throw new Error(error.message); return data; };
    return {
      mode: "supabase",
      async listerOffres({ toutes = false } = {}) {
        let q = sb.from("hg_offres").select("*").order("created_at", { ascending: false });
        if (!toutes) q = q.eq("publiee", true);
        const data = ok(await q);
        if (toutes) return data;
        const auj = new Date().toISOString().slice(0, 10);
        return data.filter((o) => !o.date_limite || o.date_limite >= auj);
      },
      async enregistrerOffre(o) {
        const champs = { titre: o.titre, service: o.service, type_contrat: o.type_contrat, lieu: o.lieu, description: o.description, profil: o.profil, date_limite: o.date_limite || null, publiee: !!o.publiee };
        if (o.id) return ok(await sb.from("hg_offres").update(champs).eq("id", o.id).select().single());
        return ok(await sb.from("hg_offres").insert(champs).select().single());
      },
      async supprimerOffre(id) { ok(await sb.from("hg_offres").delete().eq("id", id)); },
      async deposerCandidature(d, fichier) {
        verifierCV(fichier);
        const nomPropre = fichier.name.normalize("NFD").replace(/[^\w.-]+/g, "_").slice(-80);
        const chemin = `${crypto.randomUUID()}/${nomPropre}`;
        ok(await sb.storage.from("hg-cv").upload(chemin, fichier, { contentType: fichier.type || undefined, upsert: false }));
        const ref = ok(await sb.rpc("hg_deposer_candidature", {
          p_offre_id: d.offre_id || null, p_nom: d.nom, p_prenom: d.prenom, p_email: d.email,
          p_telephone: d.telephone, p_poste_souhaite: d.poste_souhaite || null, p_message: d.message || null, p_cv_path: chemin
        }));
        return { reference: ref };
      },
      async suivreCandidature(reference, email) {
        const data = ok(await sb.rpc("hg_suivre_candidature", { p_reference: reference.trim().toUpperCase(), p_email: email.trim().toLowerCase() }));
        return data;
      },
      async listerCandidatures() {
        return ok(await sb.from("hg_candidatures").select("*, offres:hg_offres(titre), statut_historique:hg_statut_historique(statut, message, created_at)").order("created_at", { ascending: false }));
      },
      async changerStatut(id, statut, message) {
        ok(await sb.rpc("hg_changer_statut", { p_id: id, p_statut: statut, p_message: message || null }));
      },
      async lienCV(chemin) {
        const data = ok(await sb.storage.from("hg-cv").createSignedUrl(chemin, 600));
        return data.signedUrl;
      },
      async envoyerRdv(d) {
        ok(await sb.from("hg_rendez_vous").insert({ nom: d.nom, telephone: d.telephone, email: d.email || null, service: d.service, date_souhaitee: d.date_souhaitee || null, motif: d.motif || null }));
      },
      async listerRdv() { return ok(await sb.from("hg_rendez_vous").select("*").order("created_at", { ascending: false })); },
      async marquerRdv(id, traite) { ok(await sb.from("hg_rendez_vous").update({ traite }).eq("id", id)); },
      async connexion(email, mdp) {
        ok(await sb.auth.signInWithPassword({ email, password: mdp }));
        const estAdmin = ok(await sb.rpc("hg_est_admin"));
        if (!estAdmin) { await sb.auth.signOut(); throw new Error("Ce compte n'a pas les droits d'administration."); }
      },
      async deconnexion() { await sb.auth.signOut(); },
      async session() {
        const { data } = await sb.auth.getSession();
        if (!data.session) return null;
        const { data: estAdmin } = await sb.rpc("hg_est_admin");
        return estAdmin ? data.session.user : null;
      }
    };
  }

  // ---------------- Démonstration ----------------
  function apiDemo() {
    const lire = (k, def) => { try { return JSON.parse(localStorage.getItem("lg_" + k)) ?? def; } catch { return def; } };
    const ecrire = (k, v) => { try { localStorage.setItem("lg_" + k, JSON.stringify(v)); } catch (e) { throw new Error("Stockage du navigateur indisponible."); } };
    const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()));
    const ref = () => "LG-" + String(new Date().getFullYear()).slice(2) + "-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const pause = (ms = 350) => new Promise((r) => setTimeout(r, ms));
    const ilYa = (j) => new Date(Date.now() - j * 864e5).toISOString();
    const dansJ = (j) => new Date(Date.now() + j * 864e5).toISOString().slice(0, 10);

    if (!lire("init")) {
      // Offres d'EXEMPLE pour la démonstration uniquement — à remplacer par les vraies offres.
      ecrire("offres", [
        { id: uid(), titre: "Infirmier(ère) — EXEMPLE", service: "Hospitalisation", type_contrat: "CDD", lieu: "Muanda (La Grâce Ville)", description: "Offre fictive de démonstration.\nDécrivez ici les missions du poste.", profil: "Diplôme requis, expérience souhaitée, qualités attendues…", date_limite: dansJ(30), publiee: true, created_at: ilYa(3) },
        { id: uid(), titre: "Technicien(ne) de laboratoire — EXEMPLE", service: "Laboratoire", type_contrat: "CDI", lieu: "Muanda", description: "Offre fictive de démonstration.", profil: "Profil recherché…", date_limite: dansJ(20), publiee: true, created_at: ilYa(6) },
        { id: uid(), titre: "Sage-femme — EXEMPLE", service: "Maternité", type_contrat: "CDI", lieu: "Muanda", description: "Offre fictive de démonstration.", profil: "Profil recherché…", date_limite: dansJ(45), publiee: true, created_at: ilYa(10) },
        { id: uid(), titre: "Agent d'accueil — EXEMPLE (brouillon)", service: "Réception", type_contrat: "Stage", lieu: "Muanda", description: "Brouillon non publié.", profil: "", date_limite: null, publiee: false, created_at: ilYa(1) }
      ]);
      ecrire("candidatures", []);
      ecrire("rdv", []);
      ecrire("init", true);
    }

    return {
      mode: "demo",
      async listerOffres({ toutes = false } = {}) {
        await pause(150);
        const auj = new Date().toISOString().slice(0, 10);
        const o = lire("offres", []).sort((a, b) => b.created_at.localeCompare(a.created_at));
        return toutes ? o : o.filter((x) => x.publiee && (!x.date_limite || x.date_limite >= auj));
      },
      async enregistrerOffre(o) {
        await pause();
        const liste = lire("offres", []);
        if (o.id) { const i = liste.findIndex((x) => x.id === o.id); liste[i] = { ...liste[i], ...o }; }
        else liste.push({ ...o, id: uid(), created_at: new Date().toISOString() });
        ecrire("offres", liste);
      },
      async supprimerOffre(id) { ecrire("offres", lire("offres", []).filter((x) => x.id !== id)); },
      async deposerCandidature(d, fichier) {
        verifierCV(fichier);
        await pause(700);
        const offre = lire("offres", []).find((o) => o.id === d.offre_id);
        const c = {
          id: uid(), reference: ref(), offre_id: d.offre_id || null, offres: offre ? { titre: offre.titre } : null,
          nom: d.nom, prenom: d.prenom, email: d.email.trim().toLowerCase(), telephone: d.telephone,
          poste_souhaite: d.poste_souhaite || null, message: d.message || null, cv_path: fichier.name, statut: "recue",
          created_at: new Date().toISOString(),
          statut_historique: [{ statut: "recue", message: null, created_at: new Date().toISOString() }]
        };
        const liste = lire("candidatures", []); liste.push(c); ecrire("candidatures", liste);
        return { reference: c.reference };
      },
      async suivreCandidature(reference, email) {
        await pause();
        const c = lire("candidatures", []).find((x) => x.reference === reference.trim().toUpperCase() && x.email === email.trim().toLowerCase());
        if (!c) return null;
        return { reference: c.reference, prenom: c.prenom, poste: c.offres?.titre || c.poste_souhaite || "Candidature spontanée", statut: c.statut, created_at: c.created_at, historique: c.statut_historique };
      },
      async listerCandidatures() { await pause(150); return lire("candidatures", []).sort((a, b) => b.created_at.localeCompare(a.created_at)); },
      async changerStatut(id, statut, message) {
        const liste = lire("candidatures", []); const c = liste.find((x) => x.id === id);
        c.statut = statut; c.statut_historique.push({ statut, message: message || null, created_at: new Date().toISOString() });
        ecrire("candidatures", liste);
      },
      async lienCV() { return null; },
      async envoyerRdv(d) { await pause(500); const l = lire("rdv", []); l.push({ ...d, id: uid(), traite: false, created_at: new Date().toISOString() }); ecrire("rdv", l); },
      async listerRdv() { return lire("rdv", []).sort((a, b) => b.created_at.localeCompare(a.created_at)); },
      async marquerRdv(id, traite) { const l = lire("rdv", []); l.find((x) => x.id === id).traite = traite; ecrire("rdv", l); },
      async connexion(email, mdp) { await pause(); if (mdp !== "demo") throw new Error("Mode démonstration : utilisez le mot de passe « demo »."); sessionStorage.setItem("lg_admin", email); },
      async deconnexion() { sessionStorage.removeItem("lg_admin"); },
      async session() { const e = sessionStorage.getItem("lg_admin"); return e ? { email: e } : null; }
    };
  }

  // Base configurée mais bibliothèque non chargée (réseau) : on refuse plutôt que d'enregistrer en local.
  function apiIndisponible() {
    const err = async () => { throw new Error("Service momentanément indisponible. Vérifiez votre connexion et réessayez."); };
    return new Proxy({ mode: "indisponible", session: async () => null }, { get: (o, k) => (k in o ? o[k] : err) });
  }
  window.API = !configure ? apiDemo() : window.supabase ? apiSupabase() : apiIndisponible();
})();
