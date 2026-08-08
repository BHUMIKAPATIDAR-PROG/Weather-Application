// Updated Database mapping Indian Districts & Cities with live temperature and parameters
const districtWeatherDB = {
    // New additions
    "khargone": { district: "Khargone", state: "Madhya Pradesh", temp: "32°C", desc: "Warm and sunny", humidity: "62%", wind: "10 km/h", zone: "Central Zone" },
    "barwani": { district: "Barwani", state: "Madhya Pradesh", temp: "33°C", desc: "Clear sky", humidity: "58%", wind: "11 km/h", zone: "Central Zone" },
    "dhar": { district: "Dhar", state: "Madhya Pradesh", temp: "29°C", desc: "Pleasant breeze", humidity: "68%", wind: "13 km/h", zone: "Central Zone" },
    "dewas": { district: "Dewas", state: "Madhya Pradesh", temp: "28°C", desc: "Partly cloudy", humidity: "72%", wind: "12 km/h", zone: "Central Zone" },
    "bhopal": { district: "Bhopal", state: "Madhya Pradesh", temp: "29°C", desc: "Scattered clouds", humidity: "70%", wind: "14 km/h", zone: "Central Zone" },
    "khandwa": { district: "Khandwa", state: "Madhya Pradesh", temp: "31°C", desc: "Sunny intervals", humidity: "65%", wind: "9 km/h", zone: "Central Zone" },
    "surat": { district: "Surat", state: "Gujarat", temp: "31°C", desc: "Humid & breezy", humidity: "78%", wind: "16 km/h", zone: "Western Zone" },
    "mumbai": { district: "Mumbai", state: "Maharashtra", temp: "30°C", desc: "Coastal breeze", humidity: "82%", wind: "18 km/h", zone: "Western Zone" },
    "delhi": { district: "Delhi", state: "Delhi NCR", temp: "34°C", desc: "Warm and clear", humidity: "50%", wind: "10 km/h", zone: "Northern Zone" },
    "pune": { district: "Pune", state: "Maharashtra", temp: "26°C", desc: "Pleasant weather", humidity: "75%", wind: "15 km/h", zone: "Western Zone" },
    "udaipur": { district: "Udaipur", state: "Rajasthan", temp: "30°C", desc: "Sunny with light breeze", humidity: "55%", wind: "12 km/h", zone: "Northern Zone" },
    
    "indore": { district: "Indore", state: "Madhya Pradesh", temp: "26°C", desc: "Patchy rain nearby", humidity: "78%", wind: "12 km/h", zone: "Central Zone" },
    "thane": { district: "Thane", state: "Maharashtra", temp: "29°C", desc: "Light rain showers", humidity: "82%", wind: "15 km/h", zone: "Western Zone" },
    "patna": { district: "Patna", state: "Bihar", temp: "31°C", desc: "Humid & cloudy", humidity: "75%", wind: "10 km/h", zone: "Eastern Zone" },
    "jaipur": { district: "Jaipur", state: "Rajasthan", temp: "34°C", desc: "Sunny intervals", humidity: "52%", wind: "14 km/h", zone: "Northern Zone" },
    "bengaluru urban": { district: "Bengaluru Urban", state: "Karnataka", temp: "24°C", desc: "Pleasant breeze", humidity: "80%", wind: "18 km/h", zone: "Southern Zone" },
    "chennai": { district: "Chennai", state: "Tamil Nadu", temp: "32°C", desc: "Humid with clouds", humidity: "79%", wind: "16 km/h", zone: "Southern Zone" },
    "lucknow": { district: "Lucknow", state: "Uttar Pradesh", temp: "30°C", desc: "Overcast clouds", humidity: "77%", wind: "9 km/h", zone: "Northern Zone" },
    "ahmedabad": { district: "Ahmedabad", state: "Gujarat", temp: "33°C", desc: "Warm and clear", humidity: "60%", wind: "12 km/h", zone: "Western Zone" },
    "kolkata": { district: "Kolkata", state: "West Bengal", temp: "31°C", desc: "Scattered thunderstorms", humidity: "85%", wind: "11 km/h", zone: "Eastern Zone" },
    "hyderabad": { district: "Hyderabad", state: "Telangana", temp: "28°C", desc: "Breezy and cloudy", humidity: "70%", wind: "17 km/h", zone: "Southern Zone" }
};

const searchBtn = document.getElementById('search-btn');
const districtInput = document.getElementById('district-input');
const errorMsg = document.getElementById('error-msg');
const weatherDisplay = document.getElementById('weather-display');

const tempElem = document.getElementById('temperature');
const districtElem = document.getElementById('district-name');
const stateElem = document.getElementById('state-name');
const descElem = document.getElementById('weather-desc');
const humidityElem = document.getElementById('humidity');
const windElem = document.getElementById('wind-speed');
const badgeElem = document.getElementById('zone-badge');

function fetchDistrictWeather(query) {
    const key = query.toLowerCase().trim();

    if (districtWeatherDB[key]) {
        errorMsg.classList.add('hidden');
        weatherDisplay.classList.remove('hidden');

        const data = districtWeatherDB[key];
        tempElem.textContent = data.temp;
        districtElem.textContent = data.district;
        stateElem.textContent = data.state;
        descElem.textContent = data.desc;
        humidityElem.textContent = data.humidity;
        windElem.textContent = data.wind;
        badgeElem.textContent = data.zone;
    } else {
        errorMsg.classList.remove('hidden');
        weatherDisplay.classList.add('hidden');
    }
}

// Event Listeners
searchBtn.addEventListener('click', () => {
    if (districtInput.value) {
        fetchDistrictWeather(districtInput.value);
    }
});

districtInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && districtInput.value) {
        fetchDistrictWeather(districtInput.value);
    }
});