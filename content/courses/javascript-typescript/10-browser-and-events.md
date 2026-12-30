---
title: The Browser, the DOM and Events
summary: How a page becomes a tree of objects, how scripts change it safely and how they respond to what people do.
practice: 100
objectives:
  - Find, create and change elements of a page through the DOM.
  - Insert text safely and explain how cross-site scripting happens.
  - Handle events, including bubbling and delegation, and process forms with validation.
  - Build interfaces that work with a keyboard and a screen reader.
terms:
  - term: DOM
    definition: The Document Object Model, the tree of objects a browser builds from a page and lets scripts change.
  - term: Element
    definition: A node of the tree that corresponds to a tag, such as a paragraph or a button.
  - term: Event
    definition: A signal that something happened, such as a click or a submitted form, delivered to listeners.
  - term: Bubbling
    definition: The travel of an event from the element where it occurred up through its ancestors.
  - term: Delegation
    definition: Handling events for many children with one listener on a common ancestor.
  - term: Cross-site scripting
    definition: An attack that gets a browser to run a stranger's script as though it belonged to the site.
sources:
  - mdn-dom
  - mdn-events
  - mdn-forms
  - dom-standard
  - samy
  - owasp-xss
  - wcag
quiz:
  - q: Which property inserts a string as plain text, so that tags in it are not interpreted?
    options:
      - innerHTML
      - textContent
      - outerHTML
      - insertAdjacentHTML
    answer: 1
    why: textContent creates a text node, whatever characters the string contains.
  - q: What does querySelector return when nothing matches?
    options:
      - "null"
      - An empty array
      - An error
      - An empty element
    answer: 0
    why: Check for null before using the result, or use optional chaining.
  - q: A click happens on a button inside a list. In what order do listeners on the button, the list and the body run, without capture?
    options:
      - Body, list, button.
      - List, button, body.
      - Only the button's listener runs.
      - Button, list, body.
    answer: 3
    why: The event is dispatched at the target and then bubbles up through its ancestors.
  - q: What does event.preventDefault() do in a submit handler?
    options:
      - Stops the event from bubbling.
      - Removes the form.
      - Stops the browser from sending the form and reloading the page.
      - Disables validation.
    answer: 2
    why: The script can then handle the data itself. stopPropagation is what stops bubbling.
  - q: Why is delegation useful for a list whose items are added later?
    options:
      - Events on new items reach the listener on the list without attaching anything to them.
      - It makes clicks faster to perform.
      - It prevents the items from being removed.
      - It works without JavaScript.
    answer: 0
    why: Events bubble from the new items to the existing ancestor.
  - q: What made the Samy worm spread?
    options:
      - A virus sent as an email attachment.
      - A script planted in a profile ran in every visitor's browser and copied itself to theirs.
      - A guessed password for the site's servers.
      - A fault in a home router.
    answer: 1
    why: Visitors' own signed-in browsers performed the actions.
  - q: Why use a button element rather than a clickable div?
    options:
      - It is shorter to type.
      - It is the only element that can be styled.
      - It can be reached and pressed with the keyboard and is announced as a button.
      - A div cannot receive clicks.
    answer: 2
    why: Native elements bring keyboard behaviour and meaning that would otherwise have to be rebuilt.
---

So far the code in this course has printed to a console. In a browser, JavaScript's main job is to make pages respond: showing information, reacting to clicks and keys, checking what people type and talking to servers. The bridge between a page and a script is the **DOM**, and this chapter covers it, together with the events that drive an interface and the mistakes that expose users to attack.

## The page as a tree

When a browser loads HTML, it builds a tree of objects. The `document` object is its root; each tag becomes an **element** node, and text becomes text nodes inside them. Changing the tree changes what is on screen at once:

```diagram
type: tree
caption: The browser turns HTML into a tree of objects that scripts can read and change.
root:
  label: document
  children:
    - label: body
      detail: the visible part
      children:
        - label: h1
          detail: "heading text"
        - label: "ul#members"
          detail: "one li per member"
        - label: "form#payment"
          detail: "inputs and a button"
```

The examples in this chapter run on this small page:

```xml
<!doctype html>
<html lang="en">
  <title>Njangi</title>
  <h1>Ntarinkon Njangi</h1>
  <ul id="members"></ul>
  <form id="payment">
    <label>Member <input name="member" required></label>
    <label>Amount <input name="amount" type="number" min="1" required></label>
    <button>Record</button>
  </form>
  <p id="status" aria-live="polite"></p>
</html>
```

