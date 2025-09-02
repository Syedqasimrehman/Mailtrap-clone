import React from "react";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";

function LanguageChange() {
  const { i18n } = useTranslation();
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="">
      <FontAwesomeIcon icon={faGlobe} />
      <button className="">
        <option value="en">EN</option>
        <option value="fr">FR</option>
        <option value="ge">Ge</option>
      </button>
    </div>
  );
}

export default LanguageChange;
