const accordion = document.querySelector(".accordion");

accordion.addEventListener("click", function (event) {

  const header = event.target.closest(".accordion-header");

  if (!header) return;

  const item = header.parentElement;
  item.classList.toggle("active");

});