import { useState, useEffect } from "react";
import { Wifi, WifiOff } from "lucide-react";

import {
    getConnectionStatus,
    subscribeToConnection
} from "../services/offlineService";

import "../styles/offline.css";

export default function ConnectionStatus() {

    const [connection, setConnection] = useState(
        getConnectionStatus
    );

    useEffect(() => {
        return subscribeToConnection(setConnection);
    }, []);

    return (
        <div
            role="status"
            className={`cb-connection ${
                connection.online ? "online" : "offline"
            }`}
        >
            {connection.online
                ? <Wifi size={17} />
                : <WifiOff size={17} />
            }

            <span>
                {connection.online
                    ? "Online"
                    : "Offline Mode"}
            </span>
        </div>
    );
}
