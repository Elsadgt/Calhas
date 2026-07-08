
/* =============================================
   PAGE D'ARRIVÉE
   ============================================= */
const intro = document.getElementById('intro');
if (intro) {
  // vérifie si l'intro a déjà été vue
  if (sessionStorage.getItem('introVue')) {
    // déjà vue → cache immédiatement
    intro.style.display = 'none';
  } else {
    // première visite → lance l'intro et mémorise
    sessionStorage.setItem('introVue', 'true');

    const fond = document.getElementById('intro-fond');
    const titre = document.getElementById('intro-titre');

    setTimeout(() => {
      fond.style.opacity = '0';
      setTimeout(() => {
        titre.style.opacity = '0';
        setTimeout(() => {
          intro.style.display = 'none';
        }, 2000);
      }, 2000);
    }, 2000);
  }
}

/* =============================================
   LANGUES
   ============================================= */
/*
const traductions = {
  fr: {
    titre: 'Calhas',
    // ajoute ici tous tes textes en français
  },
  pt: {
    titre: 'Calhas',
    // portugais
  },
  en: {
    titre: 'Calhas',
    // anglais
  }
};

function changerLangue(langue) {
  // met à jour les textes
  const introTitre = document.getElementById('intro-titre');
  if (introTitre) introTitre.textContent = traductions[langue].titre;

  // met à jour le bouton actif
  document.querySelectorAll('#menu-langue span').forEach(span => {
    span.classList.remove('actif');
    if (span.textContent.toLowerCase() === langue) {
      span.classList.add('actif');
    }
  });
}

// langue par défaut
changerLangue('fr');*/
 
/* =============================================
   PAGE ACCUEIL — DRAG & DROP
   ============================================= */

   const scene = document.getElementById('scene');
if (scene) {

const images = document.querySelectorAll('#scene img');
const messageDeplacement = document.getElementById('message-deplacement');

let isDragging = false;
let hasMoved = false;
let currentImg = null;
let startX, startY, offsetX, offsetY;

images.forEach(img => {

  img.addEventListener('mouseenter', () => {
      if (messageDeplacement) {
        messageDeplacement.classList.add('visible');
      }
    });

    img.addEventListener('mouseleave', () => {
      if (messageDeplacement) {
        messageDeplacement.classList.remove('visible');
      }
    });
    
  // gère la navigation au clic
  img.parentElement.addEventListener('click', (e) => {
    if (hasMoved) {
      e.preventDefault(); // ← bloque le lien si on a dragué
    }
  });

  img.addEventListener('mousedown', (e) => {
    e.preventDefault();
    isDragging = true;
    hasMoved = false;
    currentImg = img;
    startX = e.clientX;
    startY = e.clientY;
    img.classList.add('dragging');
    offsetX = e.clientX - img.getBoundingClientRect().left;
    offsetY = e.clientY - img.getBoundingClientRect().top;
    img.style.zIndex = 1000;
  });
});

document.addEventListener('mousemove', (e) => {
  if (!isDragging || !currentImg) return;
  const distX = Math.abs(e.clientX - startX);
  const distY = Math.abs(e.clientY - startY);
  if (distX > 5 || distY > 5) hasMoved = true;
  currentImg.style.left = e.clientX - offsetX + 'px';
  currentImg.style.top = e.clientY - offsetY + 'px';
  currentImg.style.transform = 'scale(1.05)';
});

document.addEventListener('mouseup', () => {
  if (!currentImg) return;
  currentImg.classList.remove('dragging');
  currentImg.style.zIndex = '';
  isDragging = false;
  currentImg = null;
  // hasMoved reste true jusqu'au prochain mousedown
});
}
/* =============================================
   RAYONS
   ============================================= */
function ouvrirRayon() {
  document.getElementById('vue-rayon').classList.add('ouvert');
}

function fermerRayon() {
  document.getElementById('vue-rayon').classList.remove('ouvert');
}

// ferme avec Échap
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') fermerRayon();
});

const logo = document.getElementById('logo');
const messagerayons= document.getElementById('message-rayons');

if (logo && messagerayons) {

  logo.addEventListener('mouseenter', () => {
    messagerayons.classList.add('visible');
  });

  logo.addEventListener('mousemove', (e) => {
    messagerayons.style.left = e.clientX + 25 + 'px';
    messagerayons.style.top = e.clientY + 25 + 'px';
  });

  logo.addEventListener('mouseleave', () => {
    messagerayons.classList.remove('visible');
  });

}
/* =============================================
   PAGE ARCHITECTURE — FRISE & LIGHTBOX
   ============================================= */

   const frise = document.getElementById('frise');
