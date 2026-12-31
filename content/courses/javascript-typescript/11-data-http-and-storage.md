---
title: Data, HTTP and Storage
summary: How programs ask servers for data and send it back, what the status codes mean, where a browser can keep information and how to protect what a page loads.
practice: 110
objectives:
  - Describe an HTTP request and response and use the common methods and status codes.
  - Fetch and send JSON, handling errors that fetch itself does not raise.
  - Make repeated requests safe with timeouts and idempotency keys.
  - Explain the same-origin policy and CORS.
  - Choose a place to store data in a browser and protect the scripts a page depends on.
terms:
  - term: HTTP
    definition: The protocol of the web, in which a client sends a request and a server returns a response.
  - term: Status code
    definition: A three-digit number in a response that says how the request turned out.
  - term: Header
    definition: A named value sent with a request or response, such as the type of its content.
  - term: Idempotent
    definition: An operation that has the same effect whether it is performed once or several times.
  - term: Origin
    definition: The scheme, host and port of a URL, which together form the boundary of the browser's security model.
  - term: CORS
    definition: Cross-Origin Resource Sharing, headers by which a server allows pages from other origins to read its responses.
  - term: Content Security Policy
    definition: A response header that limits where a page may load scripts and other resources from.
sources:
  - mdn-fetch
  - rfc9110
  - mdn-cors
  - mdn-storage
  - mdn-csp
  - ba-fine
quiz:
  - q: Which method should be used to read data without changing anything?
    options:
      - POST
      - GET
      - PATCH
      - DELETE
    answer: 1
    why: GET requests are meant to be safe, so they can be repeated, cached and bookmarked.
  - q: A server replies 404. What does fetch do by default?
    options:
      - Returns null.
      - Rejects the promise.
      - Retries the request.
      - Resolves with a response whose ok property is false.
    answer: 3
    why: fetch only rejects when no response arrives at all.
  - q: What does the status 422 usually mean?
    options:
      - The request succeeded and something was created.
      - The user is not signed in.
      - The server understood the request but the data in it was unacceptable.
      - The server is down.
    answer: 2
    why: 401 covers missing sign-in and 5xx codes cover server failures.
  - q: Why send an idempotency key with a payment?
    options:
      - To make the request faster.
      - So that a retried request is recognised and not recorded twice.
      - To encrypt the amount.
      - To bypass CORS.
    answer: 1
    why: The server stores the key and returns the first result for any repeat.
  - q: What does the same-origin policy stop?
    options:
      - Pages from loading images from other sites.
      - A page's scripts from reading responses from another origin unless that origin allows it.
      - Servers from receiving requests from other sites.
      - Users from visiting two sites.
    answer: 1
    why: CORS headers are how the other origin grants permission.
  - q: What kind of value can localStorage hold?
    options:
      - Files of any size.
      - Any object, including functions.
      - Numbers only.
      - Strings only.
    answer: 3
    why: Convert other values with JSON and remember that storage is limited.
  - q: In the British Airways attack described here, how were card details stolen?
    options:
      - By breaking the encryption of the payment provider.
      - By intercepting the airline's post.
      - By guessing customers' passwords.
      - By adding a few lines to a script the website already loaded, which copied what customers typed.
    answer: 3
    why: The altered script ran on the real site, so nothing looked wrong to customers.
---

A savings group's records are useless if they live only in one person's browser. They have to be sent to a server, fetched by other members and kept safely. The web does this with **HTTP**, and JavaScript speaks it through the `fetch` function, in browsers and in Node alike. This chapter covers the conversation between client and server, the rules browsers impose on it, where a browser can keep data and how an attacker can turn a page against its visitors.

## Requests and responses

In HTTP, a client sends a **request** and a server returns a **response**. A request has a **method**, a URL, **headers** and sometimes a body. A response has a **status code**, headers and a body.

```diagram
type: sequence
caption: Reading the members of a group and recording a payment are two requests and two responses.
messages:
  - { from: "Browser", to: "Server", label: "GET /members" }
  - { from: "Server", to: "Browser", label: "200 with JSON list" }
  - { from: "Browser", to: "Server", label: "POST /payments" }
  - { from: "Server", to: "Browser", label: "201 with the new record" }
```

