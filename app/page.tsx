
"use client";

import { useEffect, useMemo, useState } from "react";

type ChatMessage = {
  role: "bot" | "user";
  text: string;
};

type Tour = {
  id: string;
  country: string;
  title: string;
  desc: string;
  price: string;
  tag: string;
  days: string;
  airline: string;
  code: string;
  highlights: string[];
  images: string[];
};

const brandAssets = {
  logo: "/images/logo.png",
  mascot: "/images/mascot.png",
  bot: "/images/bot.png",
  license: "/images/license.png",
  heroBg: "/images/hero-bg.jpg",
  heroCard: "/images/hero-tour.png",
};

const navCountries = {
  เอเชีย: [
    "🇯🇵 ญี่ปุ่น",
    "🇰🇷 เกาหลี",
    "🇨🇳 จีน",
    "🇻🇳 เวียดนาม",
    "🇭🇰 ฮ่องกง",
    "🇸🇬 สิงคโปร์",
  ],
  ยุโรป: [
    "🇫🇷 ฝรั่งเศส",
    "🇮🇹 อิตาลี",
    "🇨🇭 สวิตเซอร์แลนด์",
    "🇬🇧 อังกฤษ",
    "🇩🇪 เยอรมนี",
    "🇦🇹 ออสเตรีย",
  ],
  ยอดนิยม: [
    "โตเกียว",
    "โอซาก้า",
    "โซล",
    "จางเจียเจี้ย",
    "ฮ่องกง",
    "ปารีส",
  ],
};

const categories = ["ทั้งหมด", "ญี่ปุ่น", "เกาหลี", "จีน", "ยุโรป", "เวียดนาม"];

const tours: Tour[] = [
  {
    id: "1",
    country: "ญี่ปุ่น",
    title: "มหัศจรรย์ TOKYO อาซากุสะ โอไดบะ ช้อปปิ้ง",
    desc: "DOUBLE FREEDAY",
    price: "18,990",
    tag: "ขายดี",
    days: "5 วัน 3 คืน",
    airline: "AirAsia X",
    code: "MT7-262580MB",
    highlights: ["วัดอาซากุสะ", "ถนนนากามิเสะ", "กันดั้มโอไดบะ"],
    images: [
      "/images/tour/tokyo_1.png",
      "/images/tour/1.png",
      "/images/tour/2.png",
    ],
  },
  {
    id: "2",
    country: "ญี่ปุ่น",
    title: "โอซาก้า เกียวโต นารา",
    desc: "เส้นทางยอดฮิตสายวัฒนธรรมและอาหาร",
    price: "20,900",
    tag: "แนะนำ",
    days: "6 วัน 4 คืน",
    airline: "AirAsia X",
    code: "MT-JP-002",
    highlights: ["โอซาก้า", "เกียวโต", "ศาลเจ้าฟูชิมิ"],
    images: [
      "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?q=80&w=1200",
      "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?q=80&w=1200",
      "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=1200",
    ],
  },
  {
    id: "3",
    country: "เกาหลี",
    title: "เกาหลี โซล นามิ",
    desc: "เที่ยวโซลสุดโรแมนติก ช้อปปิ้งจัดเต็ม",
    price: "15,990",
    tag: "โปรพิเศษ",
    days: "5 วัน 3 คืน",
    airline: "Jeju Air",
    code: "MT-KR-001",
    highlights: ["เกาะนามิ", "เมียงดง", "พระราชวังเคียงบก"],
    images: [
      "https://images.unsplash.com/photo-1506816561089-5cc37b3aa9b0?q=80&w=1200",
      "https://images.unsplash.com/photo-1538485399081-7c8edfc38f41?q=80&w=1200",
      "https://images.unsplash.com/photo-1548115184-bc6544d06a58?q=80&w=1200",
    ],
  },
  {
    id: "4",
    country: "จีน",
    title: "จีน จางเจียเจี้ย",
    desc: "ชมภูเขาอวตารสุดอลังการ",
    price: "21,900",
    tag: "ยอดนิยม",
    days: "6 วัน 5 คืน",
    airline: "China Southern",
    code: "MT-CN-001",
    highlights: ["เขาเทียนเหมินซาน", "สะพานแก้ว", "เมืองโบราณ"],
    images: [
      "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=1200",
      "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?q=80&w=1200",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200",
    ],
  },
  {
    id: "5",
    country: "ยุโรป",
    title: "ฝรั่งเศส สวิต อิตาลี",
    desc: "ยุโรปคลาสสิก วิวสวยครบทุกเมือง",
    price: "59,900",
    tag: "พรีเมียม",
    days: "8 วัน 5 คืน",
    airline: "Emirates",
    code: "MT-EU-001",
    highlights: ["ปารีส", "ลูเซิร์น", "มิลาน"],
    images: [
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200",
      "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=1200",
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=1200",
    ],
  },
  {
    id: "6",
    country: "เวียดนาม",
    title: "ดานัง ฮอยอัน บานาฮิลล์",
    desc: "เที่ยวเวียดนามกลาง ราคาคุ้ม วิวดี",
    price: "9,990",
    tag: "คุ้มค่า",
    days: "4 วัน 3 คืน",
    airline: "VietJet Air",
    code: "MT-VN-001",
    highlights: ["บานาฮิลล์", "สะพานมือ", "ฮอยอัน"],
    images: [
      "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200",
      "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?q=80&w=1200",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200",
    ],
  },
];

