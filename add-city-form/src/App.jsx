import { use, useState } from "react";
import "./index.css";
import Btn from "./components/btn.jsx";
import Input from "./components/input.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import City from "./components/city.jsx";

function App() {
  let [cities, setCities] = useState([]);
  let [cityName, setCityName] = useState("");
  let [countryName, setCountryName] = useState("");
  let [temperature, setTemperature] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    let newCity = {
      id: crypto.randomUUID(),
      name: cityName,
      country: countryName,
      temperature: Number(temperature),
    };

    setCities((prev) => [...prev, newCity]);

    console.log(newCity);

    setCityName("");
    setCountryName("");
    setTemperature("");
  }

  function deleteCity(id) {
    setCities((prev) => prev.filter((item) => item.id !== id));
    console.log(cities);
  }

  return (
    <div className="container mt-5">
      <div className="row gap-5">
        <form
          onSubmit={handleSubmit}
          className="bg-dark col-6 py-4 px-5 d-flex flex-column rounded-2"
        >
          <h3 className="text-primary fs-2 mb-3 fw-bold">Add City Form</h3>
          <Input
            value={cityName}
            type="text"
            placeholder="Enter city name..."
            onInput={(e) => setCityName(e.target.value)}
          />
          <Input
            value={countryName}
            type="text"
            placeholder="Enter country name..."
            onInput={(e) => setCountryName(e.target.value)}
          />
          <Input
            value={temperature}
            type="number"
            placeholder="Enter current temperature..."
            onInput={(e) => setTemperature(e.target.value)}
          />
          <Btn className="fs-5 fw-bold btn-primary" type="submit">
            Add City
          </Btn>
        </form>
        <ul className="col-5 d-flex justify-contend-center flex-column list-unstyled p-3 m-0 rounded-2 bg-secondary-subtle">
          <h3 className="text-dark text-center w-100 mb-4 fw-bold">Cities</h3>
          {cities.map((city) => (
            <City
              key={city.id}
              cityName={city.name}
              countryName={city.country}
              temperature={city.temperature}
              onClick={(e) => deleteCity(city.id)}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
