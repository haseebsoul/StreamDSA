package com.streaming;

public class LinearBuffer {
    private VideoFrame[] buffer;
    private int rear;
    private int capacity;

    public LinearBuffer(int capacity) {
        this.capacity = capacity;
        this.buffer = new VideoFrame[capacity];
        this.rear = 0;
    }

    public boolean isFull() {
        return rear >= capacity;
    }

    public boolean isEmpty() {
        return rear == 0;
    }

    public boolean produce(VideoFrame frame) {
        if (isFull()) return false;
        buffer[rear] = frame;
        rear++;
        return true;
    }

    public VideoFrame consume() {
        if (isEmpty()) return null;
        VideoFrame frame = buffer[0];
        // shifts everything left - O(N) - this is the problem
        for (int i = 0; i < rear - 1; i++) {
            buffer[i] = buffer[i + 1];
        }
        buffer[rear - 1] = null;
        rear--;
        return frame;
    }

    public int getSize() { return rear; }
    public int getCapacity() { return capacity; }
}