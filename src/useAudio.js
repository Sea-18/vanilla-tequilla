import { useEffect, useRef, useState } from "react";

export function useAudio(audioUrl, shouldPlay = false) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState(null);
  const volumeRef = useRef(1);

  useEffect(() => {
    if (!audioUrl) {
      console.log("No audio URL provided");
      return;
    }

    if (!audioRef.current) {
      console.log("Creating audio element with URL:", audioUrl);
      audioRef.current = new Audio();
      audioRef.current.crossOrigin = "anonymous";
      audioRef.current.loop = true;
      audioRef.current.volume = 0;

      audioRef.current.addEventListener("canplay", () => {
        console.log("Audio can play:", audioUrl);
      });

      audioRef.current.addEventListener("error", (e) => {
        console.error("Audio load error:", e, audioUrl);
        setError("Failed to load audio");
      });

      audioRef.current.src = audioUrl;
    }

    if (shouldPlay && audioRef.current) {
      console.log("Attempting to play audio...");
      const playPromise = audioRef.current.play();
      
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            console.log("Audio playing!");
            setIsPlaying(true);
            setError(null);

            // Fade in
            let volume = 0;
            const fadeInInterval = setInterval(() => {
              volume += 0.02;
              if (volume >= 0.3) {
                volume = 0.3;
                clearInterval(fadeInInterval);
              }
              if (audioRef.current) {
                audioRef.current.volume = volume;
              }
              volumeRef.current = volume;
            }, 50);
          })
          .catch((err) => {
            console.error("Play error:", err);
            setError("Click play button to start music");
          });
      }
    } else if (!shouldPlay && audioRef.current) {
      console.log("Stopping audio...");
      
      const fadeOutInterval = setInterval(() => {
        volumeRef.current -= 0.02;
        if (volumeRef.current <= 0) {
          volumeRef.current = 0;
          if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
          }
          setIsPlaying(false);
          clearInterval(fadeOutInterval);
        }
        if (audioRef.current) {
          audioRef.current.volume = volumeRef.current;
        }
      }, 50);
    }
  }, [shouldPlay, audioUrl]);

  const toggleMusic = () => {
    if (!audioRef.current) {
      console.log("No audio ref");
      return;
    }

    console.log("Toggle music. Currently playing:", isPlaying);

    if (isPlaying) {
      // Fade out
      const fadeOutInterval = setInterval(() => {
        volumeRef.current -= 0.05;
        if (volumeRef.current <= 0) {
          volumeRef.current = 0;
          audioRef.current.pause();
          setIsPlaying(false);
          clearInterval(fadeOutInterval);
        }
        audioRef.current.volume = volumeRef.current;
      }, 50);
    } else {
      // Fade in
      console.log("Starting playback...");
      audioRef.current.play().catch((err) => {
        console.error("Play failed:", err);
      });

      let volume = 0;
      const fadeInInterval = setInterval(() => {
        volume += 0.05;
        if (volume >= 0.3) {
          volume = 0.3;
          clearInterval(fadeInInterval);
        }
        audioRef.current.volume = volume;
        volumeRef.current = volume;
      }, 50);
      setIsPlaying(true);
    }
  };

  return { isPlaying, toggleMusic, error };
}