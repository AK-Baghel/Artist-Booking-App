interface VideosProps {
  videos: string[];
}

const Videos = ({ videos }: VideosProps) => {
  return (
    <section className="mt-12">
      <h2 className="mb-6 text-2xl font-bold text-white">
        Sample Videos
      </h2>

      <div className="grid gap-6 md:grid-cols-2">
        {videos.map((video, index) => (
          <iframe
            key={index}
            src={video}
            title={`Video ${index + 1}`}
            className="h-64 w-full rounded-xl"
            allowFullScreen
          />
        ))}
      </div>
    </section>
  );
};

export default Videos;