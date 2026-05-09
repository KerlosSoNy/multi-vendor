

export default function MainButtonIcon({ recordingState }: any) {
    if (recordingState === 'visualizing') {
        return (
            <svg className="w-10 h-10 text-white relative z-10" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
        );
    }

    if (recordingState === 'paused') {
        return (
            <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
        );
    }

    return (
        <svg width="17" height="27" viewBox="0 0 17 27" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16.3702 14.1191C16.2778 16.1616 15.4015 18.0899 13.9235 19.5026C12.4454 20.9152 10.4796 21.7036 8.43507 21.7036C6.39051 21.7036 4.42471 20.9152 2.9467 19.5026C1.4687 18.0899 0.59234 16.1616 0.5 14.1191" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8.44225 19.2582C7.00198 19.2582 5.6207 18.686 4.60228 17.6676C3.58385 16.6492 3.01172 15.2679 3.01172 13.8276V5.43056C3.01172 4.71741 3.15216 4.01125 3.42507 3.35239C3.69798 2.69352 4.09801 2.09486 4.60228 1.59058C5.10655 1.08631 5.70522 0.686289 6.36408 0.413378C7.02295 0.140467 7.7291 0 8.44225 0C9.1554 0 9.86158 0.140467 10.5204 0.413378C11.1793 0.686289 11.778 1.08631 12.2822 1.59058C12.7865 2.09486 13.1865 2.69352 13.4594 3.35239C13.7323 4.01125 13.8728 4.71741 13.8728 5.43056V13.8276C13.8728 15.2679 13.3006 16.6492 12.2822 17.6676C11.2638 18.686 9.88252 19.2582 8.44225 19.2582Z" fill="white" />
            <path d="M8.44336 22.063V26.0994" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4.53711 26.1001H12.3506" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
};