Load your own script with `<script type="module" src="app.js"></script>`. Module scripts run after the page has been parsed, so the elements they look for already exist.

Older pages often used a plain `<script>` tag, which stops the browser from building the page while it downloads and runs, and finds nothing below itself. Adding `defer` to such a tag postpones it until parsing is finished, as module scripts do by default. The browser announces that moment with the `DOMContentLoaded` event, and later, when images and other resources have also arrived, with `load`. Code that works only sometimes on a slow connection is often running before the thing it needs exists.

## Finding elements

`querySelector` returns the first element matching a CSS selector, or `null`; `querySelectorAll` returns all of them:

```javascript
// browser
const heading = document.querySelector('h1');
console.log(heading.textContent);
console.log(document.querySelectorAll('input').length);
console.log(document.querySelector('#missing'));
```

```text
Ntarinkon Njangi
2
null
```

## Creating and changing elements

To add content, create elements, set their properties and attach them to the tree. `dataset` stores custom values in `data-` attributes, and `classList` adds and removes CSS classes, which is the right way to change appearance: keep styles in the style sheet.

```javascript
// browser
const list = document.querySelector('#members');
for (const name of ['Ngozi', 'Tabi']) {
  const item = document.createElement('li');
  item.textContent = name;
  item.dataset.member = name.toLowerCase();
  item.classList.add('member');
  list.append(item);
}
console.log(list.children.length);
console.log(list.firstElementChild.outerHTML);
```

```text
2
<li data-member="ngozi" class="member">Ngozi</li>
```

`append` adds at the end, `prepend` at the start, `remove` takes an element out and `replaceChildren` swaps all of an element's content in one step, which is convenient when redrawing a list from data. A useful pattern is to keep the data in variables as the single source of truth and write one function that draws the list from it, rather than editing the page piece by piece and hoping it stays in step.

## Attributes and properties

HTML **attributes** are what is written in the markup; DOM **properties** are the live values of the objects built from it. They usually start out the same and can drift apart. An input's `value` property is what the user sees and types, while its `value` attribute remains the initial value:

```javascript
// browser
const input = document.querySelector('input[name="amount"]');
input.setAttribute('value', '25000');
input.value = '30000';
console.log(input.getAttribute('value'), input.value);
```

```text
25000 30000
```

In scripts, use properties such as `value`, `checked` and `disabled` to read and change the current state, and attributes mainly for things with no property of their own, including most `aria-` attributes.

## Drawing from data

Editing a page piece by piece works for small changes, but it quickly becomes hard to know whether the screen still matches the data. A dependable approach keeps the data in one object and draws the page from it after every change:

```javascript
// browser
const state = { payments: [] };
const list = document.querySelector('#members');
const status = document.querySelector('#status');

function render() {
  list.replaceChildren(
    ...state.payments.map(({ member, amount }) => {
      const item = document.createElement('li');
      item.textContent = `${member}: ${amount.toLocaleString('en-GB')}`;
      return item;
    }),
  );
  const total = state.payments.reduce((sum, p) => sum + p.amount, 0);
  status.textContent = `${state.payments.length} payments, ${total.toLocaleString('en-GB')} francs`;
}

state.payments.push({ member: 'Ngozi', amount: 25_000 }, { member: 'Tabi', amount: 10_000 });
render();
console.log(list.textContent);
console.log(status.textContent);
```

```text
Ngozi: 25,000Tabi: 10,000
2 payments, 35,000 francs
```

Every action then has the same shape: change the state, call `render`. This is the idea at the heart of interface libraries such as React, which add the machinery to update only the parts that changed.

## Text, HTML and safety

`textContent` sets plain text. `innerHTML` parses its value as HTML, so a string from a user can create elements and run code:

```javascript
// browser
const status = document.querySelector('#status');
const name = '<img src="x" onerror="console.log(\'attacker code ran\')">';

status.textContent = name;
console.log(status.children.length);
status.innerHTML = name;
console.log(status.children.length);
```

```text
0
1
attacker code ran
```

The first line shows the text literally and creates no elements. The second creates an image whose loading fails, and its `onerror` attribute runs the script. An image tag is enough; no `<script>` is needed. Code that runs this way can read what the page shows, act as the signed-in user and send data elsewhere. This is **cross-site scripting**.

