import BasicNotification from "@/components/Notifications/BasicNotification";
import { useThemeContext } from "@/providers/ThemeProvider";

// font-sans
export default function Home() {
  return (
    <div className="landPage">
      <BasicNotification title="Welcome back James !" content="It been 4 Days since your last visit ..." type="welcomeNotification"/>
      <div className="container">
        <section>Medical appointements</section>
        <section>Health tips</section>
      </div>
    </div>
  );
}
