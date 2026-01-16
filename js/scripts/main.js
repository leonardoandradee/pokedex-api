//Slides Hero

var slide_hero = new Swiper(".slide-hero", {
  effect: 'fade',
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".slide-hero .main-area .area-explore .swiper-pagination",
  },
}); 

//Aos Animation

AOS.init({
  duration: 2000,
  once: true
});

//Modal Pokemons

const cardPokemon = document.querySelectorAll('.js-open-details-pokemon');
const btnCloseModal = document.querySelector('.js-close-details-pokemon');
const overlayCloseModal = document.querySelector('.js-overlay');
const countPokemons = document.getElementById('js-count-pokemons');


cardPokemon.forEach((card) => {
  card.addEventListener('click', openDetailsPokemon);
});

if(btnCloseModal) {
  overlayCloseModal.addEventListener('click', closeDetailsPokemon);
  btnCloseModal.addEventListener('click', closeDetailsPokemon);
}

//DropDown Select

const btnDropdownSelect = document.querySelector('.js-open-select-custom');

btnDropdownSelect.addEventListener('click', () => {
  btnDropdownSelect.parentElement.classList.toggle('active');
})

//Card Pokemon

const areaPokemons = document.getElementById('js-list-pokemons');

function primeiraLetraMaiuscula(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

function createCardPokemon(nome, code, imagePokemon, type) {
  let card = document.createElement('button');
  card.classList = `card-pokemon js-open-details-pokemon ${type}`;
  card.setAttribute('code-pokemon', code);
  areaPokemons.appendChild(card);

  let image = document.createElement('div');
  image.classList = 'image';
  card.appendChild(image);

  let imageSrc = document.createElement('img');
  imageSrc.setAttribute('src', imagePokemon);
  imageSrc.classList = 'thumb-img';
  image.appendChild(imageSrc);

  let infoCardPokemon = document.createElement('div');
  infoCardPokemon.classList = 'info';
  card.appendChild(infoCardPokemon);

  let infoTextPokemon = document.createElement('div');
  infoTextPokemon.classList = 'text';
  infoCardPokemon.appendChild(infoTextPokemon);

  let codePokemon = document.createElement('span');
  codePokemon.textContent = (code < 10) ? `#00${code}` : (code < 100) ? `#0${code}` : `#${code}`;
  infoTextPokemon.appendChild(codePokemon);

  let nomePokemon = document.createElement('h3');
  nomePokemon.textContent = primeiraLetraMaiuscula(nome);
  infoTextPokemon.appendChild(nomePokemon);

  let areaIcon = document.createElement('div');
  areaIcon.classList = 'icon';
  infoCardPokemon.appendChild(areaIcon);

  let imgType = document.createElement('img');
  imgType.setAttribute('src', `img/icon-types/${type}.svg`);
  areaIcon.appendChild(imgType);
}

//API Pokemon - Card Pokemon

function listingPokemons(urlApi) {
  axios({
    method: 'GET',
    url: urlApi
  })
  .then((response) => {
    const { results, next, count } = response.data;

    countPokemons.innerText = count;

    results.forEach(pokemon => {
      let urlApiDetails = pokemon.url;

      axios({
        method: 'GET',
        url: `${urlApiDetails}`
      })
      .then(response => {
        const { name, id, sprites, types } = response.data;

        const infoCard = {
          nome: name,
          code: id,
          image: sprites.other.dream_world.front_default, 
          type: types[0].type.name
        }

        createCardPokemon(infoCard.nome, infoCard.code, infoCard.image, infoCard.type);

        const cardPokemon = document.querySelectorAll('.js-open-details-pokemon');

        cardPokemon.forEach(card => {
          card.addEventListener('click', openDetailsPokemon);
        })
      })
    })
  })
}

listingPokemons('https://pokeapi.co/api/v2/pokemon?limit=9&offset=0');

function openDetailsPokemon() {
  document.documentElement.classList.add('open-modal');

  let codePokemon = this.getAttribute('code-pokemon');
  let imagePokemon = this.querySelector('.thumb-img');
  let iconTypePokemon = this.querySelector('.info .icon img');
  let namePokemonDetails = this.querySelector('.info h3').textContent;
  let codePokemonDetails = this.querySelector('.info span').textContent;

  const modalDetails = document.getElementById('js-modal-details');
  const imgPokemonModal = document.getElementById('js-image-pokemon-modal');
  const iconTypePokemonModal = document.getElementById('js-icon-type-modal');
  const namePokemonModal = document.getElementById('js-name-pokemon-modal');
  const codePokemonModal = document.getElementById('js-code-pokemon-modal');
  const heightPokemonModal = document.getElementById('js-height-pokemon');
  const weightPokemonModal = document.getElementById('js-weight-pokemon');
  const mainAbilitiesPokemonModal = document.getElementById('js-main-abilities');

  imgPokemonModal.setAttribute('src', imagePokemon.getAttribute('src'));
  modalDetails.setAttribute('type-pokemon-modal', this.classList[2]);
  iconTypePokemonModal.setAttribute('src', iconTypePokemon.getAttribute('src'));

  namePokemonModal.textContent = namePokemonDetails;
  codePokemonModal.textContent = codePokemonDetails;

  axios({
    method: 'GET',
    url: `https://pokeapi.co/api/v2/pokemon/${codePokemon}`
  })
  .then(response => {
    let data = response.data;

    let infoPokemon = {
      mainAbilities : primeiraLetraMaiuscula(data.abilities[0].ability.name),
      types: data.types,
      height: data.height,
      weight: data.weight,
      abilities: data.abilities,
      stats: data.stats,
      urlType: data.types[0].type.url
    }
    function listingTypesPokemon() {
      const areaTypesModal = document.getElementById('js-types-pokemon');

      areaTypesModal.innerHTML = "";

      let arrayTypes = infoPokemon.types;

      arrayTypes.forEach(itemType => {
        let itemList = document.createElement('li');
        areaTypesModal.appendChild(itemList);

        let spanList = document.createElement('span');
        spanList.classList = `tag-type ${itemType.type.name}`;
        spanList.textContent = primeiraLetraMaiuscula(itemType.type.name);
        itemList.appendChild(spanList);

      })
    }

    function listingWeaknesses() {
      const areaWeak = document.getElementById('js-area-weak');

      areaWeak.innerHTML = "";

      axios({
        method: 'GET',
        url: `${infoPokemon.urlType}`
      })
      .then(response => {
        let weaknesses = response.data.damage_relations.double_damage_from;

        weaknesses.forEach(itemTypeWeak => {
          let itemListWeak = document.createElement('li');
          areaWeak.appendChild(itemListWeak);

          let spanListWeak = document.createElement('span');
          spanListWeak.classList = `tag-type ${itemTypeWeak.name}`;
          spanListWeak.textContent = primeiraLetraMaiuscula(itemTypeWeak.name);
          itemListWeak.appendChild(spanListWeak);
        })
      })
    }

    heightPokemonModal.textContent = `${infoPokemon.height / 10}m`;
    weightPokemonModal.textContent = `${infoPokemon.weight / 10}kg`;
    mainAbilitiesPokemonModal.textContent = infoPokemon.mainAbilities;

    const statsHp = document.getElementById('js-stats-hp');
    const statsAttack = document.getElementById('js-stats-attack');
    const statsDefense = document.getElementById('js-stats-defense');
    const statsSpAttack = document.getElementById('js-stats-sp-attack');
    const statsSpDefense = document.getElementById('js-stats-sp-defense');
    const statsSpeed = document.getElementById('js-stats-speed');

    statsHp.style.width = `${infoPokemon.stats[0].base_stat}%`;
    statsAttack.style.width = `${infoPokemon.stats[1].base_stat}%`;
    statsDefense.style.width = `${infoPokemon.stats[2].base_stat}%`;
    statsSpAttack.style.width = `${infoPokemon.stats[3].base_stat}%`;
    statsSpDefense.style.width = `${infoPokemon.stats[4].base_stat}%`;
    statsSpeed.style.width = `${infoPokemon.stats[5].base_stat}%`;

    listingTypesPokemon();
    listingWeaknesses();
  })
}

function closeDetailsPokemon() {
  document.documentElement.classList.remove('open-modal');
}

//Type Area

const areaType = document.getElementById('js-type-area');
const areaTypeMobile = document.querySelector('.dropdown-select');

axios({
  method: 'GET',
  url: 'https://pokeapi.co/api/v2/type'
})
.then(response => {
  const { results } = response.data;

  results.forEach((type, index) => {
    if(index < 18) {

      //Type Area - Desktop

      let itemType = document.createElement('li');
      areaType.appendChild(itemType);
  
      let buttonType = document.createElement('button');
      buttonType.classList = `type-filter ${type.name}`
      buttonType.setAttribute('code-type', index + 1);
      itemType.appendChild(buttonType);
  
      let iconType = document.createElement('div');
      iconType.classList = "icon";
      buttonType.appendChild(iconType);
  
      let srcType = document.createElement('img');
      srcType.setAttribute('src', `img/icon-types/${type.name}.svg`);
      iconType.appendChild(srcType);

      let textType = document.createElement('span');
      textType.textContent = primeiraLetraMaiuscula(type.name);
      buttonType.appendChild(textType);
      
      //Type Area - Mobile

      let itemTypeMobile = document.createElement('li');
      areaTypeMobile.appendChild(itemTypeMobile);

      let buttonTypeMobile = document.createElement('button');
      buttonTypeMobile.classList = `type-filter ${type.name}`
      buttonTypeMobile.setAttribute('code-type', index + 1);
      itemTypeMobile.appendChild(buttonTypeMobile);

      let iconTypeMobile = document.createElement('div');
      iconTypeMobile.classList = "icon";
      buttonTypeMobile.appendChild(iconTypeMobile);

      let srcTypeMobile = document.createElement('img');
      srcTypeMobile.setAttribute('src', `img/icon-types/${type.name}.svg`);
      iconTypeMobile.appendChild(srcTypeMobile);

      let textTypeMobile = document.createElement('span');
      textTypeMobile.textContent = primeiraLetraMaiuscula(type.name);
      buttonTypeMobile.appendChild(textTypeMobile);

      //Filter Types

      const allTypes = document.querySelectorAll('.type-filter');

      allTypes.forEach(btn => {
        btn.addEventListener('click', filterByTypes);
      })
    }
  })
})

//Load More

const btnLoadMore = document.getElementById('js-btn-load-more');

let countPagination = 10;

function showMorePokemon() {
  listingPokemons(`https://pokeapi.co/api/v2/pokemon?limit=9&offset=${countPagination}`);

  countPagination = countPagination + 9;
}

btnLoadMore.addEventListener('click', showMorePokemon);

//Filter Types

function filterByTypes() {
  let idPokemon = this.getAttribute('code-type');

  const areaPokemons = document.getElementById('js-list-pokemons');
  const btnLoadMore = document.getElementById('js-btn-load-more');
  const countPokemonsType = document.getElementById('js-count-pokemons');
  const allTypes = document.querySelectorAll('.type-filter');

  areaPokemons.innerHTML = "";
  btnLoadMore.style.display = "none";

  const sectionPokemons = document.querySelector('.s-all-info-pokemons');
  const topSection = sectionPokemons.offsetTop;

  window.scrollTo({
    top: topSection + 316,
    behavior: 'smooth'
  })

  allTypes.forEach(type => {
    type.classList.remove('active');
  })

  this.classList.add('active');

  if(idPokemon) {
    axios({
      method: 'GET',
      url: `https://pokeapi.co/api/v2/type/${idPokemon}`
    })
    .then(response => {
  
      const { pokemon } = response.data;
      countPokemonsType.textContent = pokemon.length;
  
      pokemon.forEach(pok => {
        const { url } = pok.pokemon;
  
        axios({
          method: 'GET',
          url: `${url}`
        })
        .then(response => {
          const { name, id, sprites, types } = response.data;
  
          const infoCard = {
            nome: name,
            code: id,
            image: sprites.other.dream_world.front_default, 
            type: types[0].type.name,
            placeholder: "https://andradeleonardo.com.br/projetos/pokemon/pokeball.svg"
          }

          createCardPokemon(infoCard.nome, infoCard.code, infoCard.image?infoCard.image:infoCard.placeholder, infoCard.type);

          //  if(infoCard.image) {
          //    createCardPokemon(infoCard.nome, infoCard.code, infoCard.image, infoCard.type);
          //  } else {
          //    createCardPokemon(infoCard.nome, infoCard.code, infoCard.placeholder, infoCard.type);
          //  }
  
          const cardPokemon = document.querySelectorAll('.js-open-details-pokemon');
  
          cardPokemon.forEach(card => {
            card.addEventListener('click', openDetailsPokemon);
          })
        })
      })
    })
  }
  else {
    areaPokemons.innerHTML = "";

    listingPokemons('https://pokeapi.co/api/v2/pokemon?limit=9&offset=0');
    
    btnLoadMore.style.display = "";
  }
}

//Search Pokemon

const btnSearch = document.getElementById('js-btn-search');
const inputSearch = document.getElementById('js-input-search');

inputSearch.addEventListener('input', () => {
  if(inputSearch.value.trim() !== '') {
    btnSearch.classList.add('active');
  } else {
    btnSearch.classList.remove('active');
  }
})

btnSearch.addEventListener('click', sectionPokemons);

inputSearch.addEventListener('keyup', (event) => {
  if(event.code == 'Enter') {
    sectionPokemons();
  }
})

function sectionPokemons() {
  let valueInput = inputSearch.value.toLowerCase();
  const typeFilter = document.querySelectorAll('.type-filter');

  typeFilter.forEach(type => {
    type.classList.remove('active');
  })

  axios({
    method: 'GET',
    url: `https://pokeapi.co/api/v2/pokemon/${valueInput}`
  })
  .then(response => {
    areaPokemons.innerHTML = "";
    btnLoadMore.style.display = "none";
    countPokemons.textContent = 1;

    const { name, id, sprites, types } = response.data;
  
    const infoCard = {
      nome: name,
      code: id,
      image: sprites.other.dream_world.front_default, 
      type: types[0].type.name,
      placeholder: "https://andradeleonardo.com.br/projetos/pokemon/pokeball.svg"
    }

    createCardPokemon(infoCard.nome, infoCard.code, infoCard.image?infoCard.image:infoCard.placeholder, infoCard.type);
  
    const cardPokemon = document.querySelectorAll('.js-open-details-pokemon');
  
    cardPokemon.forEach(card => {
      card.addEventListener('click', openDetailsPokemon);
    })
  })
  .catch((error) => {
    if(error.response) {
      areaPokemons.innerHTML = "";
      btnLoadMore.style.display = "none"
      countPokemons.textContent = 0; 
      alert('Não foi encontrado nenhum resultado com essa pesquisa!');
    }
  })
}