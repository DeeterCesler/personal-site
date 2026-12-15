'use client';

import React from "react";
import useFitIframe from "../hooks/useFitIframe";

const War = () => {
    const frameRef = useFitIframe({ measure: 'body' });

    return (
        <iframe ref={frameRef} className="war-frame" src="/war/quiz.html" title="Pick your war" allow="web-share; clipboard-write" scrolling="no"></iframe>
    )
}

export default War;
