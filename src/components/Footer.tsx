import { profile } from "@/data/profile";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="px-6 md:px-10 py-10 border-t border-[#EAEAEA]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-[13px] text-[#6E6E73]">
          © {year} {profile.name}. All rights reserved.
        </p>
        <p className="text-[13px] text-[#6E6E73]">{profile.location}</p>
      </div>
    </footer>
  );
}
