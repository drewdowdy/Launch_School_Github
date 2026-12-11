let todoItems = [
  {id: 1, title: 'Homework'},
  {id: 2, title: 'Shopping'},
  {id: 3, title: 'Calling Mom'},
  {id: 4, title: 'Coffee with Elphaba'},
];

class App {
  constructor(todos) {
    this.todos = todos;
    this.todoDiv = document.querySelector('#todos');
    this.overlayDiv = document.querySelector('#overlay');
    this.confirmPromptDiv = document.querySelector('#confirm-prompt');

    this.renderTodos();

    this.todoDiv.addEventListener('click', this.handleDeleteEvent.bind(this));
    this.confirmPromptDiv.addEventListener('click', this.handleConfirmClick.bind(this));
  }

  renderTodos() {
    this.todoDiv.innerHTML = `<ul>${this.todosTemplate()}</ul>`;
  }

  todosTemplate() {
    return this.todos
      .map(({ id, title }) => `<li id="${id}">${title}<span class="remove">❌</span></li>`)
      .join('');
  }

  removeTodo(id) {
    this.todos = this.todos.filter(t => t.id !== id);
  }

  handleConfirmClick(event) {
    if (event.target.tagName !== 'BUTTON') return;

    let button = event.target;
    let id = Number(button.closest('div#confirm-wrapper').dataset.todoId);

    if (button.getAttribute('id') === 'confirm-yes') {
      this.removeTodo(id);
      this.renderTodos();
    }

    this.hidePompt();
  }

  handleDeleteEvent(event) {
    if (event.target.tagName !== 'SPAN') return;
    let todoId = Number(event.target.closest('li').getAttribute('id'));
    let todo = this.todos.find(t => t.id === todoId);
    this.showPrompt(todo);
  }

  confirmPromptTemplate(todo) {
    return `
      <div id="confirm-wrapper" data-todo-id="${todo.id}">
        <p>Are you sure you want to delete "${todo.title}"?</p>
        <button id="confirm-yes">Yes</button>
        <button id="confirm-no">No</button>
      </div>
    `;
  }

  showPrompt(todo) {
    this.overlayDiv.classList.remove('hidden');
    this.confirmPromptDiv.classList.remove('hidden');
    this.confirmPromptDiv.innerHTML = this.confirmPromptTemplate(todo);
  }

  hidePompt() {
    this.overlayDiv.classList.add('hidden');
    this.confirmPromptDiv.classList.add('hidden');
  }
}

new App(todoItems);
