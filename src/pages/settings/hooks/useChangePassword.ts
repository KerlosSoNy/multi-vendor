import { useState } from "react"
import { HttpMethod } from "../../../utils/hooks/useMultiApi"
import { updateProfilePassword } from "../validation/validationOfChangePassword"
import { useApi } from "../../../utils/hooks/useApi"

export function useChangePassword() {
      const [data, setData] = useState<{
        password: string,
        new_password: string
        new_password_confirmation: string
        }>({
            password: "",
            new_password: "",
            new_password_confirmation: ""
        })
        
        const { fetchData, errors, loading, payLoad } = useApi({
            endPoint: "settings/change-password",
            method: HttpMethod.PUT,
            payload: data,
            validation: updateProfilePassword,
        })
        const handleChangePassword = async () => {
            const res = await fetchData()
            if(res && res?.status === 200){
                setData({...data, password: "", new_password: "", new_password_confirmation: ""})
            }
        }
    return{
        errors,loading,payLoad,handleChangePassword,setData,data
    }
}