> [!CASE] A worm that made a million friends
> In October 2005, a user of the social network MySpace placed a script in his own profile, evading the site's filters. When anyone viewed the profile, the script ran in their browser: it added him to their friends, wrote "but most of all, samy is my hero" on their profile and copied itself there, so that their visitors were infected too.
>
> Within about twenty hours more than a million profiles carried it, and MySpace took the site offline to clean up. Nothing was broken into: the site displayed one user's input as code in other users' browsers. It remains one of the clearest demonstrations of why text from users must never be treated as HTML.

Use `textContent` for anything that comes from people or other systems. When you must display formatted content, pass it through a well-maintained sanitising library, and add a **Content Security Policy** header that restricts where scripts can come from as a second line of defence. Frameworks such as React escape text by default, which protects you as long as you do not bypass it.

## Events

The browser reports what happens as **events**: `click`, `input`, `submit`, `keydown` and many more. `addEventListener` registers a function to call, which receives an event object describing what happened. An event on an element also travels up through its ancestors, which is called **bubbling**:

```javascript
// browser
const list = document.querySelector('#members');
list.innerHTML = '<li><button type="button" data-name="Ngozi">Ngozi paid</button></li>';

list.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-name]');
  if (!button) return;
  console.log(`clicked ${button.dataset.name}; listener on ${event.currentTarget.id}`);
});
document.body.addEventListener('click', () => console.log('the click reached body'));

list.querySelector('button').click();
```

```text
clicked Ngozi; listener on members
the click reached body
```

Here `innerHTML` is safe because the string is written in the program, not taken from anyone. `event.target` is the element where the event happened, and `currentTarget` the one whose listener is running. The listener is on the list, not on each button, which is **event delegation**: it covers buttons added later and needs only one function however long the list is. `closest` finds the nearest button even if the click landed on something inside it.

`event.preventDefault()` cancels the browser's own reaction, such as following a link. `event.stopPropagation()` stops bubbling, and is best avoided, because other code may rely on hearing the event.

In full, an event makes a round trip. It first travels **down** from the document to the target, the capture phase, then fires on the target and finally bubbles **up**. Listeners run on the way up unless they ask for capture with a third argument, `{ capture: true }`, which is occasionally useful to see an event before anything else can stop it.

```diagram
type: flow
caption: A click travels down to the button, then bubbles back up through its ancestors.
steps:
  - { label: "Capture", detail: "document, body, list" }
  - { label: "Target", detail: "the button" }
  - { label: "Bubble", detail: "list, body, document" }
```

The same options object accepts `once: true`, which removes the listener after its first call, and `signal`, which removes it when an `AbortController` aborts. Removing listeners that are no longer needed matters in pages that stay open for a long time, where forgotten ones keep objects alive, as chapter 3 described.

Different events suit different jobs:

| Event | Fires when | Typical use |
|---|---|---|
| `click` | A pointer, a tap, or Enter or Space on a button | Actions |
| `input` | A value changes as the user types | Live search, character counts |
| `change` | A new value is committed | Checkboxes, drop-down lists |
| `submit` | A form is sent | Saving data |
| `keydown` | A key is pressed | Shortcuts, Escape to close |
| `focus`, `blur` | Focus arrives or leaves | Hints and field checks |

For keyboard events, read `event.key`, which names the key, such as `'Escape'` or `'Enter'`. Do not intercept keys that the browser or a screen reader already uses.

## Forms

A `form` groups inputs and submits them together when the button is pressed or Enter is typed. Listen for `submit` on the form rather than `click` on the button, call `preventDefault` to stop the page reloading and read the values with `FormData`:

```javascript
// browser
const form = document.querySelector('#payment');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  console.log(`record ${data.get('member')} ${Number(data.get('amount'))}`);
});

form.elements.member.value = 'Abena';
form.elements.amount.value = '25000';
form.requestSubmit();

form.elements.amount.value = '';
form.requestSubmit();
console.log(form.elements.amount.validationMessage !== '');
```

```text
record Abena 25000
true
```

Attributes such as `required`, `type="number"` and `min` make the browser check values before submitting: the second attempt never reaches the handler, and the browser shows a message beside the field. Built-in validation improves the experience but protects nothing, since anyone can send requests without your page. The server must check everything again.

## While something is happening

