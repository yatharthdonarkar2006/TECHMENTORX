import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Play, RotateCcw, CheckCircle, Pause } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const STORY_STEPS = [
  {
    id: 1,
    startTime: 0,
    pauseTime: 10, // Pause at 10s
    text: "We are entering the magical forest. The gate is high up. Reach up to open it!",
    action: "Raise Right Hand",
    check: (landmarks) => {
        const rightWrist = landmarks[16];
        const rightShoulder = landmarks[12];
        return rightWrist && rightShoulder && rightWrist.y < rightShoulder.y - 0.2;
    }
  },
  {
    id: 2,
    startTime: 10,
    pauseTime: 25,
    text: "Look at that beautiful bird! Wave hello to it with your left hand.",
    action: "Wave Left Hand",
    check: (landmarks) => {
        const leftWrist = landmarks[15];
        const leftShoulder = landmarks[11];
        return leftWrist && leftShoulder && leftWrist.y < leftShoulder.y - 0.2;
    }
  },
  {
    id: 3,
    startTime: 25,
    pauseTime: 40,
    text: "A large boulder blocks our path! Push it with both hands!",
    action: "Push Both Hands",
    check: (landmarks) => {
        const leftWrist = landmarks[15];
        const rightWrist = landmarks[16];
        const leftShoulder = landmarks[11];
        const rightShoulder = landmarks[12];
        return leftWrist && rightWrist && leftShoulder && rightShoulder &&
               leftWrist.y < leftShoulder.y && rightWrist.y < rightShoulder.y;
    }
  },
  {
    id: 4,
    startTime: 40,
    pauseTime: 60, // End of clip
    text: "We made it! We found the treasure chest. Reach down to grab it!",
    action: "Reach Down",
    check: (landmarks) => {
         const leftWrist = landmarks[15];
         const rightWrist = landmarks[16];
         const leftHip = landmarks[23];
         const rightHip = landmarks[24];
         return leftWrist && rightWrist && leftHip && rightHip &&
                leftWrist.y > leftHip.y && rightWrist.y > rightHip.y;
    }
  }
];

