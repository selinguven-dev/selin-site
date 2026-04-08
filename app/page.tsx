"use client";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main style={{
      background: "linear-gradient(135deg, #020617, #0f172a)",
      color: "white",
      minHeight: "100vh",
      padding: "40px",
      fontFamily: "sans-serif"
    }}>

      {/* PROFİL + BAŞLIK */}
      <div style={{ textAlign: "center", marginBottom: "50px" }}>
        
        <img 
          src="/profil.jpg"
          style={{
            width: "140px",
            height: "140px",
            borderRadius: "50%",
            objectFit: "cover",
            boxShadow: "0 0 30px cyan",
            marginBottom: "20px"
          }}
        />

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{
            fontSize: "48px",
            textShadow: "0 0 20px cyan, 0 0 40px cyan"
          }}
        >
          Selin Güven
        </motion.h1>

        <p style={{ color: "gray" }}>
          Bilgisayar Mühendisi 💻
        </p>

        {/* BUTON */}
        <button
          style={{
            marginTop: "20px",
            padding: "10px 25px",
            background: "cyan",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            boxShadow: "0 0 10px cyan",
            transition: "0.3s"
          }}
          onMouseOver={(e) => e.currentTarget.style.boxShadow = "0 0 25px cyan"}
          onMouseOut={(e) => e.currentTarget.style.boxShadow = "0 0 10px cyan"}
        >
          CV İndir
        </button>
      </div>

      {/* HAKKINDA */}
      <div style={{ maxWidth: "800px", margin: "auto", marginBottom: "50px" }}>
        <h2 style={{ marginBottom: "10px" }}>Hakkımda</h2>
        <p style={{ color: "gray" }}>
          Yazılım geliştirme ve modern web teknolojileri üzerine çalışan bir bilgisayar mühendisiyim.
          React, Next.js ve kullanıcı deneyimi odaklı projeler geliştiriyorum.
        </p>
      </div>

      {/* YETENEKLER */}
      <div style={{ textAlign: "center", marginBottom: "50px" }}>
        <h2>Yetenekler</h2>

        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          marginTop: "20px",
          flexWrap: "wrap"
        }}>
          
          {["React", "Next.js", "JavaScript", "CSS"].map((skill) => (
            <div
              key={skill}
              style={{
                padding: "10px 20px",
                border: "1px solid gray",
                borderRadius: "10px",
                transition: "0.3s"
              }}
              onMouseOver={(e) => e.currentTarget.style.background = "#0ea5e9"}
              onMouseOut={(e) => e.currentTarget.style.background = "transparent"}
            >
              {skill}
            </div>
          ))}

        </div>
      </div>

      {/* PROJELER */}
      <div style={{ textAlign: "center" }}>
        <h2>Projeler</h2>
        <p style={{ color: "gray" }}>Yakında eklenecek...</p>
      </div>

    </main>
  );
}