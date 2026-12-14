
import { useEffect, useRef, useState } from "react";
import { detect, init } from "../utils/utils";
import "../styles/faceexpression.scss";

export default function FaceExpression({ onClick = () => {} }) {
    const videoRef = useRef(null);
    const landmarkerRef = useRef(null);
    const streamRef = useRef(null);

    const [expression, setExpression] = useState("Click to detect");
    const [isDetecting, setIsDetecting] = useState(false);

    function stopCamera() {
        streamRef.current?.getTracks().forEach((track) => track.stop());
        streamRef.current = null;

        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }
    }

    async function handleClick() {
        if (isDetecting) return;

        setIsDetecting(true);
        setExpression("Starting camera...");

        try {
            await init({ landmarkerRef, videoRef, streamRef });

            setExpression("Detecting...");

            let result = null;
            const startTime = Date.now();

            while (Date.now() - startTime < 3000) {
                const detected = detect({
                    landmarkerRef,
                    videoRef,
                    setExpression
                });

                if (detected) {
                    result = detected;
                }

                await new Promise((resolve) => setTimeout(resolve, 100));
            }

            if (result) {
                onClick(result);
            } else {
                setExpression("No face detected. Try again.");
            }
        } catch (error) {
            console.error("Detection error:", error);
            setExpression("Camera access failed");
        } finally {
            stopCamera();
            setIsDetecting(false);
        }
    }

    useEffect(() => {
        return () => {
            stopCamera();
            landmarkerRef.current?.close();
            landmarkerRef.current = null;
        };
    }, []);

    return (
        <div className="main-video-container">
            <div className="video-wrapper">
                <img
                    src="https://ik.imagekit.io/ozdackfq4/backend/moodify/Moodify%20Headphone%20Soundwave%20Logo.png"
                    alt="Moodify"
                    className="camera-placeholder"
                    style={{ display: isDetecting ? "none" : "block" }}
                />

                <video
                    ref={videoRef}
                    className="video-container"
                    autoPlay
                    muted
                    playsInline
                    style={{ display: isDetecting ? "block" : "none" }}
                />
            </div>
            
            <h2 className="txtFeeling">{expression}</h2>

            <button
                onClick={handleClick}
                className="btnExpression"
                disabled={isDetecting}
            >
                {isDetecting ? "Detecting..." : "Detect Expression"}
            </button>
        </div>
    );
}
