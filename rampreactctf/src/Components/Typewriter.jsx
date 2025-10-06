import { useEffect, useState } from "react";

const DELAY = 500;

export default function Typewriter({ textToDisplay }) {
  const [typewriterText, setTypeWriterText] = useState("");
  const [ctfResponse, setCTFResponse] = useState("");

  useEffect(
    () => {
      const index = typewriterText.length + 1;
      if (textToDisplay != null && index <= textToDisplay.length) {

        const timeoutId = setTimeout(
          () => {
            setTypeWriterText(textToDisplay.slice(0, index));
          },
          DELAY,
          () => clearTimeout(timeoutId)
        );
      }
    },
    [textToDisplay, typewriterText],
    displayCTFResponse()
  );


  function displayCTFResponse() {
    fetch(textToDisplay)
        .then((response) => {
          setCTFResponse(response.text());
      })
  }

  return (
    <>
      <a target="_blank" rel="noreferrer" href={textToDisplay}>
        {typewriterText}
      </a>

      <h3>The Flag has been captured!</h3>
      {ctfResponse}
    </>
  );
}
