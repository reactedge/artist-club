import Link from "next/link";
import "@/styles/components/Footer.module.css";

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="site-footer__content">
                <section aria-labelledby="footer-about">
                    <h2 id="footer-about">Café French Club</h2>

                    <p>Learn. Speak. Connect.</p>

                    <p>
                        Conversational French in a relaxed and friendly
                        environment.
                    </p>
                </section>

                <nav aria-labelledby="footer-navigation">
                    <h2 id="footer-navigation">Explore</h2>

                    <ul>
                        <li>
                            <Link href="/">Home</Link>
                        </li>
                        <li>
                            <Link href="/lessons">Lessons</Link>
                        </li>
                        <li>
                            <Link href="/culture">Culture</Link>
                        </li>
                        <li>
                            <Link href="/contact">Contact</Link>
                        </li>
                        <li>
                            <Link href="/privacy">Privacy Policy</Link>
                        </li>
                    </ul>
                </nav>

                <section aria-labelledby="footer-contact">
                    <h2 id="footer-contact">Find us</h2>

                    <p>Poole, Dorset, United Kingdom</p>

                    <p>
                        <Link href="/contact">Get in touch</Link>
                    </p>
                </section>
            </div>

            <div className="site-footer__bottom">
                <small>
                    &copy; {new Date().getFullYear()} Café French Club.
                    All rights reserved.
                </small>

                <small>
                    Powered by{" "}
                    <a href="https://www.reactedge.net/">
                        ReactEdge
                    </a>
                </small>
            </div>
        </footer>
    );
}