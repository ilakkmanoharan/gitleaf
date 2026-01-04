---
title: "Event-Driven Architecture for Resilience (AWS SQS, Kafka)"
date: "2026-01-03"
published: true
primary-category: "System Design"
primary-cat-tags: "System Design, Distributed Systems & Reliability, Decoupling, Fault isolation, Blast-radius reduction, Independent scaling, Sync → async transition, Event sourcing patterns, Queue vs stream semantics"
secondary-category: "Distributed Systems, Infrastructure Engineering"
second-cat-tags: "AWS SQS, at-least-once, transactional reliability, Kafka, high-throughput, ordered streams, Event durability, Consumer groups, Backpressure, Dead Letter Queues, delivery semantics, schema evolution"

---

## Question

Can you describe a time you decoupled systems to improve reliability?

## Situation

- Synchronous service calls caused timeouts and retries to cascade across services.
- Failures in one service impacted multiple downstream systems.

## Task

- Improve resilience and fault isolation.

## Action

- Introduced event-driven workflows using:
 - AWS SQS for transactional workflows
 - Kafka for analytics and audit pipelines
- Refactored services to:
 - Publish events after core DB commits
 - Process asynchronously with retry and DLQ handling
- Implemented idempotent consumers in FastAPI and Spring Boot.

## Result

- Reduced failure blast radius significantly
- Improved recovery time and operational stability
- Enabled independent scaling of services

## What I’d Do Differently Today

- Standardize event schemas earlier using Schema Registry
- Add exactly-once semantics where financially required