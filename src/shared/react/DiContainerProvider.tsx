import { useState, type ReactNode } from "react"
import type { Container, ServiceIdentifier } from "inversify"
import { createDi } from "./createDi"

interface DiContainerProps {
    children: ReactNode
    container: Container
}

export const DiContainerProvider = ({ children, container }: DiContainerProps) => {
    return <DiProvider value={container}>{ children }</DiProvider>
}

const { Injector: DiProvider, useDi: useDiContext} = createDi<Container>()

// eslint-disable-next-line
export function useInjection<T>(token: ServiceIdentifier<T>) {
    const container = useDiContext()
    const [service] = useState(() => container.get(token))

    return service
}
