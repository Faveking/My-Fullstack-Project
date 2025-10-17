import { useState } from "react";

const HomePage = () => {
  const [showNote, setShowNote] = useState(true); // ✅ toggle note box

  return (
    <div>
      <div className="animated-bg" />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          paddingBottom: "80px",
        }}
      >
        <section
          id="home"
          style={{ width: "100%", maxWidth: 600, margin: "30px auto" }}
        >
          <h1
            style={{
              fontSize: "2.5rem",
              color: "#000",
              fontWeight: 700,
              letterSpacing: "2px",
              textAlign: "center",
              margin: "30px 0",
              animation:
                "popInOut 4s cubic-bezier(.68,-0.55,.27,1.55) infinite",
            }}
          >
            Welcome to FaveKing Web App
          </h1>
        </section>
      </div>

      {/* Bottom Navigation */}
      <nav
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          width: "100%",
          background: "white",
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          padding: "10px 0",
          boxShadow: "0 -2px 10px rgba(0,0,0,0.1)",
          zIndex: 10,
        }}
      >
        {[
          {
            href: "/PlayStore",
            label: "App Store",
            icon: (
              <svg
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <rect x="3" y="7" width="18" height="13" rx="2" />
                <path d="M16 3v4" />
                <path d="M8 3v4" />
              </svg>
            ),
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
            href: "/About",
            label: "About",
            icon: (
              <svg
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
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
            ),
          },
        ].map(({ href, label, icon }) => (
          <a
            key={label}
            href={href}
            className="nav-btn"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textDecoration: "none",
              color: "#333",
              fontSize: "0.8rem",
              fontWeight: 600,
              transition: "color 0.3s ease",
            }}
          >
            {icon}
            <span>{label}</span>
          </a>
        ))}
      </nav>

      <style>
        {`
        body, #root {
          min-height: 100vh;
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }
        .animated-bg {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          z-index: 0;
          pointer-events: none;
          background-color: white;
          background-image:
            linear-gradient(black 1px, transparent 1px),
            linear-gradient(90deg, black 1px, transparent 1px);
          background-size: 80px 80px;
          animation: gridMove 15s linear infinite;
        }
        @keyframes gridMove {
          from { background-position: 0 0; }
          to { background-position: 80px 80px; }
        }
        @keyframes popInOut {
          0% { opacity: 0; transform: scale(0.8); }
          20% { opacity: 1; transform: scale(1.1); }
          50% { opacity: 1; transform: scale(1); }
          80% { opacity: 1; transform: scale(1.1); }
          100% { opacity: 0; transform: scale(0.8); }
        }
        `}
      </style>

      {/* ✅ Note box with X button */}
      {showNote && (
        <div
          style={{
            position: "fixed",
            top: "30%",
            right: "20px",
            fontSize: "20px",
            fontWeight: 400,
            lineHeight: "1.8",
            background: "white",
            padding: "15px 20px",
            borderRadius: "12px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            maxWidth: "250px",
            zIndex: 20,
          }}
        >
          {/* X button */}
          <button
            onClick={() => setShowNote(false)}
            style={{
              position: "absolute",
              top: "8px",
              right: "8px",
              border: "none",
              background: "transparent",
              fontSize: "18px",
              fontWeight: "bold",
              cursor: "pointer",
              color: "#666",
            }}
          >
            ×
          </button>

          <h1 style={{ fontSize: "18px", margin: 0 }}>
            Note: This is a demo web application. For full functionality, please
            download the FaveKing mobile app from the App Store.
          </h1>
        </div>
      )}
    </div>
  );
};

export default HomePage;
