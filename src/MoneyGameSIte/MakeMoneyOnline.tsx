import { useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const navigation = [
  { name: "Playing online Casion games", href: "https://www.hapiness-bet.com/?inviteCode=LRDE7J" },
  { name: "Bc.Game game play", href: "https://bc.game/i-2wk30fu1a-n/" },
  { name: "Affiliate Marketing", href: "https://whop.com/agencypartners?a=faveking" },
];

export default function Example() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        backgroundColor: "#ffffff", // ✅ white background
      }}
    >
      <div className="bg-transparent">
        {/* Header */}
        <header className="absolute inset-x-0 top-0 z-50">
          <nav
            aria-label="Global"
            className="flex items-center justify-between p-6 lg:px-12"
          >
            <div className="flex lg:flex-1">
              {/* ✅ Logo from public folder */}
              <a href="/" className="flex items-center gap-2">
                <img
                  src="/FaveKing-logo.svg"
                  alt="FaveKing Logo"
                  className="h-12 w-auto"
                />
              </a>
            </div>
            <div className="flex lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="inline-flex items-center justify-center rounded-md p-2.5 text-gray-700 hover:bg-black/10"
              >
                <span className="sr-only">Open main menu</span>
                <Bars3Icon aria-hidden="true" className="h-6 w-6" />
              </button>
            </div>
            <div className="hidden lg:flex lg:gap-x-10">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium text-black hover:text-indigo-600 transition"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </nav>

          {/* Mobile Nav */}
          <Dialog
            open={mobileMenuOpen}
            onClose={setMobileMenuOpen}
            className="lg:hidden"
          >
            <div className="fixed inset-0 z-50" />
            <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white p-6 sm:max-w-sm sm:ring-1 sm:ring-black/10">
              <div className="flex items-center justify-between">
                <a href="/" className="flex items-center gap-2">
                  <img
                    src="/FaveKing-logo.svg"
                    alt="FaveKing Logo"
                    className="h-10 w-auto"
                  />
                </a>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md p-2.5 text-gray-700 hover:bg-black/10"
                >
                  <XMarkIcon aria-hidden="true" className="h-6 w-6" />
                </button>
              </div>
              <div className="mt-6 flow-root">
                <div className="-my-6 divide-y divide-gray-200">
                  <div className="space-y-2 py-6">
                    {navigation.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        className="block rounded-lg px-3 py-2 text-base font-medium text-black hover:bg-gray-100"
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </DialogPanel>
          </Dialog>
        </header>

        {/* Hero Section */}
        <div className="relative isolate px-6 pt-32 lg:px-8">
          <div className="mx-auto max-w-3xl py-24 text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-black drop-shadow-md leading-tight">
              Learn How To Make Money{" "}
              <span className="text-indigo-600">Online</span>
              <br /> Anywhere In The World
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-700 max-w-2xl mx-auto">
              Plus get access to premium apps and tools for free. Start your
              journey today and unlock your potential with us.{" "}
              <div style={{ fontSize: "20px" }}>
                And Use The Button below to join the channel To Know How It
                Works
              </div>
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="/Home"
                className="rounded-lg bg-indigo-500 px-6 py-3 text-base font-semibold text-white shadow-lg hover:bg-indigo-400 hover:scale-105 transition"
              >
                Get Started
              </a>
              <a
                href="/About"
                className="text-base font-semibold text-gray-700 hover:text-indigo-600 transition"
              >
                Learn More →
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="absolute bottom-0 inset-x-0 py-8 bg-transparent">
          <div className="flex justify-center gap-4">
            <a
              href=""
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-green-500 px-5 py-3 text-white font-semibold shadow-lg hover:bg-green-400 hover:scale-105 transition"
            >
              Online Casino
            </a>
            <a
              href="https://whatsapp.com/channel/0029Va7CfjwKrWQpzd1tiL1K"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-green-500 px-5 py-3 text-white font-semibold shadow-lg hover:bg-green-400 hover:scale-105 transition"
            >
              BC.Games
            </a>
            <a
              href="https://whatsapp.com/channel/0029Vab1uO33wtbDdWPBOE0S"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-green-500 px-5 py-3 text-white font-semibold shadow-lg hover:bg-green-400 hover:scale-105 transition"
            >
              Affiliate Marketing
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
