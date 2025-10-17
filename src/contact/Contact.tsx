const Contact = () => {
  const handleWhatsAppClick = () => {
    const phoneNumber = "2349035773109"; 
    const message = encodeURIComponent(
      "Hello! I am from the FaveKing web app. I want to know more about the site."
    );
    const url = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(url, "_blank");
  };

  const handleGmailClick = () => {
    const email = "anayochifavour280gmail.com";
    const subject = encodeURIComponent("Inquiry from FaveKing Web App");
    const body = encodeURIComponent("Hello! I would like to know more about your site.");
    const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`;
    window.open(url, "_blank");
  };
  return (
    <div style={{ position: "relative", width: "100%", height: "100vh", overflow: "hidden" }}>
      {/* Fullscreen background video */}
      <video
        src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          objectFit: "cover",
          zIndex: -1,
        }}
      />

      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.4)",
          zIndex: 0,
        }}
      ></div>

      {/* Foreground content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          color: "white",
          textAlign: "center",
          top: "50%",
          transform: "translateY(-50%)",
          padding: "0 20px",
        }}
      >
        <h1 style={{ fontSize: "3rem", fontWeight: "bold", marginBottom: "1rem" }}>
          Contact FaveKing To Know More About The WebSite
        </h1>

        {/* WhatsApp Button */}
        <button
          onClick={handleWhatsAppClick}
          style={{
            padding: "15px 40px",
            backgroundColor: "#25D366",
            color: "white",
            fontSize: "20px",
            fontWeight: "bold",
            border: "none",
            borderRadius: "50px",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
            transition: "transform 0.2s ease, boxShadow 0.2s ease",
            marginBottom: "20px",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.4)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.3)";
          }}
        >
          💬 Contact us on WhatsApp
        </button>

        {/* Gmail Button */}
        <button
          onClick={handleGmailClick}
          style={{
            padding: "15px 40px",
            backgroundColor: "#EA4335", // Gmail red
            color: "white",
            fontSize: "20px",
            fontWeight: "bold",
            border: "none",
            borderRadius: "50px",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
            transition: "transform 0.2s ease, boxShadow 0.2s ease",
            marginLeft: "20px",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.4)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.3)";
          }}
        >
          📧 Contact us via Gmail
        </button>
      </div>
    </div>
  );
};

export default Contact;
