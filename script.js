async function getData() {
  let input = document.getElementById("input").value;

  //change the API here!
  let res = await fetch(`https://api.agify.io?name=${input}`);
  let data = await res.json();

  //you might also want to change the output here.
  document.getElementById("output").innerText =
    `Predicted age: ${data.age}`;
}