if (frise) {
 
const noeuds = document.querySelectorAll('.noeud');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxFermer = document.getElementById('lightbox-fermer');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');
const lightboxCompteur = document.getElementById('lightbox-compteur');

let imagesActuelles = [];
let indexActuel = 0;

function ouvrirLightbox(images, index) {
    console.log('ouvrirLightbox appelé');
    console.log('lightbox element:', lightbox);
    console.log('lightboxImg element:', lightboxImg);

    imagesActuelles = images;
    indexActuel = index;
    lightboxImg.src = imagesActuelles[indexActuel];
    lightboxCompteur.textContent = `${indexActuel + 1} / ${imagesActuelles.length}`;
    
    // cache les flèches s'il n'y a qu'une image
    lightboxPrev.style.display = imagesActuelles.length > 1 ? 'block' : 'none';
    lightboxNext.style.display = imagesActuelles.length > 1 ? 'block' : 'none';
    
    lightbox.classList.add('ouvert');
    console.log('classes lightbox:', lightbox.className);
  }

noeuds.forEach(noeud => {
    noeud.addEventListener('click', () => {
      const images = JSON.parse(noeud.getAttribute('data-images'));
      ouvrirLightbox(images, 0);
    });
  });

  lightboxPrev.addEventListener('click', () => {
    indexActuel = (indexActuel - 1 + imagesActuelles.length) % imagesActuelles.length;
    lightboxImg.src = imagesActuelles[indexActuel];
    lightboxCompteur.textContent = `${indexActuel + 1} / ${imagesActuelles.length}`;
  });

  lightboxNext.addEventListener('click', () => {
    indexActuel = (indexActuel + 1) % imagesActuelles.length;
    lightboxImg.src = imagesActuelles[indexActuel];
    lightboxCompteur.textContent = `${indexActuel + 1} / ${imagesActuelles.length}`;
  });

  lightboxFermer.addEventListener('click', () => {
    lightbox.classList.remove('ouvert');
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('ouvert');
  });

  // navigation au clavier
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('ouvert')) return;
    if (e.key === 'ArrowRight') lightboxNext.click();
    if (e.key === 'ArrowLeft') lightboxPrev.click();
    if (e.key === 'Escape') lightbox.classList.remove('ouvert');
  });

}

/* =============================================
   CARNET — EFFET PAGE QUI TOURNE
   ============================================= */
const carnet = document.getElementById('carnet');

if (carnet) {

  const feuilles = document.querySelectorAll('.feuille');

  // initialise les z-index
  feuilles.forEach((feuille, index) => {
   feuille.classList.remove('tournee');
  feuille.style.zIndex = 1;
  });

  // rotation normale des pages
  feuilles.forEach((feuille, index) => {

    feuille.addEventListener('click', () => {

  const estTournee = feuille.classList.contains('tournee');

  if (!estTournee) {

    // met la feuille au-dessus pendant la rotation
    feuille.style.zIndex = 1000;

    feuille.classList.add('tournee');

    setTimeout(() => {
      feuille.style.zIndex = 0;
    }, 500);

  } else {

    // remet la feuille au-dessus pour revenir
    feuille.style.zIndex = 1000;

    feuille.classList.remove('tournee');

  }

});

  });

}

/* =============================================
   CHAPITRES — NAVIGATION RAPIDE
   ============================================= */
const chapitres = document.getElementById('chapitres');

if (chapitres && carnet) {

  const feuilles = document.querySelectorAll('.feuille');
  const boutonsChapitres = document.querySelectorAll('.chapitre');

  boutonsChapitres.forEach(bouton => {

    bouton.addEventListener('click', () => {

      const indexCible = parseInt(bouton.dataset.feuille);

      boutonsChapitres.forEach(b => b.classList.remove('actif'));
      bouton.classList.add('actif');


      feuilles.forEach((feuille, index) => {

        if (index < indexCible) {

          feuille.classList.add('tournee');
          feuille.style.zIndex = 0;

        } else {

          feuille.classList.remove('tournee');
          feuille.style.zIndex = feuilles.length - index;

        }

      });

    });

    if (boutonsChapitres.length > 0) {
    boutonsChapitres[0].click();
    }

  });

}

/* =============================================
   BIBLIOGRAPHIE — PILE DE FEUILLES
   ============================================= */
const biblioPile = document.getElementById('biblio-pile');
if (biblioPile) {
  const feuilles = document.querySelectorAll('.biblio-feuille');

  feuilles.forEach(feuille => {
    feuille.addEventListener('click', () => {
      // remet tous les z-index à leur valeur initiale
      feuilles.forEach(f => {
        f.classList.remove('active');
        f.style.zIndex = f.dataset.zindex; // ← z-index de base
      });
      // met celle-ci au dessus
      feuille.classList.add('active');
      feuille.style.zIndex = 10;
    });
  });
}

/* =============================================
   CHRONOLOGIE
   ============================================= */
