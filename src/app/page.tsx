import { redirect } from "next/navigation";

export default function Home() {
    // Автоматический редирект на страницу входа при обращении к корню сайта
    redirect("/register");
}