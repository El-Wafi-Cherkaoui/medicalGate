interface BasicNotification {
    title : string
    content : string
    type : "welcomeNotification" | "warningNotification" | "errorNotification"
}
export default function BasicNotification({title, content, type}: BasicNotification) {
    return(
        <div className="notificationBg">
            <div className={`notification ${type}`}>
                <h1>{title}</h1>
                <p>{content}</p>
            </div>
        </div>
    )
}