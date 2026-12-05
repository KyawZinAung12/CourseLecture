import { useRef } from "react";

function App() {
  return (
    <div>
      <VideoPlayer />
    </div>
  )
}

export default App;

export function VideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);

  function handlePlay() {
    videoRef.current?.play();
  }

  function handlePause() {
    videoRef.current?.pause();
  }

  return (
    <div className="p-4 border rounded-md space-y-3 max-w-md">
      <video
        ref={videoRef}
        width="400"
        src="https://www.w3schools.com/html/mov_bbb.mp4"
        className="rounded"
      />
      <div className="flex gap-2">
        <button
          onClick={handlePlay}
          className="px-4 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Play
        </button>
        <button
          onClick={handlePause}
          className="px-4 py-1 bg-gray-600 text-white rounded hover:bg-gray-700"
        >
          Pause
        </button>
      </div>
    </div>
  );
}
