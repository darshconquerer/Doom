if('scrollRestoration' in history){
    history.scrollRestoration = 'manual';
}

const input = document.getElementById('country-input');
const list = document.getElementById('country-list');
const optionsEl = document.getElementById('options');

const sites = {
    "Argentina": [
        {name: "Cinemark Hoyts", url: "https://www.cinemark.com.ar/"},
        {name: "Cinepolis", url: "https://www.cinepolis.com.ar/"},
        {name: "Showcase Cinema", url: "https://todoshowcase.com/"},
        {name: "Atlas Cines", url: "https://www.atlascines.com/"}
    ],
    "Australia":[
        {name: "HOYTS", url: "https://www.hoyts.com.au/"}
    ],
    "Austria": [
        {name: "Kinoheld", url: "https://www.kinoheld.de/"},
        {name: "Cineplexx", url: "https://www/cineplexx.at/"},
        {name: "nonstop Kino", url: "https://nonstopkino.at/en/"}
    ],
    "Bahrain": [
        {name: "VOX Cinemas", url: "https//bhr.voxcinemas.com/"},
        {name: "Cinepolis", url: "https://bahrain.cinepolisgulf.com/"},
        {name: "Novo Cinemas", url: "https://www.novocinema.com/"}
    ],
    "Belgium":[
        {name: "Kinepolis", url: "https://kinepolis.be/"},
        {name: "Pathe", url: "https://www.pathe.be/"}
    ],
    "Brazil": [
        {name: "Ingresso.com", url: "https:www.ingresso.com/"},
        {name: "Cinemark", url: "https://www.cinemark.com.br/"},
        {name: "Kinoplex", url: "https://www.kinoplex.com.br/"},
        {name: "Cinepolis", url: "https://www.cinepolis.com.br/"},
        {name: "UCI Cinemas", url: "https://www.ucicinemas.com.br/"}
    ],
    "Canada": [
        {name: "Cineplex", url: "https://www.cineplex.com/"}
    ],
};

const notReleasing = [
    "Afghanistan", "Andorra", "Belarus", "Bhutan", "Burundi", "Central African Republic", "Chad",
    "Comoros", "Cuba", "DR Congo", "Djibouti", "Dominica", "Timor-Leste", "East Timor", "Equatorial Guinea",
    "Eritrea", "Eswatini", "Grenada", "Guinea-Bissau", "Haiti", "Iran", "Kiribati", "Kuwait",
    "Lesotho", "Liberia", "Libya", "Liechtenstein", "Maldives", "Marshall Islands", "Mauritania",
    "Micronesia", "Monaco", "Nauru", "Niger", "North Korea", "Palau", "Russia", "Saint Kitts and Nevis",
    "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Seychelles", "Sierra Leone",
    "Solomon Islands", "Somalia", "South Sudan", "Sudan", "Syria", "Gambia", "Tonga", "Turkmenistan", "Tuvalu",
    "Vanuatu", "Vatican City", "Yemen"
];

const countries = [];
for(let i = 0; i < list.options.length; i++){
    countries.push(list.options[i].value);
}

function showSites(){
    const typed = input.value.trim().toLowerCase();
    let country = null;

    for(let i = 0; i < countries.length; i++){
        if(countries[i].toLowerCase() === typed){
            country = countries[i];
        }
    }

    if(!country){
        optionsEl.hidden = true;
        return;
    }

    if(notReleasing.includes(country)){
        optionsEl.innerHTML = '<h2>Doomsday in ' + country + '</h2>' + '<p class="empty not-releasing">Doomsday is not releasing in' + country + '.</p>';
        optionsEl.hidden = false;
        return;
    }
    
    const results = sites[country] || [];

    let html = '<h2>Book Doomsday ticket in ' + country + '</h2>';
    if(results.length === 0){
        html += '<p class = "empty"> No booking available in ' + country + ' yet</p>';
        html += '<a class="card" href="https://www.google.com/search?q=' + encodeURIComponent('Doomsday movie tickets ' + country) + '" target="_blank" rel="noopenernoreferrer">';
        html += '</a>';
    }
    else{
        for(let i = 0; i < results.length; i++){
            html += '<a class="card" href="' + results[i].url + '" target="_blank" rel="noopener noreferrer">';
            html += '<h3>' + results[i].name + '</h3>';
            html += '<span>Visit site =></span>';
            html += '</a>';
        }
    }
    optionsEl.innerHTML = html;
    optionsEl.hidden = false;
}
input.addEventListener('input', showSites);

const scrollBtn = document.getElementById('scroll-down');

scrollBtn.forEach(function(btn){
    btn.addEventListener('click', function(){
        document.querySelector('.country').scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    });
});
window.addEventListener('scroll', function(){
    scrollBtns.forEach(function(btn){
        if(window.scrollY > 80){
            scrollBtn.classList.add('hidden');
        }
        else{
            scrollBtn.classList.remove('hidden');
        }
    });
});