// Fashi's guided tour: everything that is Fashi's own. The player lives in ../tours/engine/.
import { prepare, play } from './play.js';
const MARK_PATH =
  'M181.968 159.896C198.536 144.181 208.464 144.497 227.209 159.896C230.97 162.987 253.33 195.443 268.16 194.331C289.577 192.725 293.214 167.01 307.53 172.133C321.846 177.256 291.714 213.21 273.529 218.236C257.55 222.653 241.57 205.055 239.528 206.284C230.968 211.44 233.321 268.322 233.322 268.351L223.547 363.377H184.594L177.077 268.351C177.077 268.351 172.186 272.474 162.404 268.351C152.622 264.227 165.399 175.613 181.968 159.896ZM203.008 53C226.476 53 245.501 71.95 245.501 95.3252C245.501 118.7 226.476 137.649 203.008 137.649C179.539 137.649 160.514 118.7 160.514 95.3252C160.514 71.95 179.539 53 203.008 53Z';

export default {
  languages: ['es', 'en', 'pt', 'fr', 'de'],

  brand: {
    name: 'Fashi',
    wordmarkHtml: 'Fash<b>i</b>',
    markSvg: `<svg viewBox="0 0 417 417" fill="none" aria-hidden="true"><path d="${MARK_PATH}" fill="#8b3dff"/></svg>`,
  },

  theme: {
    css: { '--brand': '#6001D3', '--lav': '#b98bff', '--rose': '#ff5c8a', '--glow': '96,1,211', '--soft': '185,139,255', '--warm': '255,92,138' },
    three: {
      fog: 0x0a0612,
      particles: 0xb98bff,
      ambient: 0x3a2a66,
      key: 0xc9a0ff,
      rim: 0xff5c8a,
      floor: 0x160c28,
      frame: 0x2a1148,
      frameEdge: 0xb98bff,
    },
  },

  // ---------- Intro: context first ----------
  intro: [
    {
      type: 'company',
      name: { es: 'La empresa', en: 'The company', pt: 'A empresa', fr: 'L’entreprise', de: 'Das Unternehmen' },
      statement: {
        es: 'Un probador virtual para <em>tiendas Shopify</em>.',
        en: 'A virtual fitting room for <em>Shopify stores</em>.',
        pt: 'Um provador virtual para <em>lojas Shopify</em>.',
        fr: 'Une cabine d’essayage virtuelle pour les <em>boutiques Shopify</em>.',
        de: 'Eine virtuelle Umkleidekabine für <em>Shopify-Shops</em>.',
      },
      lead: {
        es: 'El cliente de una tienda de moda sube una foto y se ve con la prenda puesta antes de comprarla, <b>sin salir de la página de producto</b>. La foto es suya y se elimina sola.',
        en: 'A fashion store’s shopper adds one photo and sees the piece on themselves before buying, <b>without leaving the product page</b>. The photo stays theirs and is deleted automatically.',
        pt: 'O cliente de uma loja de moda envia uma foto e se vê com a peça vestida antes de comprá-la, <b>sem sair da página do produto</b>. A foto é dele e é apagada sozinha.',
        fr: 'Le client d’une boutique de mode ajoute une photo et se voit porter le vêtement avant de l’acheter, <b>sans quitter la page produit</b>. La photo lui appartient et s’efface automatiquement.',
        de: 'Der Kunde eines Modeshops lädt ein Foto hoch und sieht sich das Kleidungsstück am eigenen Körper, bevor er es kauft — <b>ohne die Produktseite zu verlassen</b>. Das Foto bleibt seins und wird automatisch gelöscht.',
      },
      facts: [
        { label: { es: 'Producto', en: 'Product', pt: 'Produto', fr: 'Produit', de: 'Produkt' }, value: { es: 'App de Shopify', en: 'Shopify app', pt: 'App de Shopify', fr: 'App Shopify', de: 'Shopify-App' } },
        { label: { es: 'Para quién', en: 'For', pt: 'Para quem', fr: 'Pour qui', de: 'Für wen' }, value: { es: 'Tiendas de moda', en: 'Fashion stores', pt: 'Lojas de moda', fr: 'Boutiques de mode', de: 'Modeshops' } },
        { label: { es: 'Dónde vive', en: 'Lives in', pt: 'Onde vive', fr: 'Où il vit', de: 'Wo es lebt' }, value: { es: 'Producto y carrito', en: 'Product page and cart', pt: 'Página de produto e carrinho', fr: 'Page produit et panier', de: 'Produktseite und Warenkorb' } },
      ],
    },
    {
      type: 'built',
      name: { es: 'Lo que hicimos', en: 'What we built', pt: 'O que fizemos', fr: 'Ce que nous avons fait', de: 'Was wir gebaut haben' },
      title: {
        es: 'Del botón <em>“Try it on”</em> al panel del comerciante.',
        en: 'From the <em>“Try it on”</em> button to the merchant’s dashboard.',
        pt: 'Do botão <em>“Try it on”</em> ao painel do lojista.',
        fr: 'Du bouton <em>“Try it on”</em> au tableau de bord du marchand.',
        de: 'Vom <em>“Try it on”</em>-Button bis zum Dashboard des Händlers.',
      },
      lead: {
        es: 'Cuatro piezas, en el mismo orden en que las vas a recorrer en el pasillo.',
        en: 'Four pieces, in the same order you will walk past them in the corridor.',
        pt: 'Quatro peças, na mesma ordem em que você vai percorrê-las no corredor.',
        fr: 'Quatre pièces, dans l’ordre où vous les parcourrez dans le couloir.',
        de: 'Vier Teile, in genau der Reihenfolge, in der du im Korridor an ihnen vorbeigehst.',
      },
      pieces: [
        { room: 'result', title: { es: 'El probador: foto, talla y resultado', en: 'The try-on: photo, size and result', pt: 'O provador: foto, tamanho e resultado', fr: 'L’essayage : photo, taille et résultat', de: 'Die Anprobe: Foto, Größe und Ergebnis' }, area: { es: 'Tienda', en: 'Store', pt: 'Loja', fr: 'Boutique', de: 'Shop' } },
        { room: 'build', title: { es: 'Build your look desde el carrito', en: 'Build your look from the cart', pt: 'Build your look a partir do carrinho', fr: 'Build your look depuis le panier', de: 'Build your look aus dem Warenkorb' }, area: { es: 'Carrito', en: 'Cart', pt: 'Carrinho', fr: 'Panier', de: 'Warenkorb' } },
        { room: 'dashboard', title: { es: 'Estadísticas de uso', en: 'Usage statistics', pt: 'Estatísticas de uso', fr: 'Statistiques d’usage', de: 'Nutzungsstatistiken' }, area: 'Admin' },
        { room: 'stats', title: { es: 'Registro de actividad', en: 'Activity log', pt: 'Registro de atividade', fr: 'Journal d’activité', de: 'Aktivitätsprotokoll' }, area: 'Admin' },
      ],
      stack: ['React Router 7', 'Shopify App Bridge', 'Shopify Polaris', 'Theme App Extension', 'Prisma', 'TypeScript', 'Node.js'],
    },
    {
      type: 'founders',
      name: { es: 'Con los fundadores', en: 'With the founders', pt: 'Com os fundadores', fr: 'Avec les fondateurs', de: 'Mit den Gründern' },
      title: { es: 'Cómo trabajé <em>con los fundadores</em>.', en: 'How I worked <em>with the founders</em>.', pt: 'Como trabalhei <em>com os fundadores</em>.', fr: 'Comment j’ai travaillé <em>avec les fondateurs</em>.', de: 'Wie ich <em>mit den Gründern</em> gearbeitet habe.' },
      themLabel: { es: 'Ellos', en: 'Them', pt: 'Eles', fr: 'Eux', de: 'Sie' },
      meLabel: { es: 'Yo', en: 'Me', pt: 'Eu', fr: 'Moi', de: 'Ich' },
      askedTitle: { es: 'Lo que me pedían', en: 'What they asked for', pt: 'O que me pediam', fr: 'Ce qu’ils demandaient', de: 'Worum sie baten' },
      decidedTitle: { es: 'Lo que decidí yo', en: 'What I decided', pt: 'O que eu decidi', fr: 'Ce que j’ai décidé', de: 'Was ich entschieden habe' },
      resultTitle: { es: 'Lo que salió', en: 'What came of it', pt: 'O que saiu disso', fr: 'Ce qui en est ressorti', de: 'Was dabei herauskam' },
      // Drafted from the project's own description (Projects.tsx, locales): no figures, no names.
      asked: {
        es: 'Un probador que cualquier tienda Shopify pudiera activar sin tocar código, que cuidara la foto del cliente y que demostrara cuántas ventas trae.',
        en: 'A try-on any Shopify store could switch on without touching code, that looked after the shopper’s photo, and that proved how many sales it brings in.',
        pt: 'Um provador que qualquer loja Shopify pudesse ativar sem tocar em código, que cuidasse da foto do cliente e que comprovasse quantas vendas traz.',
        fr: 'Un essayage que n’importe quelle boutique Shopify pourrait activer sans toucher au code, qui protège la photo du client et qui prouve combien de ventes il génère.',
        de: 'Eine Anprobe, die jeder Shopify-Shop ohne Code aktivieren kann, die das Foto des Kunden schützt und belegt, wie viele Verkäufe sie bringt.',
      },
      decided: {
        es: 'Lo construí como un bloque del tema, para activarlo desde el editor. La foto es del cliente y se borra sola. Y medí cada paso, de abrir el widget a agregar al carrito.',
        en: 'I built it as a theme block, switched on from the editor. The photo stays the shopper’s and deletes itself. And I measured every step, from opening the widget to adding to the cart.',
        pt: 'Eu o construí como um bloco de tema, para ativar pelo editor. A foto é do cliente e se apaga sozinha. E medi cada passo, de abrir o widget a adicionar ao carrinho.',
        fr: 'Je l’ai construit comme un bloc de thème, activable depuis l’éditeur. La photo appartient au client et s’efface d’elle-même. Et j’ai mesuré chaque étape, de l’ouverture du widget à l’ajout au panier.',
        de: 'Ich habe es als Theme-Block gebaut, der sich im Editor einschalten lässt. Das Foto bleibt dem Kunden und löscht sich selbst. Und ich habe jeden Schritt gemessen, vom Öffnen des Widgets bis zum Hinzufügen zum Warenkorb.',
      },
      result: {
        es: 'Un widget que vive en la página de producto y en el carrito, y un panel donde el comerciante ve el embudo completo y las ventas que le atribuye a Fashi.',
        en: 'A widget that lives on the product page and in the cart, and a dashboard where the merchant sees the whole funnel and the sales it attributes to Fashi.',
        pt: 'Um widget que vive na página de produto e no carrinho, e um painel onde o lojista vê o funil completo e as vendas que atribui ao Fashi.',
        fr: 'Un widget qui vit sur la page produit et dans le panier, et un tableau de bord où le marchand voit tout le tunnel et les ventes qu’il attribue à Fashi.',
        de: 'Ein Widget, das auf der Produktseite und im Warenkorb lebt, und ein Dashboard, in dem der Händler den gesamten Funnel und die Fashi zugeschriebenen Verkäufe sieht.',
      },
    },
    {
      type: 'testimonials',
      name: { es: 'Lo que dicen de mí', en: 'What they say', pt: 'O que dizem de mim', fr: 'Ce qu’ils disent de moi', de: 'Was sie über mich sagen' },
      title: { es: 'Lo que dicen <em>de mí</em>.', en: 'What they say <em>about me</em>.', pt: 'O que dizem <em>de mim</em>.', fr: 'Ce qu’ils disent <em>de moi</em>.', de: 'Was sie <em>über mich</em> sagen.' },
      // Pending: a photo (path under public/fashi/), name, role and quote per founder, with their permission.
      quotes: [
        { photo: null, name: { es: 'Nombre y apellido', en: 'Full name', pt: 'Nome e sobrenome', fr: 'Nom et prénom', de: 'Vor- und Nachname' }, role: { es: 'Cargo · Fashi', en: 'Role · Fashi', pt: 'Cargo · Fashi', fr: 'Poste · Fashi', de: 'Position · Fashi' }, quote: null },
        { photo: null, name: { es: 'Nombre y apellido', en: 'Full name', pt: 'Nome e sobrenome', fr: 'Nom et prénom', de: 'Vor- und Nachname' }, role: { es: 'Cargo · Fashi', en: 'Role · Fashi', pt: 'Cargo · Fashi', fr: 'Poste · Fashi', de: 'Position · Fashi' }, quote: null },
      ],
    },
  ],

  // ---------- Tour: the screens, in #screens of index.html ----------
  overview: {
    title: { es: 'Galería', en: 'Gallery', pt: 'Galeria', fr: 'Galerie', de: 'Galerie' },
    body: {
      es: 'Las páginas de Fashi montadas a lo largo de un pasillo, con el maniquí como pieza al fondo.',
      en: 'Fashi’s pages hung along a corridor, with the mannequin standing at the far end.',
      pt: 'As páginas do Fashi montadas ao longo de um corredor, com o manequim como peça ao fundo.',
      fr: 'Les pages de Fashi accrochées le long d’un couloir, avec le mannequin en pièce au fond.',
      de: 'Die Seiten von Fashi entlang eines Korridors aufgehängt, mit der Schaufensterpuppe als Stück am Ende.',
    },
  },
  rooms: [
    {
      id: 'store',
      kicker: 'Storefront',
      title: { es: 'La tienda', en: 'The store', pt: 'A loja', fr: 'La boutique', de: 'Der Shop' },
      body: {
        es: 'Una página de producto con el botón "Try it on" de Fashi, inline y flotante. Elige el color del vestido, abre el probador y acepta: la foto es la siguiente sala.',
        en: 'A product page with Fashi’s "Try it on" button, inline and floating. Pick the dress colour, open the try-on and agree: the photo is the next room.',
        pt: 'Uma página de produto com o botão "Try it on" do Fashi, inline e flutuante. Escolha a cor do vestido, abra o provador e aceite: a foto é a próxima sala.',
        fr: 'Une page produit avec le bouton "Try it on" de Fashi, en ligne et flottant. Choisissez la couleur de la robe, ouvrez l’essayage et acceptez : la photo est la salle suivante.',
        de: 'Eine Produktseite mit Fashis "Try it on"-Button, inline und schwebend. Wähle die Farbe des Kleides, öffne die Anprobe und stimme zu: das Foto ist der nächste Raum.',
      },
      cue: { es: 'Toca “Try it on” y luego “Agree and continue”', en: 'Tap “Try it on”, then “Agree and continue”', pt: 'Toque em “Try it on” e depois em “Agree and continue”', fr: 'Touchez “Try it on” puis “Agree and continue”', de: 'Tippe auf “Try it on” und dann “Agree and continue”' },
    },
    {
      id: 'welcome',
      kicker: { es: 'El widget', en: 'The widget', pt: 'O widget', fr: 'Le widget', de: 'Das Widget' },
      title: { es: 'Tu foto', en: 'Your photo', pt: 'Sua foto', fr: 'Votre photo', de: 'Dein Foto' },
      body: {
        es: 'El widget guía la foto antes de tomarla. Elige una de las tres clientas de muestra, cada una con su propio vestido, y confirma la prenda que se va a probar.',
        en: 'The widget guides the photo before it is taken. Pick one of three sample customers, each in her own dress, and confirm the piece she will try on.',
        pt: 'O widget guia a foto antes de tirá-la. Escolha uma das três clientes de exemplo, cada uma com seu próprio vestido, e confirme a peça que será provada.',
        fr: 'Le widget guide la photo avant de la prendre. Choisissez l’une des trois clientes d’exemple, chacune dans sa propre robe, et confirmez la pièce à essayer.',
        de: 'Das Widget führt durch das Foto, bevor es aufgenommen wird. Wähle eine der drei Beispielkundinnen, jede in ihrem eigenen Kleid, und bestätige das Teil, das sie anprobiert.',
      },
      cue: { es: 'Toca “Upload a photo”, elige una y toca “Try it on now”', en: 'Tap “Upload a photo”, pick one and tap “Try it on now”', pt: 'Toque em “Upload a photo”, escolha uma e toque em “Try it on now”', fr: 'Touchez “Upload a photo”, choisissez-en une et touchez “Try it on now”', de: 'Tippe auf “Upload a photo”, wähle eines und tippe auf “Try it on now”' },
    },
    {
      id: 'result',
      kicker: { es: 'El widget', en: 'The widget', pt: 'O widget', fr: 'Le widget', de: 'Das Widget' },
      title: { es: 'Tu look', en: 'Your look', pt: 'Seu look', fr: 'Votre look', de: 'Dein Look' },
      body: {
        es: 'El widget genera el look (aquí acelerado), lo muestra con la talla y "Add to bag", y al agregarlo la bolsa de la tienda ya lo tiene.',
        en: 'The widget makes the look (sped up here), shows it with the size and "Add to bag", and once added the store’s bag already has it.',
        pt: 'O widget gera o look (aqui acelerado), mostra-o com o tamanho e "Add to bag", e ao adicioná-lo a sacola da loja já o tem.',
        fr: 'Le widget génère le look (accéléré ici), l’affiche avec la taille et "Add to bag", et une fois ajouté, le panier de la boutique l’a déjà.',
        de: 'Das Widget erzeugt den Look (hier beschleunigt), zeigt ihn mit Größe und "Add to bag", und einmal hinzugefügt, hat ihn der Einkaufsbeutel des Shops bereits.',
      },
      cue: { es: 'Espera el look, elige talla y toca “Add to bag”', en: 'Wait for the look, pick a size and tap “Add to bag”', pt: 'Espere o look, escolha o tamanho e toque em “Add to bag”', fr: 'Attendez le look, choisissez une taille et touchez “Add to bag”', de: 'Warte auf den Look, wähle eine Größe und tippe auf “Add to bag”' },
    },
    {
      id: 'build',
      kicker: { es: 'El widget', en: 'The widget', pt: 'O widget', fr: 'Le widget', de: 'Das Widget' },
      title: 'Build your look',
      body: {
        es: 'Desde el carrito, el widget combina varias piezas del bag en un solo look: la blusa, el pantalón y los zapatos, puestos en tu foto.',
        en: 'From the cart, the widget combines several pieces in the bag into one look: the shirt, the jeans and the shoes, on your photo.',
        pt: 'A partir do carrinho, o widget combina várias peças da sacola em um único look: a blusa, a calça e os sapatos, na sua foto.',
        fr: 'Depuis le panier, le widget combine plusieurs pièces du sac en un seul look : le haut, le pantalon et les chaussures, sur votre photo.',
        de: 'Aus dem Warenkorb kombiniert das Widget mehrere Teile im Beutel zu einem Look: die Bluse, die Hose und die Schuhe, auf deinem Foto.',
      },
      cue: { es: 'Marca piezas y toca “Create look”', en: 'Pick pieces and tap “Create look”', pt: 'Marque peças e toque em “Create look”', fr: 'Sélectionnez des pièces et touchez “Create look”', de: 'Wähle Teile aus und tippe auf “Create look”' },
    },
    {
      id: 'dashboard',
      kicker: 'Shopify admin',
      title: 'Usage statistics',
      body: {
        es: 'La app de Fashi dentro del admin de Shopify: el embudo del widget, las compras que vinieron de un try-on y quién lo probó. Solo conteos, sin datos de la persona.',
        en: 'Fashi’s app inside the Shopify admin: the widget funnel, the purchases that came from a try-on and who tried it on. Counts only, no personal data.',
        pt: 'O app do Fashi dentro do admin do Shopify: o funil do widget, as compras que vieram de um try-on e quem o provou. Apenas contagens, sem dados da pessoa.',
        fr: 'L’app de Fashi dans l’admin Shopify : le tunnel du widget, les achats issus d’un try-on et qui l’a essayé. Des comptes uniquement, aucune donnée personnelle.',
        de: 'Fashis App im Shopify-Admin: der Widget-Funnel, die Käufe aus einem Try-on und wer es anprobiert hat. Nur Zählwerte, keine personenbezogenen Daten.',
      },
      cue: { es: 'Cambia el periodo o abre “Activity log”', en: 'Change the period or open “Activity log”', pt: 'Mude o período ou abra “Activity log”', fr: 'Changez la période ou ouvrez “Activity log”', de: 'Ändere den Zeitraum oder öffne “Activity log”' },
    },
    {
      id: 'stats',
      kicker: 'Shopify admin',
      title: 'Activity log',
      body: {
        es: 'Cada evento del widget, con su hora, si fue cliente o invitado y el producto. Filtra por tipo o busca un producto; los datos son de la tienda de pruebas.',
        en: 'Every widget event, with its time, whether it was a customer or a guest, and the product. Filter by type or search a product; the data is from the test store.',
        pt: 'Cada evento do widget, com seu horário, se foi cliente ou convidado e o produto. Filtre por tipo ou busque um produto; os dados são da loja de testes.',
        fr: 'Chaque événement du widget, avec son heure, s’il s’agissait d’un client ou d’un invité, et le produit. Filtrez par type ou cherchez un produit ; les données proviennent de la boutique de test.',
        de: 'Jedes Widget-Ereignis, mit Uhrzeit, ob Kunde oder Gast, und dem Produkt. Filtere nach Typ oder suche ein Produkt; die Daten stammen aus dem Test-Shop.',
      },
      cue: { es: 'Filtra por “Errors” o busca un producto', en: 'Filter by “Errors” or search a product', pt: 'Filtre por “Errors” ou busque um produto', fr: 'Filtrez par “Errors” ou cherchez un produit', de: 'Filtere nach “Errors” oder suche ein Produkt' },
    },
  ],

  // The rooms are playable: play.js draws them (prepare) and wires each copy in the corridor (play).
  prepare,
  play,

  // The mannequin at the end of the corridor (unchanged from the original tour).
  centerpiece(THREE) {
    const mann = new THREE.Group();
    const prof = [[0,3.4],[.3,3.3],[.3,3.02],[.52,2.74],[.92,2.46],[1.05,2.05],[1.16,1.6],[1.04,1.08],[.84,.4],[.8,0],[.95,-.55],[1.06,-1.05],[.92,-1.45],[.26,-1.58],[.1,-1.66]]
      .map((p) => new THREE.Vector2(p[0], p[1]));
    mann.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 64), new THREE.MeshPhysicalMaterial({ color: 0x6001d3, roughness: 0.42, metalness: 0.18, clearcoat: 0.7, sheen: 1, sheenColor: new THREE.Color(0xb98bff) })));
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.4, 16), new THREE.MeshStandardMaterial({ color: 0x2a1a44, metalness: 0.6, roughness: 0.4 }));
    pole.position.y = -2.3;
    mann.add(pole);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.12, 40), new THREE.MeshStandardMaterial({ color: 0x1a1030, metalness: 0.5, roughness: 0.35 }));
    base.position.y = -3.05;
    mann.add(base);
    return mann;
  },

  // The pieces floating behind the intro and the corridor: one per chapter and per room.
  figure: {
    // Where it floats, per chapter and behind the corridor ('tour'): [x, y, scale, opacity, tilt]
    placements: {
      desk: { company: [5.0, 1.2, 0.7, 1, 0.1], built: [0, 1.0, 1.15, 0.28, 0], founders: [0, -0.9, 0.75, 0.45, 0], testimonials: [6.1, 0.1, 0.95, 0.6, -0.08], tour: [0, -0.1, 1.1, 0.35, 0] },
      phone: { company: [1.2, -2.0, 0.45, 0.55, 0.1], built: [0, 1.2, 0.8, 0.25, 0], founders: [0, 0, 0.6, 0.4, 0], testimonials: [1.4, -1.6, 0.55, 0.32, -0.08], tour: [0, 0.8, 0.7, 0.4, 0] },
    },
    // Which piece shows where. 'tour' is the one piece behind the whole corridor.
    wardrobe: {
      company: 'dress',
      built: 'shoes',
      founders: 'coat',
      testimonials: 'shirt',
      tour: 'dress',
    },
    pieces: {
      dress: (THREE) => {
        const k = kit(THREE);
        const g = k.group();
        g.add(k.lathe([[0.5,1.92],[0.6,1.72],[0.6,1.38],[0.5,1.02],[0.44,0.8],[0.5,0.58],[0.7,0.12],[0.98,-0.55],[1.28,-1.3],[1.56,-2.05],[1.7,-2.36],[1.62,-2.44]], 0.58));
        g.add(k.ring(0.455, 0.8));
        [-1, 1].forEach((s) => g.add(k.tube([[s * 0.3, 1.9, 0.42], [s * 0.4, 2.3, 0.1], [s * 0.42, 2.34, -0.1], [s * 0.3, 1.9, -0.42]], 0.035, k.cloth)));
        g.add(k.hanger(2.34));
        return g;
      },
      skirt: (THREE) => {
        const k = kit(THREE);
        const g = k.group();
        g.add(k.lathe([[0.55,0.95],[0.56,0.8],[0.66,0.45],[0.92,-0.2],[1.25,-0.95],[1.58,-1.7],[1.68,-1.95],[1.6,-2.02]], 0.8));
        g.add(k.ring(0.565, 0.88, 0.07));
        // Clip strings from the hanger bar to the waistband.
        [-1, 1].forEach((s) => g.add(k.tube([[s * 0.9, 2.34, 0], [s * 0.6, 1.6, 0], [s * 0.52, 0.95, 0]], 0.012, k.metal)));
        g.add(k.hanger(2.34));
        return g;
      },
      coat: (THREE) => {
        const k = kit(THREE);
        const g = k.group();
        // Flattened like cloth on a hanger, shoulders resting on the hanger's arms.
        const body = k.group();
        const wool = cottonPlain(THREE);
        body.add(k.lathe([[0.36,2.12],[0.6,2.0],[0.8,1.84],[0.84,1.5],[0.76,0.9],[0.7,0.6],[0.8,-0.4],[0.92,-1.6],[1.0,-2.3],[0.94,-2.38]], 0.4, 0.035, wool));
        body.add(k.lathe([[0.34,2.3],[0.46,2.2],[0.54,2.06],[0.42,2.04]], 9, 0, wool));
        body.add(k.ring(0.72, 0.62, 0.06));
        body.scale.z = 0.5;
        g.add(body);
        [-1, 1].forEach((s) => {
          const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 2.2, 32, 1, true), wool);
          sleeve.position.set(s * 0.96, 0.72, 0);
          sleeve.rotation.z = s * 0.1;
          sleeve.scale.z = 0.6;
          g.add(sleeve);
          g.add(k.ring(0.25, 0, 0.04, [s * 1.07, -0.37, 0], [Math.PI / 2, 0, s * 0.1]));
          // Lapels.
          const lapel = new THREE.Shape();
          lapel.moveTo(0, 0); lapel.lineTo(0.42, 0.04); lapel.lineTo(0.06, -0.7); lapel.closePath();
          const l = new THREE.Mesh(new THREE.ExtrudeGeometry(lapel, { depth: 0.02, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2 }), wool);
          l.position.set(s * 0.04, 2.0, 0.38);
          l.rotation.x = -0.12;
          l.scale.x = s;
          g.add(l);
        });
        for (let i = 0; i < 4; i++) {
          const b = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), k.rose);
          b.position.set(0, 1.2 - i * 0.55, 0.42);
          g.add(b);
        }
        g.add(k.hanger(1.72));
        g.userData.sway = true;
        return g;
      },
      shoes: (THREE) => {
        const k = kit(THREE);
        const g = k.group();
        // A pump seen from the side: toe, vamp and heel counter, extruded and rounded; the
        // stiletto is its own tapered rod so it stays thin.
        const side = new THREE.Shape();
        side.moveTo(1.3, 0.04);
        side.bezierCurveTo(1.36, 0.22, 1.2, 0.34, 0.95, 0.36);
        side.bezierCurveTo(0.6, 0.4, 0.35, 0.46, 0.1, 0.52);
        side.bezierCurveTo(-0.3, 0.6, -0.7, 0.9, -0.98, 0.96);
        side.lineTo(-1.07, 0.9);
        side.bezierCurveTo(-1.1, 0.76, -1.08, 0.6, -1.02, 0.52);
        side.bezierCurveTo(-0.7, 0.5, -0.35, 0.28, 0.0, 0.08);
        side.bezierCurveTo(0.25, -0.02, 0.7, -0.02, 1.3, 0.04);
        const shoe = () => {
          const m = new THREE.Mesh(new THREE.ExtrudeGeometry(side, { depth: 0.34, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.07, bevelSegments: 8, curveSegments: 24 }), k.cloth);
          m.geometry.translate(0, 0, -0.17);
          const heel = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.035, 1.34, 20), k.cloth);
          heel.position.set(-0.93, -0.16, 0);
          heel.rotation.z = -0.05;
          const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 20), k.rose);
          tip.position.set(-0.9, -0.84, 0);
          const s = new THREE.Group();
          s.add(m, heel, tip);
          return s;
        };
        const left = shoe();
        left.position.set(-0.15, 0, 0.42);
        left.rotation.y = 0.12;
        const right = shoe();
        right.position.set(0.25, 0.1, -0.42);
        right.rotation.y = -0.08;
        g.add(left, right);
        g.scale.setScalar(1.35);
        g.position.y = -0.2;
        return g;
      },
      shirt: (THREE) => {
        const k = kit(THREE);
        const g = k.group();
        // A cotton shirt as a cloth panel: its outline, stripes, cuffs and pocket are painted
        // on a canvas; the panel is dense enough to bulge and fold like fabric.
        const W = 512, H = 640, PW = 2.6, PH = 3.25, TOP = 2.225;
        const c = document.createElement('canvas');
        c.width = W; c.height = H;
        const x = c.getContext('2d');
        const outline = new Path2D();
        outline.moveTo(201, 30);
        outline.quadraticCurveTo(256, 78, 311, 30);
        outline.lineTo(417, 74); outline.lineTo(470, 104);
        outline.lineTo(494, 476); outline.lineTo(436, 482);
        outline.lineTo(394, 205); outline.lineTo(396, 578);
        outline.quadraticCurveTo(256, 640, 116, 578);
        outline.lineTo(118, 205); outline.lineTo(76, 482);
        outline.lineTo(18, 476); outline.lineTo(42, 104);
        outline.lineTo(95, 74); outline.closePath();
        x.save();
        x.clip(outline);
        const base = x.createRadialGradient(256, 260, 40, 256, 300, 360);
        base.addColorStop(0, '#7a3cf0'); base.addColorStop(1, '#4a10a8');
        x.fillStyle = base; x.fillRect(0, 0, W, H);
        x.fillStyle = 'rgba(214,190,255,.16)';
        for (let i = 0; i < W; i += 11) x.fillRect(i, 0, 3, H); // fine stripes
        x.fillStyle = '#ff5c8a'; // cuffs
        x.fillRect(0, 438, 120, 50); x.fillRect(392, 438, 120, 50);
        x.fillStyle = 'rgba(30,0,70,.35)'; // placket
        x.fillRect(247, 70, 18, 560);
        x.strokeStyle = 'rgba(30,0,70,.45)'; x.lineWidth = 2;
        x.strokeRect(300, 170, 62, 70); // pocket
        x.beginPath(); x.moveTo(118, 205); x.lineTo(95, 74); x.moveTo(394, 205); x.lineTo(417, 74); x.stroke(); // sleeve seams
        x.lineWidth = 26; x.strokeStyle = 'rgba(20,0,50,.35)'; x.stroke(outline); // soft edge shade
        x.restore();
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        const cotton = new THREE.MeshPhysicalMaterial({ map: tex, alphaTest: 0.5, roughness: 0.88, metalness: 0, sheen: 0.5, sheenRoughness: 0.8, sheenColor: new THREE.Color(0xb98bff), side: THREE.DoubleSide });
        // Volume: how far each point of the panel is from the shirt's edge (a distance
        // transform of the painted outline) sets how much it puffs out, so front and back meet
        // at the rim like a filled garment. Kept shallow on purpose.
        const SX = 96, SY = 120, FRONT = 0.17, BACK = 0.11;
        const alpha = x.getImageData(0, 0, W, H).data;
        const cols = SX + 1, rows = SY + 1;
        const dist = new Float32Array(cols * rows);
        for (let j = 0; j < rows; j++)
          for (let i = 0; i < cols; i++) {
            const px = Math.min(W - 1, Math.round((i / SX) * (W - 1))), py = Math.min(H - 1, Math.round((j / SY) * (H - 1)));
            dist[j * cols + i] = alpha[(py * W + px) * 4 + 3] > 127 ? 1e9 : 0;
          }
        for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
          const n = j * cols + i;
          if (i) dist[n] = Math.min(dist[n], dist[n - 1] + 1);
          if (j) dist[n] = Math.min(dist[n], dist[n - cols] + 1);
        }
        for (let j = rows - 1; j >= 0; j--) for (let i = cols - 1; i >= 0; i--) {
          const n = j * cols + i;
          if (i < cols - 1) dist[n] = Math.min(dist[n], dist[n + 1] + 1);
          if (j < rows - 1) dist[n] = Math.min(dist[n], dist[n + cols] + 1);
        }
        const puff = (n) => { const t = Math.min(dist[n] / 14, 1); return 1 - (1 - t) * (1 - t); };
        const ripple = (u, v) => 0.022 * Math.sin(v * 17 + u * 5) * v + 0.012 * Math.sin(u * 23);
        const front = new THREE.PlaneGeometry(PW, PH, SX, SY);
        const back = front.clone();
        const fp = front.attributes.position, bp = back.attributes.position;
        const height = new Float32Array(fp.count);
        for (let n = 0; n < fp.count; n++) {
          const u = fp.getX(n) / PW + 0.5, v = 0.5 - fp.getY(n) / PH;
          const b = puff(n);
          height[n] = FRONT * b + ripple(u, v) * b;
          fp.setZ(n, height[n]);
          bp.setZ(n, -BACK * b);
        }
        front.computeVertexNormals();
        back.computeVertexNormals();
        const fold = (u, v) => height[Math.round(v * SY) * cols + Math.round(u * SX)];
        [front, back].forEach((geo) => {
          const panel = new THREE.Mesh(geo, cotton);
          panel.position.y = TOP - PH / 2;
          g.add(panel);
        });
        // Collar points and buttons sit on the cloth.
        const at = (px, py) => [((px / W) - 0.5) * PW, TOP - (py / H) * PH, fold(px / W, py / H)];
        [-1, 1].forEach((s) => {
          const tri = new THREE.Shape();
          tri.moveTo(0, 0); tri.lineTo(0.3, 0.03); tri.lineTo(0.06, -0.28); tri.closePath();
          const point = new THREE.Mesh(new THREE.ExtrudeGeometry(tri, { depth: 0.015, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2 }), cottonPlain(THREE));
          const [px, py, pz] = at(256, 40);
          point.position.set(px + s * 0.02, py, pz + 0.05);
          point.rotation.x = -0.2;
          point.scale.x = s;
          g.add(point);
        });
        for (let i = 0; i < 6; i++) {
          const b = new THREE.Mesh(new THREE.SphereGeometry(0.032, 14, 10), k.rose);
          const [bx, by, bz] = at(256, 110 + i * 82);
          b.position.set(bx, by, bz + 0.02);
          b.scale.z = 0.5;
          g.add(b);
        }
        const h = k.hanger(1.765);
        h.position.z = -0.03;
        g.add(h);
        g.userData.sway = true;
        return g;
      },
    },
  },
};

