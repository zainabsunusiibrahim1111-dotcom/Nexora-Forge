# Forge Voice Control

Forge includes browser-native voice controls in the coding workspace and Forge Brain.

## Voice input
- The Speak button uses the Web Speech API when the browser exposes SpeechRecognition or webkitSpeechRecognition.
- The recognition locale defaults to English (Nigeria) (en-NG).
- Recognised speech is inserted into the active prompt; the user reviews and submits it.
- Speech is not sent to a provider until the user submits the prompt.
- On browsers without Web Speech recognition, use the device keyboard microphone/dictation feature.

## Voice output
- Forge Brain reports can be read aloud using the browser SpeechSynthesis API.
- The UI prefers an en-NG voice when installed, then en-GB, then another English voice.
- Actual voice availability and accent depend on the operating system/browser voice catalogue. This is not a cloned or guaranteed Nigerian voice.
- Speech output is generated on-device by the browser; no paid TTS service is called.

## Privacy and limitations
- Microphone access is initiated only after the user taps Speak.
- Recognition support differs by browser and operating system. iOS Safari/PWA support can vary; device keyboard dictation is the fallback.
- The current implementation is push-to-talk, not continuous always-listening.
- This does not yet provide server-side audio upload, Whisper transcription, streaming speech, custom voice cloning or a full duplex realtime voice agent.
