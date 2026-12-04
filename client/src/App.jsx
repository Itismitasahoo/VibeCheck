import { useState } from "react";
import Quiz from "./component/Quiz";
import { motion } from "framer-motion";
import { Sparkles, Heart, Stars } from "lucide-react";
import "./App.css";

function App() {
  const [showQuiz, setShowQuiz] = useState(false);
  return (
    <div className="app">
      {showQuiz ? (
        <Quiz />
      ) : (
        <>
          <motion.div
            className="main-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="top-icon">
              <Sparkles size={25} />
            </div>

            <span className="tagline">YOUR LITTLE CORNER OF THE INTERNET</span>

            <h1>
              What's your <span>vibe</span> today?
            </h1>

            <p className="subtitle">
              A little mood check, a little self-discovery, and a whole lot of
              good vibes.
            </p>

            <div className="emoji-row">
              <span>🥳</span>
              <span>😴</span>
              <span>😎</span>
              <span>🥹</span>
              <span>🤪</span>
            </div>

            <motion.button
              className="start-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowQuiz(true)}
            >
              Check My Vibe <Sparkles size={18} />
            </motion.button>

            <div className="footer-note">
              <Heart size={14} /> Made for your mood, whatever it is.
            </div>
          </motion.div>

          <div className="floating-star star-one">✦</div>
          <div className="floating-star star-two">✧</div>
          <div className="floating-star star-three">✦</div>
        </>
      )}
    </div>
  );
}

export default App;
