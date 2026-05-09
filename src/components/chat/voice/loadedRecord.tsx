// import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
// import { AudioWave, useMediaAudio, type AudioWaveController } from '@audiowave/react';

import Waveform from "./wavesurfer";

export default function LoadedRecord({
    audioBlob,
}: {
    audioBlob: Blob;
}) {
    console.log(audioBlob)
    //     const visualizerRef = useRef<AudioWaveController>(null);
    //     const [audioEl, setAudioEl] = useState<HTMLAudioElement | null>(null);

    //     useEffect(() => {
    //         if (!audioBlob) return;

    //         const url = URL.createObjectURL(audioBlob);
    //         const audio = new Audio(url);

    //         audio.preload = 'auto';

    //         setAudioEl(audio);

    //         return () => {
    //             audio.pause();
    //             URL.revokeObjectURL(url);
    //         };
    //     }, [audioBlob]);

    //     const handleAudioError = useCallback((error: Error) => {
    //         console.error('Audio error:', error);
    //     }, []);

    //     const audioSourceOptions = useMemo(
    //         () => ({
    //             source: audioEl, // ✅ supported
    //             onError: handleAudioError,
    //         }),
    //         [audioEl, handleAudioError]
    //     );
    //     console.log(audioEl)
    // const { source } = useMediaAudio({ source: audioElement.current });

    return (
        <div className=''>
            <Waveform url={URL.createObjectURL(audioBlob)} />
            {/* {(
                <AudioWave
                    ref={visualizerRef}
                    height={40}
                    barWidth={1}
                    barColor="#027FBF"
                    secondaryBarColor="#6F6F6F0D"
                    borderColor="#6F6F6F"
                    source={source}
                />
            )} */}
        </div>
    );
}