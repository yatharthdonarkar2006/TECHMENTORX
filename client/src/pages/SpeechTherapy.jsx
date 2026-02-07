import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Mic, Volume2, Sparkles, ChevronRight, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SpeechTherapy = () => {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const ws = useRef(null);
  
  // Game State
  const [currentWord, setCurrentWord] = useState({ word: "Loading...", hint: "Connecting to AI..." });
  const [level, setLevel] = useState(1);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [message, setMessage] = useState("Hi! I'm Buddy. Let's play a word game!");
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [timeLeft, setTimeLeft] = useState(30); // 30 seconds per word

  // Timer Effect
  useEffect(() => {
    if (timeLeft <= 0) {
        // Timeout triggered - Request skip
        if (ws.current && ws.current.readyState === WebSocket.OPEN) {
             console.log("Timer expired, requesting skip...");
             ws.current.send(JSON.stringify({ type: "timeout" }));
        }
        return;
    }

    const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // Reset timer when word changes
  useEffect(() => {
      setTimeLeft(30);
  }, [currentWord]);

  // WebSocket Connection
  useEffect(() => {
    ws.current = new WebSocket('ws://localhost:8000/ws/speech');

    ws.current.onopen = () => {
      console.log('Connected to Speech AI');
    };

    ws.current.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      if (data.type === 'init') {
        setCurrentWord({ word: data.word, hint: "Say this word!" });
        setLevel(data.level);
        speak(`Can you say ${data.word}?`);
      } else if (data.type === 'result') {
        setFeedback(data);
        setMessage(data.feedback);
        speak(data.feedback);
        
        if (data.is_correct) {
            setScore(prev => prev + 10);
            // Delay next word slightly to let user celebrate
            setTimeout(() => {
                setCurrentWord({ word: data.next_word, hint: "Say this word!" });
                setLevel(data.level);
                speak(`Now, say ${data.next_word}`);
            }, 1500);
        } else {
             // If skipped/changed due to failures
             if (data.skipped) {
                setTimeout(() => {
                    setCurrentWord({ word: data.next_word, hint: "Let's try this one!" });
                    setLevel(data.level);
                    speak(`Let's try a different word. Say ${data.next_word}`);
                }, 1500);
             }
        }
      }
    };

    ws.current.onclose = () => {
        console.log('Disconnected from Speech AI');
        setMessage("Connection lost. Please refresh.");
    };

    return () => {
      if (ws.current) ws.current.close();
    };
  }, []);

  // Simple Speech Synthesis
  const speak = (text) => {
    if ('speechSynthesis' in window) {
      setIsSpeaking(true);
      window.speechSynthesis.cancel(); // Stop previous
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.pitch = 1.2; 
      utterance.rate = 0.9;
      
      utterance.onend = () => {
        setIsSpeaking(false);
      };
      
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleMicClick = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
        alert("Your browser does not support Speech Recognition. Try Chrome.");
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setIsListening(true);
    setMessage("Listening...");

    recognition.onstart = () => {
        console.log("Listening started");
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        console.log("Heard:", transcript);
        setMessage(`I heard: "${transcript}"`);
        
        // Send to backend
        if (ws.current && ws.current.readyState === WebSocket.OPEN) {
            ws.current.send(JSON.stringify({ transcript }));
        }
    };

    recognition.onerror = (event) => {
        console.error("Speech error", event.error);
        setIsListening(false);
        setMessage("I didn't catch that. Try again!");
    };

    recognition.onend = () => {
        setIsListening(false);
    };

    recognition.start();
  };

  const nextExercise = () => {
     // Manual skip if needed, request new word from backend?
     // Currently backend doesn't support explicit "skip" via WS message, 
     // but we can simulate a "wrong" or just ask user to try again.
     // For now, let's just re-announce the current word.
     speak(currentWord.word);
  };


  useEffect(() => {
    // Initial greeting
    const timer = setTimeout(() => {
        speak(message);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Camera access for face movement preview
  useEffect(() => {
    let stream;
    const startCamera = async (retries = 3) => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 640, height: 480, frameRate: 15 }
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        if (err.name === 'NotReadableError' && retries > 0) {
          setTimeout(() => startCamera(retries - 1), 1000);
        } else {
          console.error("Error accessing camera:", err);
        }
      }
    };
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Mouth animation variants
  const mouthVariants = {
      idle: { height: 10, width: 40, borderRadius: "0 0 50px 50px" },
      speaking: { 
          height: [10, 40, 10, 30, 10],
          width: [40, 50, 40, 45, 40],
          transition: { repeat: Infinity, duration: 0.5 } 
      },
      wide: { height: 50, width: 50, borderRadius: "50%" }, // Open wide (Apple)
      round: { height: 20, width: 20, borderRadius: "50%" }, // Round (Ball)
      smile: { height: 15, width: 60, borderRadius: "0 0 50px 50px" }, // Smile (Snake)
      pucker: { height: 15, width: 15, borderRadius: "50%" } // Fish
  };

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col">
       {/* Header */}
       <div className="bg-white shadow-sm p-4 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft size={24} className="text-gray-600" />
        </button>
        <h1 className="text-xl font-bold text-sky-600">Speech Buddy</h1>
        <div className="flex items-center gap-2 bg-yellow-100 px-3 py-1 rounded-full text-yellow-700 font-bold">
            <Sparkles size={16} />
            <span>{score} pts</span>
        </div>
        <div className="flex items-center gap-2 bg-purple-100 px-3 py-1 rounded-full text-purple-700 font-bold ml-2">
            <Activity size={16} />
            <span>Level {level}</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6 max-w-4xl mx-auto w-full">
        
        {/* Avatar Area */}
        <div className="relative mb-12">
            <motion.div 
                animate={{ 
                    y: isSpeaking ? [0, -5, 0] : 0,
                }}
                className="w-64 h-64 bg-white rounded-full shadow-xl border-8 border-sky-200 flex items-center justify-center overflow-hidden relative"
            >
                {/* Simple CSS Avatar Face */}
                <div className="w-full h-full bg-yellow-100 relative">
                    {/* Eyes */}
                    <motion.div 
                        animate={{ scaleY: isSpeaking ? [1, 0.1, 1] : 1 }}
                        transition={{ repeat: isSpeaking ? Infinity : 0, repeatDelay: 2, duration: 0.2 }}
                        className="absolute top-1/3 left-1/4 w-8 h-8 bg-gray-800 rounded-full"
                    >
                         <div className="absolute top-1 right-2 w-3 h-3 bg-white rounded-full"></div>
                    </motion.div>
                    <motion.div 
                         animate={{ scaleY: isSpeaking ? [1, 0.1, 1] : 1 }}
                         transition={{ repeat: isSpeaking ? Infinity : 0, repeatDelay: 2, duration: 0.2 }}
                        className="absolute top-1/3 right-1/4 w-8 h-8 bg-gray-800 rounded-full"
                    >
                         <div className="absolute top-1 right-2 w-3 h-3 bg-white rounded-full"></div>
                    </motion.div>
                    
                    {/* Mouth */}
                    <motion.div 
                        variants={mouthVariants}
                        animate={isSpeaking ? "speaking" : "idle"}
                        className="absolute bottom-1/3 left-1/2 transform -translate-x-1/2 bg-red-400 border-2 border-red-500"
                        style={{ borderRadius: "0 0 50px 50px" }}
                    ></motion.div>
                    
                    {/* Cheeks */}
                    <div className="absolute top-1/2 left-10 w-8 h-4 bg-pink-200 rounded-full opacity-50"></div>
                    <div className="absolute top-1/2 right-10 w-8 h-4 bg-pink-200 rounded-full opacity-50"></div>
                </div>
            </motion.div>
            
            {/* Speech Bubble */}
            <AnimatePresence mode='wait'>
                <motion.div 
                    key={message}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="absolute -top-32 left-1/2 transform -translate-x-1/2 bg-white px-6 py-4 rounded-2xl shadow-lg border-2 border-sky-100 w-72 text-center z-10"
                >
                    <p className="text-gray-700 font-medium text-lg">{message}</p>
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 rotate-45 w-4 h-4 bg-white border-b-2 border-r-2 border-sky-100"></div>
                </motion.div>
            </AnimatePresence>
        </div>

        {/* Camera Preview */}
        <div className="w-full max-w-md mb-8">
          <div className="bg-white rounded-2xl shadow-sm border border-sky-100 p-4">
            <p className="text-sm text-gray-600 mb-2">Face Movement Preview</p>
            <div className="relative rounded-xl overflow-hidden border border-sky-100">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-48 object-cover transform -scale-x-100"
              />
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col items-center gap-8 w-full max-w-md">
            <div className="text-center space-y-2">
                <p className="text-gray-500 uppercase text-xs font-bold tracking-wider">Say the word</p>
                <h2 className="text-4xl font-black text-gray-800 tracking-tight">{currentWord.word}</h2>
                <p className="text-sky-600 font-medium">{currentWord.hint}</p>
                
                {/* Timer Bar */}
                <div className="w-full max-w-[200px] h-2 bg-gray-200 rounded-full mt-2 mx-auto overflow-hidden">
                    <motion.div 
                        initial={{ width: "100%" }}
                        animate={{ width: `${(timeLeft / 30) * 100}%` }}
                        transition={{ duration: 1, ease: "linear" }}
                        className={`h-full ${timeLeft < 10 ? 'bg-red-500' : 'bg-green-500'}`}
                    />
                </div>
                <p className="text-xs text-gray-400 mt-1">{timeLeft}s remaining</p>
            </div>
            
            <div className="flex items-center gap-6">
                <button 
                    onClick={() => speak(currentWord.word)}
                    className="p-4 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
                >
                    <Volume2 size={24} />
                </button>

                <button 
                    onClick={handleMicClick}
                    disabled={isListening}
                    className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${
                        isListening 
                        ? 'bg-red-500 shadow-red-200 scale-110' 
                        : 'bg-sky-500 hover:bg-sky-600 shadow-sky-200 hover:scale-105'
                    } shadow-xl text-white`}
                >
                    {isListening ? (
                        <motion.div 
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ repeat: Infinity, duration: 1 }}
                        >
                            <div className="w-8 h-8 bg-white rounded-sm"></div> 
                        </motion.div>
                    ) : (
                        <Mic size={40} />
                    )}
                </button>

                <button 
                    onClick={nextExercise}
                    className="p-4 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
                >
                    <ChevronRight size={24} />
                </button>
            </div>
            
            <p className="text-gray-400 text-sm">
                {isListening ? "Listening..." : "Tap the microphone when you're ready!"}
            </p>
        </div>

      </div>
    </div>
  );
};

export default SpeechTherapy;
