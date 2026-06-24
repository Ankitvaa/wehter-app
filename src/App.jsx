import React from "react";

const countryReports = [
  {
    country: "India",
    city: "New Delhi",
    region: "Asia",
    aqi: 168,
    status: "Unhealthy",
    weather: "Hazy sun",
    temp: 34,
    humidity: 48,
    wind: 12,
    pm25: 86,
    pm10: 154,
    pressure: 1006,
    advice:
      "Use a certified mask outdoors and keep windows closed during peak traffic hours.",
  },
  {
    country: "United States",
    city: "Los Angeles",
    region: "North America",
    aqi: 78,
    status: "Moderate",
    weather: "Clear",
    temp: 26,
    humidity: 52,
    wind: 9,
    pm25: 22,
    pm10: 48,
    pressure: 1012,
    advice:
      "Sensitive groups should reduce long outdoor exertion near busy roads.",
  },
  {
    country: "United Kingdom",
    city: "London",
    region: "Europe",
    aqi: 42,
    status: "Good",
    weather: "Cloudy",
    temp: 18,
    humidity: 67,
    wind: 14,
    pm25: 10,
    pm10: 22,
    pressure: 1017,
    advice: "Air quality is comfortable for most outdoor activities.",
  },
  {
    country: "China",
    city: "Beijing",
    region: "Asia",
    aqi: 136,
    status: "Unhealthy for Sensitive Groups",
    weather: "Smog",
    temp: 29,
    humidity: 44,
    wind: 8,
    pm25: 58,
    pm10: 117,
    pressure: 1009,
    advice:
      "Children and people with asthma should choose indoor exercise today.",
  },
  {
    country: "Japan",
    city: "Tokyo",
    region: "Asia",
    aqi: 61,
    status: "Moderate",
    weather: "Light rain",
    temp: 23,
    humidity: 73,
    wind: 11,
    pm25: 17,
    pm10: 34,
    pressure: 1014,
    advice:
      "Air is acceptable; monitor symptoms if you are pollution-sensitive.",
  },
  {
    country: "Australia",
    city: "Sydney",
    region: "Oceania",
    aqi: 34,
    status: "Good",
    weather: "Breezy",
    temp: 21,
    humidity: 58,
    wind: 21,
    pm25: 8,
    pm10: 18,
    pressure: 1021,
    advice: "Excellent day for outdoor work, commuting, and training.",
  },
  {
    country: "Brazil",
    city: "Sao Paulo",
    region: "South America",
    aqi: 92,
    status: "Moderate",
    weather: "Warm clouds",
    temp: 27,
    humidity: 71,
    wind: 10,
    pm25: 29,
    pm10: 62,
    pressure: 1011,
    advice: "Keep hydration high and avoid long runs beside heavy traffic.",
  },
  {
    country: "South Africa",
    city: "Johannesburg",
    region: "Africa",
    aqi: 119,
    status: "Unhealthy for Sensitive Groups",
    weather: "Dry haze",
    temp: 22,
    humidity: 31,
    wind: 16,
    pm25: 43,
    pm10: 96,
    pressure: 1016,
    advice:
      "Sensitive groups should shorten outdoor exposure in the afternoon.",
  },
  {
    country: "Germany",
    city: "Berlin",
    region: "Europe",
    aqi: 38,
    status: "Good",
    weather: "Partly cloudy",
    temp: 20,
    humidity: 60,
    wind: 13,
    pm25: 9,
    pm10: 19,
    pressure: 1018,
    advice: "Low pollution risk with stable breathing conditions.",
  },
  {
    country: "United Arab Emirates",
    city: "Dubai",
    region: "Asia",
    aqi: 124,
    status: "Unhealthy for Sensitive Groups",
    weather: "Dust",
    temp: 38,
    humidity: 41,
    wind: 18,
    pm25: 46,
    pm10: 132,
    pressure: 1003,
    advice:
      "Limit outdoor time during dust events and use filtered indoor air.",
  },
  {
    country: "Canada",
    city: "Toronto",
    region: "North America",
    aqi: 47,
    status: "Good",
    weather: "Mild",
    temp: 19,
    humidity: 64,
    wind: 12,
    pm25: 11,
    pm10: 25,
    pressure: 1019,
    advice: "Comfortable air quality across the day.",
  },
  {
    country: "Mexico",
    city: "Mexico City",
    region: "North America",
    aqi: 108,
    status: "Unhealthy for Sensitive Groups",
    weather: "High clouds",
    temp: 24,
    humidity: 46,
    wind: 7,
    pm25: 39,
    pm10: 88,
    pressure: 1010,
    advice: "Plan exercise for early morning and avoid traffic corridors.",
  },
];

const regions = [
  "All",
  ...new Set(countryReports.map((report) => report.region)),
];

function getAqiTone(aqi) {
  if (aqi <= 50) return "good";
  if (aqi <= 100) return "moderate";
  if (aqi <= 150) return "sensitive";
  return "unhealthy";
}