The method says what is intended: `GET` reads, `POST` creates or performs an action, `PUT` replaces, `PATCH` changes part and `DELETE` removes. `GET` requests should change nothing, so that browsers can repeat and cache them safely. Status codes are grouped by their first digit:

| Code | Meaning | Typical response |
|---|---|---|
| 200, 201, 204 | Success, created, success with no body | Use the result |
| 301, 302, 304 | Moved, or unchanged since last time | Follow, or use the cached copy |
| 400, 422 | The request or its data is wrong | Correct it; do not retry unchanged |
| 401, 403 | Not signed in, or not allowed | Sign in, or explain |
| 404, 409 | Not found, or conflicts with current state | Tell the user |
| 429 | Too many requests | Wait, then retry |
| 500, 502, 503 | The server failed or is unavailable | Retry later, with a limit |

Headers carry information about the message. `Content-Type` says what the body is, `Accept` what the client would like back, `Authorization` who is asking and `Retry-After` how long to wait before trying again. Header names are not case-sensitive. Seeing the actual traffic is often the quickest way to understand a problem: the network panel of a browser's developer tools shows each request, its headers, the response and how long it took, and `curl -i` does the same from a terminal for any address.

## Addresses and queries

A URL names a resource. Its parts are the scheme, the host, sometimes a port, the path and, after a question mark, a **query** of names and values that narrow what is wanted. Build URLs with the `URL` class rather than by joining strings, so that spaces, accents and symbols are encoded correctly and cannot change the meaning:

```javascript
const url = new URL('https://api.njangi.example/payments');
url.searchParams.set('month', '2026-03');
url.searchParams.set('member', 'Émilie & co');

console.log(url.href);
console.log(url.origin, url.pathname);
console.log(url.searchParams.get('member'));
```

```text
https://api.njangi.example/payments?month=2026-03&member=%C3%89milie+%26+co
https://api.njangi.example /payments
Émilie & co
```

Without encoding, the `&` in the name would have split it into two parameters. Query strings are kept in logs and browser history, so never put passwords or tokens in them.

## Fetching data

`fetch` returns a promise for a response. Its body is read with `json()` or `text()`, which also return promises. These examples start a small server on your own computer, so that they can run anywhere:

```javascript
import { createServer } from 'node:http';

const server = createServer((request, response) => {
  if (request.url === '/members') {
    response.writeHead(200, { 'content-type': 'application/json' });
    response.end(JSON.stringify([{ name: 'Ngozi' }]));
  } else {
    response.writeHead(404);
    response.end('not found');
  }
});
await new Promise((resolve) => server.listen(0, resolve));
const base = `http://127.0.0.1:${server.address().port}`;

const good = await fetch(`${base}/members`);
console.log(good.status, good.ok, good.headers.get('content-type'));
console.log(await good.json());

const missing = await fetch(`${base}/nothing`);
console.log(missing.status, missing.ok, await missing.text());
server.close();
```

```text
200 true application/json
[ { name: 'Ngozi' } ]
404 false not found
```

The most common mistake with `fetch` is assuming that an error status rejects the promise. It does not: the server answered, so the promise resolves, and `ok` is `false`. The promise rejects only when there is no answer at all, as when the network is down. A small helper makes every failure behave the same way:

```javascript
async function getJson(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(`${response.status} ${response.statusText} for ${url}`);
  return response.json();
}

console.log(typeof getJson);
```

```text
function
```

## Designing what comes back

A server that others depend on answers predictably. Use the same shape for every error, for example an `error` field with a readable message and a short code that programs can test, together with the matching status. Return lists in pages, with a way to ask for the next, rather than every record at once; a group active for ten years has thousands of payments. When a change would break existing clients, publish it at a new address or version instead of altering the old one.

Responses can tell clients how long they may be reused. A `Cache-Control` header sets that, and an `ETag` identifies a particular version of a resource: the client sends it back, and the server answers `304 Not Modified` without the body if nothing has changed. This saves data on slow or costly connections, which matters when many members use mobile data. Data that is private to one person should be marked `Cache-Control: private` or `no-store`, so that shared caches do not serve it to others.

## Sending data

To send data, choose the method, state the content type and put the text of the data in the body. A server must treat every request as untrusted: read it, check it and answer with a status that says what happened:

```javascript
import { createServer } from 'node:http';

