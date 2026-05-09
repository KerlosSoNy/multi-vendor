import { useRef } from 'react';
import { useInView, motion } from 'framer-motion';
import NormalInput from '../common/normalInput/normalInput';
import InputPhoneِAddress from '../common/inputPhoneTwo/inputPhoneAddress';

export default function OfficeTab({ data, errors, setData, t, handleChangeNumber }: { data: any, errors: any, setData: any, t: any, handleChangeNumber: any }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false });
    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex flex-col gap-6 w-full">
            <div className='grid gird-cols-1 gap-6'>
                <div className="flex flex-col  overflow-hidden">
                    <div className="flex flex-col bg-[#FFFFFF]/[88%] gap-6">
                        <NormalInput value={data?.street || ""} name='street' error={errors?.street} setData={setData} label={t('address.street')} placeholder={t('address.street')} />
                        <NormalInput value={data?.name || ""} name='name' error={errors?.name} setData={setData} label={t('address.buildingName')} placeholder={t('address.buildingName')} />
                    </div>
                </div>
                <div className="flex flex-col  overflow-hidden">
                    <div className="grid grid-cols-2 bg-[#FFFFFF]/[88%] gap-[7px]">
                        <NormalInput value={data?.company || ""} name="company" error={errors?.company} setData={setData} label={t(`address.labels.companyName`)} placeholder={t(`address.placeholders.companyNamePlaceholder`)} />
                        <NormalInput value={data?.floor || ""} name='floor' error={errors.floor} setData={setData} label={t('address.floor')} type="number" min={1} placeholder={t('address.floor')} />
                        <div className="col-span-2">
                            <InputPhoneِAddress value={data?.phone || ""} error={errors?.phone} label={t('address.phoneNumber')} onChange={handleChangeNumber} />
                        </div>
                    </div>
                </div>
            </div>
            <div className="rounded-[14px] grid grid-cols-1 gap-4">
                <div className="flex flex-col w-full">
                    <span className="font-bold text-[16px] text-[#495057]">{t('address.address_details')}</span>
                    <textarea title="notes" onChange={(e) => setData({ ...data, description: e.target.value })} value={data?.description || ""} className="w-full h-[132px] resize-none bg-[#FFFFFF]/[88%] rounded-[16px] p-3 mt-2 border-[1px] border-[#E9ECEF] placeholder:text-[#A4A4A4]"
                        placeholder={t('address.address_details')}
                    ></textarea>
                </div>
            </div>
        </motion.div>
    )
}
