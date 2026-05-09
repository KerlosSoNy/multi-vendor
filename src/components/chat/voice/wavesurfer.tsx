import React, { useEffect, useRef, useState } from "react";
import WaveSurfer from "wavesurfer.js";

interface WaveformProps {
    url: string;
}

interface WaveSurferOptions {
    container: HTMLDivElement;
    waveColor: string;
    progressColor: string;
    cursorColor: string;
    barWidth: number;
    barRadius: number;
    responsive: boolean;
    height: number;
    normalize: boolean;
    partialRender: boolean;
}

const formWaveSurferOptions = (ref: HTMLDivElement): WaveSurferOptions => ({
    container: ref,
    waveColor: "#027FBF20",
    progressColor: "#027FBF",
    cursorColor: "#027FBF",
    barWidth: 1,
    barRadius: 3,
    responsive: true,
    height: 40,
    normalize: true,
    partialRender: true
});

const Waveform: React.FC<WaveformProps> = ({ url }) => {
    const waveformRef = useRef<HTMLDivElement | null>(null);
    const wavesurfer = useRef<WaveSurfer | null>(null);
    const [playing, setPlay] = useState<boolean>(false);
    const [volume, setVolume] = useState<number>(0.5);

    useEffect(() => {
        setPlay(false);

        if (waveformRef.current) {
            const options = formWaveSurferOptions(waveformRef.current);
            wavesurfer.current = WaveSurfer.create(options);

            wavesurfer.current.load(url);

            wavesurfer.current.on("ready", function () {
                if (wavesurfer.current) {
                    wavesurfer.current.setVolume(volume);
                    setVolume(volume);
                }
            });
        }

        return () => {
            if (wavesurfer.current) {
                wavesurfer.current.destroy();
            }
        };
    }, [url]);

    const handlePlayPause = (): void => {
        setPlay(!playing);
        if (wavesurfer.current) {
            wavesurfer.current.playPause();
        }
    };

    return (
        <div className="w-[400px]">
            <div id="waveform" ref={waveformRef} />
            <button onClick={handlePlayPause}>
                {!playing ? "Play" : "Pause"}
            </button>

            {/* <div className="controls">
                <input
                    type="range"
                    id="volume"
                    name="volume"
                    min="0.01"
                    max="1"
                    step=".025"
                    onChange={onVolumeChange}
                    defaultValue={volume}
                />
                <label htmlFor="volume">Volume</label>
            </div> */}
        </div>
    );
};

export default Waveform;