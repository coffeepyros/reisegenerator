import { useState } from "react";
import type { Event } from "./data";
import { dataExpanded } from "./data";
import "./App.css";

function App() {
  const [roll, setRoll] = useState(0);
  const [subRoll, setSubRoll] = useState(0);
  const [event, setEvent] = useState<Event>({
    event: "",
    subeventChoices: "",
    subeventArray: [],
    choices: 0,
    subevent: "",
  });

  function getRndInteger(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function rollEvent() {
    const rndRoll = getRndInteger(0, 11);
    setRoll(() => rndRoll + 1);
    setSubRoll(() => 0);
    const newEvent: Event = { event: dataExpanded[rndRoll].event };
    if (dataExpanded[rndRoll].subeventChoices) {
      newEvent.subeventArray = dataExpanded[rndRoll].subeventChoices.split(",");
      newEvent.choices = newEvent.subeventArray.length;
    } else {
      newEvent.subeventArray = [];
      newEvent.choices = 0;
    }
    setEvent(() => newEvent);
  }

  function rollSubEvent() {
    if (event.choices && event.subeventArray) {
      const rndRoll = getRndInteger(0, event.choices - 1);
      setSubRoll(() => rndRoll + 1);
      const newEvent = { ...event, subevent: event.subeventArray[rndRoll] };
      setEvent(() => newEvent);
    }
  }

  return (
    <>
      <h1>Generator : Ereignisse auf der Reise</h1>
      <section id="center">
        <p>
          Zufälliges <code>Ereignis</code> auf der Reise auswürfel:
        </p>
        <button type="button" className="counter" onClick={() => rollEvent()}>
          {roll == 0 ? "W12 rollen" : `Würfelergebnis: ${roll}`}
        </button>
        {/* Zeige Event, wenn ausgewürfelt */}
        <p>{event.event == "" ? "" : event.event}</p>
        {event.choices && event.choices > 0 ? (
          <button
            type="button"
            className="counter"
            onClick={() => rollSubEvent()}
          >
            {subRoll == 0 ? "nochmal würfeln" : `Würfelergebnis: ${subRoll}`}
          </button>
        ) : (
          ""
        )}
        <p>{event.subevent ? event.subevent : ""}</p>
      </section>
    </>
  );
}

export default App;