const chronologie = document.getElementById('chronologie');
if (chronologie) {

  // tes événements — à compléter
  const evenements = [
    { annee: 1603, titre: 'Première occupation <br>coloniale dans le Ceará', texte: "Première tentative d’occupation coloniale dans le Ceará, menée par Pero Coelho de Sousa. Il fonde le fort “São Tiago” à l'embouchure du fleuve Ceará. Cette expédition est autorisée par le Portugal pour expulser les Français et capturer des esclaves indigènes. Les cours d’eau sont à l’époque des points stratégiques par lesquels les portugais comptent rentrer plus loin dans les terres. La forteresse est abandonnée l'année suivante en raison d'une sécheresse et de conflits avec les populations locales.", photo: '', theme: 'fortaleza' },
    { annee: 1612, titre: 'Fort São Sebastião', texte: 'Martim Soares Moreno arrive sur les ruines du fort et reconstruit le fort de São Sebastião. <br>Gravure hollandaise, représentant la rive de la rivière Ceará, le village de Nossa Senhora do Amparo et le fort de São Sebastião.', photo: 'Photos/Chronologie/img1.jpg', theme: 'fortaleza' },
    { annee: 1637, titre: 'Occupation hollandaise', texte: 'Occupation hollandaise du fort menée par Gedeon Morris de Jonge. Frans Post, 1645', photo: 'Photos/Chronologie/img2.jpg', theme: 'fortaleza' },
    { annee: 1644, titre: "Abandon du fort", texte: "Le groupe de Hollandais est attaqué et massacré par les autochtones mais le comptoir commercial survit", photo: '', theme: 'fortaleza' },
    { annee: 1649, titre: "Fort Schoonenborch", texte: "Matias Beck débarque sur la baie de Mucuripe : l’embouchure du fleuve est mal située selon lui, il décide de déplacer le fort pour le construire à côté, sur la rive du ruisseau Pajéu. Il érige le fort Schoonenborch sur une petite colline nommée Marajaitiba, les matériaux de l’ancien fort sont réutilisés pour le nouveau. Ce noyau est le principal point d’origine du village, qui s’organise autour de la fortification.", photo: 'Photos/Chronologie/img3.jpg', theme: 'fortaleza' },
    { annee: 1654, titre: "Occupation portugaise", texte: "Les néérlandais sont expulsés et les terres reviennent à la couronne portugaise. Le fort devient la Fortaleza de Nossa Senhora da Assunção. Le noyau urbain se développe progressivement le long des rives du Pajéu.", photo: "", theme:'fortaleza'},
    { annee: 1726, titre: "Fortaleza <br>de Nossa Senhora da Assunção", texte: "Fortaleza est officiellement élevée au rang de ville par Charte Royale : Fortaleza de Nossa Senhora da Assunção. Le réseau hydrographique naturel (Pajéu, lagunes et zones humides) structure encore largement l'espace urbain. <br>Premier plan de Fortaleza, Manuel Francês, 1726.", photo: "Photos/Chronologie/img4.jpg", theme:"fortaleza"},
    { annee: 1799, titre: "Fortaleza <br>capitale du Ceará", texte: "Séparation de la capitainerie du Ceará avec celle de Pernambuco (qui monopolisait l’export du coton) : Fortaleza devient capitale du Ceará. Son développement administratif et commercial accélère l'occupation des terrains proches des cours d'eau.", theme:"fortaleza"},
    { annee: 1812, titre: 'Réorganisation Urbaine', texte: "Début des travaux de réorganisation urbaine par l’ingénieur José da Silva Paulet. La ville passe progressivement d'une croissance spontanée à une urbanisation planifiée en damiers qui est inspirée de la renaissance. Fortaleza compte 1 200 habitants. Plan urbain de José da Silva Paulet, 1818", photo: 'Photos/Chronologie/img5.jpg', theme: 'fortaleza' },
    { annee: 1837, titre: "Réservoir d'eau urbaine", texte: "Construction du réservoir du Pajéu à l'initiative du sénateur Alencar. Il s'agit de l'une des premières infrastructures hydrauliques destinées à l'approvisionnement en eau urbaine.", theme:'fortaleza'},
    { annee: 1859, titre: "Première cartographie précise", texte: "Adolfo Herbster réalise la première cartographie précise de Fortaleza, le 'plan exact de la capitale du Ceará'. Elle montre encore une forte intégration entre la ville et le réseau hydrographique naturel.", photo: "Photos/Chronologie/img6.jpg", theme: 'fortaleza'},
    { annee: 1875, titre: "Nouveau plan urbain", texte: "Nouveau plan urbain d'Adolfo Herbster inspiré des transformations haussmanniennes de Paris. Trois grandes avenues voient le jour. Les cours d'eau sont progressivement intégrés à la trame urbaine et traversés par de nouvelles voies. Fortaleza compte 40 000 habitants.", photo : "Photos/Chronologie/img7.jpg", theme: 'fortaleza'},
    { annee: 1877, titre: "Grande sécheresse du Ceará", texte: "L'afflux massif de migrants vers Fortaleza augmente la pression sur les infrastructures et favorise l'occupation de zones inondables. Graphique de Costa, 1999.", photo: "Photos/Chronologie/img8.jpg", theme: 'fortaleza'},
    { annee: 1931, titre: "Nouvelle sécheresse majeure", texte: "A partir des années 30, l’évolution démographique de Fortaleza s'accélère sous l’effet d’une immigration continue. L’agglomération s’étend de manière spontanée et anarchique, dépasse les prévisions et engendre des amas de bâtiments précaires en périphérie, et parfois l'occupation des berges et des plaines inondables. Graphique de Fortaleza, 1982.", photo: "Photos/Chronologie/img9.jpg",theme: 'fortaleza'},
    { annee: 1947, titre: "Plan Sabóia Ribeiro", texte: "Le plan Sabóia Ribeiro recommande la préservation intégrale des ruisseaux ainsi que la création d'avenues-canaux : les cours d’eau deviennent des éléments importants du développement urbain. C'est la première vision globale du drainage urbain à Fortaleza.", photo : "Photos/Chronologie/img10.jpg", theme: 'fortaleza'},
    { annee: 1962, titre: "Plan Hélio Modesto", texte: "Adoption du Plano Diretor de Fortaleza proposé par l’urbaniste Hélio Modesto. La protection du réseau hydrographique subsiste mais devient plus limitée que dans les propositions de 1947.", photo: "", theme: 'fortaleza'},
    { annee: 1972, titre: "Élaboration du PLANDIRF", texte: "Élaboration du PLANDIRF pour la région métropolitaine. Intensification de la canalisation et de l'artificialisation des ruisseaux urbains. Fortaleza passe progressivement d'un drainage naturel à un système fortement anthropisé.", photo:"", theme: 'fortaleza'},
    { annee: 1981, titre: "Réhabilitation du Pajéu", texte: "Réhabilitation d'un tronçon majeur du Pajéu sous l'administration de Lúcio Alcântara. Le projet associe travaux hydrauliques, aménagement paysager et création d'espaces verts. Fortaleza dépasse les 1,3 million d'habitants.", theme: 'fortaleza'},
    { annee: 1992, titre: "Adoption du PDDUFOR", texte: "Adoption du PDDUFOR (Plano Diretor de Desenvolvimento Urbano de Fortaleza). Les dimensions environnementales et hydrologiques prennent une place plus importante dans la planification urbaine.", theme: 'fortaleza'}, 
    { annee: 2015, titre: "Lancement d'un plan <br>de drainage urbain", texte: "Lancement du Plano Municipal de Saneamento Básico Drenagem. C'est la première politique municipale spécifiquement consacrée à la gestion des eaux pluviales. Le recours à des techniques compensatoires telles que les infrastructures de rétention et de rétention pour l'atténuation des crues et les revêtements poreux est mis en avant.", theme: 'fortaleza'},
    { annee: 2016, titre: "Plan Fortaleza 2040", texte: "Programme Fortaleza 2040. Les enjeux de résilience climatique, d'inondations urbaines et de gestion durable de l'eau deviennent centraux.", theme: 'fortaleza'},
    { annee: 2021, titre: "Révision du plan <br>de drainage urbain", texte: "Le plan exige désormais explicitement l’identification et la promotion des technologies vertes afin de minimiser le recours aux « technologies grises ».", theme: 'fortaleza'},
    { annee: 2025, titre: "Révision du Plan <br>Directeur de Fortaleza", texte: "Les risques climatiques, la renaturation des cours d'eau et la gestion intégrée des bassins versants deviennent des priorités. Les Solutions Basées sur la Nature (SBN) deviennent un élément primordial de la planification du territoire.", theme: 'fortaleza'},

    { annee: 1783, titre: "Premiers jardins botaniques <br>au Brésil", texte: "", theme: 'drainage'}, 
    { annee: 1830, titre: "Prise de conscience <br>environnementale", texte: "Les habitants font le rapprochement entre le manque d'eau et la déforestation. Il devient interdit de couper des arbres de chauffage à proximité de sources d'eau", theme:'drainage'},
    { annee: 1850, titre: "Période hygiéniste", texte: "Début de la phase de drainage urbain traditionnel au Brésil, caractérisée par une approche « hygiéniste » visant la collecte et l'éloignement immédiat des eaux pluviales.", theme: 'drainage'}, 
    { annee: 1900, titre: "Les quartiers-jardins <br>de São Paulo", texte: "Les quartiers-jardins s'inspirent du concept urbain des 'Garden cities' de l'urbaniste britannique Ebenezer Howard en 1898", photo: "Photos/Chronologie/img22.jpg", theme: 'drainage'},
    { annee: 1929, titre: "Crise économique majeure", texte: "La population Brésilienne migre en ville dans l'espoir de trouver du travail industriel", theme: 'drainage'}, 
    { annee: 1937, titre: "Urbanismo e Saneamento", texte: "Publication de l'article séminal « Urbanismo e Saneamento » par l'ingénieur Hippolyto da Silva, qui critique le divorce institutionnel entre la planification urbaine et le drainage à São Paulo", theme: 'drainage'}, 
    { annee: 1941, titre: "Innondation à Porto Alegre", texte: "Grande inondation du fleuve Guaíba à Porto Alegre, l'un des premiers événements hydrologiques majeurs documentés dans l'histoire urbaine brésilienne.", photo: "Photos/Chronologie/img21.jpg", theme: 'drainage'}, 
    { annee: 1970, titre: "Émergence du concept <br>de drainage urbain durable", texte: "Émergence, à l'échelle internationale, du concept de drainage urbain durable et des techniques de Low Impact Development (LID), qui commencent à influencer la gestion de l'eau", theme: 'drainage'}, 
    { annee: 1990, titre: "Water Sensitive Urban Design", texte: "Apparition du concept de Water Sensitive Urban Design (WSUD) en Australie, qui propose une planification urbaine proactive pour minimiser les impacts hydrologiques.", theme: 'drainage'}, 
    { annee: 1997, titre: "Loi sur les Eaux", texte: "Création de la Loi nº 9.433 (Loi sur les Eaux) au Brésil, instituant la Politique Nationale des Ressources Hydriques et la gestion décentralisée par bassins hydrographiques.", theme: 'drainage'}, 
    { annee: 2000, titre: "Création de l'Agence <br>Nationale des Eaux", texte: "Création de l'Agence Nationale des Eaux (ANA), chargée de planifier les actions pour minimiser les effets des inondations et des sécheresses.", theme: 'drainage'}, 
    { annee: 2005, titre: "Taux d'urbanisation de 82,5%", texte: "Le taux d'urbanisation au Brésil atteint 82,5 %, augmentant considérablement les défis pour les gestionnaires du drainage urbain.", theme: 'drainage'}, 
    { annee: 2015, titre: "Rapport sur les pays <br>exposés aux inondations", texte: "Rapport sur les pays les plus exposés aux inondations, classant le Brésil au 11ème rang mondial. Le taux d'urbanisation au Brésil grimpe à 84,7 %, intensifiant l'imperméabilisation des sols.", theme: 'drainage'}, 
    { annee: 2017, titre: "Analyse sur les situations <br>d'urgence", texte: "Fin de la période d'analyse ayant identifié 6 164 situations d'urgence dues aux inondations dans 2 872 municipalités brésiliennes depuis l'an 2000.", theme: 'drainage'}, 
    { annee: 2018, titre: "Solutions Basées sur la Nature", texte: "Reconnaissance et promotion du nouveau paradigme des Solutions basées sur la Nature (SbN), prônant une gestion des eaux en harmonie avec les écosystèmes.", theme: 'drainage'}, 
    { annee: 2019, titre: "Plan National d'Assainissement <br>de Base", texte: "Publication du Plan National d'Assainissement de Base (Plansab), qui contient des incitations claires pour l'incorporation de mesures de drainage durables aux systèmes conventionnels.", theme: 'drainage'}, 
    
    { annee: 1600, titre: "Introduction des moucharabiehs <br>au Brésil", texte: "Les Portugais introduisent au Brésil les moucharabiehs dans les villes coloniales : Salvador, Recife, et Rio de Janeiro. Ils apparaissent sur les balcons, fenêtres et façades des maisons urbaines. Sobrado n° 28, Rua do Amparo, Olinda, dans Cobogó do Pernambuco (2012)", photo :"Photos/Chronologie/img11.jpg", theme: 'cobogo'}, 
    { annee: 1900, titre: "Ernest August Boeckmann <br>voyage en Inde", texte: "Au début du XXème siècle, Ernest August Boeckmann voyage en Inde et observe des systèmes ajourés utilisés dans l'architecture locale : les Jalis en pierre ajouré. Plusieurs auteurs considèrent cette expérience comme une source directe d'inspiration pour le futur cobogó.", theme: 'cobogo'}, 
    { annee: 1929, titre: "Dépôt du brevet du Cobogó", texte: "Les ingénieurs Amadeu Oliveira Coimbra, Ernest Boeckmann et Antônio de Góis déposent à Recife le brevet d'un nouvel élément de construction ajouré. Le nom « cobogó » est formé à partir des premières syllabes de leurs noms.", photo :"Photos/Chronologie/img12.jpg", theme: 'cobogo'}, 
    { annee: 1930, titre: "Début de la production", texte: "Début de la production industrielle : les premiers cobogós sont fabriqués dans des briqueteries et ateliers de Recife. Leur usage est d'abord limité aux maisons et bâtiments commerciaux de Pernambuco.", theme: 'cobogo'}, 
    { annee: 1934, titre: "Caixa d'Água de Olinda", texte: "Construction de la Caixa d'Água de Olinda par l'architecte Luiz Nunes. C'est l'un des premiers grands bâtiments utilisant massivement le cobogó en façade. Le bâtiment devient une référence nationale et démontre que le cobogó peut être utilisé à grande échelle dans l'architecture publique. Il attire l'attention des architectes modernistes qui recherchent des solutions adaptées au climat tropical.", photo :"Photos/Chronologie/img13.jpg", theme: 'cobogo'},
    { annee: 1954, titre: "Lucio Costa, Parque Guinle", texte: "", photo: "Photos/Chronologie/img14.jpg", theme: 'cobogo'}, 
    { annee: 1956, titre: "Début de la construction <br>de Brasilia", texte: "Les architectes modernistes emportent avec eux les principes de l'architecture tropicale développés dans le Nordeste. Le cobogó devient un composant fréquent des bâtiments résidentiels et administratifs de la nouvelle capitale.", photo: "Photos/Chronologie/img16.jpg", theme: 'cobogo'},
    { annee: 1968, titre: "Mauricio Castro, Superintendência <br>do Desenvolvimento do Nordeste", texte: "", photo: "Photos/Chronologie/img15.jpg", theme: 'cobogo'},
    { annee: 1970, titre: "Apogée de la production industrielle", texte: "Des centaines de modèles sont commercialisés dans tout le pays, avec des motifs géométriques inspirés du modernisme. Les fabricants développent de nouveaux modèles en céramique.", theme: 'cobogo'}, 
    { annee: 1980, titre: "Déclin du Cobogó", texte: "Les façades vitrées et la climatisation remplacent progressivement les solutions passives de ventilation. De nombreux cobogós sont supprimés lors des rénovations.", theme: 'cobogo'},
    { annee: 2007, titre: "Publication des premières <br>recherches spécialisées", texte: "L'historien et architecte Cristiano Borba commence à diffuser ses travaux sur l'origine et le patrimoine du cobogó.", theme: 'cobogo'}, 
    { annee: 2011, titre: "Casa Cobogó, Studio MK27", texte: "La Casa Cobogó, par Marcio Kogan et Carolina Castroviejo, remet en avant des cobogós de ciment agrégé de marbre. Le design des pièces, par l’allemand Erwin Hauer, date de 1950.", photo: "Photos/Chronologie/img17.jpg", theme: 'cobogo'}, 
    { annee: 2015, titre: "Utilisation comme décor", texte: "Le cobogo est utilisé dans les intérieurs pour son attrait esthétique, sans utiliser ses qualités premières de ventilation. Ces murs intérieurs sont faits de nouveaux matériaux, signés, avec plus de prestige que la dimension populaire première. Alan Chu, 2015", photo: "Photos/Chronologie/img18.jpg", theme:'cogobo'}, 
    { annee: 2017, titre: "Edificio Cenario, <br>Triptyque Architecture, Rio de Janeiro", texte: "", photo: "Photos/Chronologie/img19.jpg", theme: 'cobogo'}, 
    { annee: 2024, titre: "Casacor, Praia da Iracema, <br>Fortaleza", texte: "", photo: "Photos/Chronologie/img20.jpg", theme: 'cobogo'}, 
    
  ];

  const ANNEE_DEBUT = 1600;
  const ANNEE_FIN = 2026;
  const LARGEUR = 3000;

  function anneeVersPixel(annee) {
    return ((annee - ANNEE_DEBUT) / (ANNEE_FIN - ANNEE_DEBUT)) * LARGEUR;
  }

  // génère les traits
  const conteneurTraits = document.getElementById('chrono-traits');
  for (let annee = ANNEE_DEBUT; annee <= ANNEE_FIN; annee += 10) {
    const trait = document.createElement('div');
    trait.className = annee % 100 === 0 ? 'chrono-trait grand' : 'chrono-trait petit';
    trait.style.left = anneeVersPixel(annee) + 'px';

    if (annee % 100 === 0) {
      const label = document.createElement('span');
      label.textContent = annee;
      trait.appendChild(label);
    }

    conteneurTraits.appendChild(trait);
  }

  // génère les événements
  const conteneurEvents = document.getElementById('chrono-evenements');

 function afficherEvenements(themesActifs) {
  conteneurEvents.innerHTML = '';

  const eventsFiltres = evenements.filter(ev => themesActifs.includes(ev.theme));

  eventsFiltres.forEach((ev, i) => {
    const el = document.createElement('div');
    el.className = 'chrono-event';
    el.setAttribute('data-theme', ev.theme);
    el.style.left = anneeVersPixel(ev.annee) + 'px';

    const niveaux = [0, 50, 100, 150, 200, 250, 300, 350, 400];
    const hauteur = niveaux[i % niveaux.length];
    el.style.top = hauteur + 'px';

    const positionX = anneeVersPixel(ev.annee);
    const alignement = positionX < 150 ? 'left' : 'center';

    el.innerHTML = `
      <div class="chrono-event-point"></div>
  <p class="chrono-event-titre" style="text-align: ${positionX < 150 ? 'left' : 'center'}; ">${ev.annee} — ${ev.titre}</p>
  <div class="chrono-event-apercu">
    ${ev.photo ? `<img src="${ev.photo}">` : ''}
    <p>${ev.texte}</p>
  </div>
  </div>
    `;

    conteneurEvents.appendChild(el);
  });
 }
  // filtres
  const filtres = document.querySelectorAll('.chrono-filtre');

function getThemesActifs() {
  return [...filtres]
    .filter(f => f.classList.contains('actif'))
    .map(f => f.dataset.theme);
}

filtres.forEach(filtre => {
  filtre.addEventListener('click', () => {
    filtre.classList.toggle('actif'); // ← clic = bascule actif/inactif
    afficherEvenements(getThemesActifs());
  });
});

afficherEvenements(getThemesActifs());
}

