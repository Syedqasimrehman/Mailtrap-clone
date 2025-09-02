import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import Section from "../Components/Section";
export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const {t} = useTranslation();
  return (
    <Section className="bg-blue-65 h-[700px] text-white">
      <h1>{t("welcome")}</h1>
    </Section>
  );
}
