import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@chakra-ui/react";
import { useTranslation } from "react-i18next";

export default function CountryDetail() {
  const { code } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [country, setCountry] = useState(null);

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/alpha/${code}`)
      .then(res => res.json())
      .then(data => setCountry(data[0]));
  }, [code]);

  if (!country) return <div className="p-8">Loading...</div>;

  return (  
    <div className="p-8">
      <Button mb={4} onClick={() => navigate(-1)}>{t("back")}</Button>

      <img src={country.flags.png} className="w-64 mb-6" />
      <h1 className="text-3xl font-bold mb-4">{country.name.common}</h1>
      <p>{t("capital")}: {country.capital}</p>
      <p>{t("population")}: {country.population}</p>
      <p>{t("region")}: {country.region}</p>

      <div className="mt-8">
        <h2 className="font-bold mb-3">{t("border")}:</h2>
        <div className="flex flex-wrap gap-3">
          {country.borders?.length ? country.borders.map(b => (
            <Button key={b} onClick={() => navigate(`/country/${b}`)}>{b}</Button>
          )) : <p>{t("noBorder")}</p>}
        </div>
      </div>
    </div>
  );
}