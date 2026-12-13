import { useEffect, useRef, useState } from "react";
import { detect,init } from "../utils/utils";
import '../styles/faceexpression.scss'

export default function FaceExpression() {
    const videoRef = useRef(null);
    const landmarkerRef = useRef(null);
    const streamRef = useRef(null);

    const [ expression, setExpression ] = useState("Detecting...");

    useEffect(() => {
        init({landmarkerRef,videoRef,streamRef});

        return () => {
            if (landmarkerRef.current) {
                landmarkerRef.current.close();
            }

            if (videoRef.current?.srcObject) {
                videoRef.current.srcObject
                    .getTracks()
                    .forEach((track) => track.stop());
            }
        };
    }, []);

    return (
        <div style={{ textAlign: "center" }} className="main-video-container">
            <video
                className="video-container"
                ref={videoRef}
                style={{ width: "400px", borderRadius: "12px" }}
                playsInline
            />
            <h2 className="txtFeeling">{expression}</h2>
            <button onClick={()=>{detect({landmarkerRef,videoRef,setExpression})}} className="btnExpression">Detect expression</button>
        </div>
    );
}