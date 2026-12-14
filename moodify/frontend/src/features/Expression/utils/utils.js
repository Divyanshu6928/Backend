
import {
    FaceLandmarker,
    FilesetResolver
} from "@mediapipe/tasks-vision";

export const init = async ({ landmarkerRef, videoRef, streamRef }) => {
    // Initialize MediaPipe only once
    if (!landmarkerRef.current) {
        const vision = await FilesetResolver.forVisionTasks(
            "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.4.0/wasm"
        );

        landmarkerRef.current = await FaceLandmarker.createFromOptions(
            vision,
            {
                baseOptions: {
                    modelAssetPath:
                        "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/latest/face_landmarker.task"
                },
                outputFaceBlendshapes: true,
                runningMode: "VIDEO",
                numFaces: 1
            }
        );
    }

    streamRef.current = await navigator.mediaDevices.getUserMedia({
        video: true
    });

    const video = videoRef.current;

    video.srcObject = streamRef.current;
    video.muted = true;

    await video.play();

    // Wait until the video has actual frames available
    if (video.readyState < 2) {
        await new Promise((resolve) => {
            video.addEventListener("loadeddata", resolve, { once: true });
        });
    }
};

export const detect = ({ landmarkerRef, videoRef, setExpression }) => {
    if (!landmarkerRef.current || !videoRef.current) return null;

    const video = videoRef.current;

    if (video.videoWidth === 0 || video.videoHeight === 0) return null;

    const results = landmarkerRef.current.detectForVideo(
        video,
        performance.now()
    );

    if (!results.faceBlendshapes?.length) return null;

    const blendshapes = results.faceBlendshapes[0].categories;

    const getScore = (name) =>
        blendshapes.find((b) => b.categoryName === name)?.score || 0;

    const smileLeft = getScore("mouthSmileLeft");
    const smileRight = getScore("mouthSmileRight");
    const jawOpen = getScore("jawOpen");
    const browUp = getScore("browInnerUp");
    const frownLeft = getScore("mouthFrownLeft");
    const frownRight = getScore("mouthFrownRight");

    let currentExpression = "neutral";

    if (smileLeft > 0.5 && smileRight > 0.5) {
        currentExpression = "happy";
    } else if (jawOpen > 0.2 && browUp > 0.2) {
        currentExpression = "surprised";
    } else if (frownLeft > 0.005 && frownRight > 0.005) {
        currentExpression = "sad";
    }

    setExpression(currentExpression);

    return currentExpression;
};
