import { SwiperSlide } from "swiper/react";
import Carousel from "../common/carousel/carousel";
import NewProductBannar from "./newProductBannar";

export default function BannerSection({ banners }: any) {
    return (
        <div className="w-[calc(100vw-80px)] mx-auto my-[36px]  h-[529px]">
            <Carousel>
                {/* <SwiperSlide >
                    <PackageBannar />
                </SwiperSlide> */}
                {banners?.map((banner: any, index: number) => {
                    return (
                        <SwiperSlide key={index} className="rounded-[20px] overflow-hidden" >
                            <NewProductBannar banner={banner} />
                        </SwiperSlide>
                    )
                }
                )}
            </Carousel>
        </div>
    )
}
