import { Link } from "@tanstack/react-router";

export default function Footer() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer className="bg-foreground text-background mt-10">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold bengali-serif text-news-red mb-2">
              বাংলা নিউজ
            </h3>
            <p className="text-sm opacity-70 bengali-sans leading-relaxed">
              সত্যের সন্ধানে নিরলস। বাংলাদেশ ও বিশ্বের সর্বশেষ সংবাদ।
            </p>
          </div>
          <div>
            <h4 className="font-semibold bengali-sans mb-3 opacity-90">বিভাগ</h4>
            <div className="grid grid-cols-2 gap-1">
              {["রাজনীতি", "খেলাধুলা", "বিনোদন", "আন্তর্জাতিক", "প্রযুক্তি", "ব্যবসা"].map(
                (cat) => (
                  <Link
                    key={cat}
                    to="/"
                    className="text-sm opacity-70 hover:opacity-100 bengali-sans hover:text-news-red transition-colors"
                  >
                    {cat}
                  </Link>
                ),
              )}
            </div>
          </div>
          <div>
            <h4 className="font-semibold bengali-sans mb-3 opacity-90">
              যোগাযোগ
            </h4>
            <p className="text-sm opacity-70 bengali-sans">
              news@banglanews.bd
            </p>
            <p className="text-sm opacity-70 bengali-sans mt-1">ঢাকা, বাংলাদেশ</p>
          </div>
        </div>
        <div className="border-t border-white/10 pt-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs opacity-60">
          <p className="bengali-sans">© {year} বাংলা নিউজ। সমস্ত অধিকার সংরক্ষিত।</p>
          <a
            href={utmLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-100 transition-opacity"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
