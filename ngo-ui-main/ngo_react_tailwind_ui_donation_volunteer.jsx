import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  HeartHandshake,
  Leaf,
  GraduationCap,
  Users,
  HandHeart,
  IndianRupee,
  Menu,
  X,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Instagram,
  Twitter,
  Youtube,
  Linkedin,
} from "lucide-react";

// ---------- Utility Components ----------
const Container = ({ children, className = "" }) => (
  <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

const Section = ({ id, eyebrow, title, subtitle, children, className = "" }) => (
  <section id={id} className={`py-16 sm:py-24 ${className}`}>
    <Container>
      {(eyebrow || title) && (
        <div className="mb-10 sm:mb-14">
          {eyebrow && (
            <p className="text-xs uppercase tracking-widest text-emerald-600 font-semibold">{eyebrow}</p>
          )}
          {title && (
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">{title}</h2>
          )}
          {subtitle && (
            <p className="mt-3 max-w-3xl text-base sm:text-lg text-gray-600">{subtitle}</p>
          )}
        </div>
      )}
      {children}
    </Container>
  </section>
);

const Pill = ({ children }) => (
  <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
    {children}
  </span>
);

const PrimaryBtn = ({ children, className = "", ...props }) => (
  <button
    className={`inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 text-white font-semibold shadow-sm hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition ${className}`}
    {...props}
  >
    {children}
  </button>
);

const GhostBtn = ({ children, className = "", ...props }) => (
  <button
    className={`inline-flex items-center justify-center gap-2 rounded-2xl border border-gray-300 px-5 py-3 text-gray-800 font-semibold hover:bg-gray-50 transition ${className}`}
    {...props}
  >
    {children}
  </button>
);

// ---------- Navbar ----------
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navItems = [
    { href: "#home", label: "Home" },
    { href: "#causes", label: "Causes" },
    { href: "#donate", label: "Donate" },
    { href: "#volunteer", label: "Volunteer" },
    { href: "#impact", label: "Impact" },
    { href: "#events", label: "Events" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <a href="#home" className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-2xl bg-emerald-600 text-white">
            <Leaf className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm leading-none text-gray-900 font-bold">SARTHAK</p>
            <p className="text-[10px] leading-none text-gray-500">Educate • Protect • Empower</p>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-gray-700 hover:text-emerald-700">
              {n.label}
            </a>
          ))}
          <a href="#donate">
            <PrimaryBtn>
              <IndianRupee className="h-4 w-4" /> Donate
            </PrimaryBtn>
          </a>
        </nav>

        <button className="md:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
          <Menu />
        </button>
      </Container>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden">
          <div className="fixed inset-0 bg-black/30" onClick={() => setOpen(false)} />
          <div className="fixed top-0 right-0 h-full w-72 bg-white shadow-xl p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="font-bold">Menu</span>
              <button aria-label="Close menu" onClick={() => setOpen(false)}>
                <X />
              </button>
            </div>
            {navItems.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-base font-medium text-gray-700"
                onClick={() => setOpen(false)}
              >
                {n.label}
              </a>
            ))}
            <a href="#donate" onClick={() => setOpen(false)}>
              <PrimaryBtn className="w-full">
                <IndianRupee className="h-4 w-4" /> Donate
              </PrimaryBtn>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

