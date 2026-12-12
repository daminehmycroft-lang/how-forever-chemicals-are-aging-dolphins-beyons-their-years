import {
  Loader2,
  Mic,
  Send,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ASSETS } from "../data/oceanData";

interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
}

const STARTER_QUESTIONS = [
  "Why are PFAS called forever chemicals?",
  "How do PFAS speed up dolphin aging?",
  "Why do PFAS gather in blood instead of blubber?",
  "What can I do at home to help dolphins?",
];

export function FinnVoiceChat({ onChatReward }: { onChatReward: () => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "model",
      text: "Click-whistle! I'm Finn, your bottlenose dolphin guide. Ask me anything by typing or tapping the microphone—I'll explain how forever chemicals travel through our oceans and how we can keep pods healthy!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [transcribing, setTranscribing] = useState(false);
  const [recording, setRecording] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [avatarError, setAvatarError] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  };

  const speakText = async (text: string, msgId: string) => {
    stopAudio();
    setSpeakingId(msgId);
    try {
      const res = await fetch("/api/finn/speak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      if (!res.ok || !data.audioBase64) {
        throw new Error(data.error || "TTS unavailable");
      }

      const audio = new Audio(`data:${data.mimeType || "audio/wav"};base64,${data.audioBase64}`);
      audioRef.current = audio;
      audio.onended = () => setSpeakingId(null);
      audio.onerror = () => setSpeakingId(null);
      await audio.play();
    } catch {
      // Fallback to browser Web Speech synthesis if available
      if ("speechSynthesis" in window) {
        const utter = new SpeechSynthesisUtterance(text);
        utter.rate = 1.02;
        utter.pitch = 1.1;
        utter.onend = () => setSpeakingId(null);
        utter.onerror = () => setSpeakingId(null);
        window.speechSynthesis.speak(utter);
      } else {
        setSpeakingId(null);
      }
    }
  };

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || loading) return;

    setErrorMsg(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text,
    };

    const historySnapshot = messages
      .filter((m) => m.id !== "welcome")
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/finn/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: historySnapshot }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Finn could not reply right now.");
      }

      const replyId = `m-${Date.now()}`;
      const replyMsg: ChatMessage = {
        id: replyId,
        role: "model",
        text: data.reply,
      };
      setMessages((prev) => [...prev, replyMsg]);
      onChatReward();

      if (autoSpeak) {
        void speakText(data.reply, replyId);
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Unable to reach Finn right now. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const toggleRecording = async () => {
    setErrorMsg(null);

    if (recording && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setRecording(false);
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setErrorMsg(
        "Voice recording is not supported in this browser. Type your question below!"
      );
      return;
    }

    try {
      stopAudio();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = MediaRecorder.isTypeSupported("audio/webm")
        ? "audio/webm"
        : "audio/mp4";
      const recorder = new MediaRecorder(stream, { mimeType });
      audioChunksRef.current = [];

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) {
          audioChunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(audioChunksRef.current, { type: mimeType });
        if (blob.size < 400) return;

        setTranscribing(true);
        try {
          const base64 = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => {
              const result = String(reader.result || "");
              resolve(result.split(",")[1] || "");
            };
            reader.onerror = () => reject(new Error("Audio read failed"));
            reader.readAsDataURL(blob);
          });

          const res = await fetch("/api/finn/transcribe", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ audioBase64: base64, mimeType }),
          });
          const data = await res.json();
          if (!res.ok) {
            throw new Error(data.error || "Speech transcription failed");
          }

          if (data.transcript) {
            await sendMessage(data.transcript);
          } else {
            setErrorMsg("Didn't catch any words—try speaking a little closer to your mic.");
          }
        } catch (err) {
          setErrorMsg(
            err instanceof Error ? err.message : "Could not transcribe microphone audio."
          );
        } finally {
          setTranscribing(false);
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecording(true);
    } catch {
      setErrorMsg(
        "Microphone access was denied or unavailable. You can still type or tap a quick question!"
      );
    }
  };

  return (
    <section
      id="finn"
      className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Finn Character Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-cyan-300/20 bg-[#061E36]/95 p-6 lg:col-span-4">
          <div>
            <div className="relative mx-auto aspect-square max-w-[240px] overflow-hidden rounded-2xl border border-cyan-300/25 bg-[#041526]">
              {!avatarError ? (
                <img
                  src={ASSETS.finnAvatar}
                  alt="Finn the friendly bottlenose dolphin guide"
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-gradient-to-br from-cyan-900 to-slate-950 text-cyan-200">
                  Finn the Dolphin
                </div>
              )}
            </div>

            <div className="mt-5 text-center">
              <p className="text-xs font-semibold text-cyan-300">
                AI Ocean Guide · Voice &amp; Text
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-white">
                Meet Finn the Dolphin
              </h2>
              <p className="mt-2 text-sm text-cyan-100/80">
                Tap the microphone to ask Finn out loud, or send a message to
                hear real-time answers about PFAS &amp; ocean conservation.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={() => {
                if (autoSpeak) stopAudio();
                setAutoSpeak((v) => !v);
              }}
              className="cursor-pointer flex w-full items-center justify-between rounded-xl border border-cyan-300/20 bg-[#041526]/80 px-4 py-3 text-sm font-medium text-cyan-100 hover:border-cyan-300/45 transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                {autoSpeak ? (
                  <Volume2 className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-4 w-4 text-slate-400" aria-hidden="true" />
                )}
                <span>Speak Replies Aloud</span>
              </span>
              <span className="font-mono-tabular text-xs font-semibold text-cyan-300">
                {autoSpeak ? "On" : "Off"}
              </span>
            </button>

            {speakingId && (
              <button
                type="button"
                onClick={stopAudio}
                className="cursor-pointer flex w-full items-center justify-center gap-2 rounded-xl border border-rose-400/40 bg-rose-950/40 px-4 py-2.5 text-xs font-semibold text-rose-200 hover:bg-rose-900/50"
              >
                <Square className="h-3.5 w-3.5 fill-rose-300" aria-hidden="true" />
                <span>Stop Finn&apos;s Voice</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Interactive Chat & Voice Panel */}
        <div className="flex flex-col rounded-2xl border border-cyan-300/20 bg-[#061E36]/95 p-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-300/15 pb-4">
            <h3 className="font-display text-xl font-semibold text-white">
              Ask Finn Anything About Forever Chemicals
            </h3>
            <span className="text-xs text-cyan-100/70">
              +15 Ocean Points per conversation
            </span>
          </div>

          {/* Messages scroll window */}
          <div
            ref={chatScrollRef}
            className="mt-4 h-72 space-y-3 overflow-y-auto pr-1 sm:h-80"
          >
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              const isSpeakingThis = speakingId === msg.id;
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      isUser
                        ? "bg-[#22D3EE] text-[#041526] font-medium"
                        : "border border-cyan-300/20 bg-[#041526]/85 text-cyan-50"
                    }`}
                  >
                    <p>{msg.text}</p>
                    {!isUser && (
                      <div className="mt-2 flex items-center justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            isSpeakingThis
                              ? stopAudio()
                              : void speakText(msg.text, msg.id)
                          }
                          className="cursor-pointer inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
                        >
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{isSpeakingThis ? "Playing..." : "Listen"}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {(loading || transcribing) && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-2xl border border-cyan-300/20 bg-[#041526]/85 px-4 py-3 text-sm text-cyan-200">
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>
                    {transcribing
                      ? "Listening to your voice..."
                      : "Finn is swimming up with an answer..."}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Starter prompts */}
          <div className="mt-4 flex flex-wrap gap-2">
            {STARTER_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                disabled={loading || recording}
                onClick={() => void sendMessage(q)}
                className="cursor-pointer rounded-lg border border-cyan-300/20 bg-[#041526]/70 px-3 py-1.5 text-xs font-medium text-cyan-100/85 hover:border-cyan-300/50 hover:text-white transition-colors disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>

          {errorMsg && (
            <p className="mt-3 rounded-lg border border-rose-400/35 bg-rose-950/40 px-3 py-2 text-xs text-rose-200">
              {errorMsg}
            </p>
          )}

          {/* Voice + Text Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(input);
            }}
            className="mt-4 flex items-center gap-2"
          >
            <button
              type="button"
              onClick={() => void toggleRecording()}
              disabled={loading || transcribing}
              aria-label={recording ? "Stop voice recording" : "Record voice question"}
              className={`cursor-pointer inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                recording
                  ? "border-rose-400 bg-rose-500 text-white"
                  : "border-cyan-300/30 bg-[#041526] text-cyan-200 hover:bg-[#0B2D4E]"
              }`}
            >
              {recording ? (
                <Square className="h-4 w-4 fill-white" />
              ) : (
                <Mic className="h-4 w-4" />
              )}
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                recording
                  ? "Recording... tap stop when finished speaking"
                  : "Ask Finn about PFAS, dolphin aging, or ocean solutions..."
              }
              disabled={recording || transcribing}
              className="h-11 flex-1 rounded-xl border border-cyan-300/25 bg-[#041526] px-4 text-sm text-white placeholder:text-cyan-200/45 focus:border-cyan-300 focus:outline-none"
            />

            <button
              type="submit"
              disabled={!input.trim() || loading || recording || transcribing}
              aria-label="Send message to Finn"
              className="cursor-pointer inline-flex h-11 items-center gap-1.5 rounded-xl bg-[#22D3EE] px-4 text-sm font-bold text-[#041526] hover:bg-cyan-300 disabled:opacity-45 disabled:cursor-not-allowed"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Ask Finn</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
