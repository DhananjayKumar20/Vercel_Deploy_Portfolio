/* eslint-disable jsx-a11y/img-redundant-alt */
import React, { useState, useEffect } from 'react';

// Main professional phrases for the subtitle
const professions = [
  "Java Backend Developer",
  "Problem Solver",
  "Java Full Stack Developer",
  "Backend Enthusiast"
];

// Phrase for the Radha Radha typing effect
const radhaPhrases = ["राधा वल्लभ श्री हरिवंश"];

function Hero() {
  // State for the main professional typing effect
  const [currentProfessionIndex, setCurrentProfessionIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // State for the "Radha Radha" typing effect
  const [radhaCurrentText, setRadhaCurrentText] = useState("");
  const [isRadhaDeleting, setIsRadhaDeleting] = useState(false);
  const [radhaTypingSpeed, setRadhaTypingSpeed] = useState(150);

  // useEffect for the main professional typing effect
  useEffect(() => {
    let timer;
    const handleTyping = () => {
      const fullText = professions[currentProfessionIndex];

      setCurrentText(
        isDeleting
          ? fullText.substring(0, currentText.length - 1)
          : fullText.substring(0, currentText.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 100);

      if (!isDeleting && currentText === fullText) {
        setTypingSpeed(1500); // Pause at end of word
        setIsDeleting(true);
      } else if (isDeleting && currentText === "") {
        setIsDeleting(false);
        setCurrentProfessionIndex((prevIndex) => (prevIndex + 1) % professions.length);
        setTypingSpeed(100); // Reset typing speed for new word
      }
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentProfessionIndex, typingSpeed]);

  // New useEffect for the "Radha Radha" typing effect
  useEffect(() => {
    let radhaTimer;
    const handleRadhaTyping = () => {
      const fullText = radhaPhrases[0]; // Always "Radha Radha"

      setRadhaCurrentText(
        isRadhaDeleting
          ? fullText.substring(0, radhaCurrentText.length - 1)
          : fullText.substring(0, radhaCurrentText.length + 1)
      );

      setRadhaTypingSpeed(isRadhaDeleting ? 70 : 150); // Faster deleting for Radha Radha

      if (!isRadhaDeleting && radhaCurrentText === fullText) {
        setRadhaTypingSpeed(1500); // Pause at end of word
        setIsRadhaDeleting(true);
      } else if (isRadhaDeleting && radhaCurrentText === "") {
        setIsRadhaDeleting(false);
        // No index change, just repeat "Radha Radha"
        setRadhaTypingSpeed(150);
      }
    };

    radhaTimer = setTimeout(handleRadhaTyping, radhaTypingSpeed);
    return () => clearTimeout(radhaTimer);
  }, [radhaCurrentText, isRadhaDeleting, radhaTypingSpeed]); // Include radhaPhrases in dependencies if it were to change

  return (
    <div className="hero-section-wrapper">
      <div className="hero-content">
        <h1 className="hero-title slide-in-up delay-100">
           Hi, I'm <span className="name-highlight">Dhananjay Kumar</span>
        </h1>
        <p className="hero-subtitle slide-in-up delay-300">
          {currentText}
          <span className="typing-cursor">|</span>
        </p>
        <div className="hero-buttons">
          <a
            href="https://drive.google.com/file/d/1DBmp5RP6p3CYdsk84yv0vF64JguBYx4D/view?usp=drivesdk"
            className="btn btn-primary slide-in-up delay-500"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download Resume
          </a>
          <a
            href="#contact"
            className="btn btn-secondary slide-in-up delay-600"
          >
            Contact Me
          </a>
        </div>
      </div>
       {/* Hero image - rectangle with maindhananjay.png */}
       <div className="hero-image-container slide-in-right delay-400">
         <img
           src={process.env.PUBLIC_URL + "/images/maindhananjay.png"}
           alt="Dhananjay Kumar"
           className="hero-main-image"
         />
       </div>
    </div>
  );
}

export default Hero;
