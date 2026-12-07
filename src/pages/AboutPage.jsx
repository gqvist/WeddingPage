import Header from "../components/header/Header.jsx";
import InfoSection from "../components/infosection/InfoSection.jsx";
import MainButton from "../components/mainbutton/MainButton.jsx";
import ScriptHeading from "../components/scriptheading/ScriptHeading.jsx";
import TextLink from "../components/textlink/TextLink.jsx";

// The "Om bröllopet" page: practical information about the day.
function AboutPage() {
  return (
    <>
      <Header isSolid />

      {/* pt-16 / md:pt-25 leaves room for the fixed header. */}
      <div className="bg-cream px-7 pt-16 pb-10 text-olive md:px-0 md:pt-25">
        <ScriptHeading as="h1" className="mt-9 md:mx-auto md:w-1/2">
          Om bröllopet
        </ScriptHeading>
      </div>

      <InfoSection title="Vigseln" variant="olive">
        <p>
          Vigseln börjar klockan 14.00 vid äppellunden i Wenngarns
          slottsträdgård. Vid alltför dåligt väder sker vigseln inne i slottet.
        </p>
        <p>
          Vi ber er att vara på plats i god tid. Gärna 45 minuter innan vigseln
          börjar.
        </p>
        <p>
          Parkering finns i anslutning till slottet. Det går också att åka
          kollektivt, men det innebär en ca 15 minuter promenad från
          busshållsplatsen. Närmaste busshållsplats är Venngarnsvägen och
          bussarna är SL 579 och UL 183.
        </p>
      </InfoSection>

      <InfoSection title="Mingel, middag och fest" variant="cream">
        <p>
          Efter vigseln börjar vi med mingel på slottets baksida, följt av
          middag i ett trädgårdstält och fest inne i slottet.
        </p>
        <p>
          Vi håller igång till klockan 02.00 med massor av skratt, dans och
          musik!
        </p>
        <p>
          Planera gärna er transport från festen i god tid med förslagsvis taxi
          eller skjuts. Om ni övernattar i Sigtuna tar det ca 7 minuter med taxi
          mellan ert boende och slottet.
        </p>
      </InfoSection>

      <InfoSection title="Tal" variant="olive">
        <p>
          Vi vill gärna ha en middag full av tal, skratt och härlig stämning! Om
          du vill hålla tal ber vi dig att höra av dig till våra toastmasters
          Samuel Baudin och André Hansson senast 2 veckor innan bröllopet.
        </p>
        {/* TODO: Add the real phone numbers as href="tel:...". */}
        <p>
          Samuel Baudin
          <br />
          <TextLink>000 000 00 00</TextLink>
        </p>
        <p>
          André Hansson
          <br />
          <TextLink>000 000 00 00</TextLink>
        </p>
        <p>
          Eller mejla till deras gemensamma mejladress{" "}
          <TextLink href="mailto:toast@antonfelicia.se">
            toast@antonfelicia.se
          </TextLink>
        </p>
      </InfoSection>

      <InfoSection title="Boende" variant="cream">
        <p>
          Om ni önskar stanna kvar över natten finns det flera trevliga hotell
          inne i Sigtuna, cirka 7 minuter taxiresa från slottet. Vi
          rekommenderar{" "}
          <TextLink href="https://www.hotellkristina.se/sv">
            Hotell Kristina
          </TextLink>{" "}
          och att ni bokar boende där redan från fredagen. Då hinner ni göra er
          i ordning i lugn och ro inför lördagens festligheter på slottet.
        </p>
        <p>
          Om ni hellre vill boka boende på Hotell Kristina från lördagen finns
          möjlighet för tidigare incheckning från klockan 13.00. Det kostar 200
          kronor. Kontakta hotellet för mer information om tidigare incheckning.
        </p>
        <p>
          Tänk på att vigseln börjar klockan 14.00 och att ni gärna får vara på
          plats på slottet cirka 45 minuter innan.
        </p>
        <p>
          <TextLink href="https://boka.hotellkristina.se/accommodation?channelId=b4321edd-352a-4ac2-89bd-62d1bf4f8eb1">
            Boka rum på hotell Kristina
          </TextLink>
        </p>
        <p>
          Andra trevliga boendemöjligheter i Sigtuna:
          <br />
          <TextLink href="https://www.sigtunastadshotell.se/">
            Sigtuna Stadshotell
          </TextLink>
          <br />
          <TextLink href="https://sigtunastiftelsen.se/">
            Sigtunastiftelsen Hotell &amp; Konferens
          </TextLink>
        </p>
      </InfoSection>

      <InfoSection title="Klädkod" variant="olive">
        <p>
          Klädkoden är kavaj. Det innebär kostym, klänning, byxdress eller kjol.
        </p>
        <p>
          Till kostym bär du skjorta och gärna slips eller fluga. Klänningar och
          kjolar får gärna vara knälånga, midi eller längre.
        </p>
        <p>
          Somriga färger och både ljusa och mörka passar fint. Men det
          viktigaste för oss är att du har på dig något som får dig att känna
          dig bekväm och fin!
        </p>
      </InfoSection>

      <InfoSection title="Övrigt" variant="cream">
        <p>
          Vi älskar barn, men just idag får de stanna hemma. Ammande barn är
          såklart välkomna.
        </p>
        <p>
          Att ni är med och firar vår kärlek är det allra viktigaste för oss. Om
          ni ändå vill uppvakta oss med en gåva tar vi gärna emot bidrag till
          vår bröllopsresa. Då kan ni swisha 000 000 00 00 (Namn Namnsson)
        </p>
      </InfoSection>

      <InfoSection title="Bra att tänka på" variant="olive">
        <p>
          Om vädret tillåter kommer stora delar av dagen spenderas utomhus på
          gräs och grus. Vi rekommenderar därför bred klack för dig som vill
          bära klackskor. Du hittar också annan bra information i våra frågor
          och svar.
        </p>
        <MainButton
          className="mt-2 min-w-[8.3rem] md:min-w-[9.4rem]"
          variant="cream"
          to="/"
          state={{ scrollTo: "fragor" }}
        >
          Frågor och svar
        </MainButton>
      </InfoSection>

      <InfoSection title="Hitta till Wenngarns slott" variant="cream">
        {/* Embed code from Google Maps: Share -> Embed a map. No API key needed. */}
        <iframe
          className="aspect-[5712/4268] w-full rounded-[0.3rem] border-0"
          title="Karta till Wenngarns slott"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2016.0624950444603!2d17.718937!3d59.6486095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x465fba3d3b5a80d7%3A0xbef6ca5454ce6a3a!2sWenngarns%20slott!5e0!3m2!1ssv!2sse!4v1796631301178!5m2!1ssv!2sse"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </InfoSection>
    </>
  );
}

export default AboutPage;
