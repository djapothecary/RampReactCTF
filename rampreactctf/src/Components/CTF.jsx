import React, { useMemo }  from 'react';
import { useState, useCallback } from 'react';
import { DOMNav } from '../Scripts/DOMNav';
import Typewriter from '../Components/Typewriter';

const REQUESt_URL =
  "https://tns4lpgmziiypnxxzel5ss5nyu0nftol.lambda-url.us-east-1.on.aws/challenge";

/**
 * @author David Waidmann
 */

export default function CTF() {
    const [isRequestInProcess, setRequestInProcess] = useState(false);
    const [response, setResponse] = useState(null);
    const [hasError, setError] = useState(false);

    const fetchData = useCallback(() => {
        setError(false);
        setRequestInProcess(true);

        const request = new Request(REQUESt_URL);

        fetch(request)
            .then((response) => {
                //  to check the error message, uncomment the line below
                // throw new Error();
                return response.text();
            })
            .then((htmlBody) => {
                const DOMTree = new DOMNav(htmlBody);
                DOMTree.walk(DOMTree.getRootNode());

                setRequestInProcess(false);
                setResponse(DOMTree.getURL());
            })
            .catch(() => {
                setRequestInProcess(false);
                setError(true);
            });
    }, []);

    //  using useMemo so that this is only rendered with response changes
    const chars = useMemo(() => {
        if (response != null) {
            return response.split("");
        }
    }, [response]);

    if (isRequestInProcess) {
        return <p>Searching for the flag...</p>
    } else if (chars != null) {
        return (
            <Typewriter textToDisplay={response} />
        );
    }

    return (
        <>
            <button onClick={fetchData}>Click me to start hunting for the flag!</button>
            {hasError ? <p>Whoops! Something went wrong</p> : null}
        </>
    );
}