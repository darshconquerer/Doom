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
        {name: "Cineplexx", url: "https://www.cineplexx.at/"},
        {name: "nonstop Kino", url: "https://nonstopkino.at/en/"}
    ],
    "Bahrain": [
        {name: "VOX Cinemas", url: "https://bhr.voxcinemas.com/"},
        {name: "Cinepolis", url: "https://bahrain.cinepolisgulf.com/"},
        {name: "Novo Cinemas", url: "https://www.novocinemas.com/"}
    ],
    "Belgium":[
        {name: "Kinepolis", url: "https://kinepolis.be/"},
        {name: "Pathe", url: "https://www.pathe.be/"}
    ],
    "Brazil": [
        {name: "Ingresso.com", url: "https://www.ingresso.com/"},
        {name: "Cinemark", url: "https://www.cinemark.com.br/"},
        {name: "Kinoplex", url: "https://www.kinoplex.com.br/"},
        {name: "Cinepolis", url: "https://www.cinepolis.com.br/"},
        {name: "UCI Cinemas", url: "https://www.ucicinemas.com.br/"}
    ],
    "Canada": [
        {name: "Cineplex", url: "https://www.cineplex.com/"}
    ],
    "Chile": [
        { name: "Cinemark", url: "https://www.cinemark.cl/" },
        { name: "Cinépolis", url: "https://cinepolischile.cl/" },
        { name: "Cineplanet", url: "https://www.cineplanet.cl/" }
    ],
    "China": [
        { name: "Maoyan (猫眼)", url: "https://www.maoyan.com/" },
        { name: "Taopiaopiao (淘票票)", url: "https://www.taopiaopiao.com/" }
    ],
    "Colombia": [
        { name: "Cine Colombia", url: "https://www.cinecolombia.com/" },
        { name: "Cinemark", url: "https://www.cinemark.com.co/" },
        { name: "Cinépolis", url: "https://cinepolis.com.co/" },
        { name: "Royal Films", url: "https://cinemasroyalfilms.com/" },
        { name: "Procinal", url: "https://www.procinal.com.co/" }
    ],
    "Egypt": [
        { name: "VOX Cinemas", url: "https://egy.voxcinemas.com/" },
        { name: "elCinema", url: "https://elcinema.com/" }
    ],
    "Finland": [
        { name: "Finnkino", url: "https://www.finnkino.fi/" }
    ],
    "France": [
        { name: "Pathé Cinémas", url: "https://www.pathe.fr/" },
        { name: "CGR Cinémas", url: "https://www.cgrcinemas.fr/" },
        { name: "Megarama", url: "https://www.megarama.fr/" }
    ],
    "Germany": [
        { name: "Kinoheld", url: "https://www.kinoheld.de/" },
        { name: "CinemaxX", url: "https://www.cinemaxx.de/" },
        { name: "UCI Cinemas", url: "https://www.uci-kinowelt.de/" },
        { name: "Cineplex", url: "https://www.cineplex.de/" }
    ],
    "Hong Kong": [
        { name: "Broadway Circuit", url: "https://www.cinema.com.hk/en" },
        { name: "MOViE MOViE", url: "https://www.moviemovie.com.hk/en/membership/" },
        { name: "Maharaja Tickets", url: "https://maharajatickets.com/" }
    ],
    "Hungary": [
        { name: "Cinema City", url: "https://www.cinemacity.hu/" }
    ],
    "India": [
        { name: "BookMyShow", url: "https://in.bookmyshow.com/" },
        { name: "District by Zomato", url: "https://www.district.in/movies/" },
        { name: "Ticketnew", url: "https://ticketnew.com/movies" },
        { name: "PVR INOX", url: "https://www.pvrcinemas.com/home" },
        { name: "Cinépolis", url: "https://www.cinepolisindia.com/" }
    ],
    "Indonesia": [
        { name: "Cinema XXI", url: "https://21cineplex.com/" }
    ],
    "Ireland": [
        { name: "Omniplex", url: "https://www.omniplex.ie/" },
        { name: "ODEON", url: "https://www.odeoncinemas.ie/" },
        { name: "Vue", url: "https://www.myvue.com/" }
    ],
    "Israel": [
        { name: "PLANET (Yes Planet)", url: "https://www.planetcinema.co.il/" }
    ],
    "Italy": [
        { name: "UCI Cinemas", url: "https://www.ucicinemas.it/" },
        { name: "The Space Cinema", url: "https://www.thespacecinema.it/" },
        { name: "Giometti Cinema", url: "https://www.giometticinema.com/" }
    ],
    "Japan": [
        { name: "Mubichike", url: "https://mvtk.jp/" },
        { name: "TOHO Cinemas", url: "https://www.tohotheater.jp/" },
        { name: "AEON Cinema", url: "https://www.aeoncinema.com/" },
        { name: "T-Joy", url: "https://tjoy.jp/" },
        { name: "109 Cinemas", url: "https://109cinemas.net/" },
        { name: "United Cinemas", url: "https://www.unitedcinemas.jp/" }
    ],
    "Kazakhstan": [
        { name: "Ticketon", url: "https://ticketon.kz/en/cinema" }
    ],
    "Malaysia": [
        { name: "Golden Screen Cinemas (GSC)", url: "https://www.gsc.com.my/" },
        { name: "TGV Cinemas", url: "https://www.tgv.com.my/" },
        { name: "Dadi Cinema", url: "https://www.dadi.my/" }
    ],
    "Mexico": [
        { name: "Cinépolis", url: "https://cinepolis.com/" },
        { name: "Cinemex", url: "https://cinemex.com/" },
        { name: "Cinedot", url: "https://cinedot.com.mx/" }
    ],
    "Netherlands": [
        { name: "Pathé", url: "https://www.pathe.nl/" },
        { name: "Vue", url: "https://www.vuecinemas.nl/" },
        { name: "Kinepolis", url: "https://kinepolis.nl/" }
    ],
    "New Zealand": [
        { name: "HOYTS", url: "https://www.hoyts.co.nz/" }
    ],
    "Norway": [
        { name: "Nordisk Film Kino", url: "https://www.nfkino.no/" },
        { name: "ODEON Kino", url: "https://www.odeonkino.no/" }
    ],
    "Oman": [
        { name: "VOX Cinemas", url: "https://oman.voxcinemas.com/" },
        { name: "Cinépolis", url: "https://oman.cinepolisgulf.com/" },
        { name: "Novo Cinemas", url: "https://www.novocinemas.com/" }
    ],
    "Pakistan": [
        { name: "Bookme.pk", url: "https://bookme.pk/movies" },
        { name: "Nueplex Cinemas", url: "https://www.nueplex.com/" },
        { name: "Cinepax", url: "https://www.cinepax.com/" },
        { name: "Universal Cinemas", url: "https://universalcinemas.com/" }
    ],
    "Peru": [
        { name: "Cineplanet", url: "https://www.cineplanet.com.pe/" },
        { name: "Cinemark", url: "https://www.cinemark-peru.com/" },
        { name: "Cinépolis", url: "https://cinepolis.com.pe/" }
    ],
    "Philippines": [
        { name: "SM Cinema", url: "https://www.smcinema.com/" },
        { name: "Ayala Malls Cinemas", url: "https://www.sureseats.com/" },
        { name: "Robinsons Movieworld", url: "https://www.robinsonsmovieworld.com/" }
    ],
    "Poland": [
        { name: "Cinema City", url: "https://www.cinema-city.pl/" },
        { name: "Multikino", url: "https://multikino.pl/" },
        { name: "Helios", url: "https://helios.pl/" }
    ],
    "Portugal": [
        { name: "Cinemas NOS", url: "https://cinemas.nos.pt/" },
        { name: "UCI Cinemas", url: "https://www.ucicinemas.pt/" }
    ],
    "Qatar": [
        { name: "VOX Cinemas", url: "https://qat.voxcinemas.com/" },
        { name: "Novo Cinemas", url: "https://www.novocinemas.com/" }
    ],
    "Romania": [
        { name: "Cinema City", url: "https://www.cinemacity.ro/" },
        { name: "Cineplexx", url: "https://www.cineplexx.ro/" }
    ],
    "Saudi Arabia": [
        { name: "VOX Cinemas", url: "https://ksa.voxcinemas.com/" },
        { name: "muvi Cinemas", url: "https://www.muvicinemas.com/" },
        { name: "AMC Cinemas", url: "https://www.amccinemas.com/" }
    ],
    "Singapore": [
        { name: "Popcorn", url: "https://www.popcorn.app/sg" },
        { name: "Golden Village (GV)", url: "https://www.gv.com.sg/" }
    ],
    "South Africa": [
        { name: "Ster-Kinekor", url: "https://www.sterkinekor.com/" },
        { name: "Nu Metro", url: "https://numetro.co.za/" }
    ],
    "South Korea": [
        { name: "CGV", url: "https://www.cgv.co.kr/" },
        { name: "Lotte Cinema", url: "https://www.lottecinema.co.kr/" },
        { name: "Megabox", url: "https://www.megabox.co.kr/" }
    ],
    "Spain": [
        { name: "Cinesa", url: "https://www.cinesa.es/" },
        { name: "Yelmo Cines", url: "https://www.yelmocines.es/" },
        { name: "Artesiete", url: "https://www.artesiete.es/" }
    ],
    "Sweden": [
        { name: "Filmstaden", url: "https://www.filmstaden.se/" },
        { name: "Bio Bristol", url: "https://www.biobristol.se/" }
    ],
    "Switzerland": [
        { name: "Pathé", url: "https://pathe.ch/" }
    ],
    "Taiwan": [
        { name: "Vieshow Cinemas", url: "https://www.vscinemas.com.tw/" },
        { name: "Ambassador Theatres", url: "https://www.ambassador.com.tw/" },
        { name: "Showtime Cinemas", url: "https://www.showtimes.com.tw/" }
    ],
    "Thailand": [
        { name: "Major Cineplex", url: "https://www.majorcineplex.com/" },
        { name: "SF Cinema", url: "https://www.sfcinemacity.com/" }
    ],
    "Turkey": [
        { name: "Paribu Cineverse", url: "https://www.paribucineverse.com/" }
    ],
    "United Arab Emirates": [
        { name: "BookMyShow", url: "https://ae.bookmyshow.com/" },
        { name: "VOX Cinemas", url: "https://uae.voxcinemas.com/" }
    ],
    "United Kingdom": [
        { name: "ODEON", url: "https://www.odeon.co.uk/" },
        { name: "Cineworld", url: "https://www.cineworld.co.uk/" },
        { name: "Vue", url: "https://www.myvue.com/" },
        { name: "Picturehouse", url: "https://www.picturehouses.com/" }
    ],
    "United States of America": [
        { name: "Fandango", url: "https://www.fandango.com/" },
        { name: "Atom Tickets", url: "https://www.atomtickets.com/" },
        { name: "AMC Theatres", url: "https://www.amctheatres.com/" },
        { name: "Regal Cinemas", url: "https://www.regmovies.com/" },
        { name: "Cinemark", url: "https://www.cinemark.com/" }
    ],
    "Vietnam": [
        { name: "Popcorn", url: "https://www.popcorn.app/vn" },
        { name: "CGV Cinemas Vietnam", url: "https://www.cgv.vn/" },
        { name: "Lotte Cinema", url: "https://www.lottecinemavn.com/" },
        { name: "Galaxy Cinema", url: "https://www.galaxycine.vn/" }
    ],
    "Azerbaijan": [
        {name: "CinemaPlus", url: "https://www.cinemaplus.az/"}
    ],
    "Bangladesh": [
        {name: "Star Cineplex", url: "https://www.starcineplex.com/"}
    ],
    "Bolivia": [
        {name: "Cinemark", url: "https://www.cinemark.com.bo/"}
    ],
    "Bulgaria": [
        {name: "Cinema City", url: "https://www.cinemacity.bg/"}
    ],
    "Costa Rica": [
        {name: "Cinepolis", url: "https://cinepolis.com/"}
    ],
    "Croatia": [
        {name: "Cineplexx", url: "https://www.cineplexx.hr/"},
        {name: "CineStar", url: "https://www.cinestarcinemas.hr/"}
    ],
    "Czech Republic": [
        {name: "Cinema City", url: "https://www.cinemacity.cz/"}
    ],
    "Denmark": [
        {name: "Nordisk Film Biografer", url: "https://www.nfbio.dk/"}
    ],
    "Dominican Republic": [
        {name: "Caribbean Cinemas", url: "https://www.caribbeancinemas.com/"}
    ],
    "Ecuador": [
        {name: "Cinemark", url: "https://www.cinemark.com.ec/"}
    ],
    "El Salvador": [
        {name: "Cinepolis", url: "https://cinepolis.com/"}
    ],
    "Estonia": [
        {name: "Forum Cinemas", url: "https://www.forumcinemas.ee/"}
    ],
    "Georgia": [
        {name: "Cavea", url: "https://cavea.ge/"}
    ],
    "Greece": [
        {name: "Village Cinemas", url: "https://www.villagecinemas.gr/"}
    ],
    "Guatemala": [
        {name: "Cinepolis", url: "https://cinepolis.com/"}
    ],
    "Honduras": [
        {name: "Cinepolis", url: "https://cinepolis.com/"}
    ],
    "Iceland": [
        {name: "Sambio", url: "https://www.sambio.is/"}
    ],
    "Jamaica": [
        {name: "Palace Amusement", url: "https://www.palaceamusement.com/"}
    ],
    "Kenya": [
        {name: "Century Cinemax", url: "https://www.centurycinemax.co.ke/"}
    ],
    "Latvia": [
        {name: "Forum Cinemas", url: "https://www.forumcinemas.lv/"}
    ],
    "Lithuania": [
        {name: "Forum Cinemas", url: "https://www.forumcinemas.lt/"}
    ],
    "Luxembourg": [
        {name: "Kinepolis", url: "https://kinepolis.lu/"}
    ],
    "Malta": [
        {name: "Eden Cinemas", url: "https://www.edencinemas.com.mt/"}
    ],
    "Morocco": [
        {name: "Megarama", url: "https://www.megarama.ma/"}
    ],
    "Nepal": [
        {name: "QFX Cinemas", url: "https://www.qfxcinemas.com/"}
    ],
    "Nigeria": [
        {name: "Filmhouse Cinemas", url: "https://filmhouseng.com/"}
    ],
    "North Macedonia": [
        {name: "Cineplexx", url: "https://www.cineplexx.mk/"}
    ],
    "Panama": [
        {name: "Cinepolis", url: "https://cinepolis.com/"}
    ],
    "Paraguay": [
        {name: "Cinemark", url: "https://www.cinemark.com.py/"}
    ],
    "Puerto Rico": [
        {name: "Caribbean Cinemas", url: "https://www.caribbeancinemas.com/"}
    ],
    "Serbia": [
        {name: "Cineplexx", url: "https://www.cineplexx.rs/"}
    ],
    "Slovakia": [
        {name: "Cinema City", url: "https://www.cinemacity.sk/"}
    ],
    "Slovenia": [
        {name: "Cineplexx", url: "https://www.cineplexx.si/"}
    ],
    "Sri Lanka": [
        {name: "Scope Cinemas", url: "https://www.scopecinemas.com/"}
    ],
    "Trinidad and Tobago": [
        {name: "MovieTowne", url: "https://www.movietowne.com/"}
    ],
    "Ukraine": [
        {name: "Multiplex", url: "https://multiplex.ua/"}
    ],
    "Uruguay": [
        {name: "Movie Cinemas", url: "https://www.movie.com.uy/"}
    ],
    "Venezuela": [
        {name: "Cines Unidos", url: "https://www.cinesunidos.com/"}
    ]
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
const countryReleaseDate = {
    "Argentina": 15,
    "Australia": 16,
    "Austria": 15,
    "Azerbaijan": 17,
    "Bahrain": 16,
    "Bangladesh": 18,
    "Belgium": 15,
    "Bolivia": 15,
    "Brazil": 15,
    "Bulgaria": 16,
    "Canada": 18,
    "Chile": 15,
    "China": 16,
    "Colombia": 16,
    "Costa Rica": 15,
    "Croatia": 16,
    "Czech Republic": 16,
    "Denmark": 15,
    "Dominican Republic": 16,
    "Ecuador": 16,
    "Egypt": 16,
    "El Salvador": 16,
    "Estonia": 16,
    "Finland": 16,
    "France": 16,
    "Georgia": 17,
    "Germany": 16,
    "Greece": 15,
    "Guatemala": 16,
    "Honduras": 15,
    "Hong Kong": 16,
    "Hungary": 16,
    "Iceland": 17,
    "India": 17,
    "Indonesia": 16,
    "Ireland": 16,
    "Israel": 16,
    "Italy": 15,
    "Jamaica": 16,
    "Japan": 18,
    "Kazakhstan": 7,
    "Kenya": 17,
    "Latvia": 16,
    "Lithuania": 17,
    "Luxembourg": 15,
    "Malaysia": 17,
    "Malta": 16,
    "Mexico": 16,
    "Morocco": 16,
    "Nepal": 17,
    "Netherlands": 16,
    "New Zealand": 17,
    "Nigeria": 17,
    "North Macedonia": 16,
    "Norway": 16,
    "Oman": 16,
    "Pakistan": 18,
    "Panama": 16,
    "Paraguay": 16,
    "Peru": 16,
    "Philippines": 16,
    "Poland": 16,
    "Portugal": 16,
    "Puerto Rico": 17,
    "Qatar": 16,
    "Romania": 16,
    "Saudi Arabia": 16,
    "Serbia": 16,
    "Singapore": 17,
    "Slovakia": 16,
    "Slovenia": 16,
    "South Africa": 16,
    "South Korea": 16,
    "Spain": 17,
    "Sri Lanka": 17,
    "Sweden": 16,
    "Switzerland": 15,
    "Taiwan": 16,
    "Thailand": 16,
    "Trinidad and Tobago": 16,
    "Turkey": 18,
    "Ukraine": 17,
    "United Arab Emirates": 16,
    "United Kingdom": 16,
    "United States of America": 18,
    "Uruguay": 16,
    "Venezuela": 16,
    "Vietnam": 18
};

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
        if(typed === ''){
            
        }
        optionsEl.hidden = true;
        return;
    }

    if(notReleasing.includes(country)){
        optionsEl.innerHTML = '<h2>Doomsday in ' + country + '</h2>' + '<p class="empty not-releasing">Doomsday is not releasing in ' + country + '.</p>';
        optionsEl.hidden = false;
        return;
    }
    
    const results = sites[country] || [];

    let html = '<h2>Book Doomsday ticket in ' + country + '</h2>';
    if(results.length === 0){
        html += '<a class="card" href="https://www.google.com/search?q=' + encodeURIComponent('Doomsday movie tickets ' + country) + '" target="_blank" rel="noopener noreferrer">';
        html += '<h3>Search for tickets</h3>';
        html += '<span>Search online =></span>';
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
function scrollToResults(){
    if(optionsEl.hidden){
        return;
    }
    optionsEl.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

input.addEventListener('input', function(event){
    showSites();

    const pickedFromList = event.inputType === 'insertReplacementText' || !(event instanceof InputEvent);
    if(pickedFromList){
        scrollToResults();
    }
});

input.addEventListener('keydown', function(event){
    if(event.key === 'Enter'){
        showSites();
        scrollToResults();
        input.blur();
    }
});

const scrollBtns = document.querySelectorAll('.scroll-down');

scrollBtns.forEach(function(btn){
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
            btn.classList.add('hidden');
        }
        else{
            btn.classList.remove('hidden');
        }
    });
});
const releaseDate = new Date(2026, 11, 18, 0, 0, 0);
const countdownIds = ['cd-days', 'cd-hours', 'cd-minutes', 'cd-seconds'];