const server = createServer(async (request, response) => {
  const reply = (status, data) => {
    response.writeHead(status, { 'content-type': 'application/json' });
    response.end(JSON.stringify(data));
  };
  let body = '';
  for await (const chunk of request) body += chunk;
  let payment;
  try {
    payment = JSON.parse(body);
  } catch {
    return reply(400, { error: 'body must be JSON' });
  }
  if (!Number.isInteger(payment?.amount) || payment.amount <= 0) {
    return reply(422, { error: 'amount must be a positive whole number' });
  }
  return reply(201, { id: 1, ...payment });
});
await new Promise((resolve) => server.listen(0, resolve));
const url = `http://127.0.0.1:${server.address().port}/payments`;

const send = (body) =>
  fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body });

for (const body of [JSON.stringify({ member: 'Tabi', amount: 25_000 }), '{"amount": -1}', 'oops']) {
  const response = await send(body);
  console.log(response.status, await response.json());
}
server.close();
```

```text
201 { id: 1, member: 'Tabi', amount: 25000 }
422 { error: 'amount must be a positive whole number' }
400 { error: 'body must be JSON' }
```

A real server would also limit the size of the body, check that the sender is signed in and allowed to record payments for this group and never trust an identifier or amount just because its own page sent it.

## Timeouts and safe retries

Networks fail in the middle. A request may reach the server while the response is lost, leaving the client unsure whether the payment was recorded. Pressing the button again, or retrying automatically, could record it twice. The solution is an **idempotency key**: the client invents a unique identifier for the action and sends the same one with every attempt, and the server remembers the result for each key:

```javascript
const results = new Map();
function record(key, payment) {
  if (!results.has(key)) results.set(key, { id: results.size + 1, ...payment });
  return results.get(key);
}

const key = 'b7f1-march-tabi';
console.log(record(key, { amount: 25_000 }));
console.log(record(key, { amount: 25_000 }));
console.log(results.size);
```

```text
{ id: 1, amount: 25000 }
{ id: 1, amount: 25000 }
1
```

In a real service the key and the record are saved together in the database, so that the protection survives restarts and several servers. On the client, pass `signal: AbortSignal.timeout(10_000)` to `fetch` so that a request cannot hang indefinitely, and retry only requests that are safe to repeat.

## Origins and CORS

A browser holds signed-in sessions for many sites at once. To stop one site's scripts from reading another's data, it enforces the **same-origin policy**. An **origin** is the scheme, host and port: `https://njangi.example` and `https://api.njangi.example` are different origins. A script may send requests to another origin, but the browser will not let it read the response unless that server says so with **CORS** headers such as `Access-Control-Allow-Origin`. For requests that could change data, the browser first sends a preliminary `OPTIONS` request to ask.

A CORS error is therefore the server's refusal to share with your page's origin, not a fault in the browser, and it cannot be fixed from the page. Allow only the origins that need access, never all of them for data that requires a sign-in. CORS protects users of browsers; it does not stop anyone from calling the server with other tools, so the server must still authenticate every request.

## Proving who is asking

Every request that reads or changes private data must show who it comes from. After a person signs in, the server usually creates a session and sends its identifier in a cookie, which the browser returns automatically; programs calling an API more often send a token in an `Authorization` header. Whichever is used, check on every request both **who** is asking and whether that person is **allowed** to do this to this record. Forgetting the second check lets any member read any group by changing an identifier in the address.

Passwords are never stored as they are. The server keeps a slow, salted hash, so that a stolen database does not reveal them:

```javascript
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

function hashPassword(password) {
  const salt = randomBytes(16);
  return { salt, hash: scryptSync(password, salt, 64) };
}

function checkPassword(password, { salt, hash }) {
  return timingSafeEqual(scryptSync(password, salt, 64), hash);
}

const stored = hashPassword('correct horse battery');
console.log(checkPassword('correct horse battery', stored));
console.log(checkPassword('guess', stored));
```

```text
true
false
```

The random salt means two people with the same password have different hashes, and `timingSafeEqual` avoids revealing, through the time a comparison takes, how much of a guess was right. In real projects, prefer a maintained authentication library or an identity provider over building sign-in yourself.

