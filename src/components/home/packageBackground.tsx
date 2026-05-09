
export default function PackageBackground() {
    return (
        <>
            <div className="w-full h-[544px] absolute background-bannar rounded-2xl"></div>

            {/* Decorative Elements */}
            <img src="/images/home/cloud.png" alt="Buttom Bg" className="absolute -bottom-20 object-cover start-0 w-[102%] h-[55%] z-[10]" />
            <div className="w-[320px] h-[360px] bg-white absolute -bottom-60 -left-60 rounded-full" />
            {/* Content Box */}
            <div className="w-[1176px] h-[529px] absolute left-[98px] top-0 rounded-[19px] overflow-hidden">
                <div className="absolute left-[94px] top-[122px] text-2xl font-sans opacity-60 text-white">✦</div>
                <div className="absolute left-[1016px] top-[326px] text-2xl font-sans opacity-60 text-white">✧</div>
                <div className="absolute left-[696px] top-[94px] w-2.5 h-2.5 opacity-60 bg-white rounded-full"></div>
                <div className="absolute left-[411px] top-[402px] w-2.5 h-2.5 opacity-60 bg-white rounded-full"></div>
                <div className="absolute left-[608px] top-[2px] text-4xl font-sans opacity-60 text-gray-300">✦</div>
                <div className="absolute left-[1137px] top-[465px] text-4xl font-sans opacity-60 text-gray-300">✦</div>
            </div>

            {/* Additional Decorative Stars */}
            <div className="absolute left-[66px] top-[54px] text-4xl font-sans opacity-60 text-orange-600">✦</div>
            <div className="absolute left-[1200px] top-[465px] text-4xl font-sans opacity-60 text-orange-600">✦</div>

        </>
    )
}
