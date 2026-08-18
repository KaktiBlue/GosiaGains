import { Link } from "@tanstack/react-router";
import { Instagram, Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-foreground bg-matcha mt-24">
      <div className="container-px mx-auto max-w-7xl py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-foreground px-4 py-3 text-sm font-extrabold text-background">LEAN&amp;STRONG</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Siła bez presji. Forma bez skrajności. Coaching dla kobiet, które chcą czuć się dobrze we własnym ciele.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full bg-background border-2 border-foreground hover:bg-foreground hover:text-background transition">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="mailto:hello@leanstrong.co" className="flex h-10 w-10 items-center justify-center rounded-full bg-background border-2 border-foreground hover:bg-foreground hover:text-background transition">
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Odkryj</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-foreground">O mnie</Link></li>
            <li><Link to="/programs" className="hover:text-foreground">Programy</Link></li>
            <li><Link to="/transformations" className="hover:text-foreground">Metamorfozy</Link></li>
            <li><Link to="/blog" className="hover:text-foreground">Blog</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Zacznij</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/contact" className="hover:text-foreground">Aplikuj na coaching</Link></li>
            <li><Link to="/testimonials" className="hover:text-foreground">Opinie klientek</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t-2 border-foreground">
        <div className="container-px mx-auto max-w-7xl py-6 text-xs text-muted-foreground flex flex-col sm:flex-row gap-2 justify-between">
          <span>© {new Date().getFullYear()} Lean&amp;Strong Coaching. Wszelkie prawa zastrzeżone.</span>
          <span>Tworzone z uwagą. Dla silnych kobiet.</span>
        </div>
      </div>
    </footer>
  );
}
