# First API Endpoint

A small beginner-friendly backend API built with Node.js and Express.js. It has exactly two GET endpoints that return JSON responses.

## Requirements

- Node.js
- npm

## Installation

Install the project dependencies:

```bash
npm install
```

## Start the Server

Run the server locally:

```bash
npm start
```

The server runs on:

```text
http://localhost:3000
```

## API Endpoints

### GET /

Returns a welcome message.

Example response:

```json
{
  "message": "Welcome to my first API"
}
```

Test with curl:

```bash
curl http://localhost:3000/
```

### GET /health

Returns the server health status.

Example response:

```json
{
  "status": "ok",
  "message": "Server is running"
}
```

Test with curl:

```bash
curl http://localhost:3000/health
```
