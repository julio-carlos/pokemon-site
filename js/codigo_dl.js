const link = document.getElementById("link-random");

if (link) {
  link.addEventListener("click", function() {

    const eventData = {
      event: "footer_link_click",
      link_name: "random_pokemon",
      link_location: "footer"
    };

    dataLayer.push(eventData);

    console.log("dataLayer.push disparado:", eventData);
  });
}

/*const link = document.getElementById("link-random");

if (link) {
  link.addEventListener("click", function() {

    dataLayer.push({
      event: "footer_link_click",
      link_name: "random_pokemon",
      link_location: "footer"
    });

  });
} */
// lembra de mudar o header 