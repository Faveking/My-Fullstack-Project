import {
  CpuChipIcon,
  GlobeAltIcon,
  PlayCircleIcon,
} from "@heroicons/react/24/outline";

const features = [
  {
    name: " Casion Games",
    description:
      "  Play Casion Games to earn.",
    icon: CpuChipIcon,
  },
  {
    name: " Online Money Making ",
    description:
      "🧠– Betting games etc.",
    icon: GlobeAltIcon,
  },
  {
    name: " App Store",
    description:
      "🎨 Get free Premium apps futuers for free.",
    icon: PlayCircleIcon,
  },
  // {
  //   name: " Content Creator Resources",
  //   description:
  //     "📹 – Build, edit, and share your content with tools tailored for creators.",
  //   icon: PlayIcon,
  // },
];

export default function Example() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div style={{ textAlign: "center" }}>
        <h1
          style={{
            fontSize: "55px",
            display: "inline-block",
            border: "2px solid #333",
            padding: "8px 12px",
            borderRadius: "7px",
            fontWeight: "bold",
          }}
        >
          About Our Page
        </h1>
      </div>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base/7 font-semibold text-indigo-600"></h2>
          <p className="mt-2 text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl lg:text-balance">
            Welcome to FaveKing Web App your all-in-one app that creativity and digital empowerment is what we offer to put a smile on your face.
            
          </p>
          <p className="mt-6 text-lg/8 text-gray-700">
           <nav
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          width: '100%',
          background: 'white',
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          padding: '10px 0',
          boxShadow: '0 -2px 10px rgba(0,0,0,0.1)',
          zIndex: 10
        }}
      >
        {[
           {
            href: "/Home",
            label: "Home",
            icon: (
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M3 12L12 3l9 9" />
                <path d="M9 21V12h6v9" />
              </svg>
            )
          },
          {
            href: "/PlayStore",
            label: "App Store",
            icon: (
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <rect x="3" y="7" width="18" height="13" rx="2" />
                <path d="M16 3v4" />
                <path d="M8 3v4" />
              </svg>
            )
          },
          {
            href: "/MakeMoney",
            label: "Make Money",
            icon: (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <rect x="2" y="6" width="20" height="12" rx="2" ry="2" />
                <path d="M12 12h.01" />
                <path d="M17 12h.01" />
                <path d="M7 12h.01" />
              </svg>
            ),
          },
          {
  href: "/Contact",
  label: "Contact",
  icon: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.1 5.18 2 2 0 0 1 5.07 3h3a2 2 0 0 1 2 1.72c.12.81.37 1.6.73 2.34a2 2 0 0 1-.45 2.11l-1.27 1.27a16 16 0 0 0 6.34 6.34l1.27-1.27a2 2 0 0 1 2.11-.45c.74.36 1.53.61 2.34.73A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

        ].map(({ href, label, icon }) => (
          <a
            key={label}
            href={href}
            className="nav-btn"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textDecoration: 'none',
              color: '#333',
              fontSize: '0.8rem',
              fontWeight: 600,
              transition: 'color 0.3s ease'
            }}
          >
            {icon}
            <span>{label}</span>
          </a>
        ))}
      </nav>
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
            {features.map((feature) => (
              <div key={feature.name} className="relative pl-16">
                <dt className="text-base/7 font-semibold text-gray-900">
                  <div className="absolute top-0 left-0 flex size-10 items-center justify-center rounded-lg bg-indigo-600">
                    <feature.icon
                      aria-hidden="true"
                      className="size-6 text-white"
                    />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-2 text-base/7 text-gray-600">
                  {feature.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      
    </div>
  );
}