/* =============================================
   DESSIN
   ============================================= */

 const dessins = document.getElementById('dessins');
if (dessins) {
  const vignettes = document.querySelectorAll('.dessin-vignette');
  const imgActive = document.getElementById('dessin-img-active');
  const pile = document.getElementById('dessin-actif');

  // padding aléatoire — ajoute ici
  vignettes.forEach(v => {
    const paddingTop = Math.floor(Math.random() * 30);
    const paddingBottom = Math.floor(Math.random() * 40);
    const paddingLeft = Math.floor(Math.random() * 20);
    const paddingRight = Math.floor(Math.random() * 20);
    v.style.padding = `${paddingTop}px ${paddingRight}px ${paddingBottom}px ${paddingLeft}px`;
  });

  // clic sur vignette
  vignettes.forEach(vignette => {
    vignette.addEventListener('click', () => {
      vignettes.forEach(v => v.classList.remove('active'));
      vignette.classList.add('active');
      pile.style.transform = 'rotate(-3deg) scale(0.95)';
      setTimeout(() => {
        imgActive.src = vignette.getAttribute('data-src');
        pile.style.transform = 'rotate(0deg) scale(1)';
      }, 300);
    });
  });
}

/* =============================================
   PAGE TERRAIN — CARTE
   ============================================= */