function App() {
  const [query, setQuery] = React.useState("");
  const [region, setRegion] = React.useState("All");

  const filteredReports = countryReports.filter((report) => {
    const matchesQuery = `${report.country} ${report.city} ${report.status}`
      .toLowerCase()
      .includes(query.toLowerCase());
    const matchesRegion = region === "All" || report.region === region;

    return matchesQuery && matchesRegion;
  });

  const averageAqi = Math.round(
    countryReports.reduce((total, report) => total + report.aqi, 0) /
      countryReports.length
  );
  const cleanAirCount = countryReports.filter(
    (report) => report.aqi <= 50
  ).length;
  const alertCount = countryReports.filter((report) => report.aqi > 100).length;
  const featuredReport = countryReports.reduce((highest, report) =>
    report.aqi > highest.aqi ? report : highest
  );

  return (
    <main className="app-shell">
      <nav className="topbar">
        <a className="brand" href="#top" aria-label="AirSphere home">
          <span className="brand__mark">AS</span>
          <span>AirSphere</span>
        </a>

        <div className="topbar__links" aria-label="Primary navigation">
          <a href="#reports">Reports</a>
          <a href="#insights">Insights</a>
          <a href="#health">Health</a>
        </div>
      </nav>

      <section className="hero-section" id="top">
        <div className="hero-section__copy">
          <p className="eyebrow">Premium weather and AQI intelligence</p>
          <h1>Country air reports with climate clarity.</h1>
          <p className="hero-section__lead">
            Explore air quality, particulate levels, weather conditions,
            pressure, humidity, wind, and health recommendations across major
            countries in a fast, polished dashboard.
          </p>

          <div className="hero-actions">
            <a className="button button--primary" href="#reports">
              Explore Reports
            </a>
            <a className="button button--ghost" href="#insights">
              View Insights
            </a>
          </div>
        </div>

        <div className="hero-orbit" aria-label="Global AQI overview">
          <div className="hero-orbit__ring"></div>
          <div className="hero-orbit__center">
            <span>Global AQI</span>
            <strong>{averageAqi}</strong>
            <small>sample average</small>
          </div>
          <div className="orbit-card orbit-card--one">
            <span>Clean zones</span>
            <strong>{cleanAirCount}</strong>
          </div>
          <div className="orbit-card orbit-card--two">
            <span>Alerts</span>
            <strong>{alertCount}</strong>
          </div>
          <div className="orbit-card orbit-card--three">
            <span>Highest AQI</span>
            <strong>{featuredReport.country}</strong>
          </div>
        </div>
      </section>

      <section
        className="metrics-strip"
        id="insights"
        aria-label="Global insights"
      >
        <article>
          <span>{countryReports.length}</span>
          <p>country reports</p>
        </article>
        <article>
          <span>{averageAqi}</span>
          <p>average AQI</p>
        </article>
        <article>
          <span>{cleanAirCount}</span>
          <p>good air zones</p>
        </article>
        <article>
          <span>{alertCount}</span>
          <p>elevated alerts</p>
        </article>
      </section>

      <section className="report-panel" id="reports">
        <div className="section-heading">
          <p className="eyebrow">Country intelligence</p>
          <h2>Weather, AQI, pollutants, and practical guidance.</h2>
        </div>

        <div className="controls">
          <label className="search-box">
            <span>Search country</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="India, Tokyo, moderate..."
            />
          </label>

          <div className="region-tabs" aria-label="Filter by region">
            {regions.map((item) => (
              <button
                className={item === region ? "is-active" : ""}
                key={item}
                type="button"
                onClick={() => setRegion(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="country-grid">
          {filteredReports.map((report) => {
            const tone = getAqiTone(report.aqi);

            return (
              <article
                className={`country-card country-card--${tone}`}
                key={report.country}
              >
                <div className="country-card__top">
                  <div>
                    <p>{report.region}</p>
                    <h3>{report.country}</h3>
                    <span>{report.city}</span>
                  </div>
                  <div
                    className="aqi-meter"
                    style={{ "--aqi": `${Math.min(report.aqi, 200) / 2}%` }}
                  >
                    <strong>{report.aqi}</strong>
                    <span>AQI</span>
                  </div>
                </div>

                <div className="status-row">
                  <span>{report.status}</span>
                  <strong>{report.weather}</strong>
                </div>

                <div className="details-grid">
                  <div>
                    <span>Temp</span>
                    <strong>{report.temp} C</strong>
                  </div>
                  <div>
                    <span>Humidity</span>
                    <strong>{report.humidity}%</strong>
                  </div>
                  <div>
                    <span>Wind</span>
                    <strong>{report.wind} km/h</strong>
                  </div>
                  <div>
                    <span>Pressure</span>
                    <strong>{report.pressure} hPa</strong>
                  </div>
                  <div>
                    <span>PM2.5</span>
                    <strong>{report.pm25}</strong>
                  </div>
                  <div>
                    <span>PM10</span>
                    <strong>{report.pm10}</strong>
                  </div>
                </div>

                <p className="country-card__advice">{report.advice}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="health-band" id="health">
        <div>
          <p className="eyebrow">Health layer</p>
          <h2>Turn readings into safer decisions.</h2>
        </div>
        <div className="health-list">
          <article>
            <span>0-50</span>
            <strong>Good</strong>
            <p>Outdoor activity is ideal for most people.</p>
          </article>
          <article>
            <span>51-100</span>
            <strong>Moderate</strong>
            <p>Sensitive groups should watch symptoms during long exposure.</p>
          </article>
          <article>
            <span>101+</span>
            <strong>Elevated</strong>
            <p>Reduce intense outdoor activity and use cleaner indoor air.</p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default App;
