
export default function NewProductBannerBg() {
    return (
        <div>
            <div className="absolute top-0 left-0 w-full h-full  bg-gradient-to-br via-[10%] from-[#6FB9B3] vie-[#FFB59373] to-[#fadbcb] opacity-90" />
            <div className="w-[300px] h-[300px] rounded-full bg-[#F8E2D8]/50 absolute right-[-150px] -top-[150px]" />
            <div className="w-[200px] h-[200px] rounded-full bg-[#E85C2C]/[7%] absolute left-[50px] bottom-[50px]" />
            <div className="w-[80%] h-[108px] bg-white absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 blur-3xl" />
            <img src="/images/home/cloudNewProduct.png" alt="Cloud" className="absolute -bottom-5 object-cover start-0 w-[102%] h-[55%] opacity-50" />
            <div className="w-5 h-9 text-right justify-start text-white text-2xl font-normal absolute top-1/2 -translate-y-1/2 right-[49%] -translate-x-[49%] font-sans">✧</div>
            <div className="w-5 h-9 opacity-90 absolute top-[80px] end-[120px] text-right justify-start text-white text-2xl font-normal font-sans">✧</div>
        </div>
    )
}
