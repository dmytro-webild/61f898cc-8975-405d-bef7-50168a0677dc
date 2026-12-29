import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useLenis } from "lenis/react";
import { ArrowLeft, FileText } from "lucide-react";
import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import TextAnimation from "@/components/ui/TextAnimation";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";

type AgbSection = {
  number: number;
  title: string;
  paragraphs: string[];
};

const AGB_SECTIONS: AgbSection[] = [
  {
    number: 1,
    title: "Geltungsbereich und Anbieterin",
    paragraphs: [
      "Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für Film- und Fotoaufträge von Filmeundso. Das Angebot umfasst insbesondere Hochzeiten, Firmenevents, Werbevideos, Konzerte, Musikvideos und Sportfotografie. Filmeundso ist hauptsächlich in der Schweiz tätig. Einsätze im Ausland und die damit verbundenen Kosten werden individuell vereinbart.",
      "Anbieterin und Vertragspartnerin: [vollständige Firmierung und Rechtsform], [Strasse, PLZ, Ort], [geschäftliche E-Mail-Adresse].",
      "Individuelle Vereinbarungen in der bestätigten Offerte oder in nachträglichen Vereinbarungen gehen diesen AGB vor. Einkaufsbedingungen der Kundschaft gelten nur, wenn Filmeundso ihnen ausdrücklich zustimmt.",
    ],
  },
  {
    number: 2,
    title: "Offerte und Vertragsschluss",
    paragraphs: [
      "Die Offerte beschreibt Leistungsumfang und Kosten und ist, sofern darin nichts anderes steht, 30 Tage gültig. Der Vertrag kommt mit der ausdrücklichen Annahme der Offerte durch die Kundschaft zustande. Eine Bestätigung per E-Mail oder WhatsApp genügt. Filmeundso stellt diese AGB vor Vertragsabschluss zur Verfügung; sie werden mit der Offerte angenommen.",
      "Soweit diese AGB eine dokumentierte Vereinbarung oder Zustimmung verlangen, genügt eine eindeutige Erklärung per E-Mail oder WhatsApp, sofern keine gesetzliche Formvorschrift entgegensteht.",
    ],
  },
  {
    number: 3,
    title: "Leistungsumfang und Team",
    paragraphs: [
      "Massgebend ist die bestätigte Offerte. Diese legt insbesondere Einsatzdauer, Lieferumfang, Dateiformate und vereinbarte Liefertermine fest. Filmeundso führt Aufträge zur Sicherung einer hohen Produktionsqualität grundsätzlich zu zweit durch. In Ausnahmefällen kann der Einsatz durch eine einzelne Person erfolgen. Die vereinbarten Leistungen bleiben geschuldet.",
      "Die gestalterische Umsetzung erfolgt innerhalb des vereinbarten Konzepts im Stil von Filmeundso. Bestimmte Einzelaufnahmen werden nur zugesichert, wenn dies ausdrücklich vereinbart ist und die tatsächlichen Bedingungen deren Erstellung ermöglichen.",
      "Zusätzliche Leistungen, Mehrstunden sowie nachträgliche Änderungen werden vor Ausführung per E-Mail oder WhatsApp vereinbart und separat verrechnet. Filmeundso informiert vorgängig über die voraussichtlichen Mehrkosten. Vereinbarte Stundensätze ergeben sich aus der Offerte.",
    ],
  },
  {
    number: 4,
    title: "Preise und Zahlung",
    paragraphs: [
      "Alle Preise verstehen sich in Schweizer Franken (CHF). Die Offerte weist aus, ob Mehrwertsteuer enthalten ist beziehungsweise mangels Steuerpflicht nicht erhoben wird.",
      "Bei Aufträgen über CHF 3’500 ist eine Vorauszahlung von 50 % des vereinbarten Auftragswerts geschuldet. Deren Fälligkeit wird in der Offerte festgelegt. Der Restbetrag wird bei Lieferung in Rechnung gestellt. Bei Aufträgen bis einschliesslich CHF 3’500 erfolgt die Rechnungsstellung grundsätzlich vollständig bei Lieferung. Rechnungen sind innerhalb von 30 Tagen ab Rechnungsdatum ohne Abzug zahlbar, sofern nichts anderes vereinbart ist.",
      "Auf Wunsch kann eine Ratenzahlung vereinbart werden. Beträge und Fälligkeiten werden per E-Mail oder WhatsApp festgehalten. Besondere Aufwendungen, insbesondere Bewilligungen, Lizenzen und Mieten, werden in der Offerte separat ausgewiesen. Zusätzliche, nicht offerierte Kosten bedürfen der vorgängigen Zustimmung der Kundschaft. Reise- und Übernachtungskosten richten sich nach der Offerte.",
    ],
  },
  {
    number: 5,
    title: "Termine und Wetter",
    paragraphs: [
      "Liefertermine werden auftragsbezogen vereinbart. Verzögert sich die Durchführung wegen verspäteter Informationen, Materialien oder Freigaben der Kundschaft, werden die Termine angemessen angepasst. Filmeundso informiert über die Auswirkungen und vereinbart notwendige Mehrkosten vor deren Entstehung.",
      "Aussenaufnahmen sind wetterabhängig. Lassen die Wetterbedingungen einen sicheren Einsatz der Ausrüstung nicht zu, suchen Filmeundso und die Kundschaft gemeinsam eine geeignete Lösung, insbesondere einen Ersatztermin oder eine andere Location. Die Behandlung bereits entstandener Fremdkosten und allfälliger Mehrkosten wird dabei vereinbart.",
      "Regen am Hochzeitstag begründet für sich allein keinen Anspruch auf Verschiebung oder Preisreduktion, sofern die vereinbarten Leistungen unter den gegebenen Bedingungen erbracht werden können. Ein zusätzliches Shooting an einem anderen Termin wird separat vereinbart.",
    ],
  },
  {
    number: 6,
    title: "Absage und Verschiebung durch die Kundschaft",
    paragraphs: [
      "Absagen und Verschiebungswünsche sind Filmeundso unverzüglich per E-Mail oder WhatsApp mitzuteilen. Für die Fristberechnung ist der Zugang der Nachricht vor dem vereinbarten Einsatzbeginn massgebend.",
      "Bei einer Absage weniger als 72 Stunden, aber mindestens 24 Stunden vor Einsatzbeginn beträgt die Ausfallentschädigung 50 % des vereinbarten Honorars für den betroffenen Dreh- oder Fototag. Bei einer Absage weniger als 24 Stunden vor Einsatzbeginn beträgt sie 100 % dieses Honorars. Grundlage ist ausschliesslich das in der Offerte ausgewiesene Einsatzhonorar, nicht pauschal der gesamte Projektpreis.",
      "Von der Ausfallentschädigung werden ersparte Aufwendungen und anrechenbare Einnahmen aus einer Ersatzbuchung abgezogen. Die Kundschaft kann einen geringeren oder fehlenden Ausfall nachweisen. Bereits erbrachte Leistungen und nicht stornierbare, vereinbarte Fremdkosten werden zusätzlich abgerechnet, soweit sie nicht bereits in der Ausfallentschädigung enthalten sind. Vorauszahlungen werden angerechnet; eine Doppelverrechnung erfolgt nicht.",
      "Bei früheren Absagen und bei Verschiebungen werden erbrachte Leistungen, verbindliche Fremdkosten und allfällige weitere Ansprüche nach dem anwendbaren Recht abgerechnet. Zwingende Kündigungsrechte bleiben vorbehalten.",
    ],
  },
  {
    number: 7,
    title: "Mitwirkung und Bewilligungen",
    paragraphs: [
      "Die Kundschaft stellt erforderliche Informationen, Materialien, Zugänge zu Locations und Ansprechpersonen rechtzeitig bereit. Sie organisiert die für ihre Veranstaltung oder Location erforderlichen Bewilligungen, sofern nicht ausdrücklich Filmeundso damit beauftragt wird.",
      "Die Parteien legen fest, wer erforderliche Einwilligungen erkennbarer Personen einholt und über den Verwendungszweck informiert. Soweit die Kundschaft diese Aufgabe übernimmt, betrifft dies insbesondere ihre Mitarbeitenden, Mitwirkenden und Gäste. Rechte abgebildeter Personen bleiben vorbehalten; die Beauftragung allein ersetzt deren erforderliche Einwilligung nicht.",
      "Die Kundschaft stellt sicher, dass Filmeundso bereitgestellte Inhalte wie Logos, Texte, Bilder und Musik im vereinbarten Umfang verwenden darf, und weist auf Einschränkungen hin. Filmeundso klärt die Nutzbarkeit selbst beschafften Lizenzmaterials für den vereinbarten Zweck.",
      "Drohnenaufnahmen erfolgen nur im Rahmen der anwendbaren Vorschriften und bei geeigneten Sicherheits- und Wetterbedingungen. Erforderliche Abklärungen und Bewilligungen sowie deren Kosten werden auftragsbezogen vereinbart. Ein unzulässiger oder unsicherer Flug wird nicht durchgeführt.",
    ],
  },
  {
    number: 8,
    title: "Korrekturen und Abnahme",
    paragraphs: [
      "Sofern die Offerte nichts anderes vorsieht, ist eine Korrekturrunde am Schnitt beziehungsweise an der Bildauswahl innerhalb des vereinbarten Konzepts enthalten. Änderungswünsche sind innerhalb von 14 Tagen nach Bereitstellung der ersten Fassung gesammelt per E-Mail oder WhatsApp mitzuteilen. Weitere Runden und Änderungen bereits freigegebener Inhalte werden nach vorgängiger Kostenvereinbarung verrechnet.",
      "Die Kundschaft prüft die Lieferung innerhalb von 14 Tagen nach Bereitstellung und meldet erkennbare Mängel konkret. Filmeundso weist bei Bereitstellung ausdrücklich auf die Prüfungsfrist und darauf hin, dass die Lieferung ohne rechtzeitige Beanstandung hinsichtlich erkennbarer Mängel als genehmigt gilt. Verdeckte Mängel sind nach ihrer Entdeckung unverzüglich mitzuteilen. Zwingende gesetzliche Ansprüche bleiben vorbehalten.",
      "Berechtigte Mängel und Abweichungen von den vereinbarten Leistungen werden kostenlos innerhalb einer angemessenen Frist behoben und gelten nicht als kostenpflichtige Korrekturrunde. Ist die Behebung unmöglich oder schlägt sie fehl, richten sich die weiteren Ansprüche nach dem anwendbaren Recht. Eine blosse Geschmacksabweichung vom vereinbarten Stil ist kein Mangel.",
    ],
  },
  {
    number: 9,
    title: "Urheberrechte und Nutzungsrechte",
    paragraphs: [
      "Die Urheberrechte verbleiben bei den jeweiligen Urhebern. Nach vollständiger Bezahlung erhält die Kundschaft ein nicht exklusives, zeitlich und räumlich unbeschränktes Nutzungsrecht an den gelieferten Endfassungen für den vereinbarten Zweck, soweit die Offerte nichts anderes bestimmt. Bei privaten Aufträgen umfasst dies die private Nutzung; bei geschäftlichen Aufträgen die eigene Unternehmenskommunikation einschliesslich Website, Social Media, Print, Messe und Werbung.",
      "Weiterverkauf, Unterlizenzierung und eigenständige Nutzung durch Dritte sind ohne ausdrückliche Zustimmung nicht gestattet. Eine Weitergabe an technische Dienstleister zur Umsetzung der erlaubten Kundennutzung ist zulässig, sofern diesen keine eigenständigen Nutzungsrechte eingeräumt werden. Bei privaten Aufträgen ist das private Teilen im vereinbarten Rahmen zulässig.",
      "Bearbeitung oder Weiterverarbeitung der gelieferten Bilder und Filme ist ohne vorgängige ausdrückliche Zustimmung von Filmeundso per E-Mail oder WhatsApp untersagt. Ausnahmen werden einzeln vereinbart. Abweichende Lizenzbedingungen für Fremdmaterial, insbesondere Musik, Stockmaterial und Schriften, bleiben vorbehalten und werden vor Vertragsabschluss offengelegt.",
    ],
  },
  {
    number: 10,
    title: "Eigenwerbung und Vertraulichkeit",
    paragraphs: [
      "Filmeundso verwendet Arbeiten nur nach vorgängiger ausdrücklicher Zustimmung der Kundschaft für Eigenwerbung, insbesondere auf der Website, in sozialen Netzwerken und im Portfolio. Die Freigabe bezeichnet die Inhalte und Verwendungszwecke. Ohne Zustimmung erfolgt keine Veröffentlichung durch Filmeundso zu Werbezwecken. Erforderliche Rechte und Einwilligungen weiterer erkennbarer Personen werden zusätzlich berücksichtigt.",
      "Vertrauliche Arbeiten und Veröffentlichungssperren sind bereits zu Beginn im Konzeptgespräch mitzuteilen. Vereinbarte Sperrfristen werden eingehalten. Als vertraulich gekennzeichnete oder erkennbar vertrauliche Informationen werden auch ohne ausdrücklichen Hinweis vertraulich behandelt. Eine verspätete Mitteilung ersetzt keine erforderliche Veröffentlichungsfreigabe.",
    ],
  },
  {
    number: 11,
    title: "Lieferung und Archivierung",
    paragraphs: [
      "Geliefert werden die vereinbarten fertig bearbeiteten Bilder und Filme. Bilder werden grundsätzlich über picdrop bereitgestellt. Rohaufnahmen, RAW-Dateien und bearbeitbare Projektdateien sind nicht Bestandteil der Lieferung. Eine Herausgabe bedarf einer gesonderten Vereinbarung über Umfang, Kosten und Nutzungsrechte.",
      "Filmeundso archiviert Produktions- und Projektdaten während sechs Monaten ab Lieferung. Danach können diese ohne weitere Ankündigung gelöscht werden; eine erneute Bereitstellung kann anschliessend nicht verlangt werden. Gesetzliche Aufbewahrungspflichten für Geschäftsunterlagen bleiben unberührt.",
      "Die Verfügbarkeit der Downloadgalerie wird bei Bereitstellung mitgeteilt und ist von der internen Archivierung zu unterscheiden. Die Kundschaft lädt gelieferte Dateien rechtzeitig herunter, sichert diese selbst und behandelt Zugangslinks und Passwörter vertraulich.",
    ],
  },
  {
    number: 12,
    title: "Ausfall durch Filmeundso",
    paragraphs: [
      "Kann Filmeundso einen vereinbarten Einsatz aufgrund von Krankheit, Unfall oder anderen unvorhersehbaren Ereignissen nicht durchführen, wird die Kundschaft unverzüglich informiert. Filmeundso bemüht sich um eine fachlich geeignete Ersatzperson beziehungsweise ein Ersatzteam. Deren Einsatz wird mit der Kundschaft abgestimmt. Ein Ersatztermin wird nur vereinbart, wenn dies für den Auftrag sinnvoll ist und beide Parteien zustimmen.",
      "Kann die Leistung nicht erbracht werden, werden bereits bezahlte Beträge für nicht erbrachte Leistungen zurückerstattet. Bereits erbrachte, für die Kundschaft nutzbare Teilleistungen werden nachvollziehbar abgerechnet. Weitergehende Ansprüche richten sich nach der Haftungsregelung und dem zwingenden Recht.",
    ],
  },
  {
    number: 13,
    title: "Haftung",
    paragraphs: [
      "Filmeundso arbeitet mit angemessener fachlicher Sorgfalt und trifft angemessene technische und organisatorische Massnahmen zum Schutz von Aufnahmen und Projektdaten. Für absichtlich oder grobfahrlässig verursachte Schäden sowie für Personenschäden gilt die gesetzliche Haftung.",
      "Bei leichter Fahrlässigkeit ist die Haftung für Sach- und Vermögensschäden, soweit gesetzlich zulässig, auf den vorhersehbaren, vertragstypischen Schaden und höchstens auf das Honorar des betroffenen Auftrags begrenzt. Die Haftung für entgangenen Gewinn und mittelbare Folgeschäden ist bei leichter Fahrlässigkeit ausgeschlossen, soweit gesetzlich zulässig. Zwingende gesetzliche Haftung bleibt unberührt.",
      "Bei Verlust oder technischer Unbrauchbarkeit von Aufnahmen informiert Filmeundso unverzüglich und sucht eine angemessene Lösung. Ansprüche auf Rückzahlung oder Herabsetzung der Vergütung für nicht erbrachte Leistungen bleiben bestehen.",
    ],
  },
];

