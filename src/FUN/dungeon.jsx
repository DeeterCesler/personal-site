'use client';

import React from "react";
import useFitIframe from "../hooks/useFitIframe";
import WaveCanvas from "../components/WaveCanvas";

const Dungeon = () => {
    const frameRef = useFitIframe();

    return(
        <div className="">
            <WaveCanvas />
            <div className="dungeon-stage">
                <div className="container">
                    <h1 className="header dungeon-title">DUNGEON CRAWLER</h1>
                </div>
                <iframe ref={frameRef} className="iframe" src="/dungeon/index.html" title="Dungeon Crawler" scrolling="no"></iframe>
            </div>
        </div>
    )
}

export default Dungeon;
