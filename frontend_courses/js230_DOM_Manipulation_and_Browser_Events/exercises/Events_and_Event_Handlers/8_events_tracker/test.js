/*
Implement a function that tracks events on a web page by wrapping a callback function in a function that adds each event to a tracker object before invoking the callback. In other words, your function should take a callback function as an argument and return a new function that:

- Records the event, if the specific event hasn't been recorded before.
- Executes the original callback function.
*/

let divRed = document.querySelector('#red');
let divBlue = document.querySelector('#blue');
let divOrange = document.querySelector('#orange');
let divGreen = document.querySelector('#green');

let tracker = (function() {
  let events = [];

  return {
    list() {
      return [...events];
    },
    elements() {
      return this.list().map(({ target }) => target);
    },
    add(event) {
      events.push(event);
    },
    clear() {
      events = [];
      return events.length;
    }
  }
})();

function track(callback) {
  return function(event) {
    if (!tracker.list().includes(event)) {
      tracker.add(event);
    }

    callback(event);
  }
}

divRed.addEventListener('click', track(event => {
  document.body.style.background = 'red';
}));

divBlue.addEventListener('click', track(event => {
  event.stopPropagation();
  document.body.style.background = 'blue';
}));

divOrange.addEventListener('click', track(event => {
  document.body.style.background = 'orange';
}));

divGreen.addEventListener('click', track(event => {
  document.body.style.background = 'green';
}));

document.body.addEventListener('click', (event) => {
  console.log(tracker.list());
  console.log(tracker.elements());
});
