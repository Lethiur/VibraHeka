import React, { useState } from "react";
import { AlertCircle } from "lucide-react";
import "./VideoPlayer.scss";

export interface VideoPlayerProps {
    src: string;
    poster?: string;
    controls?: boolean;
    autoPlay?: boolean;
    loop?: boolean;
    muted?: boolean;
    width?: string | number;
    height?: string | number;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({
    src,
    poster,
    controls = true,
    autoPlay = false,
    loop = false,
    muted = false,
    width = "100%",
    height = "auto",
}) => {
    const [hasError, setHasError] = useState(false);

    if (hasError) {
        return (
            <div className="video-player video-player--error d-flex flex-column align-items-center justify-content-center text-center p-5 text-white">
                <AlertCircle size={32} className="mb-3 opacity-75" aria-hidden="true" />
                <p className="mb-1 fw-semibold">No se pudo reproducir el vídeo</p>
                <small className="opacity-75">
                    Es posible que el archivo no esté disponible en este momento. Inténtalo de nuevo más tarde.
                </small>
            </div>
        );
    }

    return (
        <div className="video-player d-flex justify-content-center">
            <video
                src={src}
                poster={poster}
                controls={controls}
                autoPlay={autoPlay}
                loop={loop}
                muted={muted}
                style={{ width, height }}
                onError={() => setHasError(true)}
            />
        </div>
    );
};

export default VideoPlayer;
