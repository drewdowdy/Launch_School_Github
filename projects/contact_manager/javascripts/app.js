/*
Body Structure:

<h1>Contacts</h1>

<p id="status-message"></p>

<button id="add-contact-btn">Add Contact</button>
<input type="text" placeholder="Search" id="search">

<ul id="contacts-list"></ul>
<button type="button" id="show-all" hidden>Show All</button>

<form action="post" id="add-contact-form" hidden>
  <label for="full-name">Full Name</label>
  <input type="text" id="full-name" name="full_name">

  <label for="email">Email</label>
  <input type="email" id="email" name="email">

  <label for="phone">Phone Number</label>
  <input type="tel" id="phone" name="phone_number">

  <label for="tags">Tags (comma separated)</label>
  <input type="text" id="tags" name="tags">

  <button type="submit" id="submit-btn">Submit</button>
  <button type="button" id="cancel-btn">Cancel</button>
</form>

Contact Structure:

<li data-id="{id}">
  <strong>Full Name</strong>
  <span>email, phone_number</span>
  <button>Edit</button>
  <button>Delete</button>
</li>

Seperation of duties:
  - Element creation
  - API interactions
  - DOM manipulation
*/

class ElementFactory {
  static create(tagName, { id, classes, text, dataSet, children }={}) {
    let element = document.createElement(tagName);

    if (id) element.setAttribute('id', id);
    if (classes) classes.forEach(c => element.classList.add(c));
    if (text) element.textContent = text;
    if (dataSet) Object.keys(dataSet).forEach(k => element.dataSet[k] = dataSet[k]);
    if (children) element.append(...children);

    return element;
  }

  static newContact(contactObj) {
    const { id, full_name, email, phone_number, tags } = contactObj;

    return this.create('li', {
      id: id,
      children: [
        this.create('strong', {text: full_name, classes: ['full-name']}), '\n',
        this.create('span', {text: email, classes: ['email']}), '\n',
        this.create('span', {text: phone_number, classes: ['phone-number']}), '\n',
        this.create('button', {text: 'Edit', classes: ['edit-btn']}), '\n',
        this.create('button', {text: 'Delete', classes: ['delete-btn']}), '\n',
        this.#createTagList(tags),
      ]
    });
  }

  static #createTagList(tags) {
    tags = tags ?? ''; // nullish coalescing operator

    let tagItems = tags.trim().split(',')
      .filter(tag => tag)
      .map(tag => {
        return this.create('li', {text: tag});
      });
    
    return this.create('ul', {
      classes: ['tags'],
      children: tagItems,
    });
  }
}

class ContactApi {
  constructor() {
    this.baseURL = 'http://localhost:3000/api/contacts';
  }