const articles = [
  {
    title: "โตเกียว เมืองยอดฮิต สำหรับนักเดินทางมือใหม่",
    img: "/images/japan.jpg",
  },
  {
    title: "สายธรรมชาติห้ามพลาด 8 จุดชมวิวจางเจียเจี้ย",
    img: "/images/jang.jpg",
  },
  {
    title: "ทัวร์ต่างประเทศ ปักหมุดดิสนีย์แลนด์ทั่วเอเชีย",
    img: "/images/dis.jpg",
  },
];

const reviewImages = [
  "/images/reviews/1.jpg",
  "/images/reviews/2.jpg",
  "/images/reviews/3.jpg",
  "/images/reviews/4.jpg",
  "/images/reviews/5.jpg",
  "/images/reviews/6.jpg",
  "/images/reviews/7.jpg",
  "/images/reviews/8.jpg",
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [welcomeOpen, setWelcomeOpen] = useState(true);
  const [licenseOpen, setLicenseOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ทั้งหมด");
  const [tourCodeSearch, setTourCodeSearch] = useState("");

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { role: "bot", text: "สวัสดีค่ะ 😊 สนใจสอบถามทัวร์ประเทศไหนเป็นพิเศษคะ?" },
  ]);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-show");
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const filteredTours = useMemo(() => {
    let result =
      selectedCategory === "ทั้งหมด"
        ? tours
        : tours.filter((tour) => tour.country === selectedCategory);

    if (tourCodeSearch.trim()) {
      result = result.filter((tour) =>
        tour.code.toLowerCase().includes(tourCodeSearch.toLowerCase())
      );
    }

    return result;
  }, [selectedCategory, tourCodeSearch]);

  const sendChat = (text: string) => {
    if (!text.trim()) return;

    let reply =
      "ขอบคุณค่ะ เจ้าหน้าที่สามารถแนะนำทัวร์ที่เหมาะกับคุณผ่าน LINE หรือ Call Center ได้เลยค่ะ";

    if (text.includes("ญี่ปุ่น")) {
      reply =
        "มีทัวร์ญี่ปุ่นหลายเส้นทางค่ะ เช่น โตเกียว ฟูจิ โอซาก้า เกียวโต เริ่มต้นประมาณ 18,990 บาทค่ะ";
    }

    if (text.includes("โปร")) {
      reply =
        "ตอนนี้มีโปรโมชันทัวร์ต่างประเทศหลายเส้นทางค่ะ แนะนำดูหมวดทัวร์ยอดนิยม หรือกดสอบถามเจ้าหน้าที่ได้เลยค่ะ";
    }

    if (text.includes("ติดต่อ") || text.includes("เจ้าหน้าที่")) {
      reply = "ติดต่อ Call Center 02 170 8714 หรือ LINE @monstertravel ได้เลยค่ะ";
    }

    setChatMessages((prev) => [
      ...prev,
      { role: "user", text },
      { role: "bot", text: reply },
    ]);

    setChatInput("");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070b14] text-white">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute left-[5%] top-[10%] h-[400px] w-[400px] rounded-full bg-[#ff7700]/10 blur-[170px]" />
        <div className="absolute right-[8%] top-[45%] h-[350px] w-[350px] rounded-full bg-[#ffb347]/10 blur-[150px]" />
        <div className="absolute left-[45%] top-[35%] h-[250px] w-[250px] rounded-full bg-[#ff7700]/10 blur-[130px]" />
      </div>

      {/* NAVBAR */}
      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#070b14]/70 shadow-[0_0_40px_rgba(255,119,0,.08)] backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <a href="#home" className="group flex items-center gap-3">
            <div className="relative h-12 w-12 overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_0_30px_rgba(255,119,0,.25)] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:shadow-[0_0_45px_rgba(255,119,0,.45)]">
              <img
                src={brandAssets.logo}
                alt="Monster Travel"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition duration-700 group-hover:translate-x-full" />
            </div>

            <div>
              <h1 className="text-lg font-black transition-all duration-300 group-hover:text-[#ff9700] group-hover:tracking-wide md:text-xl">
                Monster Travel
              </h1>
              <p className="text-[10px] text-white/45 md:text-xs">
                Premium Travel Experience
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-2 lg:flex">
            <a
              href="#home"
              className="rounded-full bg-[#ff7700] px-5 py-2.5 text-sm font-bold text-black shadow-[0_0_25px_rgba(255,119,0,.45)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,119,0,.7)]"
            >
              หน้าหลัก
            </a>

            <div className="group relative">
              <a
                href="#popular"
                className="rounded-full px-4 py-2.5 text-sm font-semibold text-white/70 transition-all duration-300 hover:bg-white/10 hover:text-[#ff9700]"
              >
                ทัวร์ต่างประเทศ ▾
              </a>

              <div className="invisible absolute left-1/2 top-10 w-[850px] -translate-x-1/2 rounded-[2rem] border border-white/10 bg-[#0b1220]/95 p-7 opacity-0 shadow-[0_40px_120px_rgba(0,0,0,.55)] backdrop-blur-2xl transition-all duration-300 group-hover:visible group-hover:top-12 group-hover:opacity-100">
                <div className="mb-5 flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-[#ff7700]" />
                  <h3 className="text-lg font-black text-[#ff9700]">
                    จุดหมายปลายทางยอดนิยม
                  </h3>
                </div>

                <div className="grid grid-cols-3 gap-8">
                  {Object.entries(navCountries).map(([title, items]) => (
                    <div key={title}>
                      <h4 className="mb-4 text-lg font-black text-white">
                        {title}
                      </h4>

                      <div className="grid gap-2">
                        {items.map((item) => (
                          <a
                            key={item}
                            href="#popular"
                            className="rounded-xl px-3 py-3 text-sm text-white/65 transition-all duration-300 hover:bg-white/10 hover:pl-5 hover:text-white"
                          >
                            {item}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {[
              ["ทำไมต้องเรา", "#why"],
              ["รีวิว", "#reviews"],
              ["บทความ", "#articles"],
              ["ติดต่อเรา", "#contact"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="rounded-full px-4 py-2.5 text-sm font-semibold text-white/70 transition-all duration-300 hover:bg-white/10 hover:text-[#ff9700]"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button className="hidden rounded-full border border-[#ff7700]/60 px-5 py-2.5 font-bold text-[#ff9700] transition-all duration-300 hover:bg-[#ff7700] hover:text-black hover:shadow-[0_0_35px_rgba(255,119,0,.5)] sm:block">
              เข้าสู่ระบบ
            </button>

            <button
              onClick={() => setMenuOpen(true)}
              className="rounded-xl bg-white/10 px-4 py-2 text-xl transition hover:bg-white/20 lg:hidden"
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-md lg:hidden">
          <div className="ml-auto h-full w-[85%] max-w-sm border-l border-white/10 bg-[#0b1220] p-6 shadow-[0_0_50px_rgba(0,0,0,.5)]">
            <div className="mb-10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={brandAssets.logo}
                  className="h-10 w-10 rounded-xl object-cover"
                  alt="Monster Travel"
                />

                <div>
                  <p className="font-black text-[#ff9700]">Monster Travel</p>
                  <p className="text-xs text-white/40">Premium Experience</p>
                </div>
              </div>

              <button
                onClick={() => setMenuOpen(false)}
                className="text-3xl"
              >
                ×
              </button>
            </div>

            <div className="grid gap-3">
              {[
                ["หน้าหลัก", "#home"],
                ["ทัวร์ต่างประเทศ", "#popular"],
                ["ทำไมต้องเรา", "#why"],
                ["รีวิว", "#reviews"],
                ["บทความ", "#articles"],
                ["ติดต่อเรา", "#contact"],
              ].map(([item, href]) => (
                <a
                  key={item}
                  onClick={() => setMenuOpen(false)}
                  href={href}
                  className="rounded-2xl bg-white/5 px-5 py-4 font-bold transition-all duration-300 hover:bg-[#ff7700] hover:text-black"
                >
                  {item}
                </a>
              ))}
            </div>

            <button className="mt-8 w-full rounded-2xl bg-[#ff7700] py-4 font-black text-black shadow-[0_0_35px_rgba(255,119,0,.45)]">
              เข้าสู่ระบบ
            </button>
          </div>
        </div>
      )}

{/* HERO */}
      <section
        id="home"
        className="relative flex min-h-screen items-center overflow-hidden pt-24"
      >
        <div className="absolute inset-0">
          <img
            src={brandAssets.heroBg}
            className="h-full w-full scale-105 object-cover opacity-95 animate-[zoomHero_24s_linear_infinite_alternate]"
            alt=""
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070b14] via-[#070b14]/90 to-[#070b14]/30" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(255,119,0,.36),transparent_35%)]" />
          <div className="absolute left-[8%] top-[18%] h-[300px] w-[300px] rounded-full bg-[#ff7700]/20 blur-[130px]" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 lg:grid-cols-[1.1fr_.9fr]">
          <div className="reveal">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#ff7700]/30 bg-[#ff7700]/10 px-5 py-2 text-sm text-white/85 shadow-[0_0_30px_rgba(255,119,0,.18)] backdrop-blur-xl">
              ✈️ โปรทัวร์ต่างประเทศสุดคุ้มตลอดปี
            </div>

            <h2 className="max-w-3xl text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
              ออกเดินทางสู่
              <span className="block bg-gradient-to-r from-[#ff7700] via-[#ffb347] to-[#fff0c8] bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(255,119,0,.25)]">
                จุดหมายในฝันทั่วโลก
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
              รวมทัวร์ต่างประเทศหลากหลายเส้นทาง ในราคาสุดคุ้ม
              พร้อมโปรโมชั่นพิเศษตลอดปี และทีมงานมืออาชีพที่พร้อมดูแลทุกการเดินทาง
            </p>

            <div className="mt-8 grid max-w-4xl gap-3 rounded-[2rem] border border-white/10 bg-white/[.09] p-3 shadow-[0_0_60px_rgba(255,119,0,.12)] backdrop-blur-2xl transition-all duration-500 hover:border-[#ff7700]/40 lg:grid-cols-[1fr_1fr_1fr_120px]">
              <input
                className="min-w-0 rounded-2xl bg-white px-5 py-4 text-black outline-none transition focus:ring-4 focus:ring-[#ff7700]/25"
                placeholder="ประเทศที่อยากไป"
              />
              <input
                className="min-w-0 rounded-2xl bg-white px-5 py-4 text-black outline-none transition focus:ring-4 focus:ring-[#ff7700]/25"
                placeholder="เดือนเดินทาง"
              />
              <input
                className="min-w-0 rounded-2xl bg-white px-5 py-4 text-black outline-none transition focus:ring-4 focus:ring-[#ff7700]/25"
                placeholder="งบประมาณ"
              />
              <button className="w-full rounded-2xl bg-[#ff7700] px-5 py-4 font-black text-black transition-all duration-300 hover:scale-105 hover:shadow-[0_0_45px_rgba(255,119,0,.7)]">
                ค้นหา
              </button>
            </div>
          </div>

          <div className="reveal hidden lg:block">
            <div className="relative rounded-[2.5rem] border border-white/10 bg-white/10 p-5 shadow-[0_0_90px_rgba(255,119,0,.2)] backdrop-blur-xl">
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#ff7700]/30 blur-3xl" />

              <img
                src={brandAssets.heroCard}
                className="h-[520px] w-full rounded-[2rem] object-cover transition duration-700 hover:scale-[1.03]"
                alt="Monster Travel"
              />


            </div>
          </div>
        </div>
      </section>

      {/* TOURS */}
      <section
        id="popular"
        className="reveal mx-auto max-w-7xl px-4 py-20 md:py-24"
      >
        <div className="mb-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionTitle
              label="Popular Tours"
              title="ทัวร์ต่างประเทศยอดนิยม"
              desc="คัดสรรเส้นทางท่องเที่ยวยอดฮิตจากทั่วโลก พร้อมโปรแกรมคุณภาพและราคาสุดคุ้ม ให้ทุกการเดินทางเป็นประสบการณ์ที่น่าประทับใจ"
            />

            <div className="mt-7 flex w-full flex-col gap-3 rounded-[1.5rem] border border-white/10 bg-white/[.06] p-3 shadow-[0_0_35px_rgba(255,119,0,.08)] backdrop-blur-xl md:max-w-xl md:flex-row">
              <input
                value={tourCodeSearch}
                onChange={(e) => setTourCodeSearch(e.target.value)}
                className="min-w-0 flex-1 rounded-2xl bg-white px-5 py-3 text-black outline-none transition focus:ring-4 focus:ring-[#ff7700]/25"
                placeholder="ค้นหารหัสทัวร์ เช่น MT-JP-001"
              />
              <button className="rounded-2xl bg-[#ff7700] px-6 py-3 font-black text-black transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(255,119,0,.5)]">
                ค้นหา
              </button>
            </div>
          </div>

          <a
            href="/tour/outbound"
            className="w-fit rounded-full border border-[#ff7700]/50 px-6 py-3 font-bold text-[#ff9700] transition-all duration-300 hover:bg-[#ff7700] hover:text-black hover:shadow-[0_0_35px_rgba(255,119,0,.45)]"
          >
            ดูทัวร์ทั้งหมด →
          </a>
        </div>

        <div className="mb-8 flex gap-3 overflow-x-auto pb-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setSelectedCategory(item)}
              className={`whitespace-nowrap rounded-full px-6 py-3 font-bold transition-all duration-300 ${
                selectedCategory === item
                  ? "bg-[#ff7700] text-black shadow-[0_0_25px_rgba(255,119,0,.35)]"
                  : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-[#ff9700]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredTours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </section>

      {/* WHY */}
      <section
        id="why"
        className="reveal bg-gradient-to-b from-[#0b1220] to-[#070b14] py-20 md:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2">
          <div>
            <SectionTitle
              label="Why Monster Travel"
              title="ทำไมต้อง Monster Travel"
              desc="เราพร้อมดูแลทุกการเดินทางด้วยทีมงานมืออาชีพที่มีประสบการณ์ด้านการท่องเที่ยว และบริการที่ใส่ใจในรายละเอียด เพื่อให้คุณเดินทางได้อย่างมั่นใจและสะดวกสบาย"
            />

            <div className="mt-10 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[.06] p-6 shadow-[0_0_60px_rgba(255,119,0,.1)] backdrop-blur-xl">
              <h3 className="text-2xl font-black text-[#ff9700]">
                Monster Travel Assistant
              </h3>
              <p className="mt-3 text-white/60">
                พร้อมช่วยดูแล แนะนำ และตอบคำถามทุกการเดินทางของคุณ
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                {["50K+ ลูกค้า", "4.9 รีวิว", "24/7 ดูแล"].map((x) => (
                  <div
                    key={x}
                    className="rounded-2xl bg-white/10 p-3 text-sm font-bold transition hover:bg-[#ff7700]/20"
                  >
                    {x}
                  </div>
                ))}
              </div>

              <div className="mt-8 grid place-items-center rounded-[1.5rem] border border-[#ff7700]/20 bg-gradient-to-br from-white/10 to-white/5 p-5 text-center">
                <img
                  src={brandAssets.mascot}
                  alt="Mascot"
                  className="h-[180px] object-contain transition duration-700 hover:scale-110 hover:rotate-2"
                />
                <p className="mt-3 text-sm font-bold text-white/50">
                  Mascot Support
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 lg:pt-[177px]">
            {[
              "ดูแลครบวงจร",
              "ราคาคุ้มค่า",
              "โปร่งใส",
              "ทีมงานมืออาชีพ",
              "พร้อมให้คำปรึกษาตลอดการเดินทาง",
            ].map((item) => (
              <div
                key={item}
                className="flex min-h-[90px] items-center rounded-3xl border border-white/10 bg-white/[.06] px-8 text-xl font-bold transition-all duration-500 hover:translate-x-2 hover:border-[#ff7700]/60 hover:bg-[#ff7700]/10 hover:shadow-[0_0_35px_rgba(255,119,0,.12)]"
              >
                <span className="mr-4 text-[#ff9700]">✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section
        id="reviews"
        className="reveal mx-auto grid max-w-7xl gap-12 px-4 py-20 lg:grid-cols-[.85fr_1.15fr]"
      >
        <div>
          <SectionTitle
            label="Customer Memories"
            title="รีวิวภาพประทับใจจากลูกค้า"
            desc="ความประทับใจจากนักเดินทางคือความภาคภูมิใจของเรา ชมภาพบรรยากาศและรอยยิ้มจากลูกค้าที่ร่วมเดินทางไปกับ Monster Travel"
          />
          <a className="mt-8 inline-block rounded-full bg-[#1877f2] px-7 py-4 font-black text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(24,119,242,.5)]">
            ดูรีวิวเพิ่มเติมบน Facebook
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {reviewImages.map((img, i) => (
            <img
              key={img}
              src={img}
              className={`h-40 w-full rounded-3xl object-cover shadow-xl transition-all duration-700 hover:-translate-y-2 hover:scale-105 hover:shadow-[0_0_35px_rgba(255,119,0,.3)] ${
                i === 0 ? "md:col-span-2 md:row-span-2 md:h-full" : ""
              }`}
              alt="รีวิวลูกค้า Monster Travel"
            />
          ))}
        </div>
      </section>

      {/* LICENSE */}
      <section
        id="license"
        className="reveal bg-white py-20 text-[#111827] md:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2">
          <div>
            <p className="font-black text-[#ff7700]">Official License</p>
            <h2 className="mt-3 text-3xl font-black leading-tight md:text-5xl">
              มั่นใจทุกการเดินทาง ด้วยใบอนุญาตประกอบธุรกิจนำท่องเที่ยวอย่างถูกต้อง
            </h2>
            <p className="mt-5 text-lg leading-8 text-gray-600">
              Monster Travel ดำเนินธุรกิจอย่างถูกต้องตามกฎหมาย
              พร้อมใบอนุญาตประกอบธุรกิจนำเที่ยวเพื่อสร้างความมั่นใจให้กับลูกค้าทุกท่าน
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#ff7700]/20 bg-gradient-to-br from-orange-100 to-white p-6 shadow-2xl">
            <button
              onClick={() => setLicenseOpen(true)}
              className="group relative h-[360px] w-full overflow-hidden rounded-3xl bg-white text-center transition hover:scale-[1.02] hover:shadow-[0_0_35px_rgba(255,119,0,.25)] md:h-[420px]"
            >
              <img
                src={brandAssets.license}
                alt="ใบอนุญาตประกอบธุรกิจนำเที่ยว"
                className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-[1.03]"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-left">
                <p className="font-black text-white">
                  ใบอนุญาตประกอบธุรกิจนำเที่ยว
                </p>
                <p className="text-sm text-white/70">คลิกเพื่อดูรูปขนาดเต็ม</p>
              </div>
            </button>
          </div>
        </div>
      </section>

{/* ARTICLES */}
      <section
        id="articles"
        className="reveal mx-auto max-w-7xl px-4 py-20 md:py-24"
      >
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <SectionTitle
            label="Travel Articles"
            title="บทความท่องเที่ยวยอดนิยม"
            desc="อัปเดตข่าวสาร เทรนด์การท่องเที่ยว เคล็ดลับการเดินทาง และสถานที่น่าสนใจจากทั่วโลก เพื่อให้ทุกทริปของคุณเต็มไปด้วยแรงบันดาลใจ"
          />

          <a className="w-fit rounded-full border border-[#ff7700]/50 px-6 py-3 font-bold text-[#ff9700] transition-all duration-300 hover:bg-[#ff7700] hover:text-black hover:shadow-[0_0_35px_rgba(255,119,0,.45)]">
            ดูบทความทั้งหมด →
          </a>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.title}
              className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/[.06] p-4 shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:border-[#ff7700]/60 hover:shadow-[0_0_50px_rgba(255,119,0,.18)]"
            >
              <div className="relative overflow-hidden rounded-[1.5rem]">
                <img
                  src={article.img}
                  className="h-56 w-full object-cover transition duration-700 group-hover:scale-110"
                  alt={article.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
              </div>

              <h3 className="mt-5 text-2xl font-black">{article.title}</h3>
              <p className="mt-3 text-white/55">
                รวมข้อมูลน่าสนใจสำหรับคนรักการเดินทาง
              </p>

              <button className="mt-auto pt-5 text-left font-black text-[#ff9700] transition hover:translate-x-2">
                อ่านเพิ่มเติม →
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="reveal px-4 py-20 md:py-24">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-[#ff7700] to-[#ffb347] p-8 text-center text-black shadow-[0_0_90px_rgba(255,119,0,.4)] md:p-10">
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/25 blur-[90px]" />
          <div className="absolute -bottom-24 left-10 h-60 w-60 rounded-full bg-black/20 blur-[100px]" />

          <div className="relative">
            <h2 className="text-3xl font-black md:text-5xl">
              พร้อมออกเดินทางแล้วหรือยัง?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg">
              ติดต่อทีมงานของเราเพื่อสอบถามข้อมูลเพิ่มเติม รับคำแนะนำ
              และจองทริปที่ตรงกับความต้องการของคุณได้ทันที
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <button
                onClick={() => setContactOpen(true)}
                className="rounded-full bg-black px-7 py-4 font-black text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(0,0,0,.45)]"
              >
                สอบถามข้อมูล
              </button>

              <button className="rounded-full bg-white px-7 py-4 font-black transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,.6)]">
                จองทัวร์เลย
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="reveal border-t border-white/10 bg-[#05070d] px-4 py-14">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <div>
            <a href="#home" className="group inline-flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_0_30px_rgba(255,119,0,.2)] transition duration-500 group-hover:scale-110">
                <img
                  src={brandAssets.logo}
                  alt="Monster Travel"
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <p className="text-xl font-black text-white transition group-hover:text-[#ff9700]">
                  Monster Travel
                </p>
                <p className="text-xs text-white/40">
                  Premium Travel Experience
                </p>
              </div>
            </a>

            <p className="mt-4 text-sm leading-7 text-white/55">
              เปิดประสบการณ์การเดินทางสู่จุดหมายปลายทางทั่วโลก
              ด้วยโปรแกรมทัวร์คุณภาพ พร้อมบริการจัดกรุ๊ปส่วนตัว กรุ๊ปองค์กร
              และทริปสัมนาต่างประเทศแบบครบวงจร
            </p>

            <div className="mt-6 flex gap-3">
              <SocialIcon label="LINE" hover="hover:bg-green-500 hover:text-white" />
              <SocialIcon label="FB" hover="hover:bg-blue-600 hover:text-white" />
              <SocialIcon label="TT" hover="hover:bg-pink-500 hover:text-white" />
              <SocialIcon label="YT" hover="hover:bg-red-600 hover:text-white" />
            </div>
          </div>

          <FooterCol
            title="Monster Travel"
            items={["เกี่ยวกับ Monster Travel", "ทัวร์ต่างประเทศ"]}
          />
          <FooterCol
            title="ติดต่อพวกเรา"
            items={["Call Center 02 170 8714", "LINE @monstertravel"]}
          />
          <FooterCol
            title="กฎหมาย"
            items={["นโยบายความเป็นส่วนตัว", "เงื่อนไขการให้บริการ"]}
          />
          <FooterCol
            title="เพิ่มเติม"
            items={["สมัครสมาชิก", "ขอความช่วยเหลือ"]}
          />
        </div>
      </footer>

      {contactOpen && <ContactPopup onClose={() => setContactOpen(false)} />}
      {licenseOpen && <LicensePopup onClose={() => setLicenseOpen(false)} />}

      <ChatBot
        chatOpen={chatOpen}
        setChatOpen={setChatOpen}
        chatMessages={chatMessages}
        chatInput={chatInput}
        setChatInput={setChatInput}
        sendChat={sendChat}
      />

      {welcomeOpen && (
        <WelcomeVideoPopup onClose={() => setWelcomeOpen(false)} />
      )}


    </main>
  );
}

function TourCard({ tour }: { tour: Tour }) {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/[.06] shadow-2xl transition-all duration-500 hover:-translate-y-4 hover:border-[#ff7700]/70 hover:shadow-[0_0_70px_rgba(255,119,0,.24)]">
      <div className="relative h-72 overflow-hidden">
        <img
          src={tour.images[0]}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
          alt={tour.title}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        <div className="absolute left-4 top-4 rounded-full bg-[#ff7700] px-4 py-2 text-sm font-black text-black shadow-[0_0_25px_rgba(255,119,0,.45)]">
          {tour.tag}
        </div>

        <div className="absolute bottom-4 left-4 rounded-full bg-black/50 px-4 py-2 text-xs font-bold text-white backdrop-blur">
          {tour.code}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm font-bold text-[#ff9700]">{tour.country}</p>
        <h3 className="mt-1 text-2xl font-black">{tour.title}</h3>
        <p className="mt-3 text-white/60">{tour.desc}</p>

        <div className="mt-5 grid gap-2 text-sm text-white/55">
          <p>รหัสทัวร์: {tour.code}</p>
          <p>
            {tour.days} | {tour.airline}
          </p>
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 pt-6">
          <div>
            <p className="text-sm text-white/40">เริ่มต้น</p>
            <p className="text-3xl font-black text-[#ff9700]">฿{tour.price}</p>
          </div>

          <button className="rounded-full bg-white px-5 py-3 font-bold text-black transition-all duration-300 hover:bg-[#ff7700] hover:shadow-[0_0_30px_rgba(255,119,0,.45)]">
            ดูรายละเอียด
          </button>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 hidden translate-y-8 bg-[#0b1220]/95 p-5 opacity-0 backdrop-blur-xl transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 lg:block">
        <div className="grid grid-cols-3 gap-2">
          {tour.images.map((img) => (
            <img
              key={img}
              src={img}
              className="h-24 rounded-2xl object-cover"
              alt={tour.title}
            />
          ))}
        </div>

        <h3 className="mt-5 text-2xl font-black text-[#ff9700]">
          {tour.title}
        </h3>

        <p className="mt-2 text-white/60">รหัสทัวร์: {tour.code}</p>
        <p className="mt-2 text-white/60">
          {tour.days} | ✈ {tour.airline}
        </p>

        <div className="mt-4 grid gap-2">
          {tour.highlights.map((item) => (
            <p key={item} className="rounded-xl bg-white/10 px-3 py-2 text-sm">
              📍 {item}
            </p>
          ))}
        </div>

        <button className="absolute bottom-5 left-5 rounded-full bg-[#ff7700] px-5 py-3 font-black text-black shadow-[0_0_30px_rgba(255,119,0,.35)]">
          ดูรายละเอียดทัวร์
        </button>
      </div>
    </div>
  );
}

function SectionTitle({
  label,
  title,
  desc,
}: {
  label: string;
  title: string;
  desc: string;
}) {
  return (
    <div>
      <p className="font-black text-[#ff9700]">{label}</p>
      <h2 className="mt-3 text-3xl font-black leading-tight md:text-5xl">
        {title}
      </h2>
      <p className="mt-5 max-w-3xl text-base leading-8 text-white/60 md:text-lg">
        {desc}
      </p>
    </div>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-black text-white">{title}</h3>
      <div className="mt-4 grid gap-3 text-sm text-white/50">
        {items.map((item) => (
          <a
            key={item}
            className="transition hover:translate-x-1 hover:text-[#ff9700]"
          >
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}

function SocialIcon({ label, hover }: { label: string; hover: string }) {
  return (
    <a
      className={`grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-sm font-black text-white/50 transition-all duration-300 hover:scale-110 ${hover}`}
    >
      {label}
    </a>
  );
}

function ContactPopup({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-black/70 px-5 backdrop-blur">
      <div className="relative w-full max-w-md rounded-[2rem] bg-white p-7 text-black shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 text-2xl font-black"
        >
          ×
        </button>

        <h3 className="text-2xl font-black">เลือกช่องทางติดต่อ</h3>

        <div className="mt-6 grid gap-3">
          <a className="rounded-2xl bg-[#ff7700] p-4 font-black">
            Call Center: 02 170 8714
          </a>
          <a className="rounded-2xl bg-green-500 p-4 font-black text-white">
            LINE: @monstertravel
          </a>
          <a className="rounded-2xl bg-gray-900 p-4 font-black text-white">
            ฝ่ายขาย
          </a>
        </div>
      </div>
    </div>
  );
}

function WelcomeVideoPopup({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[999] grid place-items-center bg-black/80 px-4 backdrop-blur-md animate-[fadeIn_.35s_ease]">
      <div className="relative w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b1220] text-white shadow-[0_0_90px_rgba(255,119,0,.4)] animate-[popupUp_.45s_ease]">
        <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#ff7700]/30 blur-[90px]" />

        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 rounded-full bg-black/60 px-4 py-2 text-xl font-black text-white backdrop-blur transition hover:rotate-90 hover:bg-[#ff7700] hover:text-black"
        >
          ×
        </button>

        <video
          autoPlay
          muted
          playsInline
          loop
          className="h-[420px] w-full bg-black object-cover"
        >
          <source src="/videos/intro.webm" type="video/webm" />
          <source src="/videos/intro.mp4" type="video/mp4" />
        </video>

        <div className="relative p-7 text-center md:p-9">
          <p className="font-black text-[#ff9700]">Welcome to Monster Travel</p>

          <h2 className="mt-3 text-3xl font-black leading-tight md:text-5xl">
            ร่วมสร้างความทรงจำครั้งใหม่ไปกับ Monster Travel
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/65">
            ให้ทุกการเดินทาง กลายเป็นเรื่องราวที่คุณอยากเล่าซ้ำอีกครั้ง
          </p>

          <button
            onClick={onClose}
            className="mt-7 rounded-full bg-[#ff7700] px-8 py-4 font-black text-black shadow-[0_0_35px_rgba(255,119,0,.45)] transition hover:scale-105 hover:shadow-[0_0_55px_rgba(255,119,0,.75)]"
          >
            เริ่มต้นการเดินทาง
          </button>
        </div>
      </div>
    </div>
  );
}

function LicensePopup({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-black/80 px-5 backdrop-blur">
      <div className="relative w-full max-w-4xl rounded-[2rem] bg-white p-6 text-black shadow-[0_0_80px_rgba(255,119,0,.25)]">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 text-3xl font-black transition hover:rotate-90"
        >
          ×
        </button>

        <h3 className="mb-5 text-center text-3xl font-black text-[#ff7700]">
          ใบอนุญาตประกอบธุรกิจนำเที่ยว
        </h3>

        <div className="overflow-hidden rounded-3xl border border-[#ff7700]/20 bg-orange-50 shadow-inner">
          <img
            src={brandAssets.license}
            alt="License"
            className="max-h-[75vh] w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}

function ChatBot({
  chatOpen,
  setChatOpen,
  chatMessages,
  chatInput,
  setChatInput,
  sendChat,
}: {
  chatOpen: boolean;
  setChatOpen: (value: boolean) => void;
  chatMessages: ChatMessage[];
  chatInput: string;
  setChatInput: (value: string) => void;
  sendChat: (text: string) => void;
}) {
  const quickQuestions = [
    "มีทัวร์ญี่ปุ่นไหม?",
    "ขอโปรโมชันทัวร์",
    "ติดต่อเจ้าหน้าที่",
    "จองทัวร์ยังไง?",
  ];

  return (
    <div className="fixed bottom-5 right-4 z-[90] flex flex-col items-end gap-3 md:bottom-6 md:right-6">
        <a
          href="https://page.line.me/monstertravel?openQrModal=true"
          target="_blank"
          rel="noopener noreferrer"
          className="group block w-[145px] overflow-hidden rounded-[1.5rem] border border-[#ff7700]/40 bg-[#0b1220] shadow-[0_0_35px_rgba(255,119,0,.35)] transition hover:scale-105 md:w-[180px]"
        >
        <img
            src="/images/hero-tour.gif"
            alt="ดูทัวร์ต่างประเทศ"
            className="h-[95px] w-full object-cover md:h-[115px]"
        />

        <div className="bg-gradient-to-r from-[#ff7700] to-[#ffb347] px-3 py-2 text-center text-xs font-black text-black md:text-sm">
            คุ้มมาก กดเลย ✈️
        </div>
        </a>
      {chatOpen && (
        <div className="mb-4 overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b1220] shadow-[0_0_50px_rgba(255,119,0,.25)] backdrop-blur-xl sm:w-[380px]">
          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-[#ff7700] to-[#ffb347] p-4 text-black">
            <div className="flex items-center gap-3">
              <img
                src={brandAssets.bot}
                alt="Bot"
                className="h-12 w-12 rounded-full object-cover ring-2 ring-white"
              />

              <div>
                <h3 className="font-black">Monster Assistant</h3>
                <p className="text-xs font-semibold">
                  พร้อมช่วยค้นหาทัวร์ให้คุณ
                </p>
              </div>
            </div>

            <button
              onClick={() => setChatOpen(false)}
              className="text-2xl font-black"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div className="h-[350px] space-y-3 overflow-y-auto bg-[#0b1220] p-4">
            {chatMessages.map((msg, index) => (
              <div
                key={index}
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 shadow-lg ${
                  msg.role === "bot"
                    ? "bg-white/10 text-white"
                    : "ml-auto bg-[#ff7700] font-semibold text-black"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Quick Question */}
          <div className="border-t border-white/10 bg-[#0f1626] p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {quickQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => sendChat(q)}
                  className="rounded-full bg-white/10 px-3 py-2 text-xs text-white/80 transition-all hover:bg-[#ff7700] hover:text-black"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && sendChat(chatInput)
                }
                className="min-w-0 flex-1 rounded-full bg-white px-4 py-3 text-sm text-black outline-none"
                placeholder="พิมพ์คำถาม..."
              />

              <button
                onClick={() => sendChat(chatInput)}
                className="rounded-full bg-[#ff7700] px-5 font-black text-black transition hover:scale-105 hover:shadow-[0_0_25px_rgba(255,119,0,.5)]"
              >
                ส่ง
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="group relative flex items-center gap-3 rounded-full bg-gradient-to-r from-[#ff7700] to-[#ffb347] px-5 py-3 font-black text-black shadow-[0_0_35px_rgba(255,119,0,.45)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_50px_rgba(255,119,0,.65)]"
      >
        <img
          src={brandAssets.bot}
          alt="Bot"
          className="h-10 w-10 rounded-full object-cover ring-2 ring-white"
        />

        <span>Monster Assistant</span>

        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex h-4 w-4 rounded-full bg-green-500"></span>
        </span>
      </button>
    </div>
  );
}