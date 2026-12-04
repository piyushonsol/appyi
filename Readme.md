# API Monitoring Platform

**Know when your APIs are down, slow, or failing — before your users do.**

API Monitoring Platform is a centralized API monitoring solution designed to help developers keep track of the health, availability, and performance of their APIs.

It aims to make API monitoring easier by continuously checking endpoints, tracking response times, identifying failures, and maintaining a history of monitoring results.

## What is it?

Modern applications depend on multiple APIs and external services. A slow or unavailable endpoint can affect the entire application experience.

Finding these issues manually is time-consuming and often means discovering a problem only after users start experiencing it.

API Monitoring Platform aims to solve this by providing a centralized way to monitor APIs and understand their performance over time.

## What can you expect?

- **API Health Monitoring** — Keep track of whether your API endpoints are available and responding successfully.
- **Response Time Tracking** — Measure how long APIs take to respond and identify performance issues.
- **Failure Detection** — Identify unavailable endpoints, failed requests, and unexpected responses.
- **Monitoring History** — Maintain a record of previous checks to understand API behaviour over time.
- **Asynchronous Processing** — Handle monitoring tasks in the background without unnecessarily blocking application requests.
- **Reliable Data Storage** — Maintain monitoring records and application data for further analysis.
- **Centralized Monitoring** — Bring API monitoring activities together in one place.

## How it works

The platform is designed around a simple workflow:

1. Register the APIs you want to monitor.
2. Perform monitoring checks against the registered endpoints.
3. Capture response status, response time, and failures.
4. Process monitoring tasks in the background.
5. Store and review monitoring results.

The goal is to give developers better visibility into the health and performance of their APIs.

## Built With

The project uses a modern backend technology stack:

- **Node.js** — Backend application
- **PostgreSQL & MongoDB** — Data storage
- **RabbitMQ** — Asynchronous task processing
- **Winston** — Application logging
- **Docker & Docker Compose** — Containerization and service management

## Project Status

**Currently under development.**

The platform is being built incrementally, with a focus on backend engineering, asynchronous processing, reliability, and containerized deployment.

More features and improvements will be added as development progresses.

---

**Built by Piyush Kumar**
**From Bruteforce to Brutal**
