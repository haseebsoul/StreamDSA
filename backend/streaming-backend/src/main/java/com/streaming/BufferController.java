package com.streaming;

import java.util.HashMap;
import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/buffer")
@CrossOrigin(origins = "*")
public class BufferController {

    private CircularBuffer circularBuffer = new CircularBuffer(10);
    private LinearBuffer linearBuffer = new LinearBuffer(10);
    private int frameCounter = 0;

    @GetMapping("/health")
    public Map<String, Object> health() {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "UP");
        response.put("service", "streaming-buffer-api");
        response.put("circularCapacity", circularBuffer.getCapacity());
        response.put("linearCapacity", linearBuffer.getCapacity());
        return response;
    }

    @PostMapping("/produce")
    public Map<String, Object> produce() {
        Map<String, Object> response = new HashMap<>();
        frameCounter++;
        VideoFrame frame = new VideoFrame(frameCounter, frameCounter * 0.04, "720p");

        boolean circularSuccess = circularBuffer.produce(frame);
        boolean linearSuccess = linearBuffer.produce(frame);

        response.put("frameId", frameCounter);
        response.put("circularSuccess", circularSuccess);
        response.put("linearSuccess", linearSuccess);
        response.put("circularSize", circularBuffer.getSize());
        response.put("linearSize", linearBuffer.getSize());
        response.put("circularFull", circularBuffer.isFull());
        response.put("linearFull", linearBuffer.isFull());
        response.put("producerIndex", circularBuffer.getProducerIndex());
        response.put("consumerIndex", circularBuffer.getConsumerIndex());
        return response;
    }

    @PostMapping("/consume")
    public Map<String, Object> consume() {
        Map<String, Object> response = new HashMap<>();

        VideoFrame circularFrame = circularBuffer.consume();
        VideoFrame linearFrame = linearBuffer.consume();

        response.put("circularFrame", circularFrame != null ? circularFrame.toString() : "BUFFERING...");
        response.put("linearFrame", linearFrame != null ? linearFrame.toString() : "BUFFERING...");
        response.put("circularSize", circularBuffer.getSize());
        response.put("linearSize", linearBuffer.getSize());
        response.put("producerIndex", circularBuffer.getProducerIndex());
        response.put("consumerIndex", circularBuffer.getConsumerIndex());
        return response;
    }

    @GetMapping("/status")
    public Map<String, Object> status() {
        Map<String, Object> response = new HashMap<>();
        response.put("circularSize", circularBuffer.getSize());
        response.put("circularCapacity", circularBuffer.getCapacity());
        response.put("linearSize", linearBuffer.getSize());
        response.put("linearCapacity", linearBuffer.getCapacity());
        response.put("producerIndex", circularBuffer.getProducerIndex());
        response.put("consumerIndex", circularBuffer.getConsumerIndex());
        response.put("circularFull", circularBuffer.isFull());
        response.put("linearFull", linearBuffer.isFull());
        response.put("service", "streaming-buffer-api");
        return response;
    }

    @PostMapping("/reset")
    public Map<String, Object> reset() {
        circularBuffer = new CircularBuffer(10);
        linearBuffer = new LinearBuffer(10);
        frameCounter = 0;
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Both buffers reset");
        return response;
    }
}