// ---------- Hero ----------
const Hero = () => (
  <section id="home" className="relative overflow-hidden bg-gradient-to-b from-emerald-50 to-white">
    <Container className="pt-16 sm:pt-24 pb-16 sm:pb-24 grid lg:grid-cols-2 gap-10 items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Pill>Non-Profit • 80G/12A Ready*</Pill>
        <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
          Help Poor Students & Protect Our Environment
        </h1>
        <p className="mt-4 text-lg text-gray-600 max-w-xl">
          SARTHAK empowers children with education support and drives environment action—tree plantations, clean-ups, and awareness.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#donate">
            <PrimaryBtn>
              <HandHeart className="h-5 w-5" /> Donate Now
            </PrimaryBtn>
          </a>
          <a href="#volunteer">
            <GhostBtn>
              <Users className="h-5 w-5" /> Join as Volunteer
            </GhostBtn>
          </a>
        </div>
        <p className="mt-3 text-xs text-gray-500">*Replace with your real compliance once obtained.</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative"
      >
        <div className="aspect-[4/3] w-full rounded-3xl bg-[url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center shadow-2xl" />
        <div className="absolute -bottom-6 -left-6 grid grid-cols-2 gap-3">
          {[
            { icon: GraduationCap, label: "Scholarships" },
            { icon: Leaf, label: "Tree Drives" },
            { icon: HeartHandshake, label: "Mentorship" },
            { icon: Users, label: "Volunteers" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 rounded-2xl bg-white px-3 py-2 shadow">
              <Icon className="h-4 w-4 text-emerald-600" />
              <span className="text-xs font-medium text-gray-700">{label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </Container>
  </section>
);

// ---------- Causes ----------
const Causes = () => {
  const cards = [
    {
      icon: GraduationCap,
      title: "Education Support",
      desc: "Scholarships, books, uniforms, and after-school mentoring for underprivileged students.",
    },
    {
      icon: Leaf,
      title: "Environment Protection",
      desc: "Tree plantation, clean-up drives, waste segregation and climate awareness campaigns.",
    },
    {
      icon: HeartHandshake,
      title: "Community Outreach",
      desc: "Health checkups, menstrual hygiene, and local workshops with community leaders.",
    },
  ];

  return (
    <Section
      id="causes"
      eyebrow="Our Work"
      title="Causes We Champion"
      subtitle="Every rupee and every hour volunteered fuels real change in someone’s life."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map(({ icon: Icon, title, desc }) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl border bg-white p-6 shadow-sm hover:shadow-md"
          >
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <Icon />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            <p className="mt-2 text-sm text-gray-600">{desc}</p>
            <a href="#donate" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700">
              Support this <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

// ---------- Donate ----------
const Donate = () => {
  const [amount, setAmount] = useState(500);
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");

  const quick = [200, 500, 1000, 2500, 5000];

  function handleDonate(e) {
    e.preventDefault();
    // TODO: Integrate Razorpay/Stripe/UPI here.
    setMessage(`Thank you! Your pledge of ₹${amount} will create impact. (Demo UI)`);
  }

  return (
    <Section
      id="donate"
      eyebrow="Contribute"
      title="Donate to SARTHAK"
      subtitle="Choose a quick amount or enter your own. You’ll receive an instant receipt once payment gateway is integrated."
    >
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <form onSubmit={handleDonate} className="space-y-5">
            <div>
              <label className="text-sm font-medium text-gray-700">Amount (₹)</label>
              <div className="mt-2 grid grid-cols-5 gap-2">
                {quick.map((q) => (
                  <button
                    type="button"
                    key={q}
                    onClick={() => setAmount(q)}
                    className={`rounded-xl border px-3 py-2 text-sm font-semibold ${
                      amount === q ? "bg-emerald-600 text-white border-emerald-600" : "hover:bg-gray-50"
                    }`}
                  >
                    ₹{q}
                  </button>
                ))}
              </div>
              <input
                type="number"
                min={1}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="mt-3 w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="Enter custom amount"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Purpose (optional)</label>
              <select className="mt-2 w-full rounded-xl border px-3 py-2 focus:ring-2 focus:ring-emerald-500">
                <option>General Fund</option>
                <option>Educate a Child</option>
                <option>Plant a Tree</option>
                <option>Environment Drives</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Message (optional)</label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                className="mt-2 w-full rounded-xl border px-3 py-2 focus:ring-2 focus:ring-emerald-500"
                placeholder="A note with your donation..."
              />
            </div>

            <PrimaryBtn type="submit" className="w-full">
              <IndianRupee className="h-5 w-5" /> Proceed to Pay (Demo)
            </PrimaryBtn>

            {message && (
              <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                {message}
              </p>
            )}
          </form>
        </div>

        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900">Transparency</h3>
          <ul className="mt-4 space-y-3 text-sm text-gray-600">
            <li>• 80% directly funds student support & environment projects.</li>
            <li>• Quarterly impact reports & audited statements.</li>
            <li>• Tax benefit receipts (post 80G approval).</li>
            <li>• Sponsor-a-student and Plant-a-tree options available.</li>
          </ul>
          <div className="mt-6 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-2xl bg-emerald-50 p-4">
              <p className="text-3xl font-extrabold text-emerald-700">1,200+</p>
              <p className="text-xs text-emerald-800">Books distributed</p>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-4">
              <p className="text-3xl font-extrabold text-emerald-700">8,500+</p>
              <p className="text-xs text-emerald-800">Trees planted</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

// ---------- Volunteer ----------
const Volunteer = () => {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <Section
      id="volunteer"
      eyebrow="Get Involved"
      title="Join as Volunteer"
      subtitle="Fill this form and our team will get in touch with you for the next drive or mentorship program."
    >
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="text-sm font-medium text-gray-700">Full Name</label>
              <input className="mt-2 w-full rounded-xl border px-3 py-2 focus:ring-2 focus:ring-emerald-500" required />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Email</label>
              <input type="email" className="mt-2 w-full rounded-xl border px-3 py-2 focus:ring-2 focus:ring-emerald-500" required />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Phone</label>
              <input type="tel" className="mt-2 w-full rounded-xl border px-3 py-2 focus:ring-2 focus:ring-emerald-500" required />
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm font-medium text-gray-700">City</label>
              <input className="mt-2 w-full rounded-xl border px-3 py-2 focus:ring-2 focus:ring-emerald-500" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm font-medium text-gray-700">Skills / Interests</label>
              <textarea rows={3} className="mt-2 w-full rounded-xl border px-3 py-2 focus:ring-2 focus:ring-emerald-500" placeholder="Teaching, tree plantation, event management, social media..." />
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm font-medium text-gray-700">Availability</label>
              <select className="mt-2 w-full rounded-xl border px-3 py-2 focus:ring-2 focus:ring-emerald-500">
                <option>Weekends</option>
                <option>Weekdays (Evening)</option>
                <option>Full-time (Internship)</option>
              </select>
            </div>
            <div className="sm:col-span-2 flex gap-3">
              <PrimaryBtn type="submit" className="flex-1">
                <Users className="h-5 w-5" /> Submit
              </PrimaryBtn>
              <GhostBtn type="reset" className="flex-1">Reset</GhostBtn>
            </div>
            {submitted && (
              <p className="sm:col-span-2 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                Thank you for volunteering! We will contact you soon. (Demo UI)
              </p>
            )}
          </form>
        </div>

        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900">Why Volunteer with SARTHAK?</h3>
          <ul className="mt-4 space-y-3 text-sm text-gray-600">
            <li>• Help children access quality education and mentorship.</li>
            <li>• Be part of tree plantations and cleanup drives.</li>
            <li>• Receive certificates and leadership opportunities.</li>
            <li>• Grow your network and make lifelong friends.</li>
          </ul>
        </div>
      </div>
    </Section>
  );
};

// ---------- Impact ----------
const Impact = () => (
  <Section
    id="impact"
    eyebrow="Outcomes"
    title="Our Impact So Far"
    subtitle="These numbers are placeholders—connect to your real data when ready."
  >
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {[
        { label: "Students Supported", value: "320+" },
        { label: "Scholarships Granted", value: "75" },
        { label: "Trees Planted", value: "8,500+" },
        { label: "Active Volunteers", value: "210" },
      ].map((s) => (
        <div key={s.label} className="rounded-3xl border bg-white p-6 text-center shadow-sm">
          <p className="text-3xl font-extrabold text-emerald-700">{s.value}</p>
          <p className="mt-1 text-sm text-gray-600">{s.label}</p>
        </div>
      ))}
    </div>
  </Section>
);

// ---------- Events/Blog (static UI) ----------
const Events = () => (
  <Section id="events" eyebrow="Happenings" title="Upcoming Events & Drives">
    <div className="grid md:grid-cols-3 gap-6">
      {[1, 2, 3].map((i) => (
        <div key={i} className="rounded-3xl overflow-hidden border bg-white shadow-sm">
          <div
            className="h-40 bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1529472119196-cb724127a98e?q=80&w=1200&auto=format&fit=crop)",
            }}
          />
          <div className="p-5">
            <Pill>Sep {10 + i}, 2025</Pill>
            <h3 className="mt-2 text-lg font-semibold text-gray-900">Tree Plantation Drive #{i}</h3>
            <p className="mt-1 text-sm text-gray-600">Join us to plant 500+ saplings and conduct a cleanliness drive in the local park.</p>
            <a href="#volunteer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700">
              Volunteer <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      ))}
    </div>
  </Section>
);

// ---------- Contact ----------
const Contact = () => (
  <Section id="contact" eyebrow="Reach Out" title="Contact SARTHAK">
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="rounded-3xl border bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900">Get in touch</h3>
        <ul className="mt-4 space-y-3 text-sm text-gray-700">
          <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-emerald-700" /> hello@sarthak.ngo</li>
          <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-emerald-700" /> +91 98XX-XXX-XXX</li>
          <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-emerald-700" /> Your City, India</li>
        </ul>
        <div className="mt-6 flex gap-3 text-gray-600">
          <a href="#" aria-label="Instagram" className="rounded-xl border p-2 hover:bg-gray-50"><Instagram /></a>
          <a href="#" aria-label="Twitter" className="rounded-xl border p-2 hover:bg-gray-50"><Twitter /></a>
          <a href="#" aria-label="YouTube" className="rounded-xl border p-2 hover:bg-gray-50"><Youtube /></a>
          <a href="#" aria-label="LinkedIn" className="rounded-xl border p-2 hover:bg-gray-50"><Linkedin /></a>
        </div>
      </div>

      <div className="rounded-3xl border bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900">Send a message</h3>
        <form className="mt-4 space-y-4">
          <input placeholder="Your name" className="w-full rounded-xl border px-3 py-2 focus:ring-2 focus:ring-emerald-500" />
          <input type="email" placeholder="Your email" className="w-full rounded-xl border px-3 py-2 focus:ring-2 focus:ring-emerald-500" />
          <textarea rows={4} placeholder="Message" className="w-full rounded-xl border px-3 py-2 focus:ring-2 focus:ring-emerald-500" />
          <PrimaryBtn type="button">Send</PrimaryBtn>
        </form>
      </div>
    </div>
  </Section>
);

// ---------- Footer ----------
const Footer = () => (
  <footer className="border-t bg-white">
    <Container className="py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
      <div>
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-2xl bg-emerald-600 text-white">
            <Leaf className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold">SARTHAK</p>
            <p className="text-[11px] text-gray-500">Educate • Protect • Empower</p>
          </div>
        </div>
        <p className="mt-3 text-gray-600">Registered non-profit working toward education equity and environment protection.</p>
      </div>
      <div>
        <p className="font-semibold text-gray-900">Quick Links</p>
        <ul className="mt-2 space-y-2">
          <li><a className="hover:text-emerald-700" href="#donate">Donate</a></li>
          <li><a className="hover:text-emerald-700" href="#volunteer">Volunteer</a></li>
          <li><a className="hover:text-emerald-700" href="#causes">Causes</a></li>
          <li><a className="hover:text-emerald-700" href="#events">Events</a></li>
        </ul>
      </div>
      <div>
        <p className="font-semibold text-gray-900">Compliance</p>
        <ul className="mt-2 space-y-2 text-gray-600">
          <li>12A / 80G (pending)</li>
          <li>CSR-1 (optional)</li>
          <li>FCRA (if foreign funds)</li>
        </ul>
      </div>
      <div>
        <p className="font-semibold text-gray-900">Newsletter</p>
        <div className="mt-2 flex gap-2">
          <input placeholder="Your email" className="flex-1 rounded-xl border px-3 py-2 focus:ring-2 focus:ring-emerald-500" />
          <PrimaryBtn>Join</PrimaryBtn>
        </div>
        <p className="mt-2 text-xs text-gray-500">Get quarterly impact updates.</p>
      </div>
    </Container>
    <div className="border-t py-4 text-center text-xs text-gray-500">© {new Date().getFullYear()} SARTHAK. All rights reserved.</div>
  </footer>
);

// ---------- App ----------
export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <Hero />
      <Causes />
      <Donate />
      <Volunteer />
      <Impact />
      <Events />
      <Contact />
      <Footer />
    </div>
  );
}

/*
SETUP NOTES (copy to your README):
- Tailwind: install & add classes to index.css: @tailwind base; @tailwind components; @tailwind utilities;
- Fonts: optional – e.g., Inter via Google Fonts.
- Libraries: framer-motion, lucide-react. (npm i framer-motion lucide-react)
- Replace placeholders: contact info, compliance, impact numbers, images, social links.
- Payment: integrate Razorpay/Stripe/UPI inside handleDonate().
*/
