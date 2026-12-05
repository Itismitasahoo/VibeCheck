import { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import { motion } from "framer-motion";

function Quiz() {
  const [mood, setMood] = useState("");
  const [step, setStep] = useState(1);
  const [energy, setEnergy] = useState("");
  const [weekend, setWeekend] = useState("");
  const [music, setMusic] = useState("");
  const [result, setResult] = useState("");
  const [dimensions, setDimensions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [firstProfile, setFirstProfile] = useState(null);
  const [comparison, setComparison] = useState(false);

  const handleStartComparison = () => {
    setFirstProfile({
      mood,
      energy,
      weekend,
      music,
      dimensions,
      result,
    });

    setMood("");
    setEnergy("");
    setWeekend("");
    setMusic("");
    setStep(1);
    setResult("");
    setDimensions([]);
    setComparison(true);
  };

  const handleReveal = async () => {
    setLoading(true);
    setStep(5);

    try {
      let response;

      if (comparison && firstProfile) {
        response = await axios.post(
          `${import.meta.env.VITE_API_URL}/api/vibe/compare`,
          {
            firstProfile,
            secondProfile: { mood, energy, weekend, music },
          },
        );

        setResult(response.data.result);
        setDimensions([]);
      } else {
        response = await axios.post(
          `${import.meta.env.VITE_API_URL}/api/vibe/analyze`,
          {
            mood,
            energy,
            weekend,
            music,
          },
        );

        setResult(response.data.result);
        setDimensions(response.data.dimensions);
      }
    } catch (error) {
      console.error("AI Error:", error);
      setResult("Oops! Something went wrong. Please try again. 💜");
    } finally {
      setLoading(false);
    }
  };

  const moods = [
    { emoji: "🥳", label: "Happy & excited" },
    { emoji: "😴", label: "Tired & lazy" },
    { emoji: "🥹", label: "Emotional" },
    { emoji: "😎", label: "Chill & relaxed" },
    { emoji: "🤪", label: "Chaotic & silly" },
  ];

  const energies = [
    { emoji: "⚡", label: "Full of energy" },
    { emoji: "🌸", label: "A little low" },
    { emoji: "☁️", label: "Somewhere in between" },
    { emoji: "🪫", label: "Completely drained" },
  ];

  const weekends = [
    { emoji: "🎉", label: "Party with friends" },
    { emoji: "🛋️", label: "Stay home & relax" },
    { emoji: "🌍", label: "Explore somewhere new" },
    { emoji: "🎮", label: "Gaming & entertainment" },
    { emoji: "📚", label: "Me time & hobbies" },
  ];

  const musicStyles = [
    { emoji: "🎵", label: "Pop & upbeat" },
    { emoji: "🎸", label: "Rock & alternative" },
    { emoji: "🌙", label: "Lo-fi & chill" },
    { emoji: "💃", label: "Bollywood & dance" },
    { emoji: "🎶", label: "A little bit of everything" },
  ];

  const currentSelection =
    step === 1 ? mood : step === 2 ? energy : step === 3 ? weekend : music;

  if (step === 5) {
    return (
      <div className="quiz-card">
        {loading ? (
          <>
            <h1>Reading your vibes... ✨</h1>
            <p>Our AI is discovering your personality!</p>
            <div className="loading-emoji">🔮</div>
          </>
        ) : (
          <>
            <h1>
              {comparison
                ? "Your Friendship Chemistry 💜"
                : "Your Vibe Report 💜"}
            </h1>
            <div className="dna-section">
              <h2>🧬 Your Vibe DNA</h2>
              <p className="dna-subtitle">
                Your personality, translated into five dimensions.
              </p>

              <div className="dna-bars">
                {dimensions.map((item, index) => (
                  <div className="dna-item" key={item.name}>
                    <div className="dna-label">
                      <span>
                        {item.emoji} {item.name}
                      </span>
                      <strong>{item.score}%</strong>
                    </div>

                    <div className="dna-track">
                      <motion.div
                        className="dna-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${item.score}%` }}
                        transition={{ duration: 1, delay: index * 0.15 }}
                      />
                    </div>

                    <p>{item.explanation}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="result-content">
              <ReactMarkdown>{result}</ReactMarkdown>
            </div>

            {!comparison && (
              <button className="continue-btn" onClick={handleStartComparison}>
                Compare with a Friend 💜
              </button>
            )}
          </>
        )}
      </div>
    );
  }

  return (
    <div className="quiz-card">
      <span>QUESTION {step.toString().padStart(2, "0")} / 04</span>

      <h1>
        {step === 1
          ? "How are you feeling today?"
          : step === 2
            ? "How's your energy level?"
            : step === 3
              ? "What's your ideal weekend?"
              : "What's your music vibe?"}
      </h1>

      <p>Be honest. No judgement here! 💗</p>

      <div>
        {(step === 1
          ? moods
          : step === 2
            ? energies
            : step === 3
              ? weekends
              : musicStyles
        ).map((item) => (
          <button
            key={item.label}
            className={currentSelection === item.label ? "selected-mood" : ""}
            onClick={() =>
              step === 1
                ? setMood(item.label)
                : step === 2
                  ? setEnergy(item.label)
                  : step === 3
                    ? setWeekend(item.label)
                    : setMusic(item.label)
            }
          >
            {item.emoji} {item.label}
          </button>
        ))}
      </div>

      {currentSelection && (
        <>
          <p>You selected: {currentSelection} ✨</p>

          <button
            className="continue-btn"
            onClick={() => (step === 4 ? handleReveal() : setStep(step + 1))}
          >
            {step === 4 ? "Reveal My Vibe ✨" : "Continue →"}
          </button>
        </>
      )}
    </div>
  );
}

export default Quiz;
