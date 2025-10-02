const nameInput = document.getElementById('name');
const destinationSelect = document.getElementById('destination');
const countInput = document.getElementById('count');
const btn = document.getElementById('btn');
const hello = document.getElementById('hello');
const status = document.getElementById('status');
const ticketsDiv = document.getElementById('tickets');

nameInput.addEventListener('input', function () {
  hello.textContent = "Привет, " + nameInput.value + "!";
});

//  Клик на кнопку "Купить"
btn.addEventListener('click', () => {
  const name = nameInput.value.trim();
  const destination = destinationSelect.value;
  const count = countInput.value;

  if (!name || !destination || !count) {
    alert("⚠️ Пожалуйста, заполните все поля!");
    return;
  }

  status.textContent = `✅ ${name}, вы купили ${count} билет(ов) в ${destination}`;
  status.style.color = "green";

  // таблица пустая 
  if (ticketsDiv.childElementCount === 0) {
    ticketsDiv.innerHTML = `
      <div class="ticket-cell ticket-header">Имя</div>
      <div class="ticket-cell ticket-header">Куда</div>
      <div class="ticket-cell ticket-header">Количество</div>
    `;
  }

  // добавляем строку
  ticketsDiv.innerHTML += `
    <div class="ticket-cell">${name}</div>
    <div class="ticket-cell">${destination}</div>
    <div class="ticket-cell">${count}</div>
  `;
});
