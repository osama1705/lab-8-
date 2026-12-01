# Lab 8 – Mini Twitter REST API

## Overview

A simple backend for a Mini Twitter application developed using Node.js and Express.js for CSE343 Web Development – Lab 8. The API supports creating, retrieving, updating and deleting posts, as well as adding and retrieving comments.

Data is stored in JavaScript arrays and objects in memory. No database is used, and all data is reset when the server restarts.

## Technologies

- Node.js
- Express.js
- JavaScript
- REST API and JSON

## Installation and Running the Server

Open a terminal in the project directory and run:

```bash
npm install
node server.js
```

Expected terminal output:

```text
Server running on http://localhost:3000
```

## API Documentation

**Base URL:** `http://localhost:3000`

**Content type:** `application/json` for requests containing a JSON body.

**Authentication:** Not required by this implementation.

### API Endpoints

| HTTP Method | Endpoint | Description | Success Status |
| --- | --- | --- | --- |
| POST | `/posts` | Create a new post | 201 Created |
| GET | `/posts` | Retrieve all posts | 200 OK |
| GET | `/posts/:id` | Retrieve a specific post | 200 OK |
| PUT | `/posts/:id` | Update an existing post | 200 OK |
| DELETE | `/posts/:id` | Delete a post | 204 No Content |
| POST | `/posts/:id/comments` | Add a comment to a post | 201 Created |
| GET | `/posts/:id/comments` | Retrieve all comments of a post | 200 OK |

`:id` is a path parameter representing the numeric ID of an existing post. Replace it with an actual post ID when sending a request (for example, `/posts/1`).

### 1. Create a Post

**Method:** `POST`

**URL:** `http://localhost:3000/posts`

Creates a new post, assigns an automatically generated ID and initializes an empty comments array.

**Request body:**

```json
{
  "title": "My First Post",
  "content": "Hello from Lab 8!"
}
```

**Response:** `201 Created`

The response body is empty.

### 2. Get All Posts

**Method:** `GET`

**URL:** `http://localhost:3000/posts`

Returns an array of all posts and their comments. No request body is needed.

**Response:** `200 OK`

```json
[
  {
    "id": 1,
    "title": "My First Post",
    "content": "Hello from Lab 8!",
    "comments": []
  }
]
```

If there are no posts, the response is an empty array (`[]`).

### 3. Get a Specific Post

**Method:** `GET`

**URL:** `http://localhost:3000/posts/1`

Retrieves a single post using its ID. No request body is needed.

**Response:** `200 OK`

```json
{
  "id": 1,
  "title": "My First Post",
  "content": "Hello from Lab 8!",
  "comments": []
}
```

**Error response:** `404 Not Found` if the post does not exist.

### 4. Update a Post

**Method:** `PUT`

**URL:** `http://localhost:3000/posts/1`

Updates the title and content of an existing post. Its ID and comments are preserved.

**Request body:**

```json
{
  "title": "Updated Post",
  "content": "This post has been updated."
}
```

**Response:** `200 OK`

```json
{
  "id": 1,
  "title": "Updated Post",
  "content": "This post has been updated.",
  "comments": []
}
```

**Error response:** `404 Not Found` if the post does not exist.

### 5. Add a Comment

**Method:** `POST`

**URL:** `http://localhost:3000/posts/1/comments`

Adds a new comment to the specified post.

**Request body:**

```json
{
  "content": "Great post!"
}
```

**Response:** `201 Created`

```json
{
  "content": "Great post!"
}
```

**Error response:** `404 Not Found` if the post does not exist.

### 6. Get All Comments of a Post

**Method:** `GET`

**URL:** `http://localhost:3000/posts/1/comments`

Returns an array of comments belonging to the specified post. No request body is needed.

**Response:** `200 OK`

```json
[
  {
    "content": "Great post!"
  }
]
```

If the post has no comments, the response is an empty array (`[]`).

**Error response:** `404 Not Found` if the post does not exist.

### 7. Delete a Post

**Method:** `DELETE`

**URL:** `http://localhost:3000/posts/1`

Deletes the specified post, including its associated comments. No request body is needed.

**Response:** `204 No Content`

The response body is empty.

**Error response:** `404 Not Found` if the post does not exist.

## Request Body Fields

| Field | Expected Type | Used In | Description |
| --- | --- | --- | --- |
| `title` | String | Create and update post | Title of the post |
| `content` | String | Create and update post, add comment | Text of the post or comment |

The server does not explicitly validate these fields. Clients should supply both `title` and `content` when creating or updating a post, and `content` when adding a comment.

## HTTP Status Codes

| Status Code | Meaning |
| --- | --- |
| 200 OK | Data retrieved or updated successfully |
| 201 Created | Post or comment created successfully |
| 204 No Content | Post deleted successfully, with no response body |
| 404 Not Found | The requested post does not exist |

The custom error response for a missing post is:

```json
{
  "message": "Post not found"
}
```

## Testing with Postman

Start the server and send requests using the endpoints above. For POST and PUT requests, select **Body → raw → JSON** and enter the corresponding request body.

Suggested testing order: create a post, get all posts, get a specific post, update the post, add a comment, get all comments, then delete the post. The examples assume a freshly started server and that the first created post has ID `1`. Use the actual ID returned by a GET request if different.

## Limitations

- Data is stored in memory and is lost when the server restarts.
- No database or authentication is implemented.
- Request fields are not explicitly validated.
