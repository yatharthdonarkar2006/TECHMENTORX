import React, { useRef, useEffect, useState } from 'react';
import { Camera, RefreshCw, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

const LiveExercise = ({ onFeedbackUpdate, isActive = true }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const wsRef = useRef(null);
  const awaitingRef = useRef(false);
  const feedbackUpdateRef = useRef(onFeedbackUpdate);
  const demoMode = import.meta.env.VITE_DEMO_MODE === 'true';
  // Internal state for immediate feedback overlay
  const [localFeedback, setLocalFeedback] = useState(demoMode ? 'Demo mode: AI feedback simulated.' : "Waiting..."); 
  const [count, setCount] = useState(0);
  const [isConnected, setIsConnected] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // 1. Start Webcam on Mount (Only when isActive is true)
  useEffect(() => {
    let stream = null;
    if (!isActive) {
        if (videoRef.current && videoRef.current.srcObject) {
            videoRef.current.srcObject.getTracks().forEach(track => track.stop());
            videoRef.current.srcObject = null;
        }
        setLocalFeedback("Waiting for session start...");
        return;
    }

    const startWebcam = async (retries = 3) => {
      try {
        setLocalFeedback("Initializing Camera...");
        stream = await navigator.mediaDevices.getUserMedia({ 
            video: { width: 640, height: 480, frameRate: 15 } 
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setLocalFeedback(demoMode ? 'Demo mode: AI feedback simulated.' : "Camera Active");
        }
      } catch (err) {
        console.error("Error accessing webcam:", err);
        if (err.name === 'NotReadableError' && retries > 0) {
            setLocalFeedback(`Camera busy. Retrying in 1s... (${retries})`);
            setTimeout(() => startWebcam(retries - 1), 1000);
        } else {
            setLocalFeedback("Camera access error. Please ensure camera is not used by other app.");
        }
      }
    };

    startWebcam();

    return () => {
      if (stream) {
          stream.getTracks().forEach(track => track.stop());
      }
      if (videoRef.current && videoRef.current.srcObject) {
         videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      }
    };
  }, [isActive]);

  useEffect(() => {
    feedbackUpdateRef.current = onFeedbackUpdate;
  }, [onFeedbackUpdate]);

  function captureAndSendFrame() {
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    if (!video || !video.videoWidth) return;
    if (awaitingRef.current) return;
    
    canvas.width = 640; // Use full resolution
    canvas.height = 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    const base64data = canvas.toDataURL('image/jpeg', 0.5);
    wsRef.current.send(base64data);
    awaitingRef.current = true;
  }

  function drawLandmarks(landmarks) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      const video = videoRef.current;
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw connections (Full Body Skeleton)
      const connections = [
          // Face
          [0, 1], [1, 2], [2, 3], [3, 7], [0, 4], [4, 5], [5, 6], [6, 8],
          [9, 10],
          
          // Torso
          [11, 12], [11, 23], [12, 24], [23, 24],
          
          // Left Arm
          [11, 13], [13, 15], [15, 17], [15, 19], [15, 21],
          // Right Arm
          [12, 14], [14, 16], [16, 18], [16, 20], [16, 22],
          
          // Left Leg
          [23, 25], [25, 27], [27, 29], [27, 31], [29, 31],
          // Right Leg
          [24, 26], [26, 28], [28, 30], [28, 32], [30, 32]
      ];
      
      ctx.strokeStyle = '#00ff00';
      ctx.lineWidth = 2;
      
      // Map normalized coords to canvas
      const points = (landmarks || []).map(lm => ({
          x: lm.x * canvas.width,
          y: lm.y * canvas.height,
          v: lm.visibility
      }));
      
      connections.forEach(([i, j]) => {
          if (points[i] && points[j] && points[i].v > 0.5 && points[j].v > 0.5) {
              ctx.beginPath();
              ctx.moveTo(points[i].x, points[i].y);
              ctx.lineTo(points[j].x, points[j].y);
              ctx.stroke();
          }
      });
      
      // Draw points with specific styling for joints
      points.forEach((p, index) => {
          if (p.v > 0.5) {
              ctx.beginPath();
              
              // Color coding
              if (index >= 11 && index <= 16) { // Arms
                 ctx.fillStyle = '#00ffff'; // Cyan for arms
                 ctx.arc(p.x, p.y, 6, 0, 2 * Math.PI);
              } else if (index >= 23 && index <= 32) { // Legs
                 ctx.fillStyle = '#ff00ff'; // Magenta for legs
                 ctx.arc(p.x, p.y, 6, 0, 2 * Math.PI);
              } else {
                 ctx.fillStyle = '#ff0000'; // Red for others
                 ctx.arc(p.x, p.y, 4, 0, 2 * Math.PI);
              }
              
              ctx.fill();
              
              // Draw text coordinates for key joints
              if ([11, 12, 13, 14, 23, 24, 25, 26].includes(index)) {
                  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
                  ctx.font = '10px monospace';
                  ctx.fillText(`(${Math.round(p.x)},${Math.round(p.y)})`, p.x + 8, p.y);
              }
          }
      });
  }

  function drawTarget(target) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      
      const x = target.x * canvas.width;
      const y = target.y * canvas.height;
      
      // Glow effect
      ctx.shadowBlur = 20;
      ctx.shadowColor = "yellow";
      
      // Draw Circle
      ctx.beginPath();
      ctx.arc(x, y, 30, 0, 2 * Math.PI);
      ctx.fillStyle = 'rgba(255, 255, 0, 0.6)'; // Semi-transparent yellow
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#fff';
      ctx.stroke();
      
      // Reset shadow
      ctx.shadowBlur = 0;
  }

  // 2. Connect WebSocket & Start Analysis ONLY when active
  useEffect(() => {
    if (!isActive || demoMode) return;

    // Connect to WebSocket
    const connectWebSocket = () => {
      if (wsRef.current) wsRef.current.close(); // Close existing if any

      wsRef.current = new WebSocket('ws://localhost:8000/ws/exercise');

      wsRef.current.onopen = () => {
        console.log("Connected to AI Server");
        setIsConnected(true);
        setLocalFeedback("Get ready! Stand in front of the camera.");
        awaitingRef.current = false;
      };

      wsRef.current.onmessage = (event) => {
        const data = JSON.parse(event.data);
        setLocalFeedback(data.feedback_text);
        setCount(data.count);
        setIsCorrect(data.is_correct);
        awaitingRef.current = false;
        
        // Notify Parent
        if (feedbackUpdateRef.current) {
            feedbackUpdateRef.current(data);
        }
        
        // Draw landmarks & Target
        if (canvasRef.current && videoRef.current) {
           drawLandmarks(data.landmarks);
           if (data.target) {
               drawTarget(data.target);
           }
        }
      };

      wsRef.current.onclose = () => {
        console.log("Disconnected from AI Server");
        setIsConnected(false);
        awaitingRef.current = false;
        if (isActive) { // Only reconnect if still active
            setLocalFeedback("Disconnected. Reconnecting...");
            setTimeout(connectWebSocket, 3000);
        }
      };
      
      wsRef.current.onerror = (err) => {
          console.error("WebSocket error:", err);
          setLocalFeedback("Connection error. Is the AI server running?");
      };
    };

    connectWebSocket();

    // Frame processing loop
    const intervalId = setInterval(() => {
        if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN && videoRef.current) {
            captureAndSendFrame();
        }
    }, 100); // Send 10 fps

    return () => {
      clearInterval(intervalId);
      if (wsRef.current) {
          wsRef.current.close();
          wsRef.current = null;
      }
    };
  }, [isActive, demoMode]);

 

   return (
    <div className="relative rounded-2xl overflow-hidden bg-black aspect-video shadow-2xl border-4 border-gray-800">
      {/* Video Feed */}
      <video 
        ref={videoRef} 
        autoPlay 
        playsInline 
        muted 
        className="w-full h-full object-cover transform -scale-x-100" // Mirror effect
      />
      
      {/* Overlay Canvas */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full transform -scale-x-100" // Match mirror
      />

      {/* Status Badge */}
      <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full text-white text-sm">
        {!isActive ? (
             <span className="flex items-center gap-2 text-yellow-400">
                <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                Standby
            </span>
        ) : isConnected ? (
            <span className="flex items-center gap-2 text-green-400">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                AI Active
            </span>
        ) : (
            <span className="flex items-center gap-2 text-red-400">
                <AlertCircle size={14} /> Disconnected
            </span>
        )}
      </div>

      {/* Feedback Overlay */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-3/4 max-w-md">
        <div className={`backdrop-blur-md rounded-xl p-4 text-center transition-colors duration-300 border-2 ${
            isCorrect ? 'bg-green-900/40 border-green-500/50' : 'bg-gray-900/60 border-white/10'
        }`}>
           <div className="flex justify-center mb-1">
               {isCorrect ? <CheckCircle className="text-green-400" size={32} /> : <RefreshCw className="text-blue-400 animate-spin-slow" size={32} />}
           </div>
           <p className="text-white text-lg font-bold drop-shadow-md">{localFeedback}</p>
        </div>
      </div>
      
      {/* Counter */}
      <div className="absolute top-4 right-4 bg-blue-600/90 text-white px-4 py-2 rounded-xl font-mono text-xl font-bold border-2 border-blue-400 shadow-lg">
          Count: {count}
      </div>
    </div>
  );
};

export default LiveExercise;
