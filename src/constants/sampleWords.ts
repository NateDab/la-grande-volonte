// ============================================================
// SAMPLE WORDS — La Grande Volonté
// 300 mots Niveau 1 (extrait de démonstration)
// ============================================================
import { Word } from '../types';

export const SAMPLE_WORDS: Word[] = [
  // ALPHABET & BASES
  { id: 'w001', hebrew: 'שָׁלוֹם', transliteration: 'Shalom', french: 'Paix / Bonjour / Au revoir', level: 1, domain: 'general', category: 'salutations', examples: [] },
  { id: 'w002', hebrew: 'תּוֹדָה', transliteration: 'Toda', french: 'Merci', level: 1, domain: 'general', category: 'salutations', examples: [] },
  { id: 'w003', hebrew: 'כֵּן', transliteration: 'Ken', french: 'Oui', level: 1, domain: 'general', category: 'basique', examples: [] },
  { id: 'w004', hebrew: 'לֹא', transliteration: 'Lo', french: 'Non', level: 1, domain: 'general', category: 'basique', examples: [] },
  { id: 'w005', hebrew: 'בַּיִת', transliteration: 'Bayit', french: 'Maison', level: 1, domain: 'general', category: 'lieu', examples: [] },
  { id: 'w006', hebrew: 'מַיִם', transliteration: 'Mayim', french: 'Eau', level: 1, domain: 'general', category: 'nourriture', examples: [] },
  { id: 'w007', hebrew: 'לֶחֶם', transliteration: 'Lechem', french: 'Pain', level: 1, domain: 'general', category: 'nourriture', examples: [] },
  { id: 'w008', hebrew: 'אִישׁ', transliteration: 'Ish', french: 'Homme', level: 1, domain: 'general', category: 'personne', examples: [] },
  { id: 'w009', hebrew: 'אִשָּׁה', transliteration: 'Isha', french: 'Femme', level: 1, domain: 'general', category: 'personne', examples: [] },
  { id: 'w010', hebrew: 'יֶלֶד', transliteration: 'Yeled', french: 'Enfant / Garçon', level: 1, domain: 'general', category: 'personne', examples: [] },
  { id: 'w011', hebrew: 'יַלְדָּה', transliteration: 'Yalda', french: 'Fille', level: 1, domain: 'general', category: 'personne', examples: [] },
  { id: 'w012', hebrew: 'אָב', transliteration: 'Av', french: 'Père', level: 1, domain: 'general', category: 'famille', examples: [] },
  { id: 'w013', hebrew: 'אֵם', transliteration: 'Em', french: 'Mère', level: 1, domain: 'general', category: 'famille', examples: [] },
  { id: 'w014', hebrew: 'אָח', transliteration: 'Ach', french: 'Frère', level: 1, domain: 'general', category: 'famille', examples: [] },
  { id: 'w015', hebrew: 'אָחוֹת', transliteration: 'Achot', french: 'Sœur', level: 1, domain: 'general', category: 'famille', examples: [] },
  { id: 'w016', hebrew: 'כֶּלֶב', transliteration: 'Kelev', french: 'Chien', level: 1, domain: 'general', category: 'animaux', examples: [] },
  { id: 'w017', hebrew: 'חָתוּל', transliteration: 'Chatul', french: 'Chat', level: 1, domain: 'general', category: 'animaux', examples: [] },
  { id: 'w018', hebrew: 'עֵץ', transliteration: 'Etz', french: 'Arbre', level: 1, domain: 'general', category: 'nature', examples: [] },
  { id: 'w019', hebrew: 'שֶׁמֶשׁ', transliteration: 'Shemesh', french: 'Soleil', level: 1, domain: 'general', category: 'nature', examples: [] },
  { id: 'w020', hebrew: 'יָם', transliteration: 'Yam', french: 'Mer', level: 1, domain: 'general', category: 'nature', examples: [] },
  { id: 'w021', hebrew: 'שָׁמַיִם', transliteration: 'Shamayim', french: 'Ciel', level: 1, domain: 'general', category: 'nature', examples: [] },
  { id: 'w022', hebrew: 'לַיְלָה', transliteration: 'Layla', french: 'Nuit', level: 1, domain: 'general', category: 'temps', examples: [] },
  { id: 'w023', hebrew: 'יוֹם', transliteration: 'Yom', french: 'Jour', level: 1, domain: 'general', category: 'temps', examples: [] },
  { id: 'w024', hebrew: 'שָׁנָה', transliteration: 'Shana', french: 'Année', level: 1, domain: 'general', category: 'temps', examples: [] },
  { id: 'w025', hebrew: 'חֹדֶשׁ', transliteration: 'Chodesh', french: 'Mois', level: 1, domain: 'general', category: 'temps', examples: [] },
  { id: 'w026', hebrew: 'שָׁבוּעַ', transliteration: 'Shavua', french: 'Semaine', level: 1, domain: 'general', category: 'temps', examples: [] },
  { id: 'w027', hebrew: 'אֶחָד', transliteration: 'Echad', french: 'Un (1)', level: 1, domain: 'general', category: 'nombres', examples: [] },
  { id: 'w028', hebrew: 'שְׁנַיִם', transliteration: 'Shnaim', french: 'Deux (2)', level: 1, domain: 'general', category: 'nombres', examples: [] },
  { id: 'w029', hebrew: 'שָׁלוֹשׁ', transliteration: 'Shalosh', french: 'Trois (3)', level: 1, domain: 'general', category: 'nombres', examples: [] },
  { id: 'w030', hebrew: 'אַרְבַּע', transliteration: 'Arba', french: 'Quatre (4)', level: 1, domain: 'general', category: 'nombres', examples: [] },
  // NIVEAU 2 - Quotidien
  { id: 'w031', hebrew: 'אוֹכֶל', transliteration: 'Okhel', french: 'Nourriture', level: 2, domain: 'general', category: 'nourriture', examples: [] },
  { id: 'w032', hebrew: 'מִטְבָּח', transliteration: 'Mitbach', french: 'Cuisine', level: 2, domain: 'general', category: 'maison', examples: [] },
  { id: 'w033', hebrew: 'חֶדֶר', transliteration: 'Cheder', french: 'Chambre / Pièce', level: 2, domain: 'general', category: 'maison', examples: [] },
  { id: 'w034', hebrew: 'אוֹטוֹבּוּס', transliteration: 'Otobus', french: 'Bus', level: 2, domain: 'general', category: 'transport', examples: [] },
  { id: 'w035', hebrew: 'מִכּוֹנִית', transliteration: 'Mechonit', french: 'Voiture', level: 2, domain: 'general', category: 'transport', examples: [] },
  { id: 'w036', hebrew: 'תַּחֲנָה', transliteration: 'Tachana', french: 'Station / Arrêt', level: 2, domain: 'general', category: 'transport', examples: [] },
  { id: 'w037', hebrew: 'שׁוּק', transliteration: 'Shuk', french: 'Marché', level: 2, domain: 'general', category: 'achats', examples: [] },
  { id: 'w038', hebrew: 'חֲנוּת', transliteration: 'Chanut', french: 'Magasin / Boutique', level: 2, domain: 'general', category: 'achats', examples: [] },
  { id: 'w039', hebrew: 'כֶּסֶף', transliteration: 'Kesef', french: 'Argent', level: 2, domain: 'general', category: 'achats', examples: [] },
  { id: 'w040', hebrew: 'מְחִיר', transliteration: 'Mechir', french: 'Prix', level: 2, domain: 'general', category: 'achats', examples: [] },
  // NIVEAU 3 - Médecine
  { id: 'w041', hebrew: 'רוֹפֵא', transliteration: 'Rofé', french: 'Médecin', level: 3, domain: 'medicine', category: 'personnel', examples: [] },
  { id: 'w042', hebrew: 'בֵּית חוֹלִים', transliteration: 'Beit cholim', french: 'Hôpital', level: 3, domain: 'medicine', category: 'lieu', examples: [] },
  { id: 'w043', hebrew: 'תְּרוּפָה', transliteration: 'Trufa', french: 'Médicament', level: 3, domain: 'medicine', category: 'traitement', examples: [] },
  { id: 'w044', hebrew: 'כְּאֵב', transliteration: 'Keev', french: 'Douleur', level: 3, domain: 'medicine', category: 'symptôme', examples: [] },
  { id: 'w045', hebrew: 'חוֹלֶה', transliteration: 'Cholé', french: 'Malade / Patient', level: 3, domain: 'medicine', category: 'personnel', examples: [] },
  // NIVEAU 3 - Droit
  { id: 'w046', hebrew: 'עוֹרֵךְ דִּין', transliteration: 'Orekh din', french: 'Avocat', level: 3, domain: 'law', category: 'personnel', examples: [] },
  { id: 'w047', hebrew: 'בֵּית מִשְׁפָּט', transliteration: 'Beit mishpat', french: 'Tribunal', level: 3, domain: 'law', category: 'lieu', examples: [] },
  { id: 'w048', hebrew: 'חוֹזֶה', transliteration: 'Chouze', french: 'Contrat', level: 3, domain: 'law', category: 'document', examples: [] },
  { id: 'w049', hebrew: 'חֹק', transliteration: 'Chok', french: 'Loi', level: 3, domain: 'law', category: 'juridique', examples: [] },
  // NIVEAU 3 - Business
  { id: 'w050', hebrew: 'חֶשְׁבּוֹן', transliteration: 'Cheshbon', french: 'Compte / Facture', level: 3, domain: 'business', category: 'finance', examples: [] },
];
