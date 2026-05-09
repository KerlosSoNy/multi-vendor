import { useState, useRef, useCallback, useEffect } from 'react';

export type RecordingState = 'idle' | 'recording' | 'paused' | 'stopped';

export interface UseVoiceRecorderReturn {
    // State
    time: number;
    recordingState: RecordingState;
    audioUrl: string | null;
    audioBlob: Blob | null;
    error: string | null;
    audioLevels: number[];
    permissionStatus: 'prompt' | 'granted' | 'denied';
    
    // Actions
    startRecording: () => Promise<void>;
    stopRecording: () => void;
    pauseRecording: () => void;
    resumeRecording: () => void;
    resetRecording: () => void;
    clearError: () => void;
    handleMainButtonClick: () => Promise<void>;
    getRecordedFile: () => File | null;
}

export interface UseVoiceRecorderOptions {
    onRecordingComplete?: (audioBlob: Blob, audioUrl: string) => void;
}

export const useVoiceRecorder = (options?: UseVoiceRecorderOptions): UseVoiceRecorderReturn => {
    const { onRecordingComplete } = options || {};

    const [time, setTime] = useState(0);
    const [recordingState, setRecordingState] = useState<RecordingState>('idle');
    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [audioLevels, setAudioLevels] = useState<number[]>(Array(40).fill(4));
    const [permissionStatus, setPermissionStatus] = useState<'prompt' | 'granted' | 'denied'>('prompt');

    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);
    const streamRef = useRef<MediaStream | null>(null);
    const analyserRef = useRef<AnalyserNode | null>(null);
    const audioContextRef = useRef<AudioContext | null>(null);
    const animationFrameRef = useRef<number | null>(null);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const isRecordingRef = useRef<boolean>(false);
    const mimeTypeRef = useRef<string>('audio/webm');

    // Cleanup function
    const cleanup = useCallback(() => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
        if (animationFrameRef.current) {
            cancelAnimationFrame(animationFrameRef.current);
            animationFrameRef.current = null;
        }
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
        if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
            audioContextRef.current.close();
            audioContextRef.current = null;
        }
        analyserRef.current = null;
    }, []);

    // Check permission status on mount
    useEffect(() => {
        const checkPermission = async () => {
            try {
                if (navigator.permissions) {
                    const result = await navigator.permissions.query({ name: 'microphone' as PermissionName });
                    setPermissionStatus(result.state as 'prompt' | 'granted' | 'denied');

                    result.onchange = () => {
                        setPermissionStatus(result.state as 'prompt' | 'granted' | 'denied');
                    };
                }
            } catch (err: any) {
                console.log('Permissions API not supported');
                return err;
            }
        };

        checkPermission();
    }, []);

    // Cleanup on unmount
    useEffect(() => {
        return () => cleanup();
    }, [cleanup]);

    // Timer effect
    useEffect(() => {
        if (recordingState === 'recording') {
            timerRef.current = setInterval(() => {
                setTime((prev) => prev + 1);
            }, 1000);
        } else if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }

        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        };
    }, [recordingState]);

    // Audio visualization
    const startVisualization = useCallback(() => {
        if (!analyserRef.current) return;

        const analyser = analyserRef.current;
        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);

        const updateLevels = () => {
            if (!isRecordingRef.current || !analyserRef.current) {
                setAudioLevels(Array(40).fill(4));
                return;
            }

            analyser.getByteFrequencyData(dataArray);

            const levels: number[] = [];
            const step = Math.floor(bufferLength / 40);

            for (let i = 0; i < 40; i++) {
                const index = i * step;
                const value = dataArray[index] || 0;
                const normalizedValue = Math.max(4, (value / 255) * 32);
                levels.push(normalizedValue);
            }

            setAudioLevels(levels);
            animationFrameRef.current = requestAnimationFrame(updateLevels);
        };

        updateLevels();
    }, []);

    // Stop visualization
    const stopVisualization = useCallback(() => {
        if (animationFrameRef.current) {
            cancelAnimationFrame(animationFrameRef.current);
            animationFrameRef.current = null;
        }
        setAudioLevels(Array(40).fill(4));
    }, []);

    // Request microphone permission
    const requestPermission = async (): Promise<boolean> => {
        try {
            setError(null);
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            stream.getTracks().forEach(track => track.stop());
            setPermissionStatus('granted');
            return true;
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Unknown error';
            if (errorMessage.includes('Permission denied') || errorMessage.includes('NotAllowedError')) {
                setError('Microphone permission denied. Please allow access in your browser settings.');
                setPermissionStatus('denied');
            } else if (errorMessage.includes('NotFoundError')) {
                setError('No microphone found. Please connect a microphone and try again.');
            } else {
                setError(`Failed to access microphone: ${errorMessage}`);
            }
            return false;
        }
    };

    // Start recording
    const startRecording = async () => {
        try {
            setError(null);

            if (permissionStatus !== 'granted') {
                const hasPermission = await requestPermission();
                if (!hasPermission) {
                    return;
                }
            }

            audioChunksRef.current = [];
            setAudioBlob(null);
            setAudioUrl(null);

            const stream = await navigator.mediaDevices.getUserMedia({
                audio: {
                    echoCancellation: true,
                    noiseSuppression: true,
                    sampleRate: 44100
                }
            });
            streamRef.current = stream;

            // Set up audio context for visualization
            const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
            audioContextRef.current = new AudioContextClass();
            analyserRef.current = audioContextRef.current.createAnalyser();
            analyserRef.current.fftSize = 256;
            analyserRef.current.smoothingTimeConstant = 0.5;

            const source = audioContextRef.current.createMediaStreamSource(stream);
            source.connect(analyserRef.current);

            // Create MediaRecorder
            const mimeType = MediaRecorder.isTypeSupported('audio/webm')
                ? 'audio/webm'
                : MediaRecorder.isTypeSupported('audio/mp4')
                    ? 'audio/mp4'
                    : 'audio/wav';

            mimeTypeRef.current = mimeType;

            const mediaRecorder = new MediaRecorder(stream, { mimeType });

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    audioChunksRef.current.push(event.data);
                }
            };

            mediaRecorder.onstop = () => {
                const blob = new Blob(audioChunksRef.current, { type: mimeType });
                const url = URL.createObjectURL(blob);
                setAudioBlob(blob);
                setAudioUrl(url);
                onRecordingComplete?.(blob, url);
            };

            mediaRecorderRef.current = mediaRecorder;
            mediaRecorder.start(100);

            isRecordingRef.current = true;
            setRecordingState('recording');
            setTime(0);

            startVisualization();

        } catch (err) {
            console.error('Error starting recording:', err);
            const errorMessage = err instanceof Error ? err.message : 'Unknown error';
            setError(`Failed to start recording: ${errorMessage}`);
            setRecordingState('idle');
            isRecordingRef.current = false;

            if (errorMessage.includes('Permission') || errorMessage.includes('NotAllowed')) {
                setPermissionStatus('denied');
            }
        }
    };

    // Stop recording
    const stopRecording = () => {
        if (mediaRecorderRef.current && recordingState !== 'idle') {
            isRecordingRef.current = false;
            mediaRecorderRef.current.stop();
            stopVisualization();
            cleanup();
            setRecordingState('stopped');
        }
    };

    // Pause recording
    const pauseRecording = () => {
        if (mediaRecorderRef.current && recordingState === 'recording') {
            mediaRecorderRef.current.pause();
            isRecordingRef.current = false;
            stopVisualization();
            setRecordingState('paused');
        }
    };

    // Resume recording
    const resumeRecording = () => {
        if (mediaRecorderRef.current && recordingState === 'paused') {
            mediaRecorderRef.current.resume();
            isRecordingRef.current = true;
            setRecordingState('recording');
            startVisualization();
        }
    };

    // Reset recorder
    const resetRecording = () => {
        isRecordingRef.current = false;
        stopVisualization();
        cleanup();
        setRecordingState('idle');
        setTime(0);
        if (audioUrl) {
            URL.revokeObjectURL(audioUrl);
        }
        setAudioUrl(null);
        setAudioBlob(null);
        setAudioLevels(Array(40).fill(4));
        audioChunksRef.current = [];
        setError(null);
    };

    // Clear error
    const clearError = () => {
        setError(null);
    };

    // Handle main button click
    const handleMainButtonClick = async () => {
        switch (recordingState) {
            case 'idle':
            case 'stopped':
                await startRecording();
                break;
            case 'recording':
                pauseRecording();
                break;
            case 'paused':
                resumeRecording();
                break;
        }
    };

    // Get recorded file
    const getRecordedFile = (): File | null => {
        if (!audioBlob) {
            return null;
        }

        const extension = mimeTypeRef.current.split('/')[1] || 'webm';
        const fileName = `recording_${Date.now()}.${extension}`;
        
        return new File([audioBlob], fileName, { type: mimeTypeRef.current });
    };

    return {
        // State
        time,
        recordingState,
        audioUrl,
        audioBlob,
        error,
        audioLevels,
        permissionStatus,
        
        // Actions
        startRecording,
        stopRecording,
        pauseRecording,
        resumeRecording,
        resetRecording,
        clearError,
        handleMainButtonClick,
        getRecordedFile,
    };
};