const terrain = document.getElementById('terrain');
if (terrain) {
  // plus rien nécessaire, les liens <a> gèrent la navigation
}

/* =============================================
   TERRAIN - COBOGO
   ============================================= */

const edition = document.getElementById('edition');
if (edition) {
  const feuills = document.querySelectorAll('.feuill');

  // initialise les z-index (la première feuille devant)
  feuills.forEach((feuill, index) => {
    feuill.style.zIndex = feuills.length - index;
  });

  feuills.forEach((feuill, index) => {
  feuill.addEventListener('click', () => {
    const estTournee = feuill.classList.contains('tournee');

    if (!estTournee) {
      feuill.classList.add('tournee');
      // attend la fin de l'animation (1s) avant de passer derrière
      setTimeout(() => {
        feuill.style.zIndex = 0;
      }, 500); // ← à mi-chemin de la rotation, quand elle passe de profil
    } else {
      feuill.style.zIndex = feuills.length - index; // remonte tout de suite
      feuill.classList.remove('tournee');
    }
  });
  });
}

/* =============================================
   PAGE EXPERIENCE
   ============================================= */

const chapitrese = {
  'chapitree1': {
    titre: 'Chapitree 1',
    pages: [
      'Photos/experience/carnetp101.png',
      'Photos/experience/carnetp102.png',
      'Photos/experience/carnetp103.png',
      'Photos/experience/carnetp104.png',
    ],
    photos: [
      'Photos/experience/photos/IMG_8738.jpg',
      'Photos/experience/photos/IMG_8739.jpg',
      'Photos/experience/photos/IMG_8740.jpg',
    ]
  },

  'chapitree2': {
    titre: 'Chapitree 2',
    pages: [
      'Photos/experience/carnetp99.png',
      'Photos/experience/carnetp100.png',
    ],
    photos: [
      'Photos/experience/photos/IMG_6067.jpg',
      'Photos/experience/photos/IMG_6094.jpg',
      'Photos/experience/photos/IMG_6105.jpg',
      'Photos/experience/photos/IMG_6150.jpg',
    ]
  },

  'chapitree3': {
    titre: 'Chapitree 3',
    pages: [
      'Photos/experience/carnetp147.png',
      'Photos/experience/carnetp148.png',
      'Photos/experience/carnetp149.png',
    ],
    photos: [
      'Photos/experience/photos/IMG_8749.jpg',
      'Photos/experience/photos/IMG_8755.jpg',
      'Photos/experience/photos/IMG_8757.jpg', 
      'Photos/experience/photos/IMG_8759.jpg',
      'Photos/experience/photos/IMG_8762.jpg',
      'Photos/experience/photos/IMG_8763.jpg',
    ]
  },

  'chapitree4': {
    titre: 'Chapitree 4',
    pages: [
      'Photos/experience/carnetp150.png',
    ],
    photos: [
      'Photos/experience/photos/IMG_9280.jpg',
      'Photos/experience/photos/IMG_9359.jpg',
      'Photos/experience/photos/IMG_9361.jpg',
      'Photos/experience/photos/IMG_9364.jpg',
    ]
  },


  'chapitree5': {
    titre: 'Chapitree 5',
    pages: [
      'Photos/experience/carnetp151.png',
    ],
    photos: [
      'Photos/experience/photos/PHOTO-2026-06-18-11-04-06 copie.jpg',
      'Photos/experience/photos/PHOTO-2026-06-18-11-04-06.jpg',
      'Photos/experience/photos/PHOTO-2026-06-22-09-38-34.jpg',
      'Photos/experience/photos/PHOTO-2026-06-22-09-38-35 2.jpg',
    ]
  },

  'chapitree6': {
    titre: 'Chapitree 6',
    pages: [
      'Photos/experience/carnetp152.png',
      'Photos/experience/carnetp153.png',
    ],
    photos: [
      'Photos/experience/photos/IMG_8738.jpg',
      'Photos/experience/photos/IMG_8739.jpg',
      'Photos/experience/photos/IMG_8740.jpg',
    ]
  },
  // etc.
};

