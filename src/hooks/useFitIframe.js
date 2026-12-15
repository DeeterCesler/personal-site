import { useEffect, useRef } from 'react';

// Grows a same-origin iframe to fit its document so the page scrolls as one
// window instead of nesting a second scroll area inside the frame.
// measure: 'document' uses the document's scrollHeight, which can never be
// smaller than the frame itself, so the frame only grows. 'body' measures the
// body box instead, so the frame can also shrink when the content gets shorter.
export default function useFitIframe({ measure = 'document' } = {}) {
    const frameRef = useRef(null);

    useEffect(() => {
        const frame = frameRef.current;
        if (!frame) return;
        let observer;

        const fit = () => {
            const doc = frame.contentDocument;
            if (!doc?.body) return;
            const height = measure === 'body'
                ? Math.ceil(doc.body.getBoundingClientRect().height)
                : doc.documentElement.scrollHeight;
            frame.style.height = `${height}px`;
        };

        const attach = () => {
            observer?.disconnect();
            const doc = frame.contentDocument;
            if (!doc?.body) return;
            observer = new ResizeObserver(fit);
            observer.observe(doc.body);
            fit();
        };

        frame.addEventListener('load', attach);
        if (frame.contentDocument?.readyState === 'complete') attach();

        return () => {
            frame.removeEventListener('load', attach);
            observer?.disconnect();
        };
    }, [measure]);

    return frameRef;
}
