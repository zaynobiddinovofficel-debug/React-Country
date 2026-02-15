import { Card, CardBody, Image, Text } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function CountryCard({ country }) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <Card
      cursor="pointer"
      onClick={() => navigate(`/country/${country.cca3}`)}
      className="hover:scale-105 transition"
    >
      <Image src={country.flags.png} />
      <CardBody>
        <Text fontWeight="bold">{country.name.common}</Text>
        <Text>{t("population")}: {country.population}</Text>
        <Text>{t("region")}: {country.region}</Text>
      </CardBody>
    </Card>
  );
}