function pad(number){
    return String(number).padStart(2, '0');
}
function updateCountdown(){
    const diff = Math.max(0, releaseDate - new Date());
    const values = [
        Math.floor(diff/86400000),
        Math.floor(diff/360000)%24,
        Math.floor(diff/60000)%60,
        Math.floor(diff/1000)%60
    ];
    for(let i = 0; i < countdownIds.length; i++){
        const el = document.getElementById(countdownIds[i]);
        if(el){
            el.textContent = pad(values[i]);
        }
    }
}
updateCountdown();
setInterval(updateCountdown, 1000);

function countUp(id, target){
    const el = document.getElementById(id);
    if(!el){
        return;
    }
    if(window.matchMedia('(prefers-reduced-motion:reduce)').matches){
        el.textContent = target;
        return;
    }
    const duration = 1200;
    const start = performance.now();
    function step(now){
        const progress = Math.min((now - start)/ duration, 1);
        el.textContent = Math.round(target * progress);
        if(progress < 1){
            requestAnimationFrame(step);
        }
    }
    requestAnimationFrame(step);
}

let totalSites = 0;
const siteCountries = Object.keys(sites);
for(let i = 0; i < siteCountries.length; i++){
    totalSites += sites[siteCountries[i]].length;
}
const detailsEl = document.querySelector('.details');
let statsStarted = false;

function startStats(){
    if(statsStarted){
        return;
    }
    statsStarted = true;
    countUp('stat-countries', siteCountries.length);
    countUp('stat-sites', totalSites);
}
if(detailsEl && 'IntersectionObserver' in window){
    new IntersectionObserver(function(entries, observer){
        if(entries[0].isIntersecting){
            startStats();
            observer.disconnect();
        }
    }, {threshold: 0.3}).observe(detailsEl);
}
else{
    startStats();
}