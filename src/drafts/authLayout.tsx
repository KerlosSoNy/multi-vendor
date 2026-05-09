
export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-[calc(100vh-550px)] max-w-screen relative flex flex-col items-center justify-center pt-[6px] md:pt-[22px] pb-[22px]">
            <img src="/images/backgrounds/RightSide.png" alt="Background" className="absolute object-cover top-0 right-0 w h-full" />
            <img src="/images/backgrounds/leftSIde.png" alt="Background" className="absolute object-cover -top-[10%] left-0 w-[70%] h-[120%]" />
            {children}
        </div>
    )
}
