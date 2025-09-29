import {useEffect, useRef} from "react";
import {useIssues} from "./useIssues";

export const usePolling = (intervalMs: number = 10_000) => {
    const {fetchIssues} = useIssues();
    const lastRunRef = useRef<number>(0);

    useEffect(() => {
        const run = () => {
            const now = Date.now();
            if (now - lastRunRef.current >= intervalMs) {
                fetchIssues();
                lastRunRef.current = now;
            }
        };

        run();

        const interval = setInterval(run, 1000);
        return () => clearInterval(interval);
    }, [fetchIssues, intervalMs]);
};