let pageActuelle = 0;
let chapitreeActuel = null;

function afficherChapitree(idChapitree) {
  console.log("chargement", idChapitree);

  chapitreeActuel = chapitrese[idChapitree];
   if (!chapitreeActuel) {
        console.error("Chapitre introuvable :", idChapitree);
        return;
    }

    document.querySelectorAll('.experience-chapitre')
        .forEach(chap => chap.classList.remove('actif'));

    const chapActif = document.querySelector(
        `[onclick="afficherChapitree('${idChapitree}')"]`
    );

    if (chapActif) {
        chapActif.classList.add('actif');
    }

  pageActuelle = 0;
  afficherPage();
  afficherPhotos();
}

function afficherPage() {
  const imgActive = document.getElementById('experience-img-active');

  // départ de la page
  imgActive.style.transform = "rotateY(-20deg)";
  imgActive.style.opacity = "0";

  setTimeout(() => {
    imgActive.src = chapitreeActuel.pages[pageActuelle];

    // retour de la nouvelle page
    imgActive.style.transform = "rotateY(0deg)";
    imgActive.style.opacity = "1";

  }, 250);
}

function afficherPhotos() {
  const photosConteneur = document.getElementById('experience-photos');
  photosConteneur.innerHTML = '';
  chapitreeActuel.photos.forEach(src => {
    const img = document.createElement('img');
    img.className = 'experience-photo visible';
    img.src = src;
    img.loading = 'lazy';
    photosConteneur.appendChild(img);
  });
}

