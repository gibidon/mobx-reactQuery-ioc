import { useContext, type Context } from "react";

export const useStrictContext = <T>(ctx: Context<T | null>) => {
    const value = useContext(ctx)
    
    if (value === null){
        throw new Error("Context can not be null")
    }

    return value
}