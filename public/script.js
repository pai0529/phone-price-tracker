async function loadPhones() {
  const response = await fetch("/api/phones");
  const data = await response.json();

  const list = document.getElementById("phone-list");
  list.innerHTML = "";

  data.forEach(phone => {
    const row = `
      <tr>
        <td>${phone.date}</td>
        <td>${phone.name}</td>
        <td>${phone.price}</td>
      </tr>
    `;

    list.innerHTML += row;
  });
}

async function addPhone() {
  const date = document.getElementById("date").value;
  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;

  await fetch("/api/phones", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      date,
      name,
      price
    })
  });

  document.getElementById("date").value = "";
  document.getElementById("name").value = "";
  document.getElementById("price").value = "";

  loadPhones();
}

loadPhones();