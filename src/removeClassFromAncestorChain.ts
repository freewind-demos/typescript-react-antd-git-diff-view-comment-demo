export const removeClassFromAncestorChain = (
    element: HTMLElement | null,
    className: string,
) => {
    let current = element?.parentElement ?? null

    while (current) {
        current.classList.remove(className)
        current = current.parentElement
    }
}
