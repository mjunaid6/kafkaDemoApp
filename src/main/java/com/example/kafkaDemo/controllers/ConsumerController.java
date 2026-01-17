package com.example.kafkaDemo.controllers;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

import io.micrometer.core.instrument.Counter;
import io.micrometer.core.instrument.MeterRegistry;

@Service
public class ConsumerController {

    private final Counter kafkaEventsCounter;

    public ConsumerController(MeterRegistry meterRegistry) {
        kafkaEventsCounter = Counter
                                    .builder("kafka events recived total")
                                    .description("total number of kafka events recieved")
                                    .register(meterRegistry);
    }

    @KafkaListener(topics = "demo-topic", groupId = "demo-group")
    public void listen(String eventData) {
        System.out.println("Received event: " + eventData);
        kafkaEventsCounter.increment();
    }
}
