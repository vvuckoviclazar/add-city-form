import Btn from "../components/btn.jsx";

function City({
  cityName = "",
  countryName = "",
  temperature = "",
  onClick,

  ...props
}) {
  return (
    <li className="d-flex align-items-center justify-content-between ">
      <div className="d-flex align-items-center justify-content-center pt-2 gap-2 ">
        <p className="fw-bold fs-4 ">
          {cityName}, {countryName}
        </p>
        <p className="fw-bold fs-4">🌤️{temperature}°C</p>
      </div>
      <Btn onClick={onClick} className="btn-danger mb-2">
        Delete
      </Btn>
    </li>
  );
}

export default City;
