import { Flex, Input, Select, Button, useColorMode } from "@chakra-ui/react";
import { useTranslation } from "react-i18next";

export default function Navbar({ setSearch, setRegion }) {
  const { toggleColorMode } = useColorMode();
  const { t, i18n } = useTranslation();

  return (
    <Flex p={4} gap={4} justify="space-between" flexWrap="wrap">
      <Flex gap={4}>
        <Input
          placeholder={t("search")}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Select onChange={(e) => setRegion(e.target.value)}>
          <option value="All">{t("all")}</option>
          <option value="Africa">{t("africa")}</option>
          <option value="Asia">{t("asia")}</option>
          <option value="Europe">{t("europe")}</option>
          <option value="Americas">{t("americas")}</option>
          <option value="Oceania">{t("oceania")}</option>
        </Select>
      </Flex>
      <Flex gap={2}>
        <Button onClick={toggleColorMode}>{t("dark")}</Button>
        <Button onClick={() => i18n.changeLanguage("en")}>EN</Button>
        <Button onClick={() => i18n.changeLanguage("uz")}>UZ</Button>
      </Flex>
    </Flex>
  );
}