const experienceActif = document.getElementById('experience-actif');

if (experienceActif) {

  experienceActif.addEventListener('click', () => {
    console.log("clic !");
    if (!chapitreeActuel) return;

    pageActuelle = (pageActuelle + 1) % chapitreeActuel.pages.length;
    afficherPage();
  });

  // initialise avec le premier chapitre
  afficherChapitree('chapitree1');

  const chapitre = document.querySelector(".experience-chapitre");
  if (chapitre) {
    chapitre.classList.add("actif");
  }

}

/* =============================================
   PAGE PHOTOS
   ============================================= */
const photoG = document.getElementById('photoG');

if (photoG) {
  const items = document.querySelectorAll('.photoG-item');
  let indexActuel = 0;

  function afficherItem(index) {
    items.forEach(item => item.classList.remove('active'));
    items[index].classList.add('active');
  }

  items.forEach(item => {
    item.addEventListener('click', () => {
      // passe à l'item suivant
      indexActuel = (indexActuel + 1) % items.length;
      afficherItem(indexActuel);
    });
  });
}

/* =============================================
   BIBLIOGRAPHIE — TABLEAU TRIABLE
   ============================================= */

  /* const tableBiblio = document.getElementById('table-biblio');
if (tableBiblio) {

  const references = [
    { theme: 'Eau Urbaine', type: 'Article', pays: 'Angleterre', date: '2025', titre: 'Green gutter as a nature-based solution for a mitigation and adaptation strategy in urban environments, Integrated Environmental Assessment and Management', auteur: 'Ludovica Bellani, Lineker Max Goulart Coelho, Ole Schultz, Fulvio Boano', lien: 'https://doi.org/10.1093/inteam/vjaf122'},
    { theme: 'Eau Urbaine', type: 'Article', pays: 'Brésil et Pérou', date: '2021', titre: 'Soluções baseadas na natureza: conceituação, aplicabilidade e complexidade no contexto latino-americano, casos do Brasil e Peru', auteur: 'MARQUES, Taícia Helena Negrin, RIZZI, Daniela, FERRAZ, Victor, et al' },
    { theme: 'Cobogó', type: 'Site', pays: 'Brésil', date: '2015', titre: 'Cobogós: breve história e usos', auteur: 'Victor Delaqua', lien : "https://www.archdaily.com.br/br/768101/cobogo" },
    // ajoute toutes tes références ici, même structure
  ];

  const corps = document.getElementById('table-biblio-corps');
  const triSelect = document.getElementById('tri-select');

  function afficherTableau(data) {
    corps.innerHTML = '';
    data.forEach(ref => {
      const ligne = document.createElement('tr');
      ligne.innerHTML = `
        <td>${ref.theme}</td>
        <td>${ref.type}</td>
        <td>${ref.pays}</td>
        <td>${ref.date}</td>
        <td>${ref.titre}</td>
        <td>${ref.auteur}</td>
         <td>${ref.lien}</td>
      `;
      corps.appendChild(ligne);
    });
  }

  // affichage initial (non trié)
  afficherTableau(references);

  // tri au changement du menu déroulant
  triSelect.addEventListener('change', () => {
    const cle = triSelect.value;
    const trie = [...references].sort((a, b) => a[cle].localeCompare(b[cle]));
    afficherTableau(trie);
  });
}*/