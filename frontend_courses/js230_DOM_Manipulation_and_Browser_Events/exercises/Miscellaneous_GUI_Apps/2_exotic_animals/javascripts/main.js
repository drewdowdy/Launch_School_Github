// images from: https://www.si.edu/spotlight/open-access-animals?page=0
// captions from: wikipedia

const COL_NUM = 3;
const IMAGES = [
  {
    file: 'alpaca.jpg',
    alt: 'Three alphacas standing in a field.',
    caption: 'The alpaca (Lama pacos) is a domesticated species of South American camelid. Traditionally, alpacas were kept in herds that grazed on the level heights of the Andes of Southern Peru, Western Bolivia, Ecuador, and Northern Chile. Today, alpacas are found on farms and ranches worldwide, with thousands of animals born and raised annually. Alpacas are especially popular in North America, Europe, and Australia.',
  },
  {
    file: 'beaver.jpg',
    alt: 'A beaver standing in front of a log.',
    caption: 'Beavers (genus Castor) are large semiaquatic rodents of the Northern Hemisphere. There are two extant species: the North American beaver (Castor canadensis) and the Eurasian beaver (C. fiber). Beavers are the second-largest living rodents, after capybaras, weighing up to 50 kg (110 lb). They have stout bodies with large heads, long chisel-like incisors, brown or gray fur, hand-like front feet, webbed back feet, and tails that are flat and scaly. The two species differ in skull and tail shape and fur color. Beavers can be found in a number of freshwater habitats, such as rivers, streams, lakes and ponds. They are herbivorous, consuming tree bark, aquatic plants, grasses and sedges.',
  },
  {
    file: 'cheetah.jpg',
    alt: 'A cheetah in the grass staring at the camera.',
    caption: 'The cheetah (Acinonyx jubatus) is a species of large feline and the only living member of the genus Acinonyx. The cheetah is a pursuit predator and the fastest land animal, capable of running at 93-104 km/h (58-65 mph); it has evolved for speed, having powerful hindlimb muscles and a long lumbar spine. The cheetah has tawny to creamy white or pale buff fur which is marked with evenly spaced, solid black spots. The head is small and rounded, with a short snout and black tear-like facial streaks. It has a height of 67-94 cm (2.20-3.08 ft) at the shoulder, and the head-and-body length is between 1.1 and 1.5 m (3 ft 7 in and 4 ft 11 in). Adults weigh between 21 and 65 kg (46 and 143 lb).',
  },
  {
    file: 'degu.jpg',
    alt: 'A degu on a rock.',
    caption: "The common degu (Octodon degus), or, historically, the degu, is a small hystricomorpha rodent endemic to the Chilean matorral ecoregion of central Chile.[2] The name degu on its own indicates either the entire genus Octodon or, more commonly, just the common degu. Common degus belong to the parvorder Caviomorpha of the infraorder Hystricognathi, along with the chinchilla and guinea pig. The word degu comes from the Mapuche word dewü, meaning 'mouse' or 'rat'.[3]",
  },
  {
    file: 'elephant.jpg',
    alt: 'An elephant spraying water on its body with its trunk.',
    caption: "Elephants are the largest living land animals. Three living species are currently recognised: the African bush elephant (Loxodonta africana), the African forest elephant (L. cyclotis), and the Asian elephant (Elephas maximus). They are the only surviving members of the family Elephantidae and the order Proboscidea; extinct relatives include mammoths and mastodons. Distinctive features of elephants include a long proboscis called a trunk, tusks, large ear flaps, pillar-like legs, and tough but sensitive grey skin. The trunk is prehensile, bringing food and water to the mouth and grasping objects. Tusks, which are derived from the incisor teeth, serve both as weapons and as tools for moving objects and digging. The large ear flaps assist in maintaining a constant body temperature as well as in communication. African elephants have larger ears and concave backs, whereas Asian elephants have smaller ears and convex or level backs.",
  },
  {
    file: 'flamingo.jpg',
    alt: 'A group of many flamingos in a cold pond surrounded by snow.',
    caption: 'Flamingos or flamingoes are a type of wading bird in the family Phoenicopteridae, which is the only extant family in the order Phoenicopteriformes. There are four flamingo species distributed throughout the Americas (including the Caribbean), and two species native to Afro-Eurasia.',
  },
];

function createAnimalFigure({ file, alt, caption }) {
  let figure = document.createElement('figure');
  
  let img = document.createElement('img');
  img.setAttribute('src', `./images/${file}`);
  img.setAttribute('alt', alt);

  let timerId;
  let tooltip;

  img.addEventListener('mouseenter', event => {
    let { clientX, clientY } = event; // get mouse position

    timerId = setTimeout(() => {
      tooltip = document.createElement('div');
      tooltip.classList.add('tooltip');
      tooltip.textContent = caption;
      tooltip.style.left = `${clientX + 10}px`;
      tooltip.style.top = `${clientY + 10}px`;
      document.body.append(tooltip);
    }, 1000);
  });

  img.addEventListener('mouseleave', event => {
    clearTimeout(timerId);
    if (tooltip) {
      tooltip.remove();
      tooltip = null;
    }
  });

  figure.append(img);

  return figure;
}

let table = document.querySelector('table');

function renderAnimals() {
  let cellNum = 0;
  let tr;

  for (let info of IMAGES) {
    if (cellNum % COL_NUM === 0) {
      tr = document.createElement('tr');
      table.append(tr);
    }

    let td = document.createElement('td');
    td.append(createAnimalFigure(info));
    tr.append(td);

    cellNum++;
  }
}

renderAnimals();
