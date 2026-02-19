import { useEffect, useRef } from "react"

export const useAutoFocus = () => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) ref.current.focus()
  }, [ref])

  return ref;
}