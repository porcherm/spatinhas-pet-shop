import { business } from "../config/business";
import { seo } from "../lib/seo";
import {
  HeroCopy,
  Photo,
  Heading,
  FAQ,
  ContactPanel,
} from "../components/Common";
import { ContactButton } from "../components/Contact";
import OfferBrowser from "../components/OfferBrowser";

export const metadata = seo(
  "/",
  business.label + " em Cachoeirinha",
  business.subtitle,
);

export default function Home() {
  return (
    <>
      <section className="hero spatinhas-hero">
        <div className="wrap hero-inner">
          <Photo />
          <HeroCopy eyebrow="Pet shop · Cachoeirinha" />
        </div>
      </section>
      <section className="section wrap">
        <p className="eyebrow">Cuidado, companhia e aprendizado</p>
        <h2>Mais do que uma loja: apoio para a rotina.</h2>
        <p>
          Consulte produtos, cuidados e adestramento e descubra qual caminho
          faz sentido para o momento do seu pet.
        </p>
      </section>
      <section className="section wrap">
        <Heading
          title="O que seu pet precisa?"
          description="Explore as categorias ou busque por uma opção."
        />
        <OfferBrowser />
      </section>
      <section className="section travel-note">
        <div className="wrap split-story">
          <div>
            <h2>Precisa de ajuda com transporte?</h2>
            <p>
              Consulte se o transporte está disponível, a área atendida e suas
              condições.
            </p>
            <ContactButton subject="transporte">
              Consultar transporte
            </ContactButton>
          </div>
          <div className="info-stack">
            {business.features.map(([title, desc]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FAQ />
      <ContactPanel />
    </>
  );
}
