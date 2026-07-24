package com.streaming;

public class CircularBuffer {
    private VideoFrame[] buffer;
    private int producer;
    private int consumer;
    private int size;
    private int capacity;

    public CircularBuffer(int capacity) {
        this.capacity = capacity;
        this.buffer = new VideoFrame[capacity];
        this.producer = 0;
        this.consumer = 0;
        this.size = 0;
    }

    public boolean isFull() {
        return size == capacity;
    }

    public boolean isEmpty() {
        return size == 0;
    }

    public boolean produce(VideoFrame frame) {
        if (isFull()) return false;
        buffer[producer] = frame;
        producer = (producer + 1) % capacity;
        size++;
        return true;
    }

    public VideoFrame consume() {
        if (isEmpty()) return null;
        VideoFrame frame = buffer[consumer];
        buffer[consumer] = null;
        consumer = (consumer + 1) % capacity;
        size--;
        return frame;
    }

    public int getSize() { return size; }
    public int getCapacity() { return capacity; }
    public int getProducerIndex() { return producer; }
    public int getConsumerIndex() { return consumer; }
}