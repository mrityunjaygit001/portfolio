import { ArrowUp } from "lucide-react";
import { site } from "@/lib/data";
export default function Footer() {
  return <footer className="container footer"><a className="footer-name" href="#home"><span className="brand">m<span>.</span></span><span>{site.name}<small>Flutter developer & UI/UX designer</small></span></a><span>© {new Date().getFullYear()} · Made with care.</span><a className="text-link" href="#home">Back to top <ArrowUp size={15} /></a></footer>;
}
