// export const data: string[] = [
//   "wir finden etwas (Skelett, Tasche, Wagen, Tier, leeres Haus, einen Brief)",
//   "wir verlieren etwas (ohje....)",
//   "wir begegnen jemandem (Patroullien, einem Bekannten, einem Helden, einem Geweihten, einer Liebschaft, Handwerker, Adligen, Dieb, Banditen, Orks, Monster, Hexe, Magier)",
//   "jemand wird verletzt (weil wir kämpfen, weil es ein Hindernis gibt, Fluss, Brücke, Hagelschlag, Blitze, Dornen, wildes Tier)",
//   "jemand wird krank (Peraine hilf)",
//   "wir helfen jemandem (Bauern bei der Ernte, kaputter Wagen, Banditen bedrohen, krankes Kind, Unfall, wichtige Nachricht überbringen, Bier austrinken weil es sonst schlecht wird)",
//   "jemand hilft uns",
//   "wir kaufen etwas (eine Segnung eines Gottes, ein Schutzamulett, eine Karte mit einem X, ein merkwürdiges Artefakt, eine magische Lampe, einen Apfel, Kuchen, einen Sack Nägel)",
//   "wir verkaufen etwas (hm.... was haben wir denn so?)",
//   "wir treffen jemanden der uns etwas spannendes erzählt (böser Druide im Wald, gute Fee im Wald, hässliche Adlige die jmd. heiraten muss, hübscher Adliger der schon verheiratet ist, störrischer Dorfbüttel der niemanden mit Waffen ins Dorf lässt, Mückenplage, zuviele Kirschen, ausgetrockneter Badesee)",
//   "wir sollen etwas überbringen/transportieren (wir haben einen Esel!)",
//   "wir finden eine Sidequest (jaaaaaaa :p)",
// ];

export type Event = {
  event: string;
  subeventChoices?: string;
  subeventArray?: string[];
  choices?: number;
  subevent?: string;
};

export const dataExpanded: Event[] = [
  {
    event:
      "wir finden etwas (Skelett, Tasche, Wagen, Tier, leeres Haus, einen Brief)",
    subeventChoices: "Skelett, Tasche, Wagen, Tier, leeres Haus, einen Brief",
  },
  { event: "wir verlieren etwas (ohje....)" },
  {
    event:
      "wir begegnen jemandem (Patroullien, einem Bekannten, einem Helden, einem Geweihten, einer Liebschaft, Handwerker, Adligen, Dieb, Banditen, Orks, Monster, Hexe, Magier)",
    subeventChoices:
      "Patroullien, einem Bekannten, einem Helden, einem Geweihten, einer Liebschaft, Handwerker, Adligen, Dieb, Banditen, Orks, Monster, Hexe, Magier",
  },
  {
    event:
      "jemand wird verletzt (weil wir kämpfen, weil es ein Hindernis gibt, Fluss, Brücke, Hagelschlag, Blitze, Dornen, wildes Tier)",
    subeventChoices:
      "weil wir kämpfen, weil es ein Hindernis gibt, Fluss, Brücke, Hagelschlag, Blitze, Dornen, wildes Tier",
  },
  { event: "jemand wird krank (Peraine hilf)" },
  {
    event:
      "wir helfen jemandem (Bauern bei der Ernte, kaputter Wagen, Banditen bedrohen, krankes Kind, Unfall, wichtige Nachricht überbringen, Bier austrinken weil es sonst schlecht wird)",
    subeventChoices:
      "Bauern bei der Ernte, kaputter Wagen, Banditen bedrohen, krankes Kind, Unfall, wichtige Nachricht überbringen, Bier austrinken weil es sonst schlecht wird",
  },
  { event: "jemand hilft uns" },
  {
    event:
      "wir kaufen etwas (eine Segnung eines Gottes, ein Schutzamulett, eine Karte mit einem X, ein merkwürdiges Artefakt, eine magische Lampe, einen Apfel, Kuchen, einen Sack Nägel)",
    subeventChoices:
      "eine Segnung eines Gottes, ein Schutzamulett, eine Karte mit einem X, ein merkwürdiges Artefakt, eine magische Lampe, einen Apfel, Kuchen, einen Sack Nägel",
  },
  { event: "wir verkaufen etwas (hm.... was haben wir denn so?)" },
  {
    event:
      "wir treffen jemanden der uns etwas spannendes erzählt (böser Druide im Wald, gute Fee im Wald, hässliche Adlige die jmd. heiraten muss, hübscher Adliger der schon verheiratet ist, störrischer Dorfbüttel der niemanden mit Waffen ins Dorf lässt, Mückenplage, zuviele Kirschen, ausgetrockneter Badesee)",
    subeventChoices:
      "böser Druide im Wald, gute Fee im Wald, hässliche Adlige die jmd. heiraten muss, hübscher Adliger der schon verheiratet ist, störrischer Dorfbüttel der niemanden mit Waffen ins Dorf lässt, Mückenplage, zuviele Kirschen, ausgetrockneter Badesee",
  },
  {
    event:
      "wir sollen etwas überbringen/transportieren (wir haben einen Esel!)",
  },
  { event: "wir finden eine Sidequest (jaaaaaaa :p)" },
];
