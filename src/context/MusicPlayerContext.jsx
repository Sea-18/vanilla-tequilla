import { createContext, useContext, useEffect, useRef, useState } from "react";
import { birthdayPlaylist } from "../data/birthdayPlaylist";

const MusicPlayerContext = createContext(null);

export function MusicPlayerProvider({ children }) {
  const audioRef = useRef(null);
  const playlistRef = useRef(birthdayPlaylist);
  const indexRef = useRef(-1);
  const fadeFrameRef = useRef(null);

  const [currentSong, setCurrentSong] = useState(null);
  const [currentPlaylist, setCurrentPlaylist] = useState(birthdayPlaylist);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [audioStatus, setAudioStatus] = useState("ready");

  function cancelAudioFade() {
    if (fadeFrameRef.current) {
      cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  }

  function getAudio() {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.preload = "metadata";
      audioRef.current.addEventListener("ended", () => {
        nextSong();
      });
      audioRef.current.addEventListener("error", () => {
        setIsPlaying(false);
        setAudioStatus("missing");
      });
    }

    return audioRef.current;
  }

  function startSong(song, playlist = birthdayPlaylist, index = 0) {
    if (!song) return;

    cancelAudioFade();

    const safePlaylist = playlist?.length ? playlist : [song];
    const safeIndex = index >= 0 ? index : 0;

    playlistRef.current = safePlaylist;
    indexRef.current = safeIndex;

    setCurrentPlaylist(safePlaylist);
    setCurrentIndex(safeIndex);
    setCurrentSong(song);
    setIsVisible(true);
    setAudioStatus("loading");

    const audio = getAudio();
    audio.pause();
    audio.currentTime = 0;
    audio.volume = 0.75;

    if (!song.audioSrc) {
      setIsPlaying(false);
      setAudioStatus("missing");
      return;
    }

    audio.src = song.audioSrc;

    audio
      .play()
      .then(() => {
        setIsPlaying(true);
        setAudioStatus("playing");
      })
      .catch(() => {
        setIsPlaying(false);
        setAudioStatus("missing");
      });
  }

  function playSong(song, playlist = birthdayPlaylist) {
    const safePlaylist = playlist?.length ? playlist : birthdayPlaylist;

    const foundIndex = safePlaylist.findIndex(
      (item) => item.title === song.title && item.artist === song.artist
    );

    startSong(song, safePlaylist, foundIndex >= 0 ? foundIndex : 0);
  }

  function resumeSong() {
    if (!currentSong) return Promise.resolve(false);

    cancelAudioFade();

    const audio = getAudio();

    if (!audio.src && currentSong.audioSrc) {
      audio.src = currentSong.audioSrc;
    }

    if (!audio.src) {
      setIsPlaying(false);
      setAudioStatus("missing");
      return Promise.resolve(false);
    }

    audio.volume = 0.75;

    return audio
      .play()
      .then(() => {
        setIsPlaying(true);
        setAudioStatus("playing");
        return true;
      })
      .catch(() => {
        setIsPlaying(false);
        setAudioStatus("blocked");
        return false;
      });
  }

  function togglePlay() {
    if (!currentSong) return;

    cancelAudioFade();

    const audio = getAudio();

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      setAudioStatus("paused");
      return;
    }

    void resumeSong();
  }

  function pauseSong() {
    cancelAudioFade();

    const audio = getAudio();
    audio.pause();
    setIsPlaying(false);
    setAudioStatus("paused");
  }

  function stopSong() {
    cancelAudioFade();

    const audio = getAudio();
    audio.pause();
    audio.currentTime = 0;
    audio.volume = 0.75;

    setCurrentSong(null);
    setCurrentIndex(-1);
    setIsPlaying(false);
    setIsVisible(false);
    setAudioStatus("ready");
  }

  function fadeOutSong(durationMs = 1200) {
    cancelAudioFade();

    const audio = audioRef.current;

    if (!audio || audio.paused) {
      setIsPlaying(false);
      return Promise.resolve();
    }

    const safeDuration = Math.max(250, durationMs);
    const startingVolume = Math.max(0, audio.volume);
    const startedAt = performance.now();

    return new Promise((resolve) => {
      function fadeFrame(now) {
        const progress = Math.min(1, (now - startedAt) / safeDuration);
        audio.volume = Math.max(0, startingVolume * (1 - progress));

        if (progress < 1) {
          fadeFrameRef.current = requestAnimationFrame(fadeFrame);
          return;
        }

        audio.pause();
        audio.volume = 0.75;
        fadeFrameRef.current = null;

        setIsPlaying(false);
        setAudioStatus("paused");
        resolve();
      }

      fadeFrameRef.current = requestAnimationFrame(fadeFrame);
    });
  }

  function nextSong() {
    const playlist = playlistRef.current?.length
      ? playlistRef.current
      : birthdayPlaylist;

    const nextIndex =
      indexRef.current >= playlist.length - 1 ? 0 : indexRef.current + 1;

    startSong(playlist[nextIndex], playlist, nextIndex);
  }

  function previousSong() {
    const playlist = playlistRef.current?.length
      ? playlistRef.current
      : birthdayPlaylist;

    const previousIndex =
      indexRef.current <= 0 ? playlist.length - 1 : indexRef.current - 1;

    startSong(playlist[previousIndex], playlist, previousIndex);
  }

  useEffect(() => {
    return () => {
      cancelAudioFade();

      const audio = audioRef.current;

      if (audio) {
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
      }
    };
  }, []);

  const value = {
    currentSong,
    currentPlaylist,
    currentIndex,
    isPlaying,
    isVisible,
    audioStatus,
    playSong,
    togglePlay,
    resumeSong,
    pauseSong,
    stopSong,
    fadeOutSong,
    nextSong,
    previousSong,
  };

  return (
    <MusicPlayerContext.Provider value={value}>
      {children}
    </MusicPlayerContext.Provider>
  );
}

export function useMusicPlayer() {
  const context = useContext(MusicPlayerContext);

  if (!context) {
    throw new Error("useMusicPlayer must be used inside MusicPlayerProvider");
  }

  return context;
}
