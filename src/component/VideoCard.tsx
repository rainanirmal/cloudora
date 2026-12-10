
"use client";

import React, { useState, useEffect, useCallback } from "react";
import { getCldImageUrl, getCldVideoUrl } from "next-cloudinary";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { filesize } from "filesize";
import { useUser } from "@clerk/nextjs";

interface Video {
  publicId: string;
  title: string;
  description: string | null;
  duration: string;
  createdAt: string | Date;
  originalSize: number | string;
  compressedSize: number | string;
  uploaderUsername?: string | null;
}

dayjs.extend(relativeTime);

type IconProps = { size?: number; className?: string };

const Download = ({ size = 24, className }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="m7 10 5 5 5-5" />
    <path d="M12 15V3" />
  </svg>
);

const Clock = ({ size = 24, className }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

const FileDown = ({ size = 24, className }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6" />
    <path d="M12 12v6" />
    <path d="m9 15 3 3 3-3" />
  </svg>
);

const FileUp = ({ size = 24, className }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2V8z" />
    <path d="M14 2v6h6" />
    <path d="M12 18v-6" />
    <path d="m9 15 3-3 3 3" />
  </svg>
);

interface VideoCardProps {
  video: Video;
  onDownload: (url: string, title: string) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, onDownload }) => {
  const { isSignedIn } = useUser();
  const [isHovered, setIsHovered] = useState(false);
  const [previewError, setPreviewError] = useState(false);

  const getThumbnailUrl = useCallback((publicId: string) => {
    return getCldImageUrl({
      src: publicId,
      width: 400,
      height: 225,
      crop: "fill",
      gravity: "auto",
      format: "jpg",
      quality: "auto",
      assetType: "video",
    });
  }, []);

  const getFullVideoUrl = useCallback((publicId: string) => {
    return getCldVideoUrl({
      src: publicId,
      width: 1920,
      height: 1080,
    });
  }, []);

  const getPreviewVideoUrl = useCallback((publicId: string) => {
    return getCldVideoUrl({
      src: publicId,
      width: 400,
      height: 225,
      rawTransformations: ["e_preview:duration_15:max_seg_9:min_seg_dur_1"],
    });
  }, []);

  const formatSize = useCallback((size: number) => {
    return filesize(size);
  }, []);

  const formatDuration = useCallback((seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.round(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  }, []);

  const compressionPercentage = Math.round(
    (1 - Number(video.compressedSize) / Number(video.originalSize)) * 100,
  );

  useEffect(() => {
    setPreviewError(false);
  }, [isHovered]);

  const handlePreviewError = () => {
    setPreviewError(true);
  };

  return (
    <div
      className="bg-white border border-violet-100/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-violet-100/60 hover:-translate-y-1 transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <figure className="aspect-video relative overflow-hidden bg-violet-50">
        {isHovered ? (
          previewError ? (
            <div className="w-full h-full flex items-center justify-center bg-violet-50">
              <p className="text-sm text-gray-500">Preview not available</p>
            </div>
          ) : (
            <video
              src={getPreviewVideoUrl(video.publicId)}
              autoPlay
              muted
              loop
              className="w-full h-full object-cover"
              onError={handlePreviewError}
            />
          )
        ) : (
          <img
            src={getThumbnailUrl(video.publicId)}
            alt={video.title}
            className="w-full h-full object-cover"
          />
        )}

        <div className="absolute bottom-3 right-3 bg-gray-900/75 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-xs font-medium flex items-center">
          <Clock size={14} className="mr-1.5" />
          {formatDuration(Number(video.duration))}
        </div>
      </figure>

      <div className="p-5">
        <h2 className="text-lg font-semibold text-gray-900 truncate">
          {video.title}
        </h2>

        <p className="text-sm text-gray-500 mt-1 mb-3 line-clamp-2 min-h-10">
          {video.description || "No description provided."}
        </p>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-400 mb-4">
          <span>{dayjs(video.createdAt).fromNow()}</span>

          {isSignedIn && video.uploaderUsername && (
            <>
              <span>•</span>
              <span className="text-violet-600 font-medium">
                @{video.uploaderUsername}
              </span>
            </>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-4">
          <div className="flex items-center gap-2 min-w-0">
            <div className="p-2 rounded-lg bg-violet-50 text-violet-600">
              <FileUp size={17} />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-400">Original</p>
              <p className="text-sm font-semibold text-gray-700 truncate">
                {formatSize(Number(video.originalSize))}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 min-w-0">
            <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
              <FileDown size={17} />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-400">Compressed</p>
              <p className="text-sm font-semibold text-gray-700 truncate">
                {formatSize(Number(video.compressedSize))}
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mt-5 pt-4 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-400">Compression</p>
            <p className="text-sm font-bold text-violet-600">
              {compressionPercentage}%
            </p>
          </div>

          <button
            type="button"
            className="flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-200"
            onClick={() =>
              onDownload(getFullVideoUrl(video.publicId), video.title)
            }
          >
            <Download size={16} />
            Download
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