// Matte fabric (cotton, wool): no clearcoat, so it reads as cloth rather than plastic.
function cottonPlain(THREE) {
  return new THREE.MeshPhysicalMaterial({ color: 0x5a14c4, roughness: 0.9, metalness: 0, sheen: 0.6, sheenRoughness: 0.8, sheenColor: new THREE.Color(0xb98bff), side: THREE.DoubleSide });
}

// Shared parts for the pieces: the tour's cloth, its rose trim and a metal hanger.
function kit(THREE) {
  const cloth = new THREE.MeshPhysicalMaterial({ color: 0x6001d3, roughness: 0.42, metalness: 0.12, clearcoat: 0.6, sheen: 1, sheenColor: new THREE.Color(0xb98bff), side: THREE.DoubleSide });
  const rose = new THREE.MeshStandardMaterial({ color: 0xff5c8a, roughness: 0.35, metalness: 0.3 });
  const metal = new THREE.MeshStandardMaterial({ color: 0xb98bff, metalness: 0.7, roughness: 0.3 });
  const tube = (pts, r, m) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 48, r, 10, false), m);
  return {
    cloth, rose, metal, tube,
    group: () => new THREE.Group(),
    // A lathed shell; below `foldFrom` the surface ripples into folds, stronger toward the hem.
    lathe(points, foldFrom, depth = 0.075, material = cloth) {
      const g = new THREE.LatheGeometry(points.map((p) => new THREE.Vector2(p[0], p[1])), 160);
      const pos = g.attributes.position;
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        const t = Math.min(Math.max((foldFrom - v.y) / 3, 0), 1);
        const th = Math.atan2(v.z, v.x);
        const f = 1 + depth * t * Math.sin(11 * th) + depth * 0.4 * t * Math.sin(5 * th + 1.3);
        pos.setXYZ(i, v.x * f, v.y, v.z * f);
      }
      g.computeVertexNormals();
      return new THREE.Mesh(g, material);
    },
    // A rose band: a waist ribbon, a cuff.
    ring(radius, y, thick = 0.045, at, rot) {
      const m = new THREE.Mesh(new THREE.TorusGeometry(radius, thick, 12, 64), rose);
      m.rotation.x = Math.PI / 2;
      m.position.y = y;
      if (at) m.position.set(...at);
      if (rot) m.rotation.set(...rot);
      return m;
    },
    hanger(barY) {
      const h = new THREE.Group();
      h.add(tube([[-1, barY, 0], [-0.5, barY + 0.21, 0], [0, barY + 0.44, 0], [0.5, barY + 0.21, 0], [1, barY, 0]], 0.03, metal));
      h.add(tube([[-1, barY, 0], [0, barY, 0], [1, barY, 0]], 0.022, metal));
      h.add(tube([[0, barY + 0.44, 0], [0, barY + 0.64, 0]], 0.03, metal));
      const hook = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.03, 10, 32, Math.PI * 1.35), metal);
      hook.position.set(0, barY + 0.8, 0);
      hook.rotation.z = -Math.PI * 0.35;
      h.add(hook);
      return h;
    },
  };
}
