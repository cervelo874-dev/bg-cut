"use client";

import React, { useState, useEffect } from "react";
import { Dropzone } from "@/components/upload/dropzone";
import { StudioEditor } from "@/components/processor/studio-editor";
import { useProcessor } from "@/hooks/use-processor";

export default function Home() {
  const { queue, AddFiles } = useProcessor();
  const [selectedImageId, setSelectedImageId] = useState<string | null>(null);

  useEffect(() => {
    if (queue.length > 0) {
      const latest = queue[queue.length - 1];
      if (!selectedImageId || queue.length === 1) {
        setSelectedImageId(latest.id);
      }
    }
  }, [queue.length]);

  return (
    <div className="w-full h-full min-h-screen">
      {queue.length === 0 ? (
        <Dropzone onFileSelect={AddFiles} />
      ) : (
        <StudioEditor
          items={queue}
          activeId={selectedImageId || queue[0]?.id}
          onSelect={setSelectedImageId}
          onAddFiles={AddFiles}
        />
      )}
    </div>
  );
}
