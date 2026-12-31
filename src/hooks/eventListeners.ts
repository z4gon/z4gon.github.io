import { useEffect, useRef } from 'preact/hooks'
import type { RefObject } from 'preact'

// target: window, document, element, Preact ref, or null during SSR
type EventTargetOrRef = EventTarget | RefObject<Element> | null

// listen for one event and remove the listener on unmount
const useEventListener = <T extends Event>(
  target: EventTargetOrRef,
  eventName: string,
  handler: (event: T) => void,
  options?: AddEventListenerOptions,
) => {
  // handler can change; keep our listener working with the latest one
  const handlerRef = useRef(handler)
  handlerRef.current = handler

  useEffect(() => {
    // unwrap ref or use direct target
    const element = target && 'current' in target ? target.current : target
    if (!element) {
      return
    }
    const listener = (event: Event) => handlerRef.current(event as T)
    element.addEventListener(eventName, listener, options)
    return () => element.removeEventListener(eventName, listener, options)
  }, [target, eventName, options])
}

const PASSIVE: AddEventListenerOptions = { passive: true }

const windowTarget = typeof window === 'undefined' ? null : window

export const useOnScroll = (handler: () => void) =>
  useEventListener(windowTarget, 'scroll', handler, PASSIVE)

export const useOnResize = (handler: () => void) =>
  useEventListener(windowTarget, 'resize', handler)

export const useOnMouseEnter = (
  target: RefObject<Element>,
  handler: () => void,
) => useEventListener(target, 'mouseenter', handler)

export const useOnFocus = (target: RefObject<Element>, handler: () => void) =>
  useEventListener(target, 'focusin', handler)
