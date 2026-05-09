import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import NewMainLayout from "../../../layouts/newMainLayout";
import { HttpMethod, useApi } from "../../../utils/hooks/useApi";

export default function Privacy() {
    const { fetchData, payLoad } = useApi({
        endPoint: "settings/legal/privacy",
        method: HttpMethod.GET,
        withOutToast: true
    })
    const { i18n, t } = useTranslation()
    useEffect(() => {
        fetchData()
    }, [i18n.language])

    return (
        <NewMainLayout>
            <div className="my-2 md:my-4 mx-[12px]  md:mx-[24px] w-[calc(100%-24px)] md:w-[calc(100%-48px)] lg:mt-[24px] flex flex-col md:gap-2 min-h-[50vh]">
                <div className="flex flex-row items-end gap-2">
                    <span className="font-bold text-[20px] md:text-[33px] text-black">{t('new_footer.privacy')}</span>
                </div>
                <div className='no-tailwind'>
                    <div dangerouslySetInnerHTML={{ __html: payLoad?.content }} />
                </div>
            </div>
        </NewMainLayout>
    )
}
