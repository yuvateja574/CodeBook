import { WorkspaceLock } from "./WorkspaceLock.jsx";
import { AutomaticPreviewProvider } from "./AutomaticPreviewContext.jsx";

import {
    createContext,
    useContext,
    useMemo,
    Fragment
} from "react";

import { useAuth } from "./AuthContext.jsx";

import {
    createAccountStorage
} from "../services/accountStorage.js";

const StorageContext = createContext(null);

export function StorageProvider({ children }) {

    const {
        user,
        isDesktop,
        loading
    } = useAuth();

    const userId = user?.id ?? null;

    const storage = useMemo(() => {
        return createAccountStorage({
            userId,
            isDesktop
        });
    }, [userId, isDesktop]);

    if (loading) {
        return (
            <div className="notebook-loading">
                <div className="loading-spinner" />
                <h2>Loading your workspace...</h2>
            </div>
        );
    }

    return (
        <StorageContext.Provider value={storage}>

            <Fragment key={storage.scope}>
    <WorkspaceLock storage={storage}>
    <AutomaticPreviewProvider storage={storage}>
                {children}
            </AutomaticPreviewProvider></WorkspaceLock></Fragment>

        </StorageContext.Provider>
    );
}

export function useAccountStorage() {

    const storage = useContext(StorageContext);

    if (!storage) {
        throw new Error(
            "StorageProvider is missing."
        );
    }

    return storage;
}