Saving over a network takes time and can fail. An interface should say what is happening, prevent a second submission while the first is in flight and report the outcome. Disable the button, show a message, and restore both in `finally`, so that a failure does not leave the form stuck:

```javascript
// browser
const form = document.querySelector('#payment');
const button = form.querySelector('button');
const status = document.querySelector('#status');
const save = () => new Promise((_, reject) => setTimeout(reject, 20, new Error('offline')));

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  button.disabled = true;
  status.textContent = 'Saving…';
  try {
    await save();
    status.textContent = 'Saved.';
  } catch {
    status.textContent = 'Not saved. Check your connection and try again.';
  } finally {
    button.disabled = false;
  }
  console.log(status.textContent);
});

form.elements.member.value = 'Abena';
form.elements.amount.value = '25000';
form.requestSubmit();
console.log(button.disabled, status.textContent);
```

```text
true Saving…
Not saved. Check your connection and try again.
```

The message says what happened and what to do, and the form keeps what was typed, so nobody has to enter it again. Never show a success message before the server has confirmed it, especially for money. If a request is slow rather than failed, keep the message visible rather than letting the person press the button again and record the payment twice.

## Interfaces for everyone

Some people use a keyboard instead of a mouse, or a screen reader that speaks the page. Use elements for their meaning: `button` for actions, `a` for going somewhere, headings in order and a `label` for each input. These work with the keyboard and are announced correctly at no extra cost. A `div` with a click handler does neither.

When a script changes the page, tell people who cannot see the change: a region marked `aria-live`, like the status paragraph above, is read out when its text changes. After opening a dialog, move the focus into it, and return it when it closes. Never remove the visible focus outline without providing another. Test by putting the mouse away: can you complete every task with Tab, Enter and Space?

## Dialogs

Confirmations and small forms often appear in a dialog over the page. The native `dialog` element, opened with its `showModal` method, does most of the accessibility work that hand-built dialogs get wrong: it moves focus into the dialog, keeps it there, blocks the rest of the page and closes when Escape is pressed:

```javascript
// browser
const dialog = document.createElement('dialog');
dialog.innerHTML = '<p>Record this payment?</p><button type="button">Cancel</button>';
document.body.append(dialog);

dialog.addEventListener('close', () => console.log('dialog closed'));
dialog.querySelector('button').addEventListener('click', () => dialog.close());

dialog.showModal();
console.log(dialog.open, document.activeElement.textContent);
dialog.querySelector('button').click();
```

```text
true Cancel
dialog closed
```

Give a dialog a clear question, name its buttons after what they do, such as "Record payment" rather than "OK", and do not use dialogs for messages that could simply appear on the page.

## Testing what people do

The tests of chapter 7 check functions. An interface also needs checks that a person could complete a task. Tools such as Playwright drive a real browser: they open the page, fill the fields found by their labels, press the button found by its name and confirm that the expected text appears. Finding elements by role and label, rather than by CSS class, has a useful side effect: a test that cannot find a button by its name has often found an accessibility problem too. Keep these tests to the journeys that matter, such as recording a payment, because they are slower than tests of plain functions, and let most logic be tested without a browser at all.

## Keeping pages fast

Reading layout properties such as an element's height after changing the page forces the browser to recalculate immediately, and doing so repeatedly in a loop is slow. Make your changes together, and build large lists off the page before adding them in one step. Listeners for frequent events such as scrolling should do very little; for noticing when elements come into view, `IntersectionObserver` does the work without a scroll handler. Measure before optimising: the performance panel of the developer tools records an interaction and shows which functions took the time.

## Exercises

1. Build the member list from an array of objects with a `render` function, and add buttons that mark payments using delegation.
2. Extend the payment form so that a successful submission updates the list and announces the result in the status region.
3. Find every place in your code that uses `innerHTML` and explain why each is safe, or replace it.
4. Complete every task on your page using only the keyboard, and fix what you could not do.
5. Add a filter field that narrows the list as you type, ignoring case and accents, using the collator from chapter 6.

## Summary

The DOM is a tree of objects that mirrors the page. Find elements with selectors, create and change them with DOM methods and keep data as the source of truth. Treat every outside string as text, never as HTML. Events bubble, so one delegated listener can serve a whole list, and forms should be handled on submit with server-side validation behind them. Native elements, labels and live regions make interfaces usable by everyone.
