"use client";
import { Reel } from '@/types/reel';
import React, { useState, useRef, useEffect, useCallback } from 'react';

type VideoPlayerProps = {
    shortVideo: Reel[];
    closeVideo: () => void;
    initialIndex?: number;
};

const VideoPlayer = ({ closeVideo, shortVideo, initialIndex }: VideoPlayerProps) => {
    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const [isPlaying, setIsPlaying] = useState<boolean>(false);
    const [isMuted, setIsMuted] = useState<boolean>(true);
    const [progress, setProgress] = useState<number>(0);
    const [duration, setDuration] = useState<number>(0);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [showControls, setShowControls] = useState<boolean>(true);
    const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

    const videoRef = useRef<HTMLVideoElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const progressRef = useRef<HTMLDivElement>(null);
    const hideControlsTimeout = useRef<NodeJS.Timeout | null>(null);

    const mutedRef = useRef<boolean>(true);

    const currentVideo = shortVideo[currentIndex];
    const isFirst = currentIndex === 0;
    const isLast = currentIndex === shortVideo.length - 1;

    const resetHideTimer = useCallback(() => {
        setShowControls(true);
        if (hideControlsTimeout.current) {
            clearTimeout(hideControlsTimeout.current);
        }
        hideControlsTimeout.current = setTimeout(() => {
            if (isPlaying) setShowControls(false);
        }, 3000);
    }, [isPlaying]);

    const togglePlay = useCallback(() => {
        const video = videoRef.current;
        if (!video) return;

        if (video.paused) {
            video.play().catch(() => setIsPlaying(false));
        } else {
            video.pause();
        }
    }, []);

    const toggleMute = useCallback(() => {
        const video = videoRef.current;
        if (!video) return;

        const nextMuted = !video.muted;
        video.muted = nextMuted;
        setIsMuted(nextMuted);
        mutedRef.current = nextMuted;
    }, []);

    const goToNext = useCallback(() => {
        if (isLast) return;
        setCurrentIndex(prev => prev + 1);
        setProgress(0);
        setDuration(0);
        setIsLoading(true);
    }, [isLast]);

    const goToPrev = useCallback(() => {
        if (isFirst) return;
        setCurrentIndex(prev => prev - 1);
        setProgress(0);
        setDuration(0);
        setIsLoading(true);
    }, [isFirst]);

    const handleProgressChange = useCallback(
        (e: React.MouseEvent<HTMLDivElement>) => {
            if (!videoRef.current || !progressRef.current || !duration) return;

            const rect = progressRef.current.getBoundingClientRect();
            const percent = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
            const newTime = percent * duration;

            videoRef.current.currentTime = newTime;
            setProgress(percent * 100);
        },
        [duration]
    );

    const toggleFullscreen = useCallback(async () => {
        const container = containerRef.current;
        if (!container) return;

        try {
            if (!document.fullscreenElement) {
                await container.requestFullscreen();
            } else {
                await document.exitFullscreen();
            }
        } catch (err) {
            console.error("Fullscreen error:", err);
        }
    }, []);

    useEffect(() => {
        setCurrentIndex(initialIndex!);
    }, [initialIndex]);

    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };
        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
    }, []);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.target as HTMLElement)?.tagName === 'INPUT') return;

            if (e.key === 'ArrowRight') {
                e.preventDefault();
                goToNext();
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                goToPrev();
            } else if (e.key === ' ' || e.key === 'Space') {
                if (document.activeElement?.tagName === 'BUTTON') return;
                e.preventDefault();
                togglePlay();
            } else if (e.key === 'm' || e.key === 'M') {
                toggleMute();
            } else if (e.key === 'Escape') {
                closeVideo();
            } else if (e.key === 'f' || e.key === 'F') {
                toggleFullscreen();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [goToNext, goToPrev, togglePlay, toggleMute, closeVideo, toggleFullscreen]);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const handleWheel = (e: WheelEvent) => {
            e.preventDefault();
            if (e.deltaY > 0) goToNext();
            else if (e.deltaY < 0) goToPrev();
        };

        container.addEventListener('wheel', handleWheel, { passive: false });
        return () => container.removeEventListener('wheel', handleWheel);
    }, [goToNext, goToPrev]);

    useEffect(() => {
        const video = videoRef.current;
        if (!video || !currentVideo) return;

        const handleLoadedMetadata = () => {
            setDuration(video.duration || 0);
            setIsLoading(false);
        };
        const handleTimeUpdate = () => {
            if (video.duration && !isNaN(video.duration)) {
                setProgress((video.currentTime / video.duration) * 100);
            }
        };
        const handleLoadedData = () => setIsLoading(false);
        const handleWaiting = () => setIsLoading(true);
        const handleCanPlay = () => setIsLoading(false);
        const handlePlay = () => setIsPlaying(true);
        const handlePause = () => setIsPlaying(false);
        const handleEnded = () => {
            setIsPlaying(false);
            if (!isLast) goToNext();
        };
        const handleVolumeChange = () => {
            setIsMuted(video.muted);
            mutedRef.current = video.muted;
        };

        video.addEventListener('loadedmetadata', handleLoadedMetadata);
        video.addEventListener('timeupdate', handleTimeUpdate);
        video.addEventListener('loadeddata', handleLoadedData);
        video.addEventListener('waiting', handleWaiting);
        video.addEventListener('canplay', handleCanPlay);
        video.addEventListener('play', handlePlay);
        video.addEventListener('pause', handlePause);
        video.addEventListener('ended', handleEnded);
        video.addEventListener('volumechange', handleVolumeChange);

        video.muted = mutedRef.current;
        setIsMuted(mutedRef.current);

        video.play().catch(() => setIsPlaying(false));

        return () => {
            video.removeEventListener('loadedmetadata', handleLoadedMetadata);
            video.removeEventListener('timeupdate', handleTimeUpdate);
            video.removeEventListener('loadeddata', handleLoadedData);
            video.removeEventListener('waiting', handleWaiting);
            video.removeEventListener('canplay', handleCanPlay);
            video.removeEventListener('play', handlePlay);
            video.removeEventListener('pause', handlePause);
            video.removeEventListener('ended', handleEnded);
            video.removeEventListener('volumechange', handleVolumeChange);
        };
    }, [currentIndex, currentVideo, isLast, goToNext]);

    useEffect(() => {
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = prev || 'auto';
        };
    }, []);

    useEffect(() => {
        resetHideTimer();
        return () => {
            if (hideControlsTimeout.current) clearTimeout(hideControlsTimeout.current);
        };
    }, [resetHideTimer]);

    const formatTime = (seconds: number): string => {
        if (!seconds || isNaN(seconds)) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    if (!currentVideo) {
        return (
            <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
                <p className="text-white">ویدیویی موجود نیست</p>
            </div>
        );
    }

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center px-4 py-6"
            onMouseEnter={resetHideTimer}
            onMouseMove={resetHideTimer}
            onMouseLeave={() => {
                if (hideControlsTimeout.current) clearTimeout(hideControlsTimeout.current);
                if (isPlaying) setShowControls(false);
            }}
            onTouchStart={resetHideTimer}
        >
            <div className="relative w-full max-w-5xl h-full bg-black rounded-2xl overflow-hidden">
                <video
                    key={currentIndex}
                    ref={videoRef}
                    src={currentVideo.reels}
                    poster={currentVideo.poster}
                    className="w-full h-full object-contain"
                    onClick={togglePlay}
                    autoPlay
                    playsInline
                />

                {isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 pointer-events-none">
                        <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin" />
                    </div>
                )}
                <div
                    className={`absolute inset-0 transition-opacity duration-500 ${showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
                        }`}
                >
                    <button
                        onClick={closeVideo}
                        className="absolute top-4 right-4 z-20 p-2 bg-black/50 hover:bg-black/70 rounded-full transition-colors cursor-pointer"
                        aria-label="بستن"
                    >
                        <svg width="24" height="24" viewBox="0 0 256 256" className="fill-white">
                            <path d="M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z" />
                        </svg>
                    </button>
                    <button
                        onClick={toggleMute}
                        className="absolute top-4 cursor-pointer left-4 z-20 p-2 bg-black/50 hover:bg-black/70 rounded-full transition-colors"
                        aria-label={isMuted ? 'صدا دار' : 'بی صدا'}
                    >
                        {isMuted ? (
                            <svg width="24" height="24" viewBox="0 0 256 256" className="fill-white">
                                <path d="M56.88,31.93A12,12,0,1,0,39.12,48.07L64.51,76H32A20,20,0,0,0,12,96v64a20,20,0,0,0,20,20H75.88l68.75,53.47A12,12,0,0,0,164,224V185.44l35.12,38.63a12,12,0,0,0,17.76-16.14ZM36,100H68v56H36Zm104,99.46L92,162.13V106.24L140,159Zm-31-134a12,12,0,0,1,2.11-16.84l33.51-26.07A12,12,0,0,1,164,32V94.94a12,12,0,0,1-24,0V56.54l-14.15,11A12,12,0,0,1,109,65.44Zm74,49.35a12,12,0,0,1,18-15.85,44,44,0,0,1,5.55,50.21,12,12,0,0,1-21-11.55A19.67,19.67,0,0,0,188,128,20,20,0,0,0,183,114.79Z" />
                            </svg>
                        ) : (
                            <svg width="24" height="24" viewBox="0 0 256 256" className="fill-white">
                                <path d="M157.27,21.22a12,12,0,0,0-12.64,1.31L75.88,76H32A20,20,0,0,0,12,96v64a20,20,0,0,0,20,20H75.88l68.75,53.47A12,12,0,0,0,164,224V32A12,12,0,0,0,157.27,21.22ZM36,100H68v56H36Zm104,99.46L92,162.13V93.87l48-37.33ZM212,128a44,44,0,0,1-11,29.11,12,12,0,1,1-18-15.88,20,20,0,0,0,0-26.43,12,12,0,0,1,18-15.86A43.94,43.94,0,0,1,212,128Zm40,0a83.87,83.87,0,0,1-21.39,56,12,12,0,0,1-17.89-16,60,60,0,0,0,0-80,12,12,0,1,1,17.88-16A83.87,83.87,0,0,1,252,128Z" />
                            </svg>
                        )}
                    </button>
                    <div className="absolute top-1/2 -translate-y-1/2 left-4 flex flex-col gap-4 z-20">
                        <button
                            onClick={goToPrev}
                            disabled={isFirst}
                            className={`p-3 rounded-full transition-all cursor-pointer ${isFirst
                                    ? 'bg-black/20 cursor-not-allowed opacity-50'
                                    : 'bg-black/50 hover:bg-black/70'
                                }`}
                            aria-label="قبلی"
                        >
                            <svg width="20" height="20" viewBox="0 0 256 256" className="fill-white">
                                <path d="M216.49,168.49a12,12,0,0,1-17,0L128,97,56.49,168.49a12,12,0,0,1-17-17l80-80a12,12,0,0,1,17,0l80,80A12,12,0,0,1,216.49,168.49Z" />
                            </svg>
                        </button>
                        <button
                            onClick={goToNext}
                            disabled={isLast}
                            className={`p-3 rounded-full transition-all cursor-pointer ${isLast
                                    ? 'bg-black/20 cursor-not-allowed opacity-50'
                                    : 'bg-black/50 hover:bg-black/70'
                                }`}
                            aria-label="بعدی"
                        >
                            <svg width="20" height="20" viewBox="0 0 256 256" className="fill-white rotate-180">
                                <path d="M216.49,168.49a12,12,0,0,1-17,0L128,97,56.49,168.49a12,12,0,0,1-17-17l80-80a12,12,0,0,1,17,0l80,80A12,12,0,0,1,216.49,168.49Z" />
                            </svg>
                        </button>
                    </div>
                    <button
                        onClick={togglePlay}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 p-4 bg-black/50 hover:bg-black/70 rounded-full transition-colors cursor-pointer"
                        aria-label={isPlaying ? 'مکث' : 'پخش'}
                    >
                        {isPlaying ? (
                            <svg width="32" height="32" viewBox="0 0 24 24" className="fill-white">
                                <rect x="6" y="4" width="4" height="16" rx="1" />
                                <rect x="14" y="4" width="4" height="16" rx="1" />
                            </svg>
                        ) : (
                            <svg viewBox="0 0 16 16" className="fill-white" width="32" height="32">
                                <path d="M8 0C3.589 0 0 3.589 0 8s3.589 8 8 8 8-3.589 8-8-3.589-8-8-8zm2.841 8.284-4.333 2.667a.336.336 0 0 1-.337.007.334.334 0 0 1-.171-.291V5.334a.334.334 0 0 1 .508-.284l4.334 2.666a.333.333 0 0 1 0 .568z" />
                            </svg>
                        )}
                    </button>
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-linear-to-t from-black/80 to-transparent z-20">
                        <div className="mb-3">
                            <h3 className="text-white font-bold text-lg line-clamp-1">
                                {currentVideo.title}
                            </h3>
                            <div className="flex items-center justify-between">
                                <button
                                    type="button"
                                    onClick={toggleFullscreen}
                                    className="cursor-pointer"
                                    aria-label={isFullscreen ? 'خروج از تمام‌صفحه' : 'تمام‌صفحه'}
                                >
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
                                <p className="text-white/60 text-sm py-2">
                                    {currentIndex + 1} از {shortVideo.length}
                                </p>
                            </div>
                        </div>
                        <div
                            ref={progressRef}
                            dir="ltr"
                            className="relative w-full h-1.5 bg-white/20 rounded-full cursor-pointer group"
                            onClick={handleProgressChange}
                        >
                            <div
                                dir="ltr"
                                className="h-full bg-white rounded-full"
                                style={{ width: `${progress}%` }}
                            />
                            <div
                                className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                style={{ left: `calc(${progress}% - 6px)` }}
                            />
                        </div>
                        <div className="flex justify-between mt-2">
                            <span className="text-white/60 text-xs">
                                {formatTime((progress / 100) * duration)}
                            </span>
                            <span className="text-white/60 text-xs">
                                {formatTime(duration)}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="absolute bottom-20 left-1/2 -translate-x-1/2 text-white/30 text-xs pointer-events-none">
                    {showControls && (
                        <span>⌨️ ← → تغییر • Space پخش/مکث • M صدا • F تمام‌صفحه • Esc بستن</span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default VideoPlayer;