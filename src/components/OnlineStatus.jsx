
import useOnlineStatus from "../hooks/useOnlineStatus";

const OnlineStatus = () => {

    const onlineStatus = useOnlineStatus()

    return (
        <div>
            <h2>Status: {onlineStatus ? 'Online' : 'Offline'}</h2>
        </div>
    )
}

export default OnlineStatus
