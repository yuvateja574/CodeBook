import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

const Context = createContext(false);

export function WorkspaceLock({
    storage,
    children
}) {

    const supported =
        Boolean(globalThis.navigator?.locks);

    const required =
        storage.scope.startsWith("user:") &&
        supported;

    const [state, setState] = useState(
        required ? "waiting" : "unavailable"
    );

    useEffect(() => {

        if (!required) {
            setState("unavailable");
            return;
        }

        let live = true;
        let release;

        const hold = new Promise(resolve => {
            release = resolve;
        });

        const controller = new AbortController();

        setState("waiting");

        navigator.locks.request(

            "codebook-workspace:" + storage.scope,

            {
                mode: "exclusive",
                signal: controller.signal
            },

            async () => {

                if (!live) return;

                setState("locked");

                await hold;
            }

        ).catch(() => {

            if (live) {
                setState("unavailable");
            }
        });

        return () => {

            live = false;

            controller.abort();

            release();
        };

    }, [required, storage.scope]);

    if (required && state === "waiting") {

        return (

            <div className="notebook-loading">

                <div className="loading-spinner" />

                <h2>Waiting for your workspace</h2>

                <p>
                    If CodeBook is open in another tab of this
                    browser, close that tab.
                </p>

            </div>
        );
    }

    return (

        <Context.Provider
            value={required && state === "locked"}
        >
            {children}
        </Context.Provider>
    );
}

export function useWorkspaceLock() {

    return useContext(Context);
}