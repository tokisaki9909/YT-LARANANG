function MainContent({ currentVideo, setCurrentVideo }) {
  const relatedVideos = [
    {
      id: 1,
      title: "SUPER SHY - NEWJEANS",
      channel: "HYBE LABELS",
      views: "2M+ views",
      time: "1 year ago",
      videoId: "ArmDp-zijuc",
      thumbnail: "https://img.youtube.com/vi/ArmDp-zijuc/hqdefault.jpg",
    },
    {
      id: 2,
      title: "ETA - NEWJEANS",
      channel: "HYBE LABELS",
      views: "XXM views",
      time: "2 years ago",
      videoId: "jOTfBlKSQYY",
      thumbnail: "https://img.youtube.com/vi/jOTfBlKSQYY/hqdefault.jpg",
    },
    {
      id: 3,
      title: "COOKIE - NEWJEANS",
      channel: "HYBE LABELS",
      views: "XXM views",
      time: "2+ years ago",
      videoId: "VOmIplFAGeg",
      thumbnail: "https://img.youtube.com/vi/VOmIplFAGeg/hqdefault.jpg",
    },
    {
      id: 4,
      title: "HYPE BOY (Performance Ver.1) - NEWJEANS",
      channel: "HYBE LABELS",
      views: "XXM views",
      time: "2+ years ago",
      videoId: "11cta61wi0g",
      thumbnail: "https://img.youtube.com/vi/11cta61wi0g/hqdefault.jpg",
    },
    {
      id: 5,
      title: "ATTENTION - NEWJEANS",
      channel: "HYBE LABELS",
      views: "XXM views",
      time: "2+ years ago",
      videoId: "x8RIixqumUc",
      thumbnail: "https://img.youtube.com/vi/x8RIixqumUc/hqdefault.jpg",
    },
    {
      id: 6,
      title: "NEW JEANS - NEW JEANS",
      channel: "HYBE LABELS",
      views: "XXM views",
      time: "2+ years ago",
      videoId: "kcelgrGY1h8",
      thumbnail: "https://img.youtube.com/vi/kcelgrGY1h8/hqdefault.jpg",
    },
  ];

  return (
    <div className="flex gap-6 px-6 py-4 bg-gray-50">
      {/* LEFT */}
      <div className="flex-1 flex flex-col gap-4">
        <div className="w-full aspect-video bg-black rounded-xl overflow-hidden">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${currentVideo.id}`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <h1 className="text-xl font-semibold">{currentVideo.title}</h1>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-400" />
            <div>
              <p className="text-sm font-semibold">{currentVideo.channel}</p>
              <p className="text-xs text-gray-500">666K subscribers</p>
            </div>
            <button className="ml-4 bg-red-600 text-white text-sm font-semibold px-4 py-2 rounded-full">
              Subscribe
            </button>
          </div>

          <div className="flex gap-2">
            <div className="bg-gray-200 px-4 py-2 rounded-full text-sm">👍 666M</div>
            <div className="bg-gray-200 px-4 py-2 rounded-full text-sm">Share</div>
            <div className="bg-gray-200 px-4 py-2 rounded-full text-sm">Download</div>
          </div>
        </div>

        <p className="text-sm text-gray-500">
          {currentVideo.views} • {currentVideo.time}
        </p>
      </div>

      {/* RIGHT */}
      <div className="w-90 flex flex-col gap-3">
        {relatedVideos.map((video) => (
          <div
            key={video.id}
            className="flex gap-3 cursor-pointer"
            onClick={() =>
              setCurrentVideo({
                id: video.videoId, 
                title: video.title,
                channel: video.channel,
                views: video.views,
                time: video.time,
                thumbnail: video.thumbnail,
              })
            }
          >
            <img
              className="w-40 aspect-video rounded-lg object-cover"
              src={video.thumbnail}
              alt={video.title}
            />
            <div className="flex flex-col gap-1">
              <p className="text-sm font-semibold line-clamp-2">{video.title}</p>
              <p className="text-xs text-gray-500">{video.channel}</p>
              <p className="text-xs text-gray-500">
                {video.views} • {video.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MainContent;