## Keeping data in the browser

A browser offers several places to store information:

| Store | Holds | Sent to the server? | Good for |
|---|---|---|---|
| `localStorage` | Strings, a few megabytes | No | Preferences, drafts |
| `sessionStorage` | Strings, for one tab | No | State during one visit |
| IndexedDB | Objects and files, much more space | No | Offline data |
| Cookies | Small strings | Yes, automatically | Sign-in sessions |

```javascript
// browser
localStorage.setItem('draft', JSON.stringify({ member: 'Abena', amount: 25000 }));
console.log(localStorage.getItem('draft'));
console.log(JSON.parse(localStorage.getItem('draft')).amount + 1);
localStorage.removeItem('draft');
console.log(localStorage.getItem('draft'));
```

```text
{"member":"Abena","amount":25000}
25001
null
```

Everything in `localStorage` can be read by any script running on the page, so never keep passwords or session tokens there. A sign-in session belongs in a cookie marked `HttpOnly`, which scripts cannot read, `Secure`, so that it travels only over HTTPS, and `SameSite`, which limits when other sites can cause it to be sent. Treat stored data as input too: it may be old, edited by hand or written by an earlier version of your program.

## Slow and interrupted networks

Many people use a phone on a mobile network that is sometimes slow, sometimes absent and often paid for by the megabyte. Design for that from the start. Send only the data a screen needs, compressed, and load the rest when asked. Keep what the person typed until the server confirms it, so that a dropped connection costs a retry rather than re-entry. Show clearly when something is waiting to be sent.

For work that must continue without a connection, a page can keep a queue of actions in IndexedDB, each with its idempotency key, and send them when the network returns. A service worker can also serve the application's own files from a cache, so that it opens offline. Both add complexity, especially when two people change the same record while offline; decide which changes can be merged safely and which need a person to choose.

## Updates from the server

When the page should reflect changes made by others, the simplest method is **polling**: asking again every so often, preferably with an `ETag` so that unchanged answers are cheap. **Server-sent events** let a server push messages down a long-lived response, and **WebSockets** open a two-way channel. Use the simplest that meets the need; a treasurer's dashboard that refreshes every minute rarely justifies a permanent connection.

## Protecting what a page loads

A page runs every script it includes with full access to what the user sees and types, whether you wrote the script or a company that provides analytics or advertising did. Limit the risk by including as few third-party scripts as possible, keeping sensitive pages such as payment forms especially lean, and serving everything over HTTPS. A **Content Security Policy** tells the browser which sources are allowed, so that an injected script from elsewhere is refused. **Subresource Integrity** lets you state a checksum for a script loaded from another server, so that a changed file is not run.

> [!CASE] Twenty-two lines on a payment page
> In August and September 2018, attackers who had gained access to British Airways' systems added a short script, reported as 22 lines, to a JavaScript library that its website already loaded. It copied the details customers typed into the payment form and sent them to a server with a look-alike name. The site looked and worked normally, so nobody was warned.
>
> The personal data of about 430,000 people was affected. In 2020 the United Kingdom's Information Commissioner fined the airline £20 million, after first announcing an intention to fine £183 million. The case shows that the code a page loads is part of its security, and that changes to it need to be watched. A Content Security Policy that limited where the page could send data, and monitoring of changes to scripts, are the kinds of defence that address this.

## Exercises

1. Extend the server to store payments in memory and answer `GET /payments?month=2026-03` with that month's payments.
2. Write `request(url, options)` that applies a timeout, turns error statuses into errors and retries only `GET` requests, with tests against a local server.
3. Add idempotency keys to the payment route and show that sending the same request twice records one payment.
4. Decide where each of these belongs: a language preference, an unsent payment form, a sign-in session and a year of past statements. Justify each choice.
5. Write a Content Security Policy for your page that allows only your own scripts, and check what it blocks.

## Summary

HTTP exchanges requests and responses with methods, headers and status codes. `fetch` rejects only when no response arrives, so check `ok`. Servers must validate everything they receive, and idempotency keys make retries safe. Browsers isolate origins, and CORS is how a server grants access. Choose storage by what the data is and who may read it, and guard the scripts a page loads, because they can see everything the user does.
