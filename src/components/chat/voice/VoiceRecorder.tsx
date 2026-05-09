import React, { useCallback, useMemo, useRef, useState } from 'react';
import { AudioWave, useMediaAudio, type AudioWaveController } from '@audiowave/react';
import MainButtonIcon from './mainButton';
import CloseIcon from './closeIcon';
import RightWave from './rightWave';
import LeftWave from './leftWave';
import LoadedRecord from './loadedRecord';

interface VoiceRecorderProps {
    onClose?: () => void;
    onLock?: () => void;
    onRecordingComplete?: (audioBlob: Blob, audioUrl: string) => void;
    onSend?: (file: File) => void;
}

// Helper function to format time
const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
};


const VoiceRecorder: React.FC<VoiceRecorderProps> = ({
    onClose,
    onRecordingComplete,
    onSend
}) => {
    const [recordingState, setRecordingState] = useState<any>('idle');

    const RecordingIndicator: React.FC<any> = ({ recordingState }) => {
        if (recordingState === 'visualizing') {
            return <div className="w-1.5 h-1.5  rounded-full bg-red-500 animate-pulse" />;
        }
        if (recordingState === 'paused') {
            return <div className="w-1.5  h-1.5  rounded-full bg-yellow-500" />;
        }
        return <div className="w-1.5  h-1.5  rounded-full bg-green-500" />;
    };

    const getMainButtonStyles = (): string => {
        if (recordingState === 'idle') {
            return 'bg-gray-400 cursor-not-allowed';
        }
        if (recordingState === 'visualizing') {
            return 'bg-red-500 hover:bg-red-600 scale-110';
        }
        if (recordingState === 'paused') {
            return 'bg-yellow-500 hover:bg-yellow-600';
        }
        return 'bg-gradient-to-r from-[#0280BF] to-[#068787]';
    };

    const [mainAudio, setMainAudio] = useState<any | null>(null);
    const [audioUrl, setAudioUrl] = useState<string | null>(null);

    const [mediaStream, setMediaStream] = useState<MediaStream | null>(null);
    const [isRecording, setIsRecording] = useState(false);

    const handleAudioError = useCallback((error: Error) => {
        console.error('Audio error:', error);
    }, []);

    const audioSourceOptions = useMemo(() => ({
        source: mediaStream,
        onError: handleAudioError,
    }), [mediaStream, handleAudioError]);
    const recordingTimeRef = useRef(0);
    const timerRef = useRef<number | null>(null);
    const timeLabelRef = useRef<HTMLSpanElement | null>(null)


    const { source }: any = useMediaAudio(audioSourceOptions);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);
    const audioWaveRef = useRef<AudioWaveController>(null);


    const startRecording = async () => {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

        setMediaStream(stream);
        setRecordingState('visualizing');
        setIsRecording(true);
        recordingTimeRef.current = 0;

        timerRef.current = window.setInterval(() => {
            recordingTimeRef.current += 1;

            // ✅ update DOM directly
            if (timeLabelRef.current) {
                timeLabelRef.current.textContent = formatTime(recordingTimeRef.current);
            }
        }, 1000);

        audioChunksRef.current = [];
        const mediaRecorder = new MediaRecorder(stream, {
            mimeType: 'audio/webm' // or 'audio/webm;codecs=opus'
        });
        mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
                audioChunksRef.current.push(event.data);
            }
        };
        mediaRecorder.onstop = () => {
            const audioBlob = new Blob(audioChunksRef.current, {
                type: 'audio/webm'
            });
            const audioUrl = URL.createObjectURL(audioBlob);
            onRecordingComplete?.(audioBlob, audioUrl);
            const audioFile = new File([audioBlob], 'voice-message.webm', {
                type: 'audio/webm'
            });
            setAudioUrl(audioUrl);
            setMainAudio(audioFile);
            onSend?.(audioFile);
        };
        mediaRecorder.start();
        mediaRecorderRef.current = mediaRecorder;
    };

    const stopRecording = () => {
        setRecordingState('idle');
        setIsRecording(false);

        mediaRecorderRef.current?.stop();
        mediaRecorderRef.current = null;
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
        mediaStream?.getTracks().forEach(track => track.stop());
        setMediaStream(null);
    };


    const toggleRecording = () => {
        if (isRecording) {
            stopRecording();
        } else {
            startRecording();
        }
    }
    const handleClose = () => {
        stopRecording();
        if (onClose) onClose();
    }
    return (
        <div className="flex flex-col items-center gap-2 p-4 mx-auto relative">

            {/* Top Bar */}
            <div className="flex items-center justify-between rounded-full max-w-[362px]">
                {/* Close Button */}
                <CloseIcon onClick={handleClose} />
                {/* Right Waveform */}
                <RightWave recordingState={recordingState} />
                {/* Microphone Button - Main Control */}
                <button
                    onClick={toggleRecording}
                    className={`w-[64px] h-[64px] mx-[18px] rounded-full flex items-center justify-center shadow-md flex-shrink-0 transition-all duration-200 ${getMainButtonStyles()}`}
                >
                    {/* Pulsing ring when recording */}
                    {recordingState === 'recording' && (
                        <span className="absolute w-12 h-12 rounded-full bg-red-500 animate-ping opacity-30" />
                    )}
                    <MainButtonIcon recordingState={recordingState} />
                </button>

                {/* Left Waveform */}
                <LeftWave recordingState={recordingState} />

                {/* Send Button */}
                {/* <button
                    title='Send in chat'
                    type='button'
                    onClick={handleSend}
                    disabled={!canSend}
                    className={`w-[38px] h-[38px] rounded-full bg-white flex items-center justify-center border border-[#222222]/10 transition-all duration-200 ${canSend
                        ? 'hover:bg-blue-50 hover:border-blue-300 cursor-pointer'
                        : 'opacity-50 cursor-not-allowed'
                        }`}
                >
                    <img alt='chat icon' src="/images/chat/chat.svg" className='w-[16.5px] h-[16.5px]' />
                </button> */}
            </div>

            <div className='w-[369px] h-[62px] rounded-[10px] bg-white/60 backdrop-blur-2xl flex flex-row items-center px-[18px]'>
                <RecordingIndicator recordingState={recordingState} />
                <span
                    ref={timeLabelRef}
                    className="text-sm ms-1 me-[7px] text-[#151515]"
                >
                    0:00
                </span>
                <div className='w-[285px] overflow-hidden'>
                    <div className='w-[570px]'>
                        <AudioWave
                            height={40}
                            barWidth={1}
                            className='-ms-[285px] h-[39px]'
                            secondaryBarColor='#6F6F6F0D'
                            onStateChange={(e) => console.log(e)}
                            borderColor='#6F6F6F'
                            barColor='#027FBF'
                            ref={audioWaveRef}
                            source={source}
                        />
                    </div>
                </div>
            </div>
            {audioUrl && <LoadedRecord audioBlob={mainAudio} />}
        </div>
    );
};

export default VoiceRecorder;