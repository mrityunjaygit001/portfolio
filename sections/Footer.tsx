import { ArrowUp } from "lucide-react";
import { site } from "@/lib/data";
import LocalTime from "@/components/LocalTime";
export default function Footer() {
  return <footer className="footer">
    <div className="container footer-top"><span>© {new Date().getFullYear()} {site.name}</span><span>{site.location} · <LocalTime /> IST</span><a className="text-link" href="#home">Back to top <ArrowUp size={15} /></a></div>
    <p className="footer-word" aria-hidden="true">Mrityunjay Mishra</p>
  </footer>;
}