  async request(path='', { method='GET', body }={}) {
    let response = await fetch(`${this.baseURL}${path}`, {
      method: method,
      headers: body ? {'Content-Type': 'application/json'} : {},
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`)
    };

    return response.status === 204 ? null : response.json();
  }

  list() {
    return this.request();
  }

  add(data) {
    return this.request('', {method: 'POST', body: data});
  }

  update(id, data) {
    return this.request(`/${encodeURIComponent(id)}`, {method: 'PUT', body: data});
  }

  remove(id) {
    return this.request(`/${encodeURIComponent(id)}`, {method: 'DELETE'});
  }
}

class App {
  constructor() {
    this.api = new ContactApi();
    this.contacts = [];
    this.query = '';
    this.editId = null;
    this.activeTag = null;

    this.status = document.querySelector('#status-message');
    this.list = document.querySelector('#contacts-list');

    this.form = document.querySelector('#add-contact-form');
    this.submitButton = document.querySelector('#submit-btn');
    this.cancelFormButton = document.querySelector('#cancel-btn');
    
    this.addButton = document.querySelector('#add-contact-btn');
    this.search = document.querySelector('#search');
    this.showAllButton = document.querySelector('#show-all');

    this.init();
  }
  
  async init() {
    this.bindEvents();
    this.showStatus('Loading contacts...');
    
    try {
      this.contacts = await this.api.list();
      this.showStatus('');
      this.render();
    } catch(error) {
      this.showStatus(`Error: ${error.message}`);
      console.error(error);
    }
  }
  
  bindEvents() {
    this.addButton.addEventListener('click', () => {
      this.resetForm();
      this.toggleForm(true, 'Add Contact');
    });

    this.form.addEventListener('submit', event => {
      event.preventDefault();
      this.saveContact();
    });

    this.cancelFormButton.addEventListener('click', () => {
      this.resetForm();
      this.toggleForm(false);
    });

    this.search.addEventListener('input', event => {
      this.query = this.search.value.trim().toLowerCase();
      this.render();
    });

    this.list.addEventListener('click', event => {
      if (event.target.matches('button')) {
        let button = event.target;
        let id = Number(button.closest('li').getAttribute('id'));

        if (button.classList.contains('edit-btn')) this.startEdit(id);
        if (button.classList.contains('delete-btn')) this.delete(id, button);
      } else if (event.target.matches('ul.tags li')) {
        let tag = event.target.textContent;
        this.activeTag = tag;
        this.showAllButton.hidden = false;
        this.render();
      }
    });

    this.showAllButton.addEventListener('click', () => {
      this.query = '';
      this.activeTag = null;
      this.showAllButton.hidden = true;
      this.render();
    });
  }

  showStatus(message) {
    this.status.textContent = message;
  }

  render() {
    let visible = this.getVisibleContacts().map(c => {
      return ElementFactory.newContact(c);
    });

    if (visible.length === 0) {
      let empty = ElementFactory.create('li', {
        text: this.query
          ? `No matching contact "${this.query}"`
          : 'No contacts yet. Add one first.'
      });

      this.list.replaceChildren(empty);
      return;
    }

    this.list.replaceChildren(...visible);
  }

  getVisibleContacts() {
    return this.contacts.filter(c => {
      let matchesQuery = c.full_name.toLowerCase().includes(this.query);
      let matchesTag = this.activeTag === null ||
        (c.tags ?? '').toLowerCase().includes(this.activeTag);

      return matchesQuery && matchesTag;
    });
  }

  resetForm() {
    this.editId = null;
    this.form.reset();
    this.form.hidden = true;
  }

  toggleForm(showForm, buttonMessage='Submit') {
    this.showStatus('');
    this.search.hidden = showForm;
    this.addButton.hidden = showForm;
    this.list.hidden = showForm;

    this.submitButton.textContent = buttonMessage;
    this.form.hidden = !showForm;
  }

  async saveContact() {
    this.showStatus('Saving contact...');
    let data = Object.fromEntries(new FormData(this.form));

    if (!data.full_name) {
      this.showStatus('Full name is required.');
      return;
    }
    
    try {
      this.submitButton.disabled = true;

      if (this.editId === null) {
        this.contacts.push(await this.api.add(data));
      } else {
        let updated = await this.api.update(this.editId, data);
        this.contacts = this.contacts.map(c => (c.id === this.editId) ? updated : c);
      }

      let message = this.editId ? 'Contact saved.' : 'Contact added.';

      this.resetForm();
      this.toggleForm(false);
      this.render();
      this.showStatus(message);
    } catch(error) {
      this.showStatus(error.message);
      console.error(error);
    } finally {
      this.submitButton.disabled = false;
    }
  }

  startEdit(id) {
    this.editId = id;
    let contact = this.contacts.find(c => c.id === id);
    
    for (let field of ['full_name', 'email', 'phone_number', 'tags']) {
      this.form.elements[field].value = contact[field];
    }

    this.toggleForm(true, 'Save Changes');
  }

  async delete(id, button) {
    button.disabled = true;
    
    if (confirm('Delete contact?')) {
      try {
        await this.api.remove(id);

        this.contacts = this.contacts.filter(c => c.id !== id);
        this.toggleForm(false);
        this.resetForm();
        this.render();
        this.showStatus('Contact deleted.');
      } catch(error) {
        button.disabled = false;
        this.showStatus('Could not delete contact. Try again later.');
        console.error(error);
      }
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new App();
});
