"use client"
import React, { useEffect, useRef, useState } from 'react';

type ReelsProps = {
    reel: string;
    onClose: () => void;
};

const Reels = ({ reel, onClose }: ReelsProps) => {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);

    const [isPlaying, setIsPlaying] = useState<boolean>(false);
    const [progress, setProgress] = useState<number>(0);
    const [currentTime, setCurrentTime] = useState("00:00");
    const [duration, setDuration] = useState("00:00");
    const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
    const [isMuted, setIsMuted] = useState(true);

    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement)
        };

        document.addEventListener("fullscreenchange", handleFullscreenChange);
        return () => document.removeEventListener("fullscreenchange", handleFullscreenChange)
    }, []);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const handleVolumeChange = () => {
            setIsMuted(video.muted)
        };

        document.addEventListener("volumechange", handleVolumeChange);
        return () => document.removeEventListener("visibilitychange", handleVolumeChange);
    }, []);

    const formatTime = (seconds: number) => {
        if (isNaN(seconds)) return "00:00";

        const min = Math.floor(seconds / 60);
        const sect = Math.floor(seconds % 60);

        return `${min.toString().padStart(2, "0")}:${sect.toString().padStart(2, "0")}`
    };

    const togglePlay = () => {
        const video = videoRef.current;
        if (!video) return;

        if (video.paused) {
            video.play()
        } else {
            video.pause()
        }
    };

    const handleTimeUpdate = () => {
        const video = videoRef.current;
        if (!video) return;

        setProgress((video.currentTime / video.duration) * 100);
        setCurrentTime(formatTime(video.currentTime))
    };

    const handleLoadedMetadata = () => {
        const video = videoRef.current;
        if (!video) return;
        setDuration(formatTime(video.duration))
    };

    const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
        const video = videoRef.current;
        if (!video) return;

        const rect = e.currentTarget.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        video.currentTime = percent * video.duration;
    };

    const handleVideoEnded = () => {
        setIsPlaying(false);
        setProgress(0);
        setCurrentTime("00:00")
    };

    const toggleFullscreen = async () => {
        const container = containerRef.current;
        if (!container) return;

        if (!document.fullscreenElement) {
            try {
                await container.requestFullscreen();
                setIsFullscreen(true);
            } catch (err) {
                console.error("Fullscreen error:", err);
            }
        } else {
            try {
                await document.exitFullscreen();
                setIsFullscreen(false);
            } catch (err) {
                console.error("Exit fullscreen error:", err);
            }
        }
    };

    const toggleMute = () => {
        const video = videoRef.current;
        if (!video) return;

        video.muted = !video.muted;
        setIsMuted(video.muted);
    };

    return (
        <div onClick={onClose} className="fixed bg-overview top-0 right-0 left-0 bottom-0 z-50">
            <div
                onClick={(e) => e.stopPropagation()}
                className="2xl:w-[50%] xl:w-[50%] lg:w-[50%] md:w-[60%] sm:w-[70%] rounded-sm w-[95%] absolute top-0 right-0 left-0 mx-auto my-0 bg-white flex flex-col overflow-hidden"
            >
                <div ref={containerRef} className="relative">
                    <div className="w-full mx-auto my-0 relative bg-black">
                        <video
                            ref={videoRef}
                            className={`w-full ${isFullscreen ? "h-full max-h-screen object-contain" : "max-h-[80vh] object-contain"}`}
                            src={reel}
                            autoPlay
                            muted
                            onPlay={() => setIsPlaying(true)}
                            onPause={() => setIsPlaying(false)}
                            onTimeUpdate={handleTimeUpdate}
                            onLoadedMetadata={handleLoadedMetadata}
                            onEnded={handleVideoEnded}
                            playsInline
                        />
                        <button
                            type="button"
                            onClick={togglePlay}
                            className="absolute inset-0 flex items-center justify-center cursor-pointer"
                        >
                            {
                                !isPlaying && (
                                    <svg width="64" height="64" fill="white" viewBox="0 0 16 16">
                                        <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
                                        <path d="M6.271 5.055a.5.5 0 0 1 .52.038l3.5 2.5a.5.5 0 0 1 0 .814l-3.5 2.5A.5.5 0 0 1 6 10.5v-5a.5.5 0 0 1 .271-.445" />
                                    </svg>
                                )
                            }
                        </button>
                        <div className="absolute bottom-0 right-0 left-0 bg-overview w-full h-12">
                            <div className="flex items-end gap-x-4 h-full w-full px-4">
                                <div className="w-full overflow-hidden">
                                    <div
                                        dir="ltr"
                                        onClick={handleSeek}
                                        className="block w-full h-1 cursor-pointer rounded-full bg-gray-50"
                                    >
                                        <div
                                            className="h-full bg-gray-400 rounded-full transition-all"
                                            style={{ width: `${progress}%` }}
                                        />
                                    </div>
                                    <div className="flex items-center gap-x-4">
                                        <button
                                            type="button"
                                            onClick={toggleFullscreen}
                                            className="cursor-pointer">
                                            {isFullscreen ? (
                                                <svg width="16" height="16" fill="white" viewBox="0 0 16 16">
                                                    <path d="M5.5 1.5A.5.5 0 0 0 5 1H1.5A.5.5 0 0 0 1 1.5V5a.5.5 0 0 0 1 0V2h3a.5.5 0 0 0 .5-.5m5 0A.5.5 0 0 0 11 1h3.5a.5.5 0 0 1 .5.5V5a.5.5 0 0 1-1 0V2h-3a.5.5 0 0 1-.5-.5M1.5 10.5A.5.5 0 0 0 1 11v3.5a.5.5 0 0 0 .5.5H5a.5.5 0 0 0 0-1H2v-3a.5.5 0 0 0-.5-.5m13 0a.5.5 0 0 0-.5.5v3h-3a.5.5 0 0 0 0 1h3.5a.5.5 0 0 0 .5-.5V11a.5.5 0 0 0-.5-.5" />
                                                </svg>
                                            ) : (
                                                <svg width="16" height="16" fill="white" viewBox="0 0 16 16">
                                                    <path d="M1.5 1a.5.5 0 0 0-.5.5v4a.5.5 0 0 1-1 0v-4A1.5 1.5 0 0 1 1.5 0h4a.5.5 0 0 1 0 1zM10 .5a.5.5 0 0 1 .5-.5h4A1.5 1.5 0 0 1 16 1.5v4a.5.5 0 0 1-1 0v-4a.5.5 0 0 0-.5-.5h-4a.5.5 0 0 1-.5-.5M.5 10a.5.5 0 0 1 .5.5v4a.5.5 0 0 0 .5.5h4a.5.5 0 0 1 0 1h-4A1.5 1.5 0 0 1 0 14.5v-4a.5.5 0 0 1 .5-.5m15 0a.5.5 0 0 1 .5.5v4a1.5 1.5 0 0 1-1.5 1.5h-4a.5.5 0 0 1 0-1h4a.5.5 0 0 0 .5-.5v-4a.5.5 0 0 1 .5-.5" />
                                                </svg>
                                            )}
                                        </button>
                                        <span className="text-[13px] text-white pt-2 block">
                                            {currentTime} / {duration}
                                        </span>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={togglePlay}
                                    className="cursor-pointer mb-4">
                                    {isPlaying ? (
                                        <svg width="25" height="25" fill="white" viewBox="0 0 16 16">
                                            <path d="M5.5 3.5A.5.5 0 0 1 6 4v8a.5.5 0 0 1-1 0V4a.5.5 0 0 1 .5-.5m5 0A.5.5 0 0 1 11 4v8a.5.5 0 0 1-1 0V4a.5.5 0 0 1 .5-.5" />
                                        </svg>
                                    ) : (
                                        <svg width="25" height="25" fill="white" viewBox="0 0 16 16">
                                            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
                                            <path d="M6.271 5.055a.5.5 0 0 1 .52.038l3.5 2.5a.5.5 0 0 1 0 .814l-3.5 2.5A.5.5 0 0 1 6 10.5v-5a.5.5 0 0 1 .271-.445" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="absolute top-10 left-10">
                        <button
                            type="button"
                            onClick={toggleMute}
                            className="cursor-pointer">
                            {isMuted ? (
                                <svg width="20" height="20" fill="white" viewBox="0 0 16 16">
                                    <path d="M11.536 14.01A8.47 8.47 0 0 0 14.026 8a8.47 8.47 0 0 0-2.49-6.01l-.708.707A7.48 7.48 0 0 1 13.025 8c0 2.071-.84 3.946-2.197 5.303z" />
                                    <path d="M10.121 12.596A6.48 6.48 0 0 0 12.025 8a6.48 6.48 0 0 0-1.904-4.596l-.707.707A5.48 5.48 0 0 1 11.025 8a5.48 5.48 0 0 1-1.61 3.89z" />
                                    <path d="M10.025 8a4.5 4.5 0 0 1-1.318 3.182L8 10.475A3.5 3.5 0 0 0 9.025 8c0-.966-.392-1.841-1.025-2.475l.707-.707A4.5 4.5 0 0 1 10.025 8M7 4a.5.5 0 0 0-.812-.39L3.825 5.5H1.5A.5.5 0 0 0 1 6v4a.5.5 0 0 0 .5.5h2.325l2.363 1.89A.5.5 0 0 0 7 12zM4.312 6.39 6 5.04v5.92L4.312 9.61A.5.5 0 0 0 4 9.5H2v-3h2a.5.5 0 0 0 .312-.11" />
                                    <path d="M2 2l12 12" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                                </svg>
                            ) : (
                                <svg width="20" height="20" fill="white" viewBox="0 0 16 16">
                                    <path d="M11.536 14.01A8.47 8.47 0 0 0 14.026 8a8.47 8.47 0 0 0-2.49-6.01l-.708.707A7.48 7.48 0 0 1 13.025 8c0 2.071-.84 3.946-2.197 5.303z" />
                                    <path d="M10.121 12.596A6.48 6.48 0 0 0 12.025 8a6.48 6.48 0 0 0-1.904-4.596l-.707.707A5.48 5.48 0 0 1 11.025 8a5.48 5.48 0 0 1-1.61 3.89z" />
                                    <path d="M10.025 8a4.5 4.5 0 0 1-1.318 3.182L8 10.475A3.5 3.5 0 0 0 9.025 8c0-.966-.392-1.841-1.025-2.475l.707-.707A4.5 4.5 0 0 1 10.025 8M7 4a.5.5 0 0 0-.812-.39L3.825 5.5H1.5A.5.5 0 0 0 1 6v4a.5.5 0 0 0 .5.5h2.325l2.363 1.89A.5.5 0 0 0 7 12zM4.312 6.39 6 5.04v5.92L4.312 9.61A.5.5 0 0 0 4 9.5H2v-3h2a.5.5 0 0 0 .312-.11" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reels;