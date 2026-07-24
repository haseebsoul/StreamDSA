package com.streaming;

public class VideoFrame {
    private int frameId;
    private byte[] data;
    private double timestamp;
    private String quality;

    public VideoFrame(int frameId, double timestamp, String quality) {
        this.frameId = frameId;
        this.timestamp = timestamp;
        this.quality = quality;
        this.data = new byte[0];
    }

    public int getFrameId() { return frameId; }
    public double getTimestamp() { return timestamp; }
    public String getQuality() { return quality; }

    @Override
    public String toString() {
        return "Frame[" + frameId + "] t=" + timestamp + "s quality=" + quality;
    }
}