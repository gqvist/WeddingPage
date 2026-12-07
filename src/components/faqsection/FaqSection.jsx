import ScriptHeading from "../scriptheading/ScriptHeading.jsx";
import TextLink from "../textlink/TextLink.jsx";

// One question with its answer. Each paragraph of the answer is its own <p>.
function FaqItem({ question, children }) {
  return (
    <div>
      <h3 className="text-[1.1875rem] font-medium md:text-[1.3125rem]">
        {question}
      </h3>
      <div className="mt-4 space-y-[1lh] md:mt-5">{children}</div>
    </div>
  );
}

function FaqSection() {
  return (
    <section
      id="fragor"
      className="bg-cream px-11 pt-8 pb-12 text-olive md:px-0 md:pt-15 md:pb-16 md:text-lg"
    >
      <div className="mx-auto md:w-1/2">
        <ScriptHeading>Frågor och svar</ScriptHeading>

        <div className="mt-8 space-y-12 md:mt-10 md:space-y-16">
          <FaqItem question="Var och när är vigseln?">
            <p>
              Vigseln börjar klockan 14.00 vid äppellunden i Wenngarns
              slottsträdgård. Vid dåligt väder kommer vigseln ske inne i
              slottet.
            </p>
            <p>
              Vi ber er att vara på plats i god tid. Gärna 45 minuter innan
              vigseln börjar.{" "}
              <TextLink to="/om-brollopet">
                Mer information om bröllopet
              </TextLink>
            </p>
          </FaqItem>

          <FaqItem question="Finns det någonstans att bo i närheten?">
            <p>
              Ja! Vi vill gärna att ni bokar övernattning. Vi rekommenderar att
              boka rum på{" "}
              <TextLink href="https://www.hotellkristina.se/sv">
                Hotell Kristina
              </TextLink>{" "}
              i Sigtuna. Mellan slottet och hotellet tar det ca 7 minuter med
              taxi.
            </p>
          </FaqItem>

          <FaqItem question="Hur svarar jag på inbjudan?">
            <p>
              I vårt svarsformulär fyller du i om du kommer att vara med och
              fira, matpreferenser och annat som är bra för oss att veta.{" "}
              <TextLink to="/svara">Svara på inbjudan</TextLink>
            </p>
          </FaqItem>

          <FaqItem question="Vad är klädkoden?">
            <p>
              Klädkoden är kavaj. Det innebär kostym, klänning, byxdress eller
              kjol.
            </p>
            <p>
              Till kostym bär du skjorta och gärna slips eller fluga. Klänningar
              och kjolar får gärna vara knälånga, midi eller längre.
            </p>
            <p>
              Somriga färger och både ljusa och mörka passar fint. Men det
              viktigaste för oss är att du har på dig något som får dig att
              känna dig bekväm och fin!
            </p>
          </FaqItem>

          <FaqItem question="Får barn följa med?">
            <p>
              Vi älskar barn, men just idag får de stanna hemma. Ammande barn är
              såklart välkomna.
            </p>
          </FaqItem>

          <FaqItem question="Vad önskar vi oss?">
            <p>
              Att ni är med och firar vår kärlek är det allra viktigaste för
              oss.
            </p>
            <p>
              Om ni vill uppvakta oss mer än så tar vi gärna emot bidrag till
              vår bröllopsresa. Då kan ni swisha 000 000 00 00 (Namn Namnsson)
            </p>
          </FaqItem>
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
