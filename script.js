/* ==========================================
   API KEY
   اگر خواستی بعداً عوضش کنی فقط همین خط را تغییر بده
========================================== */

const API_KEY = "3793abbfa219e956080b2f56c9262cfb";

/* ==========================================
   گرفتن المنت‌های HTML
========================================== */

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherBox = document.getElementById("weatherBox");
const loading = document.getElementById("loading");
const errorBox = document.getElementById("error");

const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feelsLike = document.getElementById("feelsLike");
const weatherIcon = document.getElementById("weatherIcon");

/* ==========================================
   تابع دریافت آب و هوا
========================================== */

async function getWeather(city) {
  // مخفی کردن خطا
  errorBox.classList.add("hidden");

  // نمایش لودینگ
  loading.classList.remove("hidden");

  // مخفی کردن اطلاعات قبلی
  weatherBox.classList.add("hidden");

  try {
    /*
         OpenWeather API
        */

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=fa`;

    const response = await fetch(url);

    const data = await response.json();

    // اگر شهر پیدا نشد
    if (data.cod !== 200) {
      throw new Error("شهر پیدا نشد");
    }

    /*
          قرار دادن اطلاعات داخل صفحه
        */

    cityName.textContent = `${data.name} , ${data.sys.country}`;

    temp.textContent = `${Math.round(data.main.temp)}°`;

    description.textContent = data.weather[0].description;

    humidity.textContent = `${data.main.humidity}%`;

    wind.textContent = `${data.wind.speed} m/s`;

    feelsLike.textContent = `${Math.round(data.main.feels_like)}°`;

    /*
          آیکون وضعیت هوا
        */

    weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    // نمایش نتیجه
    weatherBox.classList.remove("hidden");
  } catch (error) {
    errorBox.textContent = "خطا در دریافت اطلاعات آب و هوا";

    errorBox.classList.remove("hidden");

    console.error(error);
  } finally {
    // در هر حالت لودینگ مخفی شود
    loading.classList.add("hidden");
  }
}

/* ==========================================
   کلیک روی دکمه جستجو
========================================== */

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();

  if (!city) {
    alert("نام شهر را وارد کنید");
    return;
  }

  getWeather(city);
});

/* ==========================================
   جستجو با Enter
========================================== */

cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const city = cityInput.value.trim();

    if (!city) return;

    getWeather(city);
  }
});

/* ==========================================
   نمایش اولیه
========================================== */

getWeather("Tehran");