export default function AgbPage() {
  const lenis = useLenis();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Allgemeine Geschäftsbedingungen – Filmeundso";
    window.scrollTo(0, 0);
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const handleSectionLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionNumber: number) => {
    const element = document.getElementById(`agb-${sectionNumber}`);
    if (!element) return;
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(element, { offset: -96 });
    } else {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <StyleProvider siteBackground="none" heroBackground="none" buttonVariant="magnetic">
      <SiteBackgroundSlot />
      <section
        aria-label="Allgemeine Geschäftsbedingungen"
        className="pt-25 md:pt-30 pb-10 bg-background text-foreground"
      >
        <div className="w-content-width mx-auto flex flex-col gap-8 md:gap-10">
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="px-3 py-1 mb-1 text-sm card rounded w-fit inline-flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              <span>Rechtliches</span>
            </div>

            <TextAnimation
              text="Allgemeine Geschäftsbedingungen"
              variant="slide-up"
              gradientText={false}
              tag="h1"
              className="bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent pb-[0.1em] -mb-[0.1em] md:max-w-9/10 text-4xl md:text-6xl 2xl:text-7xl leading-[1.15] font-semibold text-center text-balance"
            />

            <p className="text-lg md:text-xl font-medium text-foreground/85">
              Filmeundso · Film und Fotografie
            </p>
            <p className="text-sm md:text-base text-foreground/60">
              Für Vertragsabschlüsse ab 1. Januar 2027
            </p>

            <div className="mt-2">
              <Button
                text="Zur Startseite"
                href="/"
                variant="primary"
                animate={false}
                className="gap-2"
              />
            </div>
          </div>

          <ScrollReveal variant="slide-up" className="w-full">
            <div className="max-w-[56rem] mx-auto flex flex-col gap-6 md:gap-8">
              <div
                role="note"
                className="card rounded-[var(--radius)] p-5 sm:p-6 border-accent/30 bg-card text-sm leading-relaxed text-foreground/75 italic"
              >
                <p>
                  ARBEITSENTWURF · Stand 9. November 2026. Firmendaten und offene Entscheidungen sind
                  vor Verwendung zu ergänzen beziehungsweise freizugeben. Die vollständigen
                  Formulierungen enthalten auch noch nicht bestätigte Ergänzungsvorschläge. Die
                  Prüfliste am Schluss gehört nicht zu den Kundenbedingungen.
                </p>
              </div>

              <nav
                aria-label="Inhaltsverzeichnis"
                className="card rounded-[var(--radius)] p-5 sm:p-7"
              >
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent mb-4">
                  Inhalt
                </h2>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                  {AGB_SECTIONS.map((section) => (
                    <li key={section.number}>
                      <a
                        href={`#agb-${section.number}`}
                        onClick={(e) => handleSectionLinkClick(e, section.number)}
                        className="group flex items-baseline gap-2.5 py-0.5 text-foreground/80 hover:text-accent transition-colors"
                      >
                        <span className="font-semibold text-accent tabular-nums w-5 shrink-0">
                          {section.number}
                        </span>
                        <span className="group-hover:underline underline-offset-4">
                          {section.title}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <article className="card rounded-[var(--radius)] p-6 sm:p-8 md:p-12">
                <div className="flex flex-col divide-y divide-foreground/10">
                  {AGB_SECTIONS.map((section) => (
                    <section
                      key={section.number}
                      id={`agb-${section.number}`}
                      className="scroll-mt-24 py-7 first:pt-0 last:pb-0 flex flex-col gap-3.5"
                    >
                      <h2 className="flex items-baseline gap-3 text-xl md:text-2xl font-semibold leading-snug text-foreground">
                        <span className="text-accent tabular-nums shrink-0">
                          {section.number}
                        </span>
                        <span>{section.title}</span>
                      </h2>
                      <div className="flex flex-col gap-3 text-base leading-relaxed text-foreground/85">
                        {section.paragraphs.map((paragraph, index) => (
                          <p key={`agb-${section.number}-p-${index}`}>{paragraph}</p>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              </article>

              <div className="flex items-center justify-between flex-wrap gap-4 px-1 text-sm text-foreground/60">
                <span>Filmeundso · AGB 2027 · Entwurf</span>
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 text-foreground/75 hover:text-accent transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Zurück zur Startseite</span>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </StyleProvider>
  );
}
