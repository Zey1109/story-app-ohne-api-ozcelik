"use client";
import { useState } from "react";

export default function Home() {
  const [chapter1, setChapter1] = useState(
    "Bob ist klein und grün und heute ganz schön aufgeregt. Es ist sein erster Schultag und alles fühlt sich neu an. Ein bisschen Angst hat er schon, aber auch viel Neugier."
  );
  const [chapter2, setChapter2] = useState(
    "Bob steht im Klassenraum und hält seine Tasche ganz fest. Alles ist neu, die Stimmen sind laut, sein Herz klopft schnell. Er schaut sich vorsichtig um und denkt: „Ich schaffe das schon.“"
  );
  const [chapter3, setChapter3] = useState(
    "Zu Hause erzählt Bob seinen Eltern vom großen Tag. Von der Schule, den Kindern und seinem vielen Mut. Seine Eltern hören zu und Bob fühlt sich stolz und sicher."
  );

  return (
    <main style={{  padding: 24,
                    maxWidth: 900,
                    margin: "0 auto"
                  }}
                >

      <h1>Story App (ohne API)</h1>

      {/* Kapitel 1 */}
      <section style={{ display: "flex", gap: 24, marginTop: 24 }}>
        <img
          src="/images/img1.jpg"
          alt="Bild 1"
          width={260}
          style={{ borderRadius: 12, objectFit: "cover" }}
        />
        <div style={{ flex: 1 }}>
          <h2>Kapitel 1</h2>
          <textarea
            value={chapter1}
            onChange={(e) => setChapter1(e.target.value)}
            rows={6}
            style={{width: "100%",
                    padding: 12,
                    backgroundColor: "#e6f4ea",
                    color: "#1b4332",
                    borderRadius: 8,
                    border: "1px solid #b7e4c7"}}     
          />
          <div style={{ marginTop: 10 }}>
            <audio controls src="/audio/audio1.mp3" />
          </div>
        </div>
      </section>

      {/* Kapitel 2 */}
      <section style={{ display: "flex", gap: 24, marginTop: 24 }}>
        <img
          src="/images/img2.jpg"
          alt="Bild 2"
          width={260}
          style={{ borderRadius: 12, objectFit: "cover" }}
        />
        <div style={{ flex: 1 }}>
          <h2>Kapitel 2</h2>
          <textarea
            value={chapter2}
            onChange={(e) => setChapter2(e.target.value)}
            rows={6}
            style={{width: "100%",
                    padding: 12,
                    backgroundColor: "#e6f4ea",
                    color: "#1b4332",
                    borderRadius: 8,
                    border: "1px solid #b7e4c7"}}
          />
          <div style={{ marginTop: 10 }}>
            <audio controls src="/audio/audio2.mp3" />
          </div>
        </div>
      </section>

      {/* Kapitel 3 */}
      <section style={{ display: "flex", gap: 24, marginTop: 24 }}>
        <img
          src="/images/img3.jpg"
          alt="Bild 3"
          width={260}
          style={{ borderRadius: 12, objectFit: "cover" }}
        />
        <div style={{ flex: 1 }}>
          <h2>Kapitel 3</h2>
          <textarea
            value={chapter3}
            onChange={(e) => setChapter3(e.target.value)}
            rows={6}
            style={{width: "100%",
                    padding: 12,
                    backgroundColor: "#e6f4ea",
                    color: "#1b4332",
                    borderRadius: 8,
                    border: "1px solid #b7e4c7"}}
          />
          <div style={{ marginTop: 10 }}>
            <audio controls src="/audio/audio3.mp3" />
          </div>
        </div>
      </section>
    </main>
  );
}