const StoryRehab = () => {
  const navigate = useNavigate();
  const videoRef = useRef(null); // Camera
  const storyVideoRef = useRef(null); // Story Video
  
  const [currentStep, setCurrentStep] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [landmarks, setLandmarks] = useState([]);
  const [ws, setWs] = useState(null);
  const [feedback, setFeedback] = useState("Waiting for camera...");
  
  const [isWaitingForAction, setIsWaitingForAction] = useState(false);

  // Connection logic
  useEffect(() => {
    const websocket = new WebSocket('ws://localhost:8000/ws/exercise');
    
    websocket.onopen = () => {
      console.log('Connected to AI Server');
      setIsConnected(true);
      setFeedback("Connected! Get ready.");
    };

    websocket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.landmarks) {
        setLandmarks(data.landmarks);
        checkProgress(data.landmarks);
      }
    };

    websocket.onclose = () => {
      console.log('Disconnected');
      setIsConnected(false);
    };

    setWs(websocket);

    return () => {
      websocket.close();
    };
  }, [currentStep, isWaitingForAction]); 

  // Frame sending loop
  useEffect(() => {
    let interval;
    if (isConnected && videoRef.current) {
      interval = setInterval(() => {
        sendFrame();
      }, 100); // 10 FPS
    }
    return () => clearInterval(interval);
  }, [isConnected]);

  // Start Camera (robust with retry)
  useEffect(() => {
    let stream = null;
    const stopCurrentStream = () => {
      try {
        if (stream) {
          stream.getTracks().forEach(track => track.stop());
          stream = null;
        }
        if (videoRef.current && videoRef.current.srcObject) {
          const tracks = videoRef.current.srcObject.getTracks();
          tracks.forEach(track => track.stop());
          videoRef.current.srcObject = null;
        }
      } catch {}
    };

    const startCamera = async (retries = 3, relaxConstraints = false) => {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const cams = devices.filter(d => d.kind === 'videoinput');
        const preferredId = cams[0]?.deviceId;
        stopCurrentStream();
        stream = await navigator.mediaDevices.getUserMedia(
          relaxConstraints
            ? { video: preferredId ? { deviceId: { exact: preferredId } } : { facingMode: 'user' } }
            : { video: { ...(preferredId ? { deviceId: { exact: preferredId } } : { facingMode: 'user' }), width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 15 } } }
        );
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setFeedback("Camera Ready. Watch the story and follow instructions!");
      } catch (err) {
        console.error("Error accessing camera:", err);
        if ((err.name === 'NotReadableError' || err.name === 'AbortError') && retries > 0) {
          setFeedback(`Camera busy. Retrying... (${retries})`);
          setTimeout(() => startCamera(retries - 1, relaxConstraints), 1000);
        } else if (err.name === 'OverconstrainedError' && !relaxConstraints) {
          setFeedback("Adjusting camera settings...");
          setTimeout(() => startCamera(retries, true), 500);
        } else if (err.name === 'NotAllowedError') {
          setFeedback("Camera permission blocked. Allow access in browser and retry.");
        } else if (err.name === 'NotFoundError') {
          setFeedback("No camera detected. Check device connection and retry.");
        } else {
          setFeedback("Camera Error: " + err.message);
        }
      }
    };
    startCamera();

    return () => {
        stopCurrentStream();
    };
  }, []);

  // Monitor Video Time
  const handleTimeUpdate = () => {
      if (!storyVideoRef.current || isCompleted) return;
      
      const currentTime = storyVideoRef.current.currentTime;
      const step = STORY_STEPS[currentStep];
      
      if (step && currentTime >= step.pauseTime && !isWaitingForAction) {
          storyVideoRef.current.pause();
          setIsWaitingForAction(true);
      }
  };

  const sendFrame = () => {
    if (!ws || ws.readyState !== WebSocket.OPEN || !videoRef.current) return;

    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    
    const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
    ws.send(dataUrl.split(',')[1]); 
  };

  const checkProgress = (currentLandmarks) => {
    if (!isWaitingForAction || isCompleted) return;
    
    const step = STORY_STEPS[currentStep];
    if (step && step.check(currentLandmarks)) {
        // Action detected!
        setIsWaitingForAction(false);
        
        if (currentStep < STORY_STEPS.length - 1) {
            setCurrentStep(prev => prev + 1);
            if (storyVideoRef.current) {
                storyVideoRef.current.play();
            }
        } else {
            setIsCompleted(true);
        }
    }
  };

  return (
    <div className="min-h-screen bg-orange-50 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm p-4 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft size={24} className="text-gray-600" />
        </button>
        <h1 className="text-xl font-bold text-orange-600">Magical Forest Adventure</h1>
        <div className="w-10"></div> 
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:flex-row p-6 gap-6 max-w-7xl mx-auto w-full">
        
        {/* Story Video Area */}
        <div className="flex-1 bg-black rounded-2xl shadow-lg overflow-hidden relative border-4 border-orange-100 group">
            <video 
                ref={storyVideoRef}
                src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                className="w-full h-full object-cover"
                onTimeUpdate={handleTimeUpdate}
                controls={false} // Hide controls, controlled by AI
                autoPlay
                muted={false}
            />
            
            {/* Overlay for Action Prompt */}
            <AnimatePresence>
                {isWaitingForAction && (
                    <motion.div 
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50 }}
                        className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center p-8 backdrop-blur-sm"
                    >
                         <h2 className="text-4xl font-bold text-white mb-4 drop-shadow-md">
                            {STORY_STEPS[currentStep].action}
                        </h2>
                        <p className="text-xl text-orange-200 mb-8 max-w-lg">
                            {STORY_STEPS[currentStep].text}
                        </p>
                        <div className="w-24 h-24 rounded-full border-4 border-white border-t-orange-500 animate-spin"></div>
                    </motion.div>
                )}
            </AnimatePresence>
            
             {/* Completed Overlay */}
             {isCompleted && (
                <div className="absolute inset-0 bg-white/90 flex flex-col items-center justify-center z-20">
                    <CheckCircle size={64} className="text-green-500 mb-4" />
                    <h2 className="text-3xl font-bold text-gray-800">Adventure Complete!</h2>
                    <button 
                        onClick={() => navigate('/patient/dashboard')}
                        className="mt-6 px-6 py-3 bg-orange-500 text-white rounded-full font-bold hover:bg-orange-600"
                    >
                        Back to Dashboard
                    </button>
                </div>
            )}
        </div>

        {/* Camera Feed Sidebar */}
        <div className="w-full lg:w-80 flex flex-col gap-4">
            <div className="bg-black rounded-xl overflow-hidden shadow-lg relative aspect-[4/3]">
                <video 
                    ref={videoRef}
                    autoPlay 
                    playsInline 
                    muted 
                    className="w-full h-full object-cover transform -scale-x-100" 
                />
                
                <div className="absolute top-2 left-2 bg-black/60 px-2 py-1 rounded text-xs text-white flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    {isConnected ? 'AI Active' : 'Connecting...'}
                </div>
            </div>
            
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-700 mb-2">Current Mission</h3>
                <p className="text-sm text-gray-600">
                    {isWaitingForAction ? STORY_STEPS[currentStep].text : "Watch the story..."}
                </p>
            </div>
        </div>

      </div>
    </div>
  );
};

export default StoryRehab;
