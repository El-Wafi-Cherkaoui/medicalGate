import BasicNotification from "@/components/Notifications/BasicNotification";

// font-sans
export default function Home() {
  return (
    <div className="landPage">
      <BasicNotification title="Welcome" content="test" type="welcomeNotification"/>
    </div>